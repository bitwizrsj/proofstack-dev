import { spawn } from "child_process";
import * as fs from "fs/promises";
import * as path from "path";
import * as os from "os";

export interface PistonResult {
  stdout: string;
  stderr: string;
  code: number;
}

// ─────────────────────────────────────────────────────────────────────────────
// Execution Strategy:
//   - If JUDGE0_API_KEY is set → use Judge0 CE (production, public users)
//   - Otherwise              → run locally via javac/java (dev only)
// ─────────────────────────────────────────────────────────────────────────────

const JUDGE0_URL = "https://judge0-ce.p.rapidapi.com/submissions";
const JUDGE0_API_KEY = process.env.JUDGE0_API_KEY || "";
const JUDGE0_HOST = "judge0-ce.p.rapidapi.com";
const TIMEOUT_MS = 10_000;

// ─── Judge0 (production) ─────────────────────────────────────────────────────

async function publicPistonMultiExecute(
  language: string,
  version: string,
  files: { name: string; content: string }[],
  stdin: string
): Promise<PistonResult> {
  const res = await fetch("https://emkc.org/api/v2/piston/execute", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      language,
      version,
      files,
      stdin: stdin || "",
    }),
  });

  if (!res.ok) throw new Error(`Piston API error: ${res.status} ${res.statusText}`);

  const data = await res.json();
  const stdout = data.run?.stdout ?? "";
  const stderr = data.run?.stderr ?? data.compile?.stderr ?? "";
  const codeExit = data.run?.code ?? (stderr ? 1 : 0);
  return { stdout, stderr, code: codeExit };
}

async function publicPistonExecute(
  language: string,
  version: string,
  filename: string,
  code: string,
  stdin: string
): Promise<PistonResult> {
  return publicPistonMultiExecute(language, version, [{ name: filename, content: code }], stdin);
}

async function judge0Execute(
  sourceCode: string,
  languageId: number,
  stdin: string
): Promise<PistonResult> {
  const res = await fetch(`${JUDGE0_URL}?base64_encoded=false&wait=true`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-RapidAPI-Key": JUDGE0_API_KEY,
      "X-RapidAPI-Host": JUDGE0_HOST,
    },
    body: JSON.stringify({ source_code: sourceCode, language_id: languageId, stdin: stdin || "" }),
  });

  if (!res.ok) throw new Error(`Judge0 API error: ${res.status} ${res.statusText}`);

  const data = await res.json();
  // status 3=Accepted, 4=Wrong Answer → exit 0; everything else → exit 1
  const code = (data.status?.id === 3 || data.status?.id === 4) ? 0 : 1;
  return {
    stdout: data.stdout ?? "",
    stderr: data.stderr ?? data.compile_output ?? "",
    code,
  };
}

// ─── Local execution (dev only) ──────────────────────────────────────────────

function runProcess(cmd: string, args: string[], cwd: string, stdin: string): Promise<PistonResult> {
  return new Promise((resolve) => {
    const isWin = process.platform === "win32";
    const child = spawn(cmd, args, { cwd, shell: isWin, windowsHide: true });
    let stdout = "", stderr = "", timedOut = false;

    const timer = setTimeout(() => {
      timedOut = true;
      child.kill("SIGKILL");
    }, TIMEOUT_MS);

    child.stdout.on("data", (d: Buffer) => { stdout += d.toString(); });
    child.stderr.on("data", (d: Buffer) => { stderr += d.toString(); });

    const inputData = stdin ? (stdin.endsWith("\n") ? stdin : stdin + "\n") : "";
    if (inputData) {
      child.stdin.write(inputData, "utf8", () => child.stdin.end());
    } else {
      child.stdin.end();
    }

    child.on("close", (code) => {
      clearTimeout(timer);
      resolve(timedOut
        ? { stdout, stderr: "Time Limit Exceeded (10s)", code: 1 }
        : { stdout, stderr, code: code ?? 0 });
    });

    child.on("error", (err) => {
      clearTimeout(timer);
      const msg = (err as any).code === "ENOENT"
        ? `'${cmd}' not found in PATH. Install Java/Python/GCC and ensure it is on PATH.`
        : err.message;
      resolve({ stdout: "", stderr: msg, code: -1 });
    });
  });
}

function parseJavaFiles(code: string): { files: { name: string; content: string }[]; mainClass: string } {
  const files: { name: string; content: string }[] = [];
  let mainClass = "Main";

  try {
    const parsed = JSON.parse(code);
    if (typeof parsed === "object" && parsed !== null) {
      for (const [key, val] of Object.entries(parsed)) {
        if (key.endsWith(".java")) {
          const cleanName = key.replace(/^\/+/, "");
          const content = typeof val === "string" ? val : (val as any)?.code || "";
          files.push({ name: cleanName, content });
          if (content.includes("public static void main")) {
            const match = content.match(/public\s+class\s+(\w+)/);
            if (match) mainClass = match[1];
          }
        }
      }
    }
  } catch {}

  if (files.length === 0) {
    const classMatch = code.match(/public\s+class\s+(\w+)/);
    mainClass = classMatch ? classMatch[1] : "Main";
    files.push({ name: `${mainClass}.java`, content: code });
  }

  return { files, mainClass };
}

async function localJava(code: string, stdin: string): Promise<PistonResult> {
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), "ps-java-"));
  try {
    const { files, mainClass } = parseJavaFiles(code);
    const fileArgs: string[] = [];

    for (const f of files) {
      const srcFile = path.join(tmpDir, f.name);
      await fs.mkdir(path.dirname(srcFile), { recursive: true });
      await fs.writeFile(srcFile, f.content, "utf8");
      fileArgs.push(f.name);
    }

    const compile = await runProcess("javac", fileArgs, tmpDir, "");
    if (compile.code !== 0) return { stdout: "", stderr: compile.stderr, code: 1 };
    return runProcess("java", ["-cp", tmpDir, mainClass], tmpDir, stdin);
  } finally {
    fs.rm(tmpDir, { recursive: true, force: true }).catch(() => {});
  }
}

async function localPython(code: string, stdin: string): Promise<PistonResult> {
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), "ps-py-"));
  try {
    const srcFile = path.join(tmpDir, "main.py");
    await fs.writeFile(srcFile, code, "utf8");
    const cmd = process.platform === "win32" ? "python" : "python3";
    return runProcess(cmd, [srcFile], tmpDir, stdin);
  } finally {
    fs.rm(tmpDir, { recursive: true, force: true }).catch(() => {});
  }
}

async function localC(code: string, stdin: string): Promise<PistonResult> {
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), "ps-c-"));
  try {
    const srcFile = path.join(tmpDir, "main.c");
    const outFile = path.join(tmpDir, process.platform === "win32" ? "main.exe" : "main");
    await fs.writeFile(srcFile, code, "utf8");
    const compile = await runProcess("gcc", [srcFile, "-o", outFile, "-lm"], tmpDir, "");
    if (compile.code !== 0) return { stdout: "", stderr: compile.stderr, code: 1 };
    return runProcess(outFile, [], tmpDir, stdin);
  } finally {
    fs.rm(tmpDir, { recursive: true, force: true }).catch(() => {});
  }
}

// ─── Public API (called from submissions route) ───────────────────────────────

export async function executeJavaCode(code: string, stdin: string = ""): Promise<PistonResult> {
  try {
    const localRes = await localJava(code, stdin);
    if (localRes.code !== -1) {
      return localRes;
    }
    const { files, mainClass } = parseJavaFiles(code);
    if (JUDGE0_API_KEY && files.length === 1) {
      return await judge0Execute(files[0].content, 62, stdin);
    }
    return await publicPistonMultiExecute("java", "*", files, stdin);
  } catch (error: any) {
    return { stdout: "", stderr: `Execution engine error: ${error.message}`, code: -1 };
  }
}

export async function executePythonCode(code: string, stdin: string = ""): Promise<PistonResult> {
  try {
    const localRes = await localPython(code, stdin);
    if (localRes.code !== -1) return localRes;
    if (JUDGE0_API_KEY) return await judge0Execute(code, 71, stdin);
    return await publicPistonExecute("python", "*", "main.py", code, stdin);
  } catch (error: any) {
    return { stdout: "", stderr: `Execution engine error: ${error.message}`, code: -1 };
  }
}

export async function executeCCode(code: string, stdin: string = ""): Promise<PistonResult> {
  try {
    const localRes = await localC(code, stdin);
    if (localRes.code !== -1) return localRes;
    if (JUDGE0_API_KEY) return await judge0Execute(code, 50, stdin);
    return await publicPistonExecute("c", "*", "main.c", code, stdin);
  } catch (error: any) {
    return { stdout: "", stderr: `Execution engine error: ${error.message}`, code: -1 };
  }
}

