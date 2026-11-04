import { GoogleGenerativeAI } from "@google/generative-ai";
import { Challenge } from "@prisma/client";

export type GradingResult = {
  correctness: number;      // 0-10
  explanationScore: number; // 0-10
  investigationScore?: number; // 0-10
  investigationNotes?: string;
  isCheating: boolean;
  feedback: string;
  strengths: string;
  improvements: string;
  skillsImproved: string[]; // e.g. ["debugging", "frontend"]
  isError?: boolean;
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
  options?: { usedAiAssist?: boolean; aiPrompts?: number; aiHistory?: any[] }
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
    model: "gemini-flash-lite-latest",
    generationConfig: { 
      responseMimeType: "application/json",
      temperature: 0,
    },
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


  const prompt = `
You are a senior software engineer acting as a learning coach, evaluating an evidence-based practice submission.
Your goal is to help the engineer improve — be constructive and specific.

Return ONLY a valid JSON object matching this schema:
{
  "correctness": number (0-10),
  "explanationScore": number (0-10),
  "investigationScore": number (0-10),
  "investigationNotes": "string (1-2 sentences evaluating the quality and discipline of their investigation and AI usage)",
  "isCheating": boolean,
  "feedback": "string (3-4 sentences. Mention key observations on their code and technical reasoning.)",
  "strengths": "string (1 specific thing they did well)",
  "improvements": "string (1 specific thing to focus on next time)",
  "skillsImproved": ["array", "of", "skill", "keys"]
}

Valid skill keys: debugging, frontend, backend, security, devops, communication, architecture

Challenge Title: ${challenge.title}
Challenge Type: ${challengeType}
Challenge Description: ${challenge.description}
Expected Behavior: ${challenge.expectedBehavior}
${options?.usedAiAssist ? `\nCandidate AI Investigation Activity: Used AI Investigation with ${options.aiPrompts ?? 0} prompts. Evaluate whether they asked thoughtful, analytical questions and verified the output, or simply copy-pasted without understanding.\n` : "\nCandidate did not use AI Investigation.\n"}

${isCodeChallenge ? `User's Code:\n\`\`\`\n${formattedCode}\n\`\`\`` : ""}

User's Submission & Technical Reasoning Evidence:
${formattedExplanation}

Evaluation rubric:
- isCheating: true ONLY if the User's Code simply hardcodes the expected output strings instead of implementing the required logic. Otherwise false.
- Correctness (0-10): Grade code correctness, adherence to props, and test passing evidence.
- ExplanationScore (0-10): Grade the technical reasoning and Concept Check responses.
- InvestigationScore (0-10): Grade the investigation quality. If AI was used, reward analytical questions, inspecting diffs, and understanding edge cases; penalize blind copy-pasting. If AI was not needed and code is clean, award 8-10.
- skillsImproved: List which skills from ${JSON.stringify(defaultSkills)} this submission demonstrates.

Output ONLY the JSON object.
`;

  try {
    const result = await model.generateContent(prompt);
    const text = result.response.text();
    const parsed = JSON.parse(text) as GradingResult;

    return {
      ...parsed,
      investigationScore: typeof parsed.investigationScore === "number" ? parsed.investigationScore : 8,
      skillsImproved: parsed.skillsImproved?.length ? parsed.skillsImproved : defaultSkills,
      model: "Gemini 2.5 Flash",
    };
  } catch (error: any) {
    console.error("Gemini Evaluation Error:", error);
    
    const isRateLimit = error?.status === 429 || 
                        (error?.message && (error.message.includes("429") || error.message.includes("Quota exceeded") || error.message.includes("Too Many Requests")));
    const isOverloaded = error?.status === 503 || 
                         (error?.message && error.message.includes("503"));
    
    let feedbackStr = "⚠️ AI evaluation encountered an error. Please try again in a moment.";
    if (isRateLimit) feedbackStr = "⚠️ AI Rate Limit Exceeded. You have made too many requests in a short time. Please wait a minute and try again.";
    if (isOverloaded) feedbackStr = "⚠️ AI Server is currently overloaded (503). Spikes in demand are temporary. Please try again in a few seconds.";

    return {
      correctness: 0,
      explanationScore: 0,
      isCheating: false,
      feedback: feedbackStr,
      strengths: "None (Error)",
      improvements: "Try again later.",
      skillsImproved: defaultSkills,
      model: "Error",
      isError: true,
    };
  }
}
