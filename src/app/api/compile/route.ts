import { NextResponse } from "next/server";
import {
  executeJavaCode,
  executeJavaScriptCode,
  executePythonCode,
  executeCCode,
} from "@/lib/piston";

const MAX_CODE_LENGTH = 100_000;

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const language = String(body?.language || "java").toLowerCase();
    const code = typeof body?.code === "string" ? body.code : "";
    const stdin = typeof body?.stdin === "string" ? body.stdin : "";

    if (!code.trim()) {
      return NextResponse.json(
        { message: "Please provide source code to compile and run." },
        { status: 400 }
      );
    }

    if (code.length > MAX_CODE_LENGTH) {
      return NextResponse.json(
        { message: "Source code exceeds maximum allowed size (100KB)." },
        { status: 400 }
      );
    }

    const startedAt = Date.now();
    const result =
      language === "python"
        ? await executePythonCode(code, stdin)
        : language === "c"
          ? await executeCCode(code, stdin)
          : language === "javascript" || language === "js"
            ? await executeJavaScriptCode(code, stdin)
            : await executeJavaCode(code, stdin);

    const durationMs = Date.now() - startedAt;

    return NextResponse.json({
      stdout: result.stdout,
      stderr: result.stderr,
      exitCode: result.code,
      success: result.code === 0,
      durationMs,
    });
  } catch (error) {
    console.error("Compile API error:", error);
    return NextResponse.json(
      { message: "Failed to compile and execute program." },
      { status: 500 }
    );
  }
}

