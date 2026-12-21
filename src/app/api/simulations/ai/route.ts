import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

export async function POST(req: NextRequest) {
  try {
    const {
      prompt,
      mode = "learning",
      simulationTitle,
      companyStyle,
      activeTask,
      activeFile,
      codeSnippet,
      history = []
    } = await req.json();

    if (!prompt) {
      return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      // Graceful fallback if API key is not configured
      return NextResponse.json({
        response: `[AI Assistant - ${mode.toUpperCase()} MODE]\n\nRegarding "${prompt}":\nTo implement this effectively, check the boundary conditions in your active file \`${activeFile || "code"}\`. Ensure error handling handles unexpected null/undefined inputs and adheres to the company's p99 latency SLA requirements.`,
        mode
      });
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({
      model: "gemini-flash-lite-latest",
      generationConfig: {
        temperature: 0.2,
      }
    });

    // Enforce prompt modes and assessment boundaries
    let modeGuidance = "";
    if (mode === "learning") {
      modeGuidance = `
You are in LEARNING MODE:
- Explain computer science concepts, distributed systems patterns, data structures, and algorithmic principles.
- Answer technical questions and explain error messages thoroughly.
- DO NOT generate full project solutions or complete code files.
- Encourage deep conceptual understanding.
      `;
    } else if (mode === "hint") {
      modeGuidance = `
You are in HINT MODE:
- Provide progressive, incremental hints without revealing the full solution code.
- Guide the candidate's thinking toward finding edge cases, off-by-one errors, or design flaws themselves.
- Never paste the final implementation block.
- Keep hints concise, targeted, and thought-provoking.
      `;
    } else if (mode === "development") {
      modeGuidance = `
You are in DEVELOPMENT MODE:
- Act as a senior tech lead / pair programmer at ${companyStyle || "a tier-1 tech company"}.
- Suggest small, scoped code snippets (under 15 lines), explain architectural trade-offs, and recommend patterns.
- Always explain WHY a certain pattern (e.g. LRU eviction, token bucket, mutex) is preferred over alternatives.
- Do NOT rewrite entire files for the candidate.
      `;
    } else if (mode === "review") {
      modeGuidance = `
You are in REVIEW MODE:
- Perform a rigorous code review of the candidate's code.
- Critique time/space complexity, thread safety, memory leak risks, edge cases, and maintainability.
- Provide constructive bullet points on strengths, security risks, and optimization opportunities.
      `;
    }

    const systemPrompt = `
You are the integrated AI Engineering Assistant inside a realistic technical interview simulation platform for leading product companies like ${companyStyle || "Google, Amazon, Stripe"}.
Assessment: "${simulationTitle || "Technical Simulation"}"
Active Task: "${activeTask || "Current Milestone"}"
Active File: "${activeFile || "Not specified"}"

${modeGuidance}

Candidate's current code context:
\`\`\`typescript
${codeSnippet ? codeSnippet.slice(0, 3000) : "// No code provided"}
\`\`\`

Candidate's Question:
"${prompt}"

Maintain a professional, engineering-focused tone (like a Staff Engineer at AWS/Google). Format responses with clean markdown.
    `.trim();

    const result = await model.generateContent(systemPrompt);
    const responseText = result.response.text();

    return NextResponse.json({
      response: responseText,
      mode,
    });
  } catch (error: any) {
    console.error("Simulation AI route error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to generate AI response" },
      { status: 500 }
    );
  }
}
