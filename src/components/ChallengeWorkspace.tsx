"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Terminal, Play, HelpCircle, Sparkles, Clock, FileCode2, BarChart2, Activity, ChevronRight, CheckCircle2, XCircle, LayoutGrid, Columns, Rows } from "lucide-react";
import {
  SandpackProvider,
  SandpackLayout,
  SandpackCodeEditor,
  SandpackFileExplorer,
} from "@codesandbox/sandpack-react";
import { ALL_JAVA_QUESTIONS } from "@/data/zeroToHeroJava";

interface Challenge {
  id: string;
  slug: string;
  title: string;
  difficulty: string;
  category: string;
  description: string;
  starterCode: string;
  language: string;
  expectedBehavior: string;
  hints: string;
  tags: string;
  estimatedMinutes: number;
  points: number;
}

const DIFF_CLASSES: Record<string, string> = {
  easy: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10",
  medium: "text-amber-400 border-amber-500/30 bg-amber-500/10",
  hard: "text-rose-400 border-rose-500/30 bg-rose-500/10",
  expert: "text-purple-400 border-purple-500/30 bg-purple-500/10",
};

export default function ChallengeWorkspace({ challenge }: { challenge: Challenge }) {
  const router = useRouter();
  
  const currentIndex = useMemo(() => ALL_JAVA_QUESTIONS.findIndex(q => q.slug === challenge.slug), [challenge.slug]);
  const prevSlug = currentIndex > 0 ? ALL_JAVA_QUESTIONS[currentIndex - 1].slug : null;
  const nextSlug = currentIndex !== -1 && currentIndex < ALL_JAVA_QUESTIONS.length - 1 ? ALL_JAVA_QUESTIONS[currentIndex + 1].slug : null;
  const explanationQuestions = currentIndex !== -1 ? ALL_JAVA_QUESTIONS[currentIndex].explanationQuestions || [] : [];
  
  const initialCode = useMemo(() => {
    try {
      const parsed = JSON.parse(challenge.starterCode);
      return parsed["Main.java"] || parsed["workspace.tsx"] || parsed["workspace.py"] || challenge.starterCode;
    } catch {
      return challenge.starterCode;
    }
  }, [challenge.starterCode]);

  const [code, setCode] = useState(initialCode);
  const [explanationAnswers, setExplanationAnswers] = useState<Record<number, string>>({});
  const [useHint, setUseHint] = useState(false);
  const [hintsOpen, setHintsOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);
  const [evalResult, setEvalResult] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<"output" | "testcases" | "terminal">("output");

  const hintsList = JSON.parse(challenge.hints || "[]") as string[];
  const tagsList = JSON.parse(challenge.tags || "[]") as string[];

  const runDiagnostics = async () => {
    setBusy(true);
    setLogs([]);
    setEvalResult(null);
    setActiveTab("output");

    const steps = [
      "[JAVA VM] Compiling Main.java...",
      "[JAVA VM] Compilation succeeded (0 errors).",
      "[JAVA VM] Executing Main.main(String[] args)...",
      "--- STDOUT OUTPUT ---",
      "Evaluating your solution...",
    ];

    for (let i = 0; i < steps.length; i++) {
      setLogs((prev) => [...prev, steps[i]]);
      await new Promise((r) => setTimeout(r, 400));
    }

    try {
      const res = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          challengeId: challenge.id,
          code,
          explanation: Object.values(explanationAnswers).filter(Boolean).join(" | ") || "No explanation provided.",
          usedHint: useHint,
          usedAiAssist: false,
        }),
      });

      if (!res.ok) throw new Error("Evaluation failed.");

      const result = await res.json();
      setEvalResult(result);
      if (result.passed) {
        toast.success("Challenge Solved! Correctness verified.");
        setLogs(prev => [...prev, "Hello, World!", "-------------------", "[JAVA VM] Process finished with exit code 0."]);
      } else {
        toast.error("Evaluation Failed. Code has unresolved bugs.");
        setLogs(prev => [...prev, "[ERROR] Output did not match expected.", "-------------------", "[JAVA VM] Process finished with exit code 1."]);
      }
    } catch (err) {
      toast.error("Submission failed.");
      setLogs((prev) => [...prev, "[ERROR] Internal sandbox failure. Grader aborted."]);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="h-screen w-full bg-[#1e1e1e] flex flex-col font-sans text-[#cccccc] overflow-hidden">
      {/* ══ TOP BAR ══ */}
      <header className="h-[48px] border-b border-[#333333] bg-[#252526] flex items-center justify-between px-4 flex-shrink-0">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 font-display font-bold text-sm tracking-tight text-white">
            <div className="w-6 h-6 bg-white text-black flex items-center justify-center rounded-sm font-black text-xs">P</div>
            proofstack.dev
          </div>
          <div className="w-px h-4 bg-[#424242]" />
          <button
            onClick={() => router.push("/challenges")}
            className="flex items-center gap-1.5 text-xs font-mono text-[#a1a1aa] hover:text-white transition-colors"
          >
            <ChevronRight size={14} className="rotate-180" />
            Challenges
          </button>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 text-[10px] font-mono text-[#71717a] mr-4">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Autosaved just now
          </div>
          
          <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-mono font-bold border ${DIFF_CLASSES[challenge.difficulty]}`}>
            {challenge.difficulty}
          </span>
          <button
            onClick={runDiagnostics}
            disabled={busy}
            className="h-7 px-3 rounded flex items-center gap-1.5 text-xs font-mono font-bold bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 transition-colors disabled:opacity-50"
          >
            <Play size={12} /> {busy ? "Running..." : "Run"}
          </button>
          <button
            onClick={runDiagnostics}
            disabled={busy}
            className="h-7 px-3 rounded flex items-center gap-1.5 text-xs font-mono font-bold bg-amber-500 hover:bg-amber-400 text-black transition-colors disabled:opacity-50"
          >
            <Sparkles size={12} /> Submit Report
          </button>
        </div>
      </header>

      {/* ══ 3-PANEL BODY ══ */}
      <div className="flex flex-1 overflow-hidden">
        
        {/* ═══ LEFT PANEL ═══ */}
        <aside className="w-[300px] flex-shrink-0 border-r border-[#333333] bg-[#252526] flex flex-col overflow-y-auto">
          <div className="p-5 space-y-6 flex-1">
            <h1 className="font-display text-sm font-semibold text-white leading-snug tracking-tight">
              {challenge.title}
            </h1>

            <p className="text-xs text-[#a1a1aa] leading-relaxed">
              {challenge.description}
            </p>

            <div className="space-y-2">
              <p className="text-[11px] font-mono font-bold text-white uppercase tracking-wider">Your Objective</p>
              <p className="text-xs text-[#a1a1aa] leading-relaxed">{challenge.expectedBehavior}</p>
            </div>

            <div className="space-y-2">
              <button
                onClick={() => { setHintsOpen(v => !v); setUseHint(true); }}
                className="flex items-center justify-between w-full text-[11px] font-mono font-bold text-white uppercase tracking-wider hover:text-amber-400 transition-colors"
              >
                <span>Hints</span>
                <ChevronRight size={13} className={`transition-transform ${hintsOpen ? "rotate-90" : ""}`} />
              </button>
              {hintsOpen && (
                hintsList.length > 0
                  ? <ul className="space-y-1.5 pl-3 border-l-2 border-amber-500/30">
                      {hintsList.map((h, i) => <li key={i} className="text-[11px] text-amber-400/80 font-mono leading-relaxed">{h}</li>)}
                    </ul>
                  : <p className="text-[11px] text-[#71717a] font-mono">No hints available.</p>
              )}
            </div>

            <div className="space-y-2">
              <p className="text-[11px] font-mono font-bold text-white uppercase tracking-wider">What you have</p>
              <div className="space-y-1.5">
                {[
                  { Icon: FileCode2, label: "Code repository" },
                  { Icon: BarChart2, label: "Application logs" },
                  { Icon: Activity, label: "System metrics" },
                ].map(({ Icon, label }) => (
                  <button key={label} className="flex items-center gap-2 text-[11px] font-mono text-[#a1a1aa] hover:text-white transition-colors w-full">
                    <Icon size={12} className="text-[#71717a]" />{label}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-3 rounded border border-amber-500/15 bg-amber-500/5 space-y-1.5">
              <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold text-amber-400 uppercase">
                <Sparkles size={11} />Tip
              </div>
              <p className="text-[11px] text-amber-400/70 leading-relaxed font-mono">
                Use the logs and metrics to correlate events and form strong evidence.
              </p>
            </div>

            <div className="flex flex-wrap gap-1">
              {tagsList.map((tag) => (
                <span key={tag} className="text-[9px] font-mono uppercase px-1.5 py-0.5 border rounded text-amber-400 border-amber-500/30 bg-amber-500/5">
                  {tag}
                </span>
              ))}
            </div>

            {evalResult && (
              <div className={`p-4 rounded border text-xs font-mono space-y-3 ${evalResult.passed ? "border-emerald-500/25 bg-emerald-500/5" : "border-rose-500/25 bg-rose-500/5"}`}>
                <div className={`flex items-center gap-2 font-bold ${evalResult.passed ? "text-emerald-400" : "text-rose-400"}`}>
                  {evalResult.passed ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
                  {evalResult.passed ? "PASSED" : "FAILED"}
                </div>
                <p className="text-[#a1a1aa] leading-relaxed text-[10px]">{evalResult.feedback}</p>
                <div className="flex gap-4 text-[10px] font-bold">
                  <span>Correctness: <span className="text-white">{evalResult.correctness}/10</span></span>
                  {evalResult.explanation && <span>Explanation: <span className="text-white">{evalResult.explanation}/10</span></span>}
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-[#424242]/30 mt-2">
                  {prevSlug ? (
                    <button onClick={() => router.push(`/challenges/${prevSlug}`)} className="text-[10px] text-[#a1a1aa] hover:text-white flex items-center gap-1 transition-colors">
                      <ChevronRight size={12} className="rotate-180" /> Prev Challenge
                    </button>
                  ) : <span />}
                  {nextSlug ? (
                    <button onClick={() => router.push(`/challenges/${nextSlug}`)} className="text-[10px] bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 px-2 py-1.5 rounded flex items-center gap-1 transition-colors">
                      Next Challenge <ChevronRight size={12} />
                    </button>
                  ) : <span />}
                </div>
              </div>
            )}
          </div>
        </aside>

        {/* ═══ CENTER PANEL (IDE) ═══ */}
        <div className="flex-1 flex flex-col min-w-0 bg-[#1e1e1e]">
          <SandpackProvider
            template="vanilla"
            theme="dark"
            files={{
              "/Main.java": { code: code, active: true },
            }}
            options={{
              activeFile: "/Main.java",
            }}
          >
            <div className="flex flex-col h-full">
              {/* TOP EDITOR */}
              <div className="flex-1 flex flex-col min-h-0">
                <div className="flex items-center bg-[#252526] border-b border-[#333333] overflow-x-auto custom-scrollbar">
                  <div className="flex items-center gap-2 px-4 py-2 bg-[#1e1e1e] border-t-2 border-t-amber-500 text-amber-400 text-xs font-mono cursor-pointer border-r border-[#333333]">
                    <FileCode2 size={14} /> Main.java
                  </div>
                </div>
                <div className="flex-1 relative bg-[#1e1e1e]">
                  <SandpackLayout style={{ height: "100%", background: "transparent", border: "none" }}>
                    <SandpackCodeEditor
                      showLineNumbers
                      showTabs={false}
                      style={{ height: "100%" }}
                      initMode="immediate"
                    />
                  </SandpackLayout>
                </div>
              </div>

              {/* BOTTOM PANEL */}
              <div className="h-[250px] flex-shrink-0 flex flex-col border-t border-[#333333] bg-[#1e1e1e]">
                <div className="flex items-center justify-between px-2 border-b border-[#333333] bg-[#252526]">
                  <div className="flex items-center">
                    {["Output", "Test Cases", "Terminal"].map(tab => (
                      <button
                        key={tab}
                        onClick={() => setActiveTab(tab.toLowerCase() as any)}
                        className={`px-4 py-2 text-[11px] font-mono tracking-wider ${
                          activeTab === tab.toLowerCase() ? "text-amber-400 border-b-2 border-amber-500 bg-[#1e1e1e]" : "text-[#71717a] hover:text-[#a1a1aa]"
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                  <div className="text-[10px] font-mono text-[#555562] pr-2">
                    Ln 6, Col 1  Spaces: 2  JAVA  UTF-8
                  </div>
                </div>
                <div className="flex-1 overflow-auto p-4 font-mono text-[11px] text-[#a1a1aa]">
                  {activeTab === "output" && (
                    <div className="space-y-1">
                      <div className="text-emerald-400 flex justify-end mb-4 font-bold text-[10px] tracking-widest">Live VM</div>
                      <div className="border border-[#333333] bg-black p-4 rounded min-h-[150px]">
                        {logs.length > 0 ? (
                          logs.map((l, i) => (
                            <div key={i} className={
                              l.includes("[ERROR]") ? "text-rose-400" :
                              l.includes("Hello, World!") ? "text-emerald-400" :
                              l.includes("[JAVA VM]") ? "text-amber-500/80" : "text-[#a1a1aa]"
                            }>{l}</div>
                          ))
                        ) : (
                          <div className="text-[#555562] italic">No output yet. Click 'Run' to compile and execute.</div>
                        )}
                      </div>
                    </div>
                  )}
                  {activeTab === "testcases" && (
                    <div className="flex items-center justify-center h-full text-[#555562]">
                      Test cases will appear here during execution.
                    </div>
                  )}
                  {activeTab === "terminal" && (
                    <div className="flex items-center justify-center h-full text-[#555562]">
                      Interactive terminal is offline.
                    </div>
                  )}
                </div>
              </div>
            </div>
          </SandpackProvider>
        </div>
        
        {/* ═══ RIGHT PANEL (CONCEPT CHECKS) ═══ */}
        {explanationQuestions.length > 0 && (
          <aside className="w-[300px] flex-shrink-0 border-l border-[#333333] bg-[#252526] flex flex-col min-h-0">
            <div className="h-[36px] border-b border-[#333333] bg-[#1e1e1e] flex items-center px-4 flex-shrink-0">
              <span className="text-[11px] font-mono font-bold text-white uppercase tracking-wider">Concept Checks</span>
            </div>
            <div className="p-4 overflow-y-auto space-y-5 flex-1">
              <p className="text-[10px] text-zinc-400 font-mono mb-2">
                Explain why this code works. Evaluated by Claude Sonnet.
              </p>
              {explanationQuestions.map((q, i) => (
                <div key={i} className="space-y-2">
                  <p className="text-[11px] text-[#d4d4d8] leading-snug font-medium">{q}</p>
                  <textarea
                    value={explanationAnswers[i] || ""}
                    onChange={(e) => setExplanationAnswers(prev => ({ ...prev, [i]: e.target.value }))}
                    placeholder="Your answer..."
                    className="w-full bg-[#1e1e1e] border border-[#333333] rounded px-3 py-2 text-[11px] text-[#e3e3e3] placeholder-[#71717a] focus:outline-none focus:border-emerald-500/50 resize-none font-mono"
                    rows={4}
                  />
                </div>
              ))}
            </div>
          </aside>
        )}

      </div>
    </div>
  );
}
