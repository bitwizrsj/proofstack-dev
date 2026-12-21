"use client";

import { useState } from "react";
import Link from "next/link";
import { Play, RotateCcw, Terminal, Loader2, CheckCircle2, XCircle, ArrowRight } from "lucide-react";

const DEFAULT_JAVA_CODE = `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        String name = scanner.hasNextLine() ? scanner.nextLine().trim() : "World";
        if (name.isEmpty()) name = "World";
        System.out.println("Hello, " + name + "!");
    }
}
`;

export default function CompilerPage() {
  const [code, setCode] = useState(DEFAULT_JAVA_CODE);
  const [stdin, setStdin] = useState("Java Developer");
  const [busy, setBusy] = useState(false);
  const [output, setOutput] = useState<{
    stdout: string;
    stderr: string;
    exitCode: number;
    durationMs?: number;
  } | null>(null);

  const handleRun = async () => {
    if (!code.trim() || busy) return;
    setBusy(true);
    setOutput(null);

    try {
      const res = await fetch("/api/compile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          language: "java",
          code,
          stdin,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setOutput({
          stdout: "",
          stderr: data.message || "Compilation request failed.",
          exitCode: 1,
        });
      } else {
        setOutput({
          stdout: data.stdout || "",
          stderr: data.stderr || "",
          exitCode: data.exitCode ?? 0,
          durationMs: data.durationMs,
        });
      }
    } catch {
      setOutput({
        stdout: "",
        stderr: "Network error while contacting compilation server.",
        exitCode: 1,
      });
    } finally {
      setBusy(false);
    }
  };

  const handleReset = () => {
    setCode(DEFAULT_JAVA_CODE);
    setStdin("Java Developer");
    setOutput(null);
  };

  return (
    <div className="min-h-[calc(100vh-57px)] bg-[#fafbfc] dark:bg-[#121212] text-slate-900 dark:text-zinc-100 pb-16">
      <div className="max-w-7xl mx-auto px-6 pt-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200/80 dark:border-white/10 mb-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 mb-2 rounded-full border border-orange-200 dark:border-orange-500/20 bg-orange-50 dark:bg-orange-950/30 text-orange-600 dark:text-orange-400 font-mono text-xs font-semibold">
              <Terminal size={12} />
              <span>Online Java Compiler</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Compile &amp; Run <span className="text-orange-500">Java</span> Programs
            </h1>
            <p className="text-xs text-slate-600 dark:text-zinc-400 mt-1">
              Write, compile, and test Java code directly in your browser with custom standard input.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/zero-to-hero/java"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium border border-slate-200 dark:border-white/10 bg-white dark:bg-[#1e1e1e] hover:bg-slate-50 dark:hover:bg-white/5 transition-colors"
            >
              <span>Java Challenges</span>
              <ArrowRight size={13} />
            </Link>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-mono font-medium border border-slate-200 dark:border-white/10 bg-white dark:bg-[#1e1e1e] hover:bg-slate-50 dark:hover:bg-white/5 transition-colors cursor-pointer"
            >
              <RotateCcw size={13} />
              <span>Reset</span>
            </button>
            <button
              type="button"
              onClick={handleRun}
              disabled={busy}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-semibold bg-orange-500 hover:bg-orange-600 text-white shadow-xs transition-colors disabled:opacity-60 cursor-pointer"
            >
              {busy ? <Loader2 size={13} className="animate-spin" /> : <Play size={13} />}
              <span>{busy ? "Compiling..." : "Compile & Run"}</span>
            </button>
          </div>
        </div>

        {/* Workspace Grid */}
        <div className="grid lg:grid-cols-12 gap-6">
          {/* Code Editor */}
          <div className="lg:col-span-7 bg-white dark:bg-[#1e1e1e] border border-slate-200/90 dark:border-white/10 rounded-2xl overflow-hidden shadow-xs flex flex-col">
            <div className="px-4 py-2.5 border-b border-slate-200/80 dark:border-white/10 bg-slate-50/70 dark:bg-white/[0.02] flex items-center justify-between">
              <span className="text-xs font-mono font-semibold text-slate-700 dark:text-zinc-200">
                Main.java
              </span>
              <span className="text-[10px] font-mono text-slate-400">
                Use class Main with public static void main
              </span>
            </div>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              spellCheck={false}
              className="w-full h-[460px] p-4 font-mono text-[13px] leading-relaxed bg-white dark:bg-[#18181b] text-slate-900 dark:text-zinc-100 focus:outline-none resize-none"
              placeholder="Write your Java code here..."
            />
          </div>

          {/* Stdin + Output */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Custom Stdin */}
            <div className="bg-white dark:bg-[#1e1e1e] border border-slate-200/90 dark:border-white/10 rounded-2xl overflow-hidden shadow-xs">
              <div className="px-4 py-2.5 border-b border-slate-200/80 dark:border-white/10 bg-slate-50/70 dark:bg-white/[0.02] flex items-center justify-between">
                <span className="text-xs font-mono font-semibold text-slate-700 dark:text-zinc-200">
                  Standard Input (stdin)
                </span>
                <span className="text-[10px] font-mono text-slate-400">Optional</span>
              </div>
              <textarea
                value={stdin}
                onChange={(e) => setStdin(e.target.value)}
                rows={5}
                spellCheck={false}
                className="w-full p-4 font-mono text-xs leading-relaxed bg-white dark:bg-[#18181b] text-slate-900 dark:text-zinc-100 focus:outline-none resize-none"
                placeholder="Enter input lines for Scanner / System.in..."
              />
            </div>

            {/* Execution Output */}
            <div className="bg-white dark:bg-[#1e1e1e] border border-slate-200/90 dark:border-white/10 rounded-2xl overflow-hidden shadow-xs flex-1 flex flex-col min-h-[260px]">
              <div className="px-4 py-2.5 border-b border-slate-200/80 dark:border-white/10 bg-slate-50/70 dark:bg-white/[0.02] flex items-center justify-between">
                <span className="text-xs font-mono font-semibold text-slate-700 dark:text-zinc-200">
                  Compiler &amp; Program Output
                </span>
                {output && (
                  <span
                    className={`inline-flex items-center gap-1 text-[11px] font-mono font-semibold ${
                      output.exitCode === 0 && !output.stderr
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "text-rose-600 dark:text-rose-400"
                    }`}
                  >
                    {output.exitCode === 0 && !output.stderr ? (
                      <CheckCircle2 size={12} />
                    ) : (
                      <XCircle size={12} />
                    )}
                    Exit {output.exitCode}
                    {typeof output.durationMs === "number" ? ` · ${output.durationMs}ms` : ""}
                  </span>
                )}
              </div>

              <div className="p-4 font-mono text-xs flex-1 overflow-auto bg-slate-50/40 dark:bg-[#141416] space-y-3">
                {busy ? (
                  <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400">
                    <Loader2 size={14} className="animate-spin" />
                    <span>Compiling and executing Java program...</span>
                  </div>
                ) : !output ? (
                  <p className="text-slate-400 dark:text-zinc-500 italic">
                    Click &quot;Compile &amp; Run&quot; to execute your Java program.
                  </p>
                ) : (
                  <>
                    {output.stdout && (
                      <div>
                        <div className="text-[10px] uppercase tracking-wider text-slate-400 mb-1">
                          Stdout
                        </div>
                        <pre className="whitespace-pre-wrap text-emerald-700 dark:text-emerald-400">
                          {output.stdout}
                        </pre>
                      </div>
                    )}
                    {output.stderr && (
                      <div>
                        <div className="text-[10px] uppercase tracking-wider text-rose-500 mb-1">
                          Stderr / Compiler Error
                        </div>
                        <pre className="whitespace-pre-wrap text-rose-600 dark:text-rose-400">
                          {output.stderr}
                        </pre>
                      </div>
                    )}
                    {!output.stdout && !output.stderr && (
                      <p className="text-slate-400 dark:text-zinc-500 italic">
                        Program finished with no output.
                      </p>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

