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
    const child = spawn(cmd, args, { cwd, shell: false, windowsHide: true });
    let stdout = "", stderr = "", timedOut = false;

    const timer = setTimeout(() => {
      timedOut = true;
      child.kill("SIGKILL");
    }, TIMEOUT_MS);

    child.stdout.on("data", (d: Buffer) => { stdout += d.toString(); });
    child.stderr.on("data", (d: Buffer) => { stderr += d.toString(); });

    if (stdin) child.stdin.write(stdin, "utf8", () => child.stdin.end());
    else child.stdin.end();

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

async function localJava(code: string, stdin: string): Promise<PistonResult> {
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), "ps-java-"));
  try {
    const classMatch = code.match(/public\s+class\s+(\w+)/);
    const className = classMatch ? classMatch[1] : "Main";
    const srcFile = path.join(tmpDir, `${className}.java`);
    await fs.writeFile(srcFile, code, "utf8");
    const compile = await runProcess("javac", [srcFile], tmpDir, "");
    if (compile.code !== 0) return { stdout: "", stderr: compile.stderr, code: 1 };
    return runProcess("java", ["-cp", tmpDir, className], tmpDir, stdin);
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
    if (JUDGE0_API_KEY) return await judge0Execute(code, 62, stdin);
    return await localJava(code, stdin);
  } catch (error: any) {
    return { stdout: "", stderr: `Execution engine error: ${error.message}`, code: -1 };
  }
}

export async function executePythonCode(code: string, stdin: string = ""): Promise<PistonResult> {
  try {
    if (JUDGE0_API_KEY) return await judge0Execute(code, 71, stdin);
    return await localPython(code, stdin);
  } catch (error: any) {
    return { stdout: "", stderr: `Execution engine error: ${error.message}`, code: -1 };
  }
}

export async function executeCCode(code: string, stdin: string = ""): Promise<PistonResult> {
  try {
    if (JUDGE0_API_KEY) return await judge0Execute(code, 50, stdin);
    return await localC(code, stdin);
  } catch (error: any) {
    return { stdout: "", stderr: `Execution engine error: ${error.message}`, code: -1 };
  }
}
