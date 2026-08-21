import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";
import { evaluateSubmission, getSkillsForChallenge } from "@/lib/ai";

// Map skill keys to User model field names
const SKILL_FIELD_MAP: Record<string, string> = {
  debugging: "debuggingScore",
  frontend: "frontendScore",
  backend: "backendScore",
  security: "securityScore",
  devops: "devopsScore",
  communication: "communicationScore",
  architecture: "architectureScore",
};

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { challengeId, code, explanation, usedHint, usedAiAssist, aiAssistPrompts } =
      await req.json();

    if (!challengeId || !explanation) {
      return NextResponse.json({ message: "Missing required fields" }, { status: 400 });
    }

    const challenge = await prisma.challenge.findUnique({
      where: { id: challengeId },
    });

    if (!challenge) {
      console.error(`[Submit API] Challenge not found for id: ${challengeId}`);
      return NextResponse.json({ message: "Challenge not found in database" }, { status: 404 });
    }

    const dbUser = await prisma.user.findUnique({
      where: { email: session.user.email! },
    });

    if (!dbUser) {
      console.error(`[Submit API] User not found for email: ${session.user.email}`);
      return NextResponse.json({ message: "User not found in database" }, { status: 404 });
    }

    const evaluationResult = await evaluateSubmission(
      challenge,
      code || "",
      explanation,
      { usedAiAssist, aiPrompts: aiAssistPrompts ?? 0 }
    );

    const { correctness, explanationScore, feedback, strengths, improvements, skillsImproved, model } =
      evaluationResult;

    const passed = correctness >= 7;

    // Persist submission
    const submission = await prisma.submission.create({
      data: {
        userId: dbUser.id,
        challengeId: challenge.id,
        code: code || "",
        explanation,
        usedHint: usedHint ?? false,
        usedAiAssist: usedAiAssist ?? false,
        aiAssistPrompts: aiAssistPrompts ?? 0,
        timeSpentSeconds: challenge.estimatedMinutes * 60,
        status: passed ? "passed" : "failed",
      },
    });

    // Score: base points × correctness ratio (no AI/hint penalties)
    const totalScore = passed
      ? Math.round(challenge.points * (correctness / 10))
      : 0;

    await prisma.evaluation.create({
      data: {
        submissionId: submission.id,
        userId: dbUser.id,
        challengeId: challenge.id,
        correctness,
        explanation: explanationScore,
        debugging: correctness,
        codeQuality: 8,
        edgeCases: 7,
        totalScore,
        passed,
        feedback,
        strengths,
        improvements,
        skillsImproved: JSON.stringify(skillsImproved),
        model,
      },
    });

    // Update granular skill scores if passed
    if (passed) {
      const skills = skillsImproved.length > 0 ? skillsImproved : getSkillsForChallenge(challenge);
      const pointsPerSkill = Math.round(totalScore / skills.length);

      // Build update object for skill fields
      const skillUpdates: Record<string, { increment: number }> = {};
      for (const skill of skills) {
        const field = SKILL_FIELD_MAP[skill];
        if (field) {
          skillUpdates[field] = { increment: pointsPerSkill };
        }
      }

      // Calculate streak
      const allPassedSubs = await prisma.submission.findMany({
        where: { userId: dbUser.id, status: "passed" },
        orderBy: { createdAt: "desc" },
      });
      const activeDays = new Set(allPassedSubs.map((s) => s.createdAt.toDateString())).size;

      await prisma.user.update({
        where: { id: dbUser.id },
        data: {
          ...skillUpdates,
          rankTotalPoints: { increment: totalScore },
          streakCurrent: activeDays,
          streakLongest: Math.max(dbUser.streakLongest, activeDays),
          lastActiveDate: new Date().toDateString(),
        },
      });
    }

    return NextResponse.json({
      submissionId: submission.id,
      passed,
      correctness,
      explanation: explanationScore,
      feedback,
      strengths,
      improvements,
      skillsImproved,
      model,
    });
  } catch (error) {
    console.error("Submission evaluation error:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
