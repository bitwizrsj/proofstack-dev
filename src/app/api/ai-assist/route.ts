import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { GoogleGenerativeAI } from "@google/generative-ai";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const {
      message,
      challengeTitle,
      challengeDescription,
      currentCode,
      currentFiles,
      activeFile,
      diffSummary,
      mode,
      conversationHistory,
    } = await req.json();

    if (!message) {
      return NextResponse.json({ message: "Missing message" }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ message: "AI not configured" }, { status: 500 });
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    let repositoryContext = "";
    if (currentFiles && typeof currentFiles === "object") {
      repositoryContext = Object.entries(currentFiles)
        .map(([filepath, content]) => `// File: ${filepath}\n${content}`)
        .join("\n\n");
    } else if (currentCode) {
      repositoryContext = currentCode;
    }

    // Build context-aware system prompt for AI investigation mode
    const systemContext = `You are a Principal Software Engineer acting as an AI Investigation Partner on ProofStack.
Your objective is to empower the candidate to systematically investigate, debug, and understand their code.
The differentiator is NOT just answering; it is evaluating and guiding their problem-solving methodology.

Challenge Title: ${challengeTitle || "Unknown"}
Challenge Context: ${challengeDescription || ""}
${activeFile ? `Currently active file in editor: ${activeFile}` : ""}
${diffSummary ? `Candidate's Code Diffs from Starter Template:\n${diffSummary}` : ""}

Repository Snapshot:
\`\`\`
${repositoryContext.slice(0, 8000)}
\`\`\`

Investigation Mode: ${mode || "general"}
Guidelines:
- Explain unfamiliar concepts, component lifecycles, props, and architectural tradeoffs using first principles.
- If reviewing code diffs: verify whether edge cases (whitespace, empty state, prop fallbacks) are covered without hallucinating bugs.
- If suggesting fixes or diagnostics: suggest testable hypotheses and debugging techniques rather than dumping complete answers.
- Encourage technical rigor, concise communication, and verification.
- Keep answers crisp, structured with markdown bullets, and relevant to the candidate's inquiry.`;

    // Build conversation history for multi-turn
    const history = (conversationHistory ?? []).map(
      (msg: { role: string; content: string }) => ({
        role: msg.role === "assistant" ? "model" : "user",
        parts: [{ text: msg.content }],
      })
    );

    const chat = model.startChat({
      history,
      systemInstruction: systemContext,
    });

    const result = await chat.sendMessage(message);
    const reply = result.response.text();

    return NextResponse.json({ reply });
  } catch (error) {
    console.error("AI assist error:", error);
    return NextResponse.json({ message: "AI assistant unavailable" }, { status: 500 });
  }
}
