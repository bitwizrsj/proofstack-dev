import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";
import { evaluateSubmission, getSkillsForChallenge } from "@/lib/ai";
import { executeJavaCode } from "@/lib/piston";
import { ALL_JAVA_QUESTIONS } from "@/data/zeroToHeroJava";
import { ALL_REACT_QUESTIONS } from "@/data/zeroToHeroReact";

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

    const { challengeId, code, explanation, usedHint, usedAiAssist, aiAssistPrompts, action, cachedResult, isReact } =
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

    let passed = false;
    let finalCorrectness = 0;
    let explanationScore = 0;
    let finalFeedback = "";
    let strengths = "";
    let improvements = "";
    let skillsImproved: string[] = [];
    let stdout = "";
    let model = "";

    if (action === "submit_cached" && cachedResult) {
      passed = cachedResult.passed;
      finalCorrectness = cachedResult.correctness;
      explanationScore = cachedResult.explanation;
      finalFeedback = cachedResult.feedback;
      strengths = cachedResult.strengths;
      improvements = cachedResult.improvements;
      skillsImproved = cachedResult.skillsImproved;
      stdout = cachedResult.stdout;
      model = cachedResult.model;
    } else {
      // 1. Find the question context (Java or React)
      const questionData = [...ALL_JAVA_QUESTIONS, ...ALL_REACT_QUESTIONS].find(q => q.slug === challenge.slug);
      const testCases = questionData?.testCases || [];

      let isCodeCorrect = false;
      let combinedStdout = "";
      
      // 3. Execution (Piston for Java, Skip for React frontend client evaluation)
      if (isReact) {
        stdout = "Client-side compilation and tests executed in Sandpack.";
        isCodeCorrect = true; // Assume client passed if submitted
      } else if (testCases.length > 0) {
        // Execute via Piston for each test case
        let allPassed = true;
        for (let i = 0; i < testCases.length; i++) {
          if (i > 0) {
            // Delay to respect Piston public API rate limits (2 req/sec)
            await new Promise(resolve => setTimeout(resolve, 600));
          }
          const tc = testCases[i];
          const result = await executeJavaCode(code || "", tc.input);
          
          const runOut = result.stdout.trim();
          const expOut = tc.expectedOutput.trim();
          
          combinedStdout += `Test Case ${i + 1}:\nInput: ${tc.input || "(none)"}\nOutput: ${result.stdout || "(none)"}`;
          if (result.stderr) combinedStdout += `\nError: ${result.stderr}`;
          combinedStdout += `\n\n`;

          if (runOut !== expOut || result.code !== 0) {
            allPassed = false;
          }
        }
        isCodeCorrect = allPassed;
      }

      // Call AI to evaluate explanation ONLY
      const evaluationResult = await evaluateSubmission(
        challenge,
        code || "",
        explanation,
        { usedAiAssist, aiPrompts: aiAssistPrompts ?? 0 }
      );

      explanationScore = evaluationResult.explanationScore;
      finalFeedback = evaluationResult.feedback;
      strengths = evaluationResult.strengths;
      improvements = evaluationResult.improvements;
      skillsImproved = evaluationResult.skillsImproved;
      model = evaluationResult.model;

      if (evaluationResult.isError) {
        return NextResponse.json({
          passed: false,
          rejected: false,
          feedback: evaluationResult.feedback,
          correctness: 0,
          explanation: 0,
          strengths: evaluationResult.strengths,
          improvements: evaluationResult.improvements,
          skillsImproved: evaluationResult.skillsImproved,
          stdout: testCases.length > 0 ? combinedStdout.trim() : "",
          model: evaluationResult.model,
          isRunOnly: action === "run",
        });
      }

      // Passed logic: If testCases exist, rely purely on isCodeCorrect. Otherwise, fallback to AI's correctness.
      finalCorrectness = testCases.length > 0 ? (isCodeCorrect ? 10 : 0) : evaluationResult.correctness;

      // Cheat Prevention override
      if (evaluationResult.isCheating) {
        finalCorrectness = 0;
        finalFeedback = "⚠️ CHEAT DETECTED: You cannot hardcode the test case outputs. Please implement the actual logic.";
      }

      passed = finalCorrectness >= 7 && explanationScore >= 7;
      stdout = testCases.length > 0 ? combinedStdout.trim() : evaluationResult.stdout;
    }

    // --- RUN ACTION (No saving to DB) ---
    if (action === "run") {
      return NextResponse.json({
        passed,
        feedback: finalFeedback,
        correctness: finalCorrectness,
        explanation: explanationScore,
        strengths,
        improvements,
        skillsImproved,
        stdout,
        model,
        isRunOnly: true,
      });
    }

    // --- SUBMIT ACTION (Gatekeeper check) ---
    if (action === "submit" || action === "submit_cached") {
      if (!passed || explanationScore < 7) {
        return NextResponse.json({
          passed: false,
          rejected: true,
          feedback: explanationScore < 7 
            ? "⚠️ SUBMISSION REJECTED: Your explanation score is too low. You need at least a 7/10 to pass. Please improve your answers!" 
            : "⚠️ SUBMISSION REJECTED: Your code failed the test cases. Please fix the bugs before submitting.",
          correctness: finalCorrectness,
          explanation: explanationScore,
          strengths,
          improvements,
          skillsImproved,
          stdout,
          model,
        }, { status: 400 });
      }
    }

    // Persist submission (only if passed submit gatekeeper)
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
      ? Math.round(challenge.points * (finalCorrectness / 10))
      : 0;

    await prisma.evaluation.create({
      data: {
        submissionId: submission.id,
        userId: dbUser.id,
        challengeId: challenge.id,
        correctness: finalCorrectness,
        explanation: explanationScore,
        debugging: finalCorrectness,
        codeQuality: 8,
        edgeCases: 7,
        totalScore,
        passed,
        feedback: finalFeedback,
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
      feedback: finalFeedback,
      correctness: finalCorrectness,
      explanation: explanationScore,
      strengths,
      improvements,
      skillsImproved,
      stdout,
      model,
    });
  } catch (error) {
    console.error("Submission evaluation error:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
