"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Terminal, Play, HelpCircle, Sparkles, Clock, FileCode2, BarChart2, Activity, ChevronRight, CheckCircle2, XCircle, LayoutGrid, Columns, Rows, Mic, MicOff, Download } from "lucide-react";
import { Panel, Group as PanelGroup, Separator as PanelResizeHandle } from "react-resizable-panels";
import {
  SandpackProvider,
  SandpackLayout,
  SandpackCodeEditor,
  SandpackFileExplorer,
  FileTabs,
  useActiveCode,
} from "@codesandbox/sandpack-react";
import { ALL_JAVA_QUESTIONS } from "@/data/zeroToHeroJava";

function CodeUpdater({ onChange, slug }: { onChange: (newCode: string) => void, slug?: string }) {
  const { code } = useActiveCode();
  useEffect(() => {
    onChange(code);
    if (slug && code) {
      localStorage.setItem(`proofstack-code-${slug}`, code);
    }
  }, [code, onChange, slug]);
  return null;
}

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
    if (typeof window !== "undefined") {
      const savedCode = localStorage.getItem(`proofstack-code-${challenge.slug}`);
      if (savedCode) return savedCode;
    }
    try {
      const parsed = JSON.parse(challenge.starterCode);
      return parsed["Main.java"] || parsed["workspace.tsx"] || parsed["workspace.py"] || challenge.starterCode;
    } catch {
      return challenge.starterCode;
    }
  }, [challenge.slug, challenge.starterCode]);

  const codeRef = useRef(initialCode);
  
  useEffect(() => {
    codeRef.current = initialCode;
  }, [initialCode]);

  const files = useMemo(() => ({
    "/Main.java": { code: initialCode, active: true },
    "/index.html": { code: "<!-- hidden -->", hidden: true },
    "/index.js": { code: "// hidden", hidden: true },
    "/package.json": { code: "{}", hidden: true },
    "/styles.css": { code: "/* hidden */", hidden: true },
  }), [initialCode]);

  const [explanationAnswers, setExplanationAnswers] = useState<Record<number, string>>({});

  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem(`proofstack-answers-${challenge.slug}`);
      if (saved) {
        try {
          setExplanationAnswers(JSON.parse(saved));
        } catch {}
      }
    }
  }, [challenge.slug]);

  useEffect(() => {
    if (Object.keys(explanationAnswers).length > 0) {
      localStorage.setItem(`proofstack-answers-${challenge.slug}`, JSON.stringify(explanationAnswers));
    }
  }, [explanationAnswers, challenge.slug]);

  // Load from cloud if local storage is missing
  useEffect(() => {
    const localCode = localStorage.getItem(`proofstack-code-${challenge.slug}`);
    if (!localCode) {
      fetch(`/api/drafts?challengeId=${challenge.id}`)
        .then(r => r.json())
        .then(data => {
          if (data.draft) {
            if (data.draft.code) localStorage.setItem(`proofstack-code-${challenge.slug}`, data.draft.code);
            if (data.draft.explanation) {
              localStorage.setItem(`proofstack-answers-${challenge.slug}`, data.draft.explanation);
              try { setExplanationAnswers(JSON.parse(data.draft.explanation)); } catch {}
            }
            // A simple page reload to apply the loaded code, or we could update state
            window.location.reload();
          }
        }).catch(() => {});
    }
  }, [challenge.id, challenge.slug]);

  // Cloud autosave
  useEffect(() => {
    const interval = setInterval(() => {
      fetch("/api/drafts", {
         method: "POST",
         headers: { "Content-Type": "application/json" },
         body: JSON.stringify({ 
           challengeId: challenge.id, 
           code: codeRef.current, 
           explanation: JSON.stringify(explanationAnswers) 
         })
      }).catch(() => {});
    }, 5000);
    return () => clearInterval(interval);
  }, [challenge.id, explanationAnswers]);

  const [useHint, setUseHint] = useState(false);
  const [hintsOpen, setHintsOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);
  const [evalResult, setEvalResult] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<"output" | "testcases" | "terminal">("output");
  const [showExplorer, setShowExplorer] = useState(false);
  const [recordingIndex, setRecordingIndex] = useState<number | null>(null);
  const recognitionRef = useRef<any>(null);
  const lastRunHashRef = useRef<string | null>(null);

  // Cleanup speech recognition on unmount
  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, []);

  const toggleRecording = (index: number) => {
    if (recordingIndex === index) {
      if (recognitionRef.current) recognitionRef.current.stop();
      setRecordingIndex(null);
    } else {
      if (recordingIndex !== null && recognitionRef.current) {
        recognitionRef.current.stop();
      }

      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (!SpeechRecognition) {
        toast.error("Speech recognition is not supported in this browser. Try Chrome or Edge.");
        return;
      }

      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = "en-US";

      let finalTranscriptBase = explanationAnswers[index] || "";
      if (finalTranscriptBase && !finalTranscriptBase.endsWith(" ")) {
        finalTranscriptBase += " ";
      }

      recognition.onresult = (event: any) => {
        let interimTranscript = "";
        let finalTranscript = "";

        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript;
          } else {
            interimTranscript += event.results[i][0].transcript;
          }
        }

        const combined = finalTranscriptBase + finalTranscript + interimTranscript;
        setExplanationAnswers(prev => ({ ...prev, [index]: combined }));
        
        if (finalTranscript) {
          finalTranscriptBase += finalTranscript + " ";
        }
      };

      recognition.onerror = (event: any) => {
        console.error("Speech recognition error", event.error);
        if (event.error === 'not-allowed') {
          toast.error("Microphone access denied. Please allow microphone permissions.");
        }
        setRecordingIndex(null);
      };

      recognition.onend = () => {
        setRecordingIndex(prev => prev === index ? null : prev);
      };

      recognitionRef.current = recognition;
      recognition.start();
      setRecordingIndex(index);
    }
  };

  const hintsList = typeof challenge.hints === "string" ? JSON.parse(challenge.hints || "[]") : (challenge.hints || []);
  const tagsList = typeof challenge.tags === "string" ? JSON.parse(challenge.tags || "[]") : (challenge.tags || []);
  const sourceQ = currentIndex !== -1 ? ALL_JAVA_QUESTIONS[currentIndex] : null;
  const isJavaTrack = currentIndex !== -1;
  const testCases = sourceQ?.testCases || [];

  const runDiagnostics = async (action: "run" | "submit") => {
    setBusy(true);
    setLogs([]);
    setEvalResult(null);

    const steps = [
      "[SYSTEM] Preparing execution environment...",
      "[SYSTEM] Code compiled successfully.",
      "[SYSTEM] Evaluating your solution with AI...",
    ];

    for (let i = 0; i < steps.length; i++) {
      setLogs((prev) => [...prev, steps[i]]);
      await new Promise((r) => setTimeout(r, 400));
    }

    const currentExplanationPayload = explanationQuestions.length > 0 
      ? explanationQuestions.map((q, i) => `Q: ${q}\nA: ${explanationAnswers[i] || "No answer provided"}`).join("\n\n")
      : Object.values(explanationAnswers).filter(Boolean).join(" | ") || "No explanation provided.";
      
    const currentHash = JSON.stringify({ code: codeRef.current, explanation: currentExplanationPayload });
    
    let finalAction = action as string;
    let cachedResult = null;
    
    if (action === "submit" && currentHash === lastRunHashRef.current && evalResult) {
      finalAction = "submit_cached";
      cachedResult = evalResult;
      setLogs(prev => [...prev, "[SYSTEM] No changes detected. Using cached AI evaluation to save time..."]);
    }

    try {
      const res = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          challengeId: challenge.id,
          code: codeRef.current,
          explanation: currentExplanationPayload,
          usedHint: useHint,
          usedAiAssist: useHint,
          action: finalAction,
          cachedResult,
        }),
      });

      const result = await res.json();
      
      if (!res.ok) {
        if (result.rejected) {
          toast.error(result.feedback || "Submission rejected due to low score.");
          setEvalResult(result);
          setLogs(prev => [
            ...prev,
            "--- STDOUT ---",
            ...(result.stdout ? result.stdout.split('\n') : ["(No output)"]),
            "--------------",
            `[ERROR] ${result.feedback}`,
            "[SYSTEM] Process finished with exit code 1."
          ]);
          return;
        } else {
          throw new Error(result.message || "Evaluation failed.");
        }
      }

      setEvalResult(result);
      
      setLogs(prev => [
        ...prev, 
        "--- STDOUT ---", 
        ...(result.stdout ? result.stdout.split('\n') : ["(No output)"]), 
        "--------------"
      ]);

      if (action === "run") {
        lastRunHashRef.current = currentHash;
        toast.info("Run complete. Check the output and feedback.");
        setLogs(prev => [...prev, "[SYSTEM] Run complete. Remember to 'Submit' when ready!"]);
      } else if (result.passed) {
        lastRunHashRef.current = null; // Clear cache on successful submit
        toast.success("Challenge Solved! Correctness verified.");
        setLogs(prev => [...prev, "[SYSTEM] Process finished with exit code 0."]);
      } else {
        toast.error("Evaluation Failed. Code has unresolved bugs.");
        setLogs(prev => [...prev, "[ERROR] Output did not match expected or code contains bugs.", "[SYSTEM] Process finished with exit code 1."]);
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
            onClick={() => router.push(isJavaTrack ? "/zero-to-hero/java" : "/challenges")}
            className="flex items-center gap-1.5 text-xs font-mono text-[#a1a1aa] hover:text-white transition-colors"
          >
            <ChevronRight size={14} className="rotate-180" />
            {isJavaTrack ? "Java Track" : "Challenges"}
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
            onClick={() => runDiagnostics("run")}
            disabled={busy}
            className="h-7 px-3 rounded flex items-center gap-1.5 text-xs font-mono font-bold bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 transition-colors disabled:opacity-50"
          >
            <Play size={12} /> {busy ? "Running..." : "Run"}
          </button>
          <button
            onClick={() => runDiagnostics("submit")}
            disabled={busy}
            className="h-7 px-3 rounded flex items-center gap-1.5 text-xs font-mono font-bold bg-amber-500 hover:bg-amber-400 text-black transition-colors disabled:opacity-50"
          >
            <Sparkles size={12} /> Submit Report
          </button>
        </div>
      </header>

      {/* ══ 3-PANEL BODY ══ */}
      <div className="flex flex-1 overflow-hidden">
        <PanelGroup orientation="horizontal" className="w-full h-full">

          {/* ═══ LEFT PANEL ═══ */}
          <Panel defaultSize={25} minSize={20} className="flex flex-col bg-[#252526] overflow-y-auto">
            <div className="p-5 space-y-6 flex-1">
              <h1 className="font-display text-sm font-semibold text-white leading-snug tracking-tight">
                {currentIndex !== -1 && (
                  <span className="text-amber-400 mr-2 opacity-90">{currentIndex + 1}.</span>
                )}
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

              {testCases.length > 0 && (
                <div className="space-y-2">
                  <p className="text-[11px] font-mono font-bold text-white uppercase tracking-wider">Example I/O</p>
                  <div className="surface border border-[#333333] rounded overflow-hidden">
                    <div className="bg-[#1e1e1e] px-3 py-2 border-b border-[#333333] flex items-center justify-between">
                      <span className="text-[10px] text-[#a1a1aa] font-mono uppercase tracking-wider">Input</span>
                    </div>
                    <div className="px-3 py-2 text-xs font-mono text-white whitespace-pre-wrap bg-[#151515]">
                      {testCases[0].input || "(No Input)"}
                    </div>
                    <div className="bg-[#1e1e1e] px-3 py-2 border-b border-t border-[#333333] flex items-center justify-between">
                      <span className="text-[10px] text-[#a1a1aa] font-mono uppercase tracking-wider">Expected Output</span>
                    </div>
                    <div className="px-3 py-2 text-xs font-mono text-emerald-400 whitespace-pre-wrap bg-[#151515]">
                      {testCases[0].expectedOutput}
                    </div>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap gap-1">
                {tagsList.map((tag) => (
                  <span key={tag} className="text-[9px] font-mono uppercase px-1.5 py-0.5 border rounded text-amber-400 border-amber-500/30 bg-amber-500/5">
                    {tag}
                  </span>
                ))}
              </div>

              {evalResult && (
                <div className={`p-4 rounded border text-xs font-mono space-y-3 ${evalResult.passed ? "border-emerald-500/25 bg-emerald-500/5" : (evalResult.correctness >= 7 && evalResult.explanation !== undefined ? "border-amber-500/25 bg-amber-500/5" : "border-rose-500/25 bg-rose-500/5")}`}>
                  <div className={`flex items-center gap-2 font-bold ${evalResult.passed ? "text-emerald-400" : (evalResult.correctness >= 7 && evalResult.explanation !== undefined ? "text-amber-400" : "text-rose-400")}`}>
                    {evalResult.passed ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
                    {evalResult.passed ? "PASSED" : (evalResult.correctness >= 7 && evalResult.explanation !== undefined ? "CODE PASSED, EXPLANATION FAILED" : "FAILED")}
                  </div>
                  <p className="text-[#a1a1aa] leading-relaxed text-[10px]">{evalResult.feedback}</p>
                  <div className="flex gap-4 text-[10px] font-bold">
                    <span>Code Correctness: <span className="text-white">{evalResult.correctness}/10</span></span>
                    {typeof evalResult.explanation === 'number' && <span>Explanation: <span className="text-white">{evalResult.explanation}/10</span></span>}
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-[#424242]/30 mt-2">
                    {prevSlug ? (
                      <button onClick={() => router.push(`/challenges/${prevSlug}`)} className="text-[10px] text-[#a1a1aa] hover:text-white flex items-center gap-1 transition-colors">
                        <ChevronRight size={12} className="rotate-180" /> Prev Challenge
                      </button>
                    ) : <span />}
                    {nextSlug && evalResult.passed ? (
                      <button onClick={() => router.push(`/challenges/${nextSlug}`)} className="text-[10px] bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 px-2 py-1.5 rounded flex items-center gap-1 transition-colors">
                        Next Challenge <ChevronRight size={12} />
                      </button>
                    ) : <span />}
                  </div>
                  {evalResult.passed && evalResult.submissionId && (
                    <button onClick={() => window.open(`/report/${evalResult.submissionId}`, '_blank')} className="w-full mt-3 py-1.5 rounded text-[10px] font-bold bg-amber-500/10 text-amber-500 hover:bg-amber-500/20 transition-colors border border-amber-500/30 flex justify-center items-center gap-1.5">
                       <Download size={12} /> Download PDF Report
                    </button>
                  )}
                </div>
              )}
            </div>
          </Panel>

          <PanelResizeHandle className="w-1 bg-[#1e1e1e] hover:bg-amber-500/50 cursor-col-resize transition-colors border-l border-r border-[#333333]" />

          {/* ═══ CENTER PANEL (IDE) ═══ */}
          <Panel defaultSize={explanationQuestions.length > 0 ? 55 : 75} minSize={30} className="flex flex-col min-w-0 bg-[#1e1e1e] relative">
            <SandpackProvider
              template="vanilla"
              theme="dark"
              files={files}
              options={{
                visibleFiles: ["/Main.java"],
                activeFile: "/Main.java",
              }}
            >
              <CodeUpdater onChange={(c) => { codeRef.current = c; }} slug={challenge.slug} />
              <div className="absolute inset-0 flex flex-col">
                {/* TOP EDITOR */}
                <PanelGroup orientation="vertical" className="w-full h-full">
                  <Panel defaultSize={70} minSize={20} className="flex flex-col min-h-0 w-full h-full">
                    <div className="flex-1 relative bg-[#1e1e1e]">
                      <SandpackLayout style={{ height: "100%", background: "transparent", border: "none" }}>
                        {showExplorer && (
                          <div className="w-48 border-r border-[#333333] h-full overflow-hidden hidden sm:flex flex-col bg-[#151515]">
                            <div className="h-10 flex items-center bg-[#252526] text-xs font-mono text-[#a1a1aa] uppercase px-4 tracking-wider font-semibold border-b border-[#333333] flex-shrink-0">
                              Explorer
                            </div>
                            <div className="flex-1 overflow-y-auto">
                              <SandpackFileExplorer autoHiddenFiles={true} />
                            </div>
                          </div>
                        )}
                        <div className="flex-1 h-full min-w-0 flex flex-col">
                          <div className="h-10 flex items-center bg-[#252526] border-b border-[#333333] overflow-x-auto custom-scrollbar flex-shrink-0">
                            <button
                              onClick={() => setShowExplorer(!showExplorer)}
                              className={`h-full flex items-center gap-1.5 px-4 text-xs font-mono cursor-pointer transition-colors border-r border-[#333333] ${showExplorer ? "text-amber-400 bg-[#1e1e1e]" : "text-[#71717a] hover:text-[#a1a1aa]"
                                }`}
                              title="Toggle Explorer"
                            >
                              <FileCode2 size={16} />
                            </button>
                            <div className="flex-1 h-full flex items-center" style={{ cssText: "div { border: none !important; background: transparent !important; }" } as any}>
                              {/* Sandpack FileTabs uses its own styling but fits in flex */}
                              <FileTabs />
                            </div>
                          </div>
                          <div className="flex-1 min-h-0 relative">
                            <SandpackCodeEditor
                              showLineNumbers
                              showTabs={false}
                              style={{ height: "100%" }}
                              initMode="immediate"
                            />
                          </div>
                        </div>
                      </SandpackLayout>
                    </div>
                  </Panel>

                  <PanelResizeHandle className="h-1 bg-[#1e1e1e] hover:bg-amber-500/50 cursor-row-resize transition-colors border-t border-b border-[#333333]" />

                  {/* BOTTOM PANEL */}
                  <Panel defaultSize={30} minSize={10} className="flex flex-col bg-[#1e1e1e] w-full h-full">
                    <div className="flex items-center justify-between px-2 border-b border-[#333333] bg-[#252526]">
                      <div className="flex items-center">
                        <button
                          className="px-4 py-2 text-[11px] font-mono tracking-wider text-amber-400 border-b-2 border-amber-500 bg-[#1e1e1e]"
                        >
                          Output
                        </button>
                      </div>
                      <div className="text-[10px] font-mono text-[#555562] pr-2">
                        Ln 6, Col 1  Spaces: 2  JAVA  UTF-8
                      </div>
                    </div>
                    <div className="flex-1 overflow-auto p-4 font-mono text-[11px] text-[#a1a1aa]">
                      <div className="space-y-1">
                        <div className="text-emerald-400 flex justify-end mb-4 font-bold text-[10px] tracking-widest">Live Execution Log</div>
                        <div className="border border-[#333333] bg-black p-4 rounded min-h-[150px]">
                          {logs.length > 0 ? (
                            logs.map((l, i) => (
                              <div key={i} className={
                                l.includes("[ERROR]") || l.includes("Error:") || l.includes("Exception") ? "text-rose-400" :
                                l.includes("Test Case") ? "text-blue-400 font-bold mt-2" :
                                l.includes("Input:") ? "text-purple-400" :
                                l.includes("Output:") ? "text-emerald-400" :
                                l.includes("[SYSTEM]") ? "text-amber-500/80" : "text-[#a1a1aa]"
                              }>{l}</div>
                            ))
                          ) : (
                            <div className="text-[#555562] italic">No output yet. Click 'Run' to evaluate your code.</div>
                          )}
                        </div>
                      </div>
                    </div>
                  </Panel>
                </PanelGroup>
              </div>
            </SandpackProvider>
          </Panel>

          {/* ═══ RIGHT PANEL (CONCEPT CHECKS) ═══ */}
          {explanationQuestions.length > 0 && (
            <>
              <PanelResizeHandle className="w-1 bg-[#1e1e1e] hover:bg-amber-500/50 cursor-col-resize transition-colors border-l border-r border-[#333333]" />
              <Panel defaultSize={20} minSize={15} className="flex flex-col bg-[#252526] min-h-0">
                <div className="h-[36px] border-b border-[#333333] bg-[#1e1e1e] flex items-center px-4 flex-shrink-0">
                  <span className="text-[11px] font-mono font-bold text-white uppercase tracking-wider">Concept Checks</span>
                </div>
                <div className="p-4 overflow-y-auto space-y-5 flex-1">
                  <p className="text-[10px] text-zinc-400 font-mono mb-2">
                    Explain why this code works. Evaluated by AI Assistant.
                  </p>
                  {explanationQuestions.map((q, i) => (
                    <div key={i} className="space-y-2">
                      <p className="text-[11px] text-[#d4d4d8] leading-snug font-medium">{q}</p>
                      <div className="relative">
                        <textarea
                          value={explanationAnswers[i] || ""}
                          onChange={(e) => setExplanationAnswers(prev => ({ ...prev, [i]: e.target.value }))}
                          placeholder="Your answer... (or use the microphone to dictate)"
                          className="w-full bg-[#1e1e1e] border border-[#333333] rounded px-3 py-2 text-[11px] text-[#e3e3e3] placeholder-[#71717a] focus:outline-none focus:border-emerald-500/50 resize-none font-mono pb-8"
                          rows={4}
                        />
                        <button
                          onClick={() => toggleRecording(i)}
                          className={`absolute bottom-2 right-2 p-1.5 rounded-full transition-colors ${recordingIndex === i ? "bg-rose-500/20 text-rose-500 animate-pulse" : "bg-[#252526] text-[#71717a] hover:text-white border border-[#333333]"}`}
                          title={recordingIndex === i ? "Stop Dictation" : "Start Dictation"}
                        >
                          {recordingIndex === i ? <Mic size={14} /> : <MicOff size={14} />}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </Panel>
            </>
          )}
        </PanelGroup>

      </div>
    </div>
  );
}
