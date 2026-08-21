import { GoogleGenerativeAI } from "@google/generative-ai";
import { Challenge } from "@prisma/client";

export type GradingResult = {
  correctness: number;      // 0-10
  explanationScore: number; // 0-10
  feedback: string;
  strengths: string;
  improvements: string;
  skillsImproved: string[]; // e.g. ["debugging", "frontend"]
};

// Map challenge categories/types to skill keys for score routing
export function getSkillsForChallenge(challenge: Challenge): string[] {
  const type = challenge.challengeType || "debug_fix";
  const cat = challenge.category;

  // Parse skillTags if set on the challenge
  try {
    const tags = JSON.parse(challenge.skillTags || "[]") as string[];
    if (tags.length > 0) return tags;
  } catch {}

  // Fallback mapping
  const categoryMap: Record<string, string[]> = {
    frontend: ["debugging", "frontend"],
    backend: ["debugging", "backend"],
    ai_ml: ["debugging", "backend"],
    cybersecurity: ["security"],
    devops: ["devops"],
    production_incident: ["debugging", "communication"],
    game_dev: ["debugging", "frontend"],
  };

  const typeMap: Record<string, string[]> = {
    root_cause: ["debugging"],
    code_review: ["security", "communication"],
    explain_code: ["frontend", "backend"],
    communication: ["communication"],
    architecture: ["architecture"],
    ai_collab: ["debugging"],
    debug_fix: ["debugging"],
  };

  return [...new Set([...(categoryMap[cat] ?? ["debugging"]), ...(typeMap[type] ?? [])])];
}

export async function evaluateSubmission(
  challenge: Challenge,
  code: string,
  explanation: string,
  options?: { usedAiAssist?: boolean; aiPrompts?: number }
): Promise<GradingResult & { model: string }> {
  const provider = process.env.AI_PROVIDER || "gemini";

  if (provider === "gemini") {
    return evaluateWithGemini(challenge, code, explanation, options);
  } else {
    throw new Error(`Unsupported AI_PROVIDER: ${provider}`);
  }
}

async function evaluateWithGemini(
  challenge: Challenge,
  code: string,
  explanation: string,
  options?: { usedAiAssist?: boolean; aiPrompts?: number }
): Promise<GradingResult & { model: string }> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not defined in environment variables.");
  }

  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
    generationConfig: { responseMimeType: "application/json" },
  });

  const challengeType = challenge.challengeType || "debug_fix";
  const isCodeChallenge = ["debug_fix", "ai_collab", "testing"].includes(challengeType);
  const defaultSkills = getSkillsForChallenge(challenge);

  // Format code if it is a JSON map of multiple files
  let formattedCode = code;
  try {
    if (code.trim().startsWith("{")) {
      const files = JSON.parse(code);
      formattedCode = Object.entries(files)
        .map(([path, content]) => `// File: ${path}\n${content}`)
        .join("\n\n");
    }
  } catch {}

  // Format explanation if it is a JSON object of rich fields
  let formattedExplanation = explanation;
  try {
    if (explanation.trim().startsWith("{")) {
      const parsed = JSON.parse(explanation);
      formattedExplanation = `
[Root Cause]
${parsed.rootCause || "Not specified."}

[Evidence]
${parsed.evidence || "Not specified."}

[Your Fix]
${parsed.fix || "Not specified."}

[Future Prevention]
${parsed.prevention || "Not specified."}
      `.trim();
    }
  } catch {}

  // Adapt the evaluation rubric based on challenge type
  const rubricNote = isCodeChallenge
    ? "Correctness (0-10): Does the code fix the bug correctly and robustly? Score 7+ means pass."
    : "Correctness (0-10): For non-code challenges, score the accuracy and depth of the written analysis. Score 7+ means pass.";

  const prompt = `
You are a senior software engineer acting as a learning coach, evaluating a practice submission.
Your goal is to help the engineer improve — be constructive and specific.

Return ONLY a valid JSON object matching this schema:
{
  "correctness": number (0-10),
  "explanationScore": number (0-10),
  "feedback": "string (2-3 sentences of actionable coaching)",
  "strengths": "string (1 specific thing they did well)",
  "improvements": "string (1 specific thing to focus on next time)",
  "skillsImproved": ["array", "of", "skill", "keys"]
}

Valid skill keys: debugging, frontend, backend, security, devops, communication, architecture

Challenge Title: ${challenge.title}
Challenge Type: ${challengeType}
Challenge Description: ${challenge.description}
Expected Behavior: ${challenge.expectedBehavior}
${options?.usedAiAssist ? `\nNote: The engineer used an AI assistant (${options.aiPrompts ?? 0} prompts). This is encouraged — evaluate whether they verified and improved the AI output.\n` : ""}

${isCodeChallenge ? `User's Code:\n\`\`\`\n${formattedCode}\n\`\`\`` : ""}

User's Rich Explanation / Analysis:
${formattedExplanation}

Evaluation rubric:
- ${rubricNote}
- ExplanationScore (0-10): Did they correctly identify root cause, provide evidence, formulate a fix, and plan prevention?
- skillsImproved: List which skills from ${JSON.stringify(defaultSkills)} this submission demonstrates.

Output ONLY the JSON object.
`;

  try {
    const result = await model.generateContent(prompt);
    const text = result.response.text();
    const parsed = JSON.parse(text) as GradingResult;

    return {
      ...parsed,
      skillsImproved: parsed.skillsImproved?.length ? parsed.skillsImproved : defaultSkills,
      model: "Gemini 2.5 Flash",
    };
  } catch (error) {
    console.error("Gemini Evaluation Error:", error);
    return {
      correctness: 5,
      explanationScore: 5,
      feedback: "AI evaluation encountered an error. Your submission has been saved.",
      strengths: "Submission recorded.",
      improvements: "Please try again if you'd like detailed feedback.",
      skillsImproved: defaultSkills,
      model: "Error",
    };
  }
}
