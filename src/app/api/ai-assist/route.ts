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

    const { message, challengeTitle, challengeDescription, currentCode, conversationHistory } =
      await req.json();

    if (!message) {
      return NextResponse.json({ message: "Missing message" }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ message: "AI not configured" }, { status: 500 });
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    // Build context-aware system prompt
    const systemContext = `You are a senior software engineer helping a colleague learn. 
You are a learning partner, NOT an answer machine.

Current challenge: ${challengeTitle || "Unknown"}
Challenge context: ${challengeDescription || ""}
${currentCode ? `\nTheir current code:\n\`\`\`\n${currentCode}\n\`\`\`` : ""}

Guidelines:
- Ask guiding questions rather than giving direct answers when possible
- Explain concepts using first principles
- Encourage the engineer to reason through the problem
- Celebrate good thinking, not just correct answers
- Keep responses concise (3-5 sentences max unless code is needed)
- Never just paste the solution — help them arrive at it`;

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
