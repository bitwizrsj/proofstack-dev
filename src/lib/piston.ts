export interface TestCase {
  input: string;
  expectedOutput: string;
}

export interface PistonResult {
  stdout: string;
  stderr: string;
  code: number;
}

export async function executeJavaCode(code: string, stdin: string = "", retries: number = 2): Promise<PistonResult> {
  try {
    const res = await fetch("http://127.0.0.1:2000/api/v2/execute", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        language: "java",
        version: "15.0.2",
        files: [
          {
            name: "Main.java",
            content: code,
          }
        ],
        stdin: stdin
      }),
    });

    if (!res.ok) {
      if (res.status === 429 && retries > 0) {
        console.warn("Piston API rate limit hit. Retrying in 1 second...");
        await new Promise(r => setTimeout(r, 1000));
        return executeJavaCode(code, stdin, retries - 1);
      }
      throw new Error(`Piston API error: ${res.status} ${res.statusText}`);
    }

    const data = await res.json();
    return {
      stdout: data.run.stdout,
      stderr: data.run.stderr,
      code: data.run.code
    };
  } catch (error: any) {
    console.error("Failed to execute code on Piston:", error);
    return {
      stdout: "",
      stderr: `Failed to connect to execution engine. Details: ${error.message || error}`,
      code: -1
    };
  }
}
