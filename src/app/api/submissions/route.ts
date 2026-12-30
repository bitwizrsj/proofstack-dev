import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";
import { evaluateSubmission, getSkillsForChallenge } from "@/lib/ai";
import { executeJavaCode, executePythonCode, executeCCode, executeJavaScriptCode } from "@/lib/piston";
import { ALL_JAVA_QUESTIONS } from "@/data/zeroToHeroJava";
import { ALL_REACT_QUESTIONS } from "@/data/zeroToHeroReact";
import { ALL_INFOSYS_QUESTIONS } from "@/data/zeroToHeroInfosys";
import { ALL_JAVA_EXAM_PREP_QUESTIONS } from "@/data/javaExamPrep";
import { ALL_JAVASCRIPT_QUESTIONS } from "@/data/zeroToHeroJavaScript";
import { isQuestionUnlockedForUser } from "@/lib/payments";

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

    const {
      challengeId,
      code,
      explanation,
      usedHint,
      usedAiAssist,
      aiAssistPrompts,
      action,
      cachedResult,
      isReact,
      isDom,
      language,
      testSummary,
      changedFiles,
      aiInvestigation,
      skipConceptChecks,
    } = await req.json();

    if (!challengeId || (!explanation && !skipConceptChecks)) {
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

    // Enforce track paywall on backend
    const javaQ = ALL_JAVA_QUESTIONS.find((q) => q.slug === challenge.slug);
    const jsQ = ALL_JAVASCRIPT_QUESTIONS.find((q) => q.slug === challenge.slug);
    const reactQ = ALL_REACT_QUESTIONS.find((q) => q.slug === challenge.slug);
    const trackMeta = javaQ
      ? { trackId: "java" as const, catIdx: javaQ.categoryIndex }
      : jsQ
        ? { trackId: "javascript" as const, catIdx: jsQ.categoryIndex }
        : reactQ
          ? { trackId: "react" as const, catIdx: reactQ.categoryIndex }
          : null;

    if (
      trackMeta &&
      !(await isQuestionUnlockedForUser(
        dbUser.id,
        dbUser.role,
        trackMeta.trackId,
        trackMeta.catIdx
      ))
    ) {
      return NextResponse.json(
        { message: "Unlock the full track to run and submit this challenge." },
        { status: 402 }
      );
    }

    let passed = false;
    let finalCorrectness = 0;
    let explanationScore = 0;
    let investigationScore = 8;
    let finalFeedback = "";
    let strengths = "";
    let improvements = "";
    let skillsImproved: string[] = [];
    let stdout = "";
    let model = "";
    let testResults: { input: string; expectedOutput: string; actualOutput: string; passed: boolean; stderr: string; isHidden: boolean }[] = [];

    if (action === "submit_cached" && cachedResult) {
      passed = cachedResult.passed;
      finalCorrectness = cachedResult.correctness;
      explanationScore = cachedResult.explanation;
      investigationScore = cachedResult.investigationScore ?? 8;
      finalFeedback = cachedResult.feedback;
      strengths = cachedResult.strengths;
      improvements = cachedResult.improvements;
      skillsImproved = cachedResult.skillsImproved;
      stdout = cachedResult.stdout;
      model = cachedResult.model;
    } else {
      // 1. Find the question context (Java, React, JavaScript, or Infosys)
      const questionData = [...ALL_JAVA_QUESTIONS, ...ALL_REACT_QUESTIONS, ...ALL_JAVASCRIPT_QUESTIONS, ...ALL_INFOSYS_QUESTIONS, ...ALL_JAVA_EXAM_PREP_QUESTIONS].find(q => q.slug === challenge.slug);
      const testCases = questionData?.testCases || [];

      let isCodeCorrect = false;
      let combinedStdout = "";

      const isInfosysBypass = explanation === "Infosys track bypass";
      const hasExplanationQuestions = ((questionData as any)?.explanationQuestions?.length ?? 0) > 0;
      const activeTestCases = action === "run" ? testCases.filter((tc: any) => !tc.isHidden) : testCases;

      const isClientRunner = Boolean(isReact || isDom);

      // Execution (Local / Cloud fallback for Java/Python/C/JS, Client Test Runner for React/DOM)
      if (isClientRunner) {
        if (testSummary && typeof testSummary.total === "number" && testSummary.total > 0) {
          isCodeCorrect = testSummary.fail === 0 && testSummary.pass > 0;
          finalCorrectness = isCodeCorrect ? 10 : Math.round((testSummary.pass / testSummary.total) * 10);
          stdout = isDom
            ? `DOM Browser Tests: ${testSummary.pass}/${testSummary.total} passed.`
            : `Jest / RTL Unit Tests: ${testSummary.pass}/${testSummary.total} passed.`;
        } else {
          stdout = "Client-side compilation and tests executed in sandbox.";
          isCodeCorrect = true;
          finalCorrectness = 10;
        }
      } else if (activeTestCases.length > 0) {
        let allPassed = true;
        for (let i = 0; i < activeTestCases.length; i++) {
          if (i > 0) {
            await new Promise(resolve => setTimeout(resolve, 100));
          }
          const tc = activeTestCases[i];
          const execLang = language || challenge.language;
          const result = execLang === "python"
            ? await executePythonCode(code || "", tc.input)
            : execLang === "c"
              ? await executeCCode(code || "", tc.input)
              : (execLang === "javascript" || execLang === "js")
                ? await executeJavaScriptCode(code || "", tc.input)
                : await executeJavaCode(code || "", tc.input);

          const normalize = (s: string) => (s || "").replace(/\r\n/g, "\n").split("\n").map(l => l.trimEnd()).join("\n").trim();
          const runOut = normalize(result.stdout);
          const expOut = normalize(tc.expectedOutput);
          const casePassed = runOut === expOut && result.code === 0;

          combinedStdout += `Test Case ${i + 1}:\nInput: ${tc.input || "(none)"}\nOutput: ${result.stdout || "(none)"}`;
          if (result.stderr) combinedStdout += `\nError: ${result.stderr}`;
          combinedStdout += `\n\n`;

          testResults.push({
            input: tc.input,
            expectedOutput: tc.expectedOutput,
            actualOutput: result.stdout,
            passed: casePassed,
            stderr: result.stderr,
            isHidden: (tc as any).isHidden ?? false,
          });

          if (!casePassed) allPassed = false;
        }
        isCodeCorrect = allPassed;
      }

      if (!isClientRunner) {
        stdout = activeTestCases.length > 0 ? combinedStdout.trim() : "";
      }

      // Skip AI evaluation for Run-only, Infosys bypass, or optional concept checks — rely purely on test execution
      if (action === "run" || isInfosysBypass || skipConceptChecks) {
        if (!isClientRunner) {
          finalCorrectness = activeTestCases.length > 0 ? (isCodeCorrect ? 10 : 0) : 10;
        }
        explanationScore = skipConceptChecks ? 0 : 10;
        finalFeedback = isCodeCorrect
          ? "✅ All test cases passed!"
          : "❌ Some test cases failed. Check your output against the expected values.";
        strengths = "";
        improvements = "";
        skillsImproved = [];
        model = skipConceptChecks ? "optional-concepts" : "none";
        passed = isClientRunner ? isCodeCorrect : finalCorrectness >= 7;
      } else if (!process.env.GEMINI_API_KEY) {
        // Fallback when AI evaluation key is not configured on this host
        if (!isReact) {
          finalCorrectness = activeTestCases.length > 0 ? (isCodeCorrect ? 10 : 0) : 10;
        }
        const trimmedExplanation = explanation.trim();
        const hasValidExplanation =
          !hasExplanationQuestions ||
          (trimmedExplanation.length >= 15 &&
            trimmedExplanation !== "No explanation provided." &&
            !trimmedExplanation.includes("A: No answer provided"));
        explanationScore = hasValidExplanation ? 8 : 4;
        investigationScore = 8;
        finalFeedback = isCodeCorrect
          ? hasValidExplanation
            ? "✅ All test cases passed!"
            : "⚠️ Please answer the Concept Check questions before submitting."
          : "❌ Some test cases failed. Check your output against the expected values.";
        strengths = isCodeCorrect ? "Solution passes all automated test cases." : "";
        improvements = !isCodeCorrect ? "Review failed test cases and edge conditions." : "";
        skillsImproved = getSkillsForChallenge(challenge);
        model = "deterministic";
        passed = finalCorrectness >= 7 && explanationScore >= 7;
      } else {
        // Call AI to evaluate explanation ONLY
        const evaluationResult = await evaluateSubmission(
          challenge,
          code || "",
          explanation,
          { usedAiAssist, aiPrompts: aiAssistPrompts ?? 0 }
        );

        explanationScore = hasExplanationQuestions ? evaluationResult.explanationScore : 10;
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
            investigationScore: 0,
            strengths: evaluationResult.strengths,
            improvements: evaluationResult.improvements,
            skillsImproved: evaluationResult.skillsImproved,
            stdout: combinedStdout.trim(),
            testResults,
            model: evaluationResult.model,
            isRunOnly: action === "run",
          });
        }

        if (!isReact) {
          finalCorrectness = activeTestCases.length > 0 ? (isCodeCorrect ? 10 : 0) : evaluationResult.correctness;
        }
        investigationScore = evaluationResult.investigationScore ?? (usedAiAssist ? 8 : 10);

        if (evaluationResult.isCheating) {
          finalCorrectness = 0;
          finalFeedback = "⚠️ CHEAT DETECTED: You cannot hardcode the test case outputs. Please implement the actual logic.";
        }

        passed = finalCorrectness >= 7 && explanationScore >= 7;
      }

    }

    // --- RUN ACTION (No saving to DB) ---
    if (action === "run") {
      return NextResponse.json({
        passed,
        feedback: finalFeedback,
        correctness: finalCorrectness,
        explanation: explanationScore,
        investigationScore,
        strengths,
        improvements,
        skillsImproved,
        stdout,
        testResults,
        model,
        isRunOnly: true,
      });
    }

    // --- SUBMIT ACTION (Gatekeeper check) ---
    if (action === "submit" || action === "submit_cached") {
      if (!passed) {
        return NextResponse.json({
          passed: false,
          rejected: true,
          feedback: !skipConceptChecks && explanationScore < 7 && explanation !== "Infosys track bypass"
            ? "⚠️ SUBMISSION REJECTED: Your explanation score is too low. You need at least a 7/10 to pass. Please improve your answers!"
            : "⚠️ SUBMISSION REJECTED: Your code failed the test cases. Please fix the bugs before submitting.",
          correctness: finalCorrectness,
          explanation: explanationScore,
          strengths,
          improvements,
          skillsImproved,
          stdout,
          testResults,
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
        explanation: explanation || "Concept checks skipped (optional mode)",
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
        debugging: investigationScore,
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
      investigationScore,
      strengths,
      improvements,
      skillsImproved,
      stdout,
      testResults,
      model,
      conceptChecksSkipped: Boolean(skipConceptChecks),
    });
  } catch (error) {
    console.error("Submission evaluation error:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
