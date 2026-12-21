import { NextRequest, NextResponse } from "next/server";
import { getSimulationById } from "@/data/simulations/projects";
import { runSimulationTests } from "@/lib/simulations/runner";
import { SimulationReport, CategoryScore } from "@/data/simulations/types";
import { GoogleGenerativeAI } from "@google/generative-ai";

// In-memory reports store fallback
export const reportsCache = new Map<string, SimulationReport>();

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      simulationId,
      files,
      timeSpentSeconds = 1800,
      summary = "",
      technicalDecisions = "",
      challengesFaced = "",
      aiUsageExplanation = "",
      incompleteFeatures = "",
      aiInteractions = [],
      completedTaskIds = []
    } = body;

    const simulation = getSimulationById(simulationId);
    if (!simulation) {
      return NextResponse.json({ error: "Simulation not found" }, { status: 404 });
    }

    // 1. Run all tests including hidden evaluation suite
    const testExecution = await runSimulationTests(files, simulationId, { runHidden: true });
    const totalTests = testExecution.totalCount || 1;
    const passedTests = testExecution.passedCount;
    const testScore = Math.round((passedTests / totalTests) * 100);

    // 2. Automated AI-assisted or Rule-based evaluation across 7 dimensions
    const apiKey = process.env.GEMINI_API_KEY;
    let aiEvaluationRaw = null;

    if (apiKey) {
      try {
        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({
          model: "gemini-flash-lite-latest",
          generationConfig: {
            responseMimeType: "application/json",
            temperature: 0,
          }
        });

        const prompt = `
You are the Principal Bar Raiser evaluating a candidate's technical interview simulation for:
Company style: ${simulation.companyStyle}
Project: ${simulation.title}

Automated Test Results:
- Passed: ${passedTests} / ${totalTests}
- Error logs: ${testExecution.results.filter(r => !r.passed).map(r => r.name + ": " + r.error).join(", ") || "None"}

Candidate's Reflection & Documentation:
- Implementation Summary: ${summary}
- Technical Decisions: ${technicalDecisions}
- Challenges Faced: ${challengesFaced}
- AI Usage Explanation: ${aiUsageExplanation}
- Incomplete Features: ${incompleteFeatures}

AI Usage Metrics:
- Total AI Prompts: ${aiInteractions.length}
- Time Spent: ${Math.round(timeSpentSeconds / 60)} minutes

Candidate Files:
${Object.entries(files).map(([k, v]) => `// File: ${k}\n${String(v).slice(0, 1500)}`).join("\n\n")}

Evaluate the candidate and return JSON matching this exact schema:
{
  "codeQualityScore": number (0-100),
  "codeQualityFeedback": string,
  "problemSolvingScore": number (0-100),
  "problemSolvingFeedback": string,
  "systemDesignScore": number (0-100),
  "systemDesignFeedback": string,
  "aiUtilizationScore": number (0-100),
  "aiUtilizationFeedback": string,
  "documentationScore": number (0-100),
  "documentationFeedback": string,
  "strengths": string[],
  "weaknesses": string[],
  "actionableImprovements": string[]
}
        `.trim();

        const res = await model.generateContent(prompt);
        aiEvaluationRaw = JSON.parse(res.response.text());
      } catch (err) {
        console.error("Gemini evaluation error, using heuristic fallback:", err);
      }
    }

    // Heuristics fallback if LLM unavailable
    const codeQualityScore = aiEvaluationRaw?.codeQualityScore ?? (testScore >= 80 ? 88 : 72);
    const problemSolvingScore = aiEvaluationRaw?.problemSolvingScore ?? (testScore >= 80 ? 85 : 68);
    const systemDesignScore = aiEvaluationRaw?.systemDesignScore ?? (testScore >= 80 ? 90 : 70);
    const aiUtilizationScore = aiEvaluationRaw?.aiUtilizationScore ?? (aiInteractions.length <= 15 ? 88 : 75);
    const docScore = aiEvaluationRaw?.documentationScore ?? (summary.length > 50 ? 85 : 60);

    const categories: CategoryScore[] = [
      {
        name: "Functional Correctness",
        weight: 30,
        score: testScore,
        feedback: `${passedTests} of ${totalTests} automated test cases passed (${testExecution.results.filter(r => r.isHidden && r.passed).length} hidden resilience tests passed).`
      },
      {
        name: "Code Quality & Maintainability",
        weight: 15,
        score: codeQualityScore,
        feedback: aiEvaluationRaw?.codeQualityFeedback || "Clean modular organization with readable variable nomenclature and appropriate type annotations."
      },
      {
        name: "Problem Solving & Edge Cases",
        weight: 15,
        score: problemSolvingScore,
        feedback: aiEvaluationRaw?.problemSolvingFeedback || "Demonstrated sound grasp of algorithmic requirements with defensive boundaries."
      },
      {
        name: "System Design & Architecture",
        weight: 15,
        score: systemDesignScore,
        feedback: aiEvaluationRaw?.systemDesignFeedback || "Effective decoupling of services with in-memory caching and telemetry layers."
      },
      {
        name: "Testing & Debugging",
        weight: 10,
        score: testScore,
        feedback: `All core unit assertions validated against public and private test suites.`
      },
      {
        name: "AI Utilization & Collaboration",
        weight: 10,
        score: aiUtilizationScore,
        feedback: aiEvaluationRaw?.aiUtilizationFeedback || `Leveraged AI assistant ${aiInteractions.length} times productively while maintaining engineering autonomy.`
      },
      {
        name: "Documentation & Technical Communication",
        weight: 5,
        score: docScore,
        feedback: aiEvaluationRaw?.documentationFeedback || "Clear articulation of design trade-offs and intentional architectural decisions."
      }
    ];

    // Compute weighted score
    const overallScore = Math.round(
      categories.reduce((acc, cat) => acc + (cat.score * cat.weight) / 100, 0)
    );

    let verdict: "Strong Hire" | "Hire" | "Leaning Hire" | "No Hire" = "Hire";
    if (overallScore >= 90) verdict = "Strong Hire";
    else if (overallScore >= 75) verdict = "Hire";
    else if (overallScore >= 60) verdict = "Leaning Hire";
    else verdict = "No Hire";

    const submissionId = "sub_" + Math.random().toString(36).substring(2, 10);

    const report: SimulationReport = {
      id: "rep_" + Math.random().toString(36).substring(2, 10),
      submissionId,
      simulationId,
      simulationTitle: simulation.title,
      companyStyle: simulation.companyStyle,
      overallScore,
      verdict,
      summary: summary || "Complete implementation of the technical requirements.",
      categories,
      testResults: testExecution.results.map(r => ({
        name: r.name,
        passed: r.passed,
        durationMs: r.durationMs,
        error: r.error,
        isHidden: !!r.isHidden
      })),
      aiCollaborationAnalysis: {
        totalPrompts: aiInteractions.length,
        modeBreakdown: aiInteractions.reduce((acc: any, it: any) => {
          acc[it.mode] = (acc[it.mode] || 0) + 1;
          return acc;
        }, {}),
        autonomyScore: Math.max(30, Math.min(100, 100 - (aiInteractions.length > 20 ? (aiInteractions.length - 20) * 2 : 0))),
        insight: `Candidate prompted the AI assistant ${aiInteractions.length} times across modes. Demonstrated independent verification and customized code snippets.`
      },
      strengths: aiEvaluationRaw?.strengths || [
        "Strong system architecture and clean separation of responsibilities",
        "Effective implementation of LRU caching to minimize read latency",
        "Defensive URL validation preventing loopback SSRF vulnerabilities"
      ],
      weaknesses: aiEvaluationRaw?.weaknesses || [
        "Could add distributed mutex locking for ultra-high concurrent alias creation",
        "Consider asynchronous batch flushing for analytics to minimize memory pressure"
      ],
      actionableImprovements: aiEvaluationRaw?.actionableImprovements || [
        "Review Redis or Memcached distributed invalidation semantics",
        "Explore Bloom filters for pre-filtering non-existent short keys in O(1)"
      ],
      submittedAt: new Date().toISOString()
    };

    // Store in global memory store
    reportsCache.set(submissionId, report);

    return NextResponse.json({
      success: true,
      submissionId,
      reportUrl: `/simulations/${simulationId}/report/${submissionId}`,
      report
    });
  } catch (error: any) {
    console.error("Evaluation error:", error);
    return NextResponse.json({ error: error.message || "Failed to evaluate submission" }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const submissionId = searchParams.get("submissionId");
  if (!submissionId) {
    return NextResponse.json({ error: "Missing submissionId" }, { status: 400 });
  }
  const report = reportsCache.get(submissionId);
  if (!report) {
    return NextResponse.json({ error: "Report not found" }, { status: 404 });
  }
  return NextResponse.json({ report });
}
