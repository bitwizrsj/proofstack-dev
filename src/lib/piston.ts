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
// Execution Strategy (works on every user PC & server):
//   1. Local toolchain (javac/java, python, gcc, node) if available on host
//   2. RapidAPI Judge0 CE (if JUDGE0_API_KEY is configured)
//   3. Custom Piston instance (if PISTON_URL is configured)
//   4. Free public Judge0 CE (ce.judge0.com, no key required)
//   5. Free public Wandbox API (wandbox.org, no key required)
//   6. Legacy public Piston (emkc.org)
// ─────────────────────────────────────────────────────────────────────────────

const JUDGE0_URL = "https://judge0-ce.p.rapidapi.com/submissions";
const JUDGE0_PUBLIC_URL = "https://ce.judge0.com/submissions";
const JUDGE0_API_KEY = process.env.JUDGE0_API_KEY || "";
const JUDGE0_HOST = "judge0-ce.p.rapidapi.com";
const PISTON_URL = process.env.PISTON_URL || "https://emkc.org/api/v2/piston/execute";
const TIMEOUT_MS = 10_000;
const REMOTE_TIMEOUT_MS = 15_000;

let cachedWandboxJavaCompiler: string | null = null;

function toBase64(text: string): string {
  return Buffer.from(text, "utf8").toString("base64");
}

function fromBase64(b64?: string | null): string {
  if (!b64) return "";
  try {
    return Buffer.from(b64, "base64").toString("utf8");
  } catch {
    return b64;
  }
}

// ─── Remote Execution Providers ──────────────────────────────────────────────

async function publicPistonMultiExecute(
  language: string,
  version: string,
  files: { name: string; content: string }[],
  stdin: string
): Promise<PistonResult> {
  const res = await fetch(PISTON_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      language,
      version,
      files,
      stdin: stdin || "",
    }),
    signal: AbortSignal.timeout(REMOTE_TIMEOUT_MS),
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
  stdin: string,
  usePublicCe: boolean = false
): Promise<PistonResult> {
  const baseUrl = usePublicCe ? JUDGE0_PUBLIC_URL : JUDGE0_URL;
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (!usePublicCe) {
    headers["X-RapidAPI-Key"] = JUDGE0_API_KEY;
    headers["X-RapidAPI-Host"] = JUDGE0_HOST;
  }

  const res = await fetch(`${baseUrl}?base64_encoded=true&wait=true`, {
    method: "POST",
    headers,
    body: JSON.stringify({
      source_code: toBase64(sourceCode),
      language_id: languageId,
      stdin: toBase64(stdin || ""),
    }),
    signal: AbortSignal.timeout(REMOTE_TIMEOUT_MS),
  });

  if (!res.ok) throw new Error(`Judge0 API error: ${res.status} ${res.statusText}`);

  const data = await res.json();
  // status 1 = In Queue, 2 = Processing -> treat as incomplete so next fallback runs
  const statusId = data.status?.id;
  if (statusId === 1 || statusId === 2) {
    throw new Error("Judge0 execution timed out in queue");
  }
  // status 3 = Accepted, 4 = Wrong Answer -> program ran cleanly (exit 0)
  const code = statusId === 3 || statusId === 4 ? 0 : 1;
  const stdout = fromBase64(data.stdout);
  const stderr =
    fromBase64(data.stderr) ||
    fromBase64(data.compile_output) ||
    fromBase64(data.message) ||
    (code !== 0 && data.status?.description ? `${data.status.description}` : "");

  return { stdout, stderr, code };
}

async function getWandboxJavaCompiler(): Promise<string> {
  if (cachedWandboxJavaCompiler) return cachedWandboxJavaCompiler;
  try {
    const res = await fetch("https://wandbox.org/api/list.json", {
      signal: AbortSignal.timeout(8_000),
    });
    if (res.ok) {
      const list = (await res.json()) as { name: string; language: string }[];
      const javaCompilers = list.filter((c) => c.language?.toLowerCase() === "java");
      if (javaCompilers.length > 0) {
        // Prefer latest openjdk-jdk release over head if available
        const preferred =
          javaCompilers.find((c) => c.name.startsWith("openjdk-jdk-")) || javaCompilers[0];
        cachedWandboxJavaCompiler = preferred.name;
        return cachedWandboxJavaCompiler;
      }
    }
  } catch {
    // fallback to common compiler name
  }
  return "openjdk-head";
}

async function wandboxJavaExecute(
  files: { name: string; content: string }[],
  stdin: string
): Promise<PistonResult> {
  const compiler = await getWandboxJavaCompiler();
  const [primary, ...extra] = files;

  // Wandbox saves the main file as prog.java; non-public class Main works cleanly,
  // or if class is `public class Main` strip `public` on class declaration so javac accepts prog.java.
  const mainContent = primary.content.replace(/\bpublic\s+class\s+/g, "class ");

  const res = await fetch("https://wandbox.org/api/compile.json", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      compiler,
      code: mainContent,
      codes: extra.map((f) => ({
        file: f.name,
        code: f.content,
      })),
      stdin: stdin || "",
    }),
    signal: AbortSignal.timeout(REMOTE_TIMEOUT_MS),
  });

  if (!res.ok) throw new Error(`Wandbox API error: ${res.status} ${res.statusText}`);

  const data = await res.json();
  const statusNum = Number(data.status ?? (data.compiler_error ? 1 : 0));
  const stdout = data.program_output ?? "";
  const stderr =
    data.compiler_error || data.compiler_message || data.program_error || "";

  return {
    stdout,
    stderr,
    code: Number.isNaN(statusNum) ? (stderr ? 1 : 0) : statusNum,
  };
}

// ─── Local execution (host has toolchain installed) ──────────────────────────

function runProcess(cmd: string, args: string[], cwd: string, stdin: string): Promise<PistonResult> {
  return new Promise((resolve) => {
    // Avoid shell: true so paths/arguments work identically across Windows/macOS/Linux
    // and missing binaries reliably emit ENOENT (code: -1) to trigger cloud fallback.
    const child = spawn(cmd, args, { cwd, shell: false, windowsHide: true });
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
        ? `'${cmd}' not found in PATH.`
        : err.message;
      resolve({ stdout: "", stderr: msg, code: -1 });
    });
  });
}

function parseJavaFiles(code: string): { files: { name: string; content: string }[]; mainClass: string } {
  const files: { name: string; content: string }[] = [];
  let mainClass = "Main";
  let mainFileIndex = -1;

  try {
    const parsed = JSON.parse(code);
    if (typeof parsed === "object" && parsed !== null) {
      for (const [key, val] of Object.entries(parsed)) {
        if (key.endsWith(".java")) {
          const cleanName = key.replace(/^\/+/, "");
          const content = typeof val === "string" ? val : (val as any)?.code || "";
          files.push({ name: cleanName, content });
          if (content.includes("public static void main")) {
            mainFileIndex = files.length - 1;
            const match = content.match(/(?:public\s+)?class\s+(\w+)/);
            if (match) mainClass = match[1];
          }
        }
      }
    }
  } catch {}

  if (files.length === 0) {
    const classMatch = code.match(/(?:public\s+)?class\s+(\w+)/);
    mainClass = classMatch ? classMatch[1] : "Main";
    files.push({ name: `${mainClass}.java`, content: code });
  } else if (mainFileIndex > 0) {
    // Place entrypoint file first for remote multi-file runners
    const [mainFile] = files.splice(mainFileIndex, 1);
    files.unshift(mainFile);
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
    if (compile.code === -1) return compile; // javac missing -> fallback to cloud
    if (compile.code !== 0) return { stdout: "", stderr: compile.stderr, code: 1 };

    // Use "." as classpath because cwd is already tmpDir (avoids path issues with spaces)
    return await runProcess("java", ["-cp", ".", mainClass], tmpDir, stdin);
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
    return await runProcess(cmd, [srcFile], tmpDir, stdin);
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
    if (compile.code === -1) return compile;
    if (compile.code !== 0) return { stdout: "", stderr: compile.stderr, code: 1 };
    return await runProcess(outFile, [], tmpDir, stdin);
  } finally {
    fs.rm(tmpDir, { recursive: true, force: true }).catch(() => {});
  }
}

// ─── Public API (called from submissions route) ───────────────────────────────

export async function executeJavaCode(code: string, stdin: string = ""): Promise<PistonResult> {
  // 1. Try local JDK first (fastest, works offline)
  try {
    const localRes = await localJava(code, stdin);
    if (localRes.code !== -1) {
      return localRes;
    }
  } catch {}

  const { files } = parseJavaFiles(code);
  const errors: string[] = [];

  // 2. RapidAPI Judge0 (if configured)
  if (JUDGE0_API_KEY && files.length === 1) {
    try {
      return await judge0Execute(files[0].content, 62, stdin, false);
    } catch (err: any) {
      errors.push(`Judge0 RapidAPI: ${err.message}`);
    }
  }

  // 3. Free public Judge0 CE (single-file Java, no API key required)
  if (files.length === 1) {
    try {
      return await judge0Execute(files[0].content, 62, stdin, true);
    } catch (err: any) {
      errors.push(`Judge0 CE: ${err.message}`);
    }
  }

  // 4. Free public Wandbox (supports single & multi-file Java, no API key required)
  try {
    return await wandboxJavaExecute(files, stdin);
  } catch (err: any) {
    errors.push(`Wandbox: ${err.message}`);
  }

  // 5. Piston (custom PISTON_URL or public emkc.org fallback)
  try {
    return await publicPistonMultiExecute("java", "*", files, stdin);
  } catch (err: any) {
    errors.push(`Piston: ${err.message}`);
  }

  return {
    stdout: "",
    stderr: `Java execution unavailable (${errors.join("; ")})`,
    code: -1,
  };
}

export async function executePythonCode(code: string, stdin: string = ""): Promise<PistonResult> {
  try {
    const localRes = await localPython(code, stdin);
    if (localRes.code !== -1) return localRes;
    if (JUDGE0_API_KEY) return await judge0Execute(code, 71, stdin, false);
    try {
      return await judge0Execute(code, 71, stdin, true);
    } catch {}
    return await publicPistonExecute("python", "*", "main.py", code, stdin);
  } catch (error: any) {
    return { stdout: "", stderr: `Execution engine error: ${error.message}`, code: -1 };
  }
}

export async function executeCCode(code: string, stdin: string = ""): Promise<PistonResult> {
  try {
    const localRes = await localC(code, stdin);
    if (localRes.code !== -1) return localRes;
    if (JUDGE0_API_KEY) return await judge0Execute(code, 50, stdin, false);
    try {
      return await judge0Execute(code, 50, stdin, true);
    } catch {}
    return await publicPistonExecute("c", "*", "main.c", code, stdin);
  } catch (error: any) {
    return { stdout: "", stderr: `Execution engine error: ${error.message}`, code: -1 };
  }
}

function parseJsCode(code: string): string {
  try {
    const parsed = JSON.parse(code);
    if (typeof parsed === "object" && parsed !== null) {
      if (typeof parsed["main.js"] === "string") return parsed["main.js"];
      if (typeof parsed["index.js"] === "string") return parsed["index.js"];
      const firstVal = Object.values(parsed)[0];
      if (typeof firstVal === "string") return firstVal;
    }
  } catch {}
  return code;
}

function injectTopLevelJsInputs(code: string, stdin: string): string {
  const trimmed = stdin.trim();
  if (!trimmed) return code;

  let out = code;
  const nums = trimmed.split(/\s+/).map(Number);

  // Inject fixed numeric starter variables (a, b, c) when present at top level
  if (/^[ \t]*(?:let|const|var)\s+a\s*=/m.test(out) && /^[ \t]*(?:let|const|var)\s+b\s*=/m.test(out)) {
    out = out.replace(/^([ \t]*(?:let|const|var)\s+a\s*=\s*)[^;\r\n]+(;?)/m, `$1${nums[0] ?? 0}$2`);
    out = out.replace(/^([ \t]*(?:let|const|var)\s+b\s*=\s*)[^;\r\n]+(;?)/m, `$1${nums[1] ?? 0}$2`);
    if (/^[ \t]*(?:let|const|var)\s+c\s*=/m.test(out)) {
      out = out.replace(/^([ \t]*(?:let|const|var)\s+c\s*=\s*)[^;\r\n]+(;?)/m, `$1${nums[2] ?? 0}$2`);
    }
    return out;
  }

  if (/^[ \t]*(?:let|const|var)\s+numbers\s*=/m.test(out)) {
    return out.replace(/^([ \t]*(?:let|const|var)\s+numbers\s*=\s*)[^;\r\n]+(;?)/m, `$1${JSON.stringify(nums)}$2`);
  }

  if (/^[ \t]*(?:let|const|var)\s+lines\s*=/m.test(out)) {
    const linesArr = trimmed.split(/\r?\n/);
    return out.replace(/^([ \t]*(?:let|const|var)\s+lines\s*=\s*)[^;\r\n]+(;?)/m, `$1${JSON.stringify(linesArr)}$2`);
  }

  if (/^[ \t]*(?:let|const|var)\s+data\s*=/m.test(out)) {
    return out.replace(/^([ \t]*(?:let|const|var)\s+data\s*=\s*)[^;\r\n]+(;?)/m, `$1${trimmed}$2`);
  }

  if (/^[ \t]*(?:let|const|var)\s+n\s*=/m.test(out)) {
    return out.replace(/^([ \t]*(?:let|const|var)\s+n\s*=\s*)[^;\r\n]+(;?)/m, `$1${Number(trimmed)}$2`);
  }

  if (/^[ \t]*(?:let|const|var)\s+input\s*=/m.test(out)) {
    return out.replace(/^([ \t]*(?:let|const|var)\s+input\s*=\s*)[^;\r\n]+(;?)/m, `$1${JSON.stringify(trimmed)}$2`);
  }

  return out;
}

function wrapJsRunner(code: string, stdin: string): string {
  if (/fs\.readFileSync|process\.stdin/.test(code)) {
    return code;
  }

  const fnMatch = code.match(
    /(?:async\s+)?function\s+solve\s*\(([^)]*)\)|(?:const|let|var)\s+solve\s*=\s*(?:async\s*)?(?:\(([^)]*)\)|([a-zA-Z_$][\w$]*))\s*=>/
  );
  if (!fnMatch) {
    return injectTopLevelJsInputs(code, stdin);
  }

  // Skip auto-invocation if user explicitly calls solve(...) at the end of their script
  const stripped = code.replace(/\/\/.*$/gm, "").replace(/\/\*[\s\S]*?\*\//g, "").trim();
  if (/\n(?:console\.log\s*\(\s*)?solve\s*\([^)]*\)\s*;?\s*$/.test(stripped)) {
    return code;
  }

  const rawParams = (fnMatch[1] ?? fnMatch[2] ?? fnMatch[3] ?? "").trim();
  const params = rawParams
    ? rawParams.split(",").map((p) => p.trim().split("=")[0].trim()).filter(Boolean)
    : [];

  return `${code}

;(async () => {
  const __fs = require('fs');
  let __raw = '';
  try { __raw = __fs.readFileSync(0, 'utf-8'); } catch {}
  const __trimmed = __raw.trim();
  const __params = ${JSON.stringify(params)};
  if (__params.length === 0) {
    await solve();
  } else if (__params.length > 1) {
    const __nums = __trimmed ? __trimmed.split(/\\s+/).map(Number) : [];
    await solve(...__nums);
  } else {
    const __p = __params[0];
    if (__p === 'numbers') {
      const __nums = __trimmed ? __trimmed.split(/\\s+/).map(Number) : [];
      await solve(__nums);
    } else if (__p === 'lines') {
      const __lines = __trimmed ? __trimmed.split(/\\r?\\n/) : [];
      await solve(__lines);
    } else if (__p === 'data') {
      await solve(__trimmed ? JSON.parse(__trimmed) : null);
    } else if (__p === 'n') {
      await solve(__trimmed === '' ? NaN : Number(__trimmed));
    } else {
      await solve(__trimmed);
    }
  }
})();
`;
}

async function localJavaScript(code: string, stdin: string): Promise<PistonResult> {
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), "ps-js-"));
  try {
    const srcFile = path.join(tmpDir, "main.js");
    await fs.writeFile(srcFile, code, "utf8");
    return await runProcess("node", [srcFile], tmpDir, stdin);
  } finally {
    fs.rm(tmpDir, { recursive: true, force: true }).catch(() => {});
  }
}

export async function executeJavaScriptCode(code: string, stdin: string = ""): Promise<PistonResult> {
  try {
    const cleanCode = wrapJsRunner(parseJsCode(code), stdin);
    const localRes = await localJavaScript(cleanCode, stdin);
    if (localRes.code !== -1) return localRes;
    if (JUDGE0_API_KEY) return await judge0Execute(cleanCode, 63, stdin, false);
    try {
      return await judge0Execute(cleanCode, 63, stdin, true);
    } catch {}
    return await publicPistonExecute("javascript", "*", "main.js", cleanCode, stdin);
  } catch (error: any) {
    return { stdout: "", stderr: `Execution engine error: ${error.message}`, code: -1 };
  }
}
