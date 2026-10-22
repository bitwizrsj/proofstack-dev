import { NextResponse } from "next/server";
import { exec } from "child_process";
import { promisify } from "util";
import path from "path";
import fs from "fs";

const execAsync = promisify(exec);

export async function POST(req: Request) {
  let currentCwd = process.cwd();
  try {
    const { command, cwd = process.cwd() } = await req.json();
    currentCwd = cwd;

    if (!command) {
      return NextResponse.json({ error: "Command is required" }, { status: 400 });
    }

    // Handle `cd` command manually because it affects the state which must be sent back to client
    if (command.trim().startsWith("cd ")) {
      const targetDir = command.trim().slice(3).trim();
      if (targetDir) {
        const potentialCwd = path.resolve(currentCwd, targetDir);
        if (fs.existsSync(potentialCwd) && fs.statSync(potentialCwd).isDirectory()) {
          currentCwd = potentialCwd;
          return NextResponse.json({ stdout: "", stderr: "", cwd: currentCwd });
        } else {
          return NextResponse.json({ stdout: "", stderr: `cd: no such file or directory: ${targetDir}\n`, cwd: currentCwd });
        }
      }
    }

    const { stdout, stderr } = await execAsync(command, { cwd: currentCwd });
    return NextResponse.json({ stdout, stderr, cwd: currentCwd });
  } catch (error: any) {
    return NextResponse.json({ 
      error: error.message, 
      stdout: error.stdout || "", 
      stderr: error.stderr || error.message || "", 
      cwd: currentCwd
    });
  }
}
