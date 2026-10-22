"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Play, Sparkles, ChevronRight, CheckCircle2, XCircle, FileCode2, Mic, MicOff, Layout, Terminal, Download } from "lucide-react";
import IDESkeleton from "@/components/IDESkeleton";
import { Panel, Group as PanelGroup, Separator as PanelResizeHandle } from "react-resizable-panels";
import {
  SandpackProvider,
  SandpackLayout,
  SandpackCodeEditor,
  SandpackFileExplorer,
  SandpackPreview,
  FileTabs,
  useActiveCode,
  useSandpack,
} from "@codesandbox/sandpack-react";
import { ALL_REACT_QUESTIONS } from "@/data/zeroToHeroReact";

function CodeUpdater({ onChange, slug }: { onChange: (files: Record<string, string>) => void, slug?: string }) {
  const { sandpack } = useSandpack();
  useEffect(() => {
    const files: Record<string, string> = {};
    for (const path in sandpack.files) {
      files[path] = sandpack.files[path].code;
    }
    onChange(files);
    
    if (slug) {
      const filesProp: any = {};
      for (const path in sandpack.files) {
        filesProp[path] = {
           code: sandpack.files[path].code,
           active: sandpack.files[path].active,
           hidden: sandpack.files[path].hidden,
        };
      }
      localStorage.setItem(`proofstack-files-${slug}`, JSON.stringify(filesProp));
    }
  }, [sandpack.files, onChange, slug]);
  return null;
}

const DIFF_CLASSES: Record<string, string> = {
  easy: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10",
  medium: "text-amber-400 border-amber-500/30 bg-amber-500/10",
  hard: "text-rose-400 border-rose-500/30 bg-rose-500/10",
  expert: "text-purple-400 border-purple-500/30 bg-purple-500/10",
};

export default function ReactWorkspace({ challenge }: { challenge: any }) {
  const router = useRouter();

  const [mounted, setMounted] = useState(false);
  const [isNavigating, setIsNavigating] = useState(false);

  useEffect(() => {
    setMounted(true);
    setIsNavigating(false);
  }, [challenge.slug]);

  const handleNavigate = (path: string) => {
    setIsNavigating(true);
    router.push(path);
  };

  const currentIndex = useMemo(() => ALL_REACT_QUESTIONS.findIndex(q => q.slug === challenge.slug), [challenge.slug]);
  const prevSlug = currentIndex > 0 ? ALL_REACT_QUESTIONS[currentIndex - 1].slug : null;
  const nextSlug = currentIndex !== -1 && currentIndex < ALL_REACT_QUESTIONS.length - 1 ? ALL_REACT_QUESTIONS[currentIndex + 1].slug : null;
  const explanationQuestions = currentIndex !== -1 ? ALL_REACT_QUESTIONS[currentIndex].explanationQuestions || [] : [];
  const previewImage = currentIndex !== -1 ? ALL_REACT_QUESTIONS[currentIndex].previewImage : undefined;

  const initialFiles = useMemo(() => {
    if (typeof window !== "undefined") {
      const savedFiles = localStorage.getItem(`proofstack-files-${challenge.slug}`);
      if (savedFiles) {
        try {
          return JSON.parse(savedFiles);
        } catch {}
      }
    }
    try {
      const parsed = JSON.parse(challenge.starterCode);
      const files: any = {};
      for (const k in parsed) {
        files[k] = { code: parsed[k] };
        if (k === "/index.js") files[k].hidden = true;
      }
      if (!files["/App.js"]) files["/App.js"] = { code: "export default function App() { return null; }", active: true };
      else files["/App.js"].active = true;
      return files;
    } catch {
      return { "/App.js": { code: challenge.starterCode, active: true } };
    }
  }, [challenge.slug, challenge.starterCode]);

  const filesRef = useRef<Record<string, string>>({});
  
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
    const localFiles = localStorage.getItem(`proofstack-files-${challenge.slug}`);
    if (!localFiles) {
      fetch(`/api/drafts?challengeId=${challenge.id}`)
        .then(r => r.json())
        .then(data => {
          if (data.draft) {
            // For React, we must convert it back to the filesProp structure if it was saved as JSON
            // But if it was saved as JSON.stringify(filesRef.current) we can just mock the filesProp
            if (data.draft.code) {
               try {
                 const parsed = JSON.parse(data.draft.code);
                 const filesProp: any = {};
                 for (const k in parsed) {
                    filesProp[k] = { code: parsed[k] };
                 }
                 localStorage.setItem(`proofstack-files-${challenge.slug}`, JSON.stringify(filesProp));
               } catch {}
            }
            if (data.draft.explanation) {
              localStorage.setItem(`proofstack-answers-${challenge.slug}`, data.draft.explanation);
              try { setExplanationAnswers(JSON.parse(data.draft.explanation)); } catch {}
            }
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
           code: JSON.stringify(filesRef.current), 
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
  const [showExplorer, setShowExplorer] = useState(true);
  const [recordingIndex, setRecordingIndex] = useState<number | null>(null);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    return () => {
      if (recognitionRef.current) recognitionRef.current.stop();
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

  const hintsList = JSON.parse(challenge.hints || "[]") as string[];
  const tagsList = JSON.parse(challenge.tags || "[]") as string[];

  const runDiagnostics = async (action: "run" | "submit") => {
    setBusy(true);
    setLogs([]);
    setEvalResult(null);

    const steps = [
      "[SYSTEM] Preparing execution environment...",
      "[SYSTEM] Bundling React code...",
      "[SYSTEM] Running tests and AI evaluator...",
    ];

    for (let i = 0; i < steps.length; i++) {
      setLogs((prev) => [...prev, steps[i]]);
      await new Promise((r) => setTimeout(r, 400));
    }

    const currentExplanationPayload = explanationQuestions.length > 0 
      ? explanationQuestions.map((q: string, i: number) => `Q: ${q}\nA: ${explanationAnswers[i] || "No answer provided"}`).join("\n\n")
      : Object.values(explanationAnswers).filter(Boolean).join(" | ") || "No explanation provided.";
      
    // Combine all relevant user code files for AI grading
    const combinedCode = Object.keys(filesRef.current)
      .map(k => `/// File: ${k}\n${filesRef.current[k]}`)
      .join("\n\n");

    try {
      const res = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          challengeId: challenge.id,
          code: combinedCode,
          explanation: currentExplanationPayload,
          usedHint: useHint,
          usedAiAssist: useHint,
          action,
          isReact: true, // Tell backend to evaluate as React without piston execution
        }),
      });

      const result = await res.json();
      
      if (!res.ok) {
        if (result.rejected) {
          toast.error(result.feedback || "Submission rejected due to low score.");
          setEvalResult(result);
          setLogs(prev => [
            ...prev,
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
        ...(result.stdout ? ["--- STDOUT ---", ...result.stdout.split('\n'), "--------------"] : []),
        `[SYSTEM] Code Quality Score: ${result.correctness}/10`,
      ]);

      if (action === "run") {
        toast.info("Run complete. Check the feedback.");
        setLogs(prev => [...prev, "[SYSTEM] Run complete. Remember to 'Submit' when ready!"]);
      } else if (result.passed) {
        toast.success("Challenge Solved! Correctness verified.");
        setLogs(prev => [...prev, "[SYSTEM] Process finished with exit code 0."]);
      } else {
        toast.error("Evaluation Failed. Code has unresolved bugs.");
        setLogs(prev => [...prev, "[ERROR] Output did not match expected or code contains bugs.", "[SYSTEM] Process finished with exit code 1."]);
      }
    } catch (err) {
      toast.error("Submission failed.");
      setLogs((prev) => [...prev, "[ERROR] Internal failure. Grader aborted."]);
    } finally {
      setBusy(false);
    }
  };

  if (!mounted || isNavigating) {
    return <IDESkeleton />;
  }

  return (
    <div className="h-screen w-full bg-[#1e1e1e] flex flex-col font-sans text-[#cccccc] overflow-hidden">
      {/* ══ TOP BAR ══ */}
      <header className="h-[48px] border-b border-[#333333] bg-[#252526] flex items-center justify-between px-4 flex-shrink-0">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 font-display font-bold text-sm tracking-tight text-white">
            <div className="w-6 h-6 bg-sky-500 text-black flex items-center justify-center rounded-sm font-black text-xs"><Layout size={14} /></div>
            proofstack.dev
          </div>
          <div className="w-px h-4 bg-[#424242]" />
          <button
            onClick={() => handleNavigate("/zero-to-hero/react")}
            className="flex items-center gap-1.5 text-xs font-mono text-[#a1a1aa] hover:text-white transition-colors"
          >
            <ChevronRight size={14} className="rotate-180" />
            React Track
          </button>
        </div>

        <div className="flex items-center gap-2">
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
            className="h-7 px-3 rounded flex items-center gap-1.5 text-xs font-mono font-bold bg-sky-500 hover:bg-sky-400 text-black transition-colors disabled:opacity-50"
          >
            <Sparkles size={12} /> Submit Report
          </button>
        </div>
      </header>

      {/* ══ BODY ══ */}
      <div className="flex flex-1 overflow-hidden">
        <PanelGroup orientation="horizontal" className="w-full h-full">

          {/* ═══ LEFT PANEL (Problem Description) ═══ */}
          <Panel defaultSize={30} minSize={20} className="flex flex-col bg-[#1e1e1e] overflow-y-auto border-r border-[#333333]">
            {/* Tab Header */}
            <div className="h-10 border-b border-[#333333] flex items-center px-2 bg-[#252526] sticky top-0 z-10 flex-shrink-0">
              <span className="text-xs font-semibold text-white border-b-2 border-sky-500 h-full flex items-center px-4">Problem Description</span>
            </div>
            
            <div className="p-6 space-y-8 flex-1 text-[13px] leading-relaxed text-[#c6c6c6]">
              {/* Title Section */}
              <div className="space-y-3">
                <h1 className="text-2xl font-semibold text-white tracking-tight">
                  {challenge.title}
                </h1>
                <div className="flex flex-wrap gap-2">
                  <span className={`px-2 py-0.5 rounded text-[11px] uppercase font-mono font-bold border ${DIFF_CLASSES[challenge.difficulty]}`}>
                    {challenge.difficulty}
                  </span>
                  {tagsList.map((tag) => (
                    <span key={tag} className="text-[11px] font-mono px-2 py-0.5 border rounded text-[#a1a1aa] border-[#424242] bg-[#2d2d2d]">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Description Body */}
              <div className="space-y-4">
                <p className="text-sm text-[#e3e3e3] leading-7">
                  {challenge.description}
                </p>
              </div>

              {/* Objective / Task */}
              <div className="space-y-3">
                <h2 className="text-lg font-semibold text-white pb-2 border-b border-[#333333]">Task Objective</h2>
                <div className="bg-[#252526] p-4 rounded-md border border-[#333333] border-l-4 border-l-sky-500">
                  <p className="text-sm text-[#d4d4d8] leading-6">{challenge.expectedBehavior}</p>
                </div>
              </div>

              {/* Design Mockup */}
              {previewImage && (
                <div className="space-y-3">
                  <h2 className="text-lg font-semibold text-white pb-2 border-b border-[#333333]">Design Mockup</h2>
                  <p className="text-[13px] text-[#a1a1aa]">Your component should visually match the following layout and behavior:</p>
                  <div className="rounded-lg border border-[#424242] overflow-hidden bg-black shadow-lg">
                    <img src={previewImage} alt="Expected Result Mockup" className="w-full h-auto object-contain" />
                  </div>
                </div>
              )}

              {/* Constraints & Notes */}
              <div className="space-y-3">
                <h2 className="text-lg font-semibold text-white pb-2 border-b border-[#333333]">Constraints & Notes</h2>
                <ul className="list-disc pl-5 space-y-2 text-[13px] text-[#a1a1aa]">
                  <li>Ensure all React components are functional and use Hooks where necessary.</li>
                  <li>Do not manipulate the DOM directly using <code className="bg-[#2d2d2d] px-1 py-0.5 rounded text-rose-300">document.getElementById</code>.</li>
                  {hintsList.map((hint, idx) => (
                    <li key={idx}>{hint}</li>
                  ))}
                </ul>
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
                      <button onClick={() => handleNavigate(`/challenges/${prevSlug}`)} className="text-[10px] text-[#a1a1aa] hover:text-white flex items-center gap-1 transition-colors">
                        <ChevronRight size={12} className="rotate-180" /> Prev Challenge
                      </button>
                    ) : <span />}
                    {nextSlug && evalResult.passed ? (
                      <button onClick={() => handleNavigate(`/challenges/${nextSlug}`)} className="text-[10px] bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 px-2 py-1.5 rounded flex items-center gap-1 transition-colors">
                        Next Challenge <ChevronRight size={12} />
                      </button>
                    ) : <span />}
                  </div>
                  {evalResult.passed && evalResult.submissionId && (
                    <button onClick={() => window.open(`/report/${evalResult.submissionId}`, '_blank')} className="w-full mt-3 py-1.5 rounded text-[10px] font-bold bg-sky-500/10 text-sky-400 hover:bg-sky-500/20 transition-colors border border-sky-500/30 flex justify-center items-center gap-1.5">
                       <Download size={12} /> Download PDF Report
                    </button>
                  )}
                </div>
              )}
            </div>
          </Panel>

          <PanelResizeHandle className="w-1 bg-[#1e1e1e] hover:bg-sky-500/50 cursor-col-resize transition-colors border-l border-r border-[#333333]" />

          {/* ═══ CENTER PANEL (Sandpack IDE) ═══ */}
          <Panel defaultSize={60} minSize={40} className="flex flex-col min-w-0 bg-[#1e1e1e] relative">
            <SandpackProvider
              template="react"
              theme="dark"
              files={initialFiles}
              options={{
                visibleFiles: ["/App.js", "/App.test.js", "/styles.css"],
                activeFile: "/App.js",
              }}
            >
              <CodeUpdater onChange={(f) => { filesRef.current = f; }} slug={challenge.slug} />
              <div className="absolute inset-0 flex flex-col">
                <PanelGroup orientation="vertical" className="w-full h-full">
                {/* Editor & Explorer */}
                <Panel defaultSize={60} minSize={20} className="flex flex-col h-full w-full">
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
                      <div className="h-10 flex items-center bg-[#252526] border-b border-[#333333] overflow-x-auto flex-shrink-0">
                        <button
                          onClick={() => setShowExplorer(!showExplorer)}
                          className={`h-full flex items-center gap-1.5 px-4 text-xs font-mono cursor-pointer transition-colors border-r border-[#333333] ${showExplorer ? "text-sky-400 bg-[#1e1e1e]" : "text-[#71717a] hover:text-[#a1a1aa]"}`}
                        >
                          <FileCode2 size={16} />
                        </button>
                        <div className="flex-1 h-full flex items-center" style={{ cssText: "div { border: none !important; background: transparent !important; }" } as any}>
                          <FileTabs />
                        </div>
                      </div>
                      <div className="flex-1 min-h-0 relative">
                        <SandpackCodeEditor showLineNumbers showTabs={false} style={{ height: "100%" }} />
                      </div>
                    </div>
                  </SandpackLayout>
                </Panel>

                <PanelResizeHandle className="h-1 bg-[#1e1e1e] hover:bg-sky-500/50 cursor-row-resize transition-colors border-t border-b border-[#333333]" />

                {/* Live Preview & Console Output Split */}
                <Panel defaultSize={40} minSize={20} className="flex flex-col bg-[#1e1e1e] w-full h-full">
                  <PanelGroup orientation="horizontal" className="w-full h-full">
                    {/* Visual Preview */}
                    <Panel defaultSize={50} minSize={20} className="h-full border-r border-[#333333]">
                      <div className="h-8 flex items-center px-4 bg-[#252526] text-[10px] font-mono text-sky-400 border-b border-[#333333] font-bold tracking-widest uppercase">
                        Live Preview
                      </div>
                      <div className="h-[calc(100%-2rem)] w-full bg-white relative">
                        <SandpackPreview showNavigator={false} showRefreshButton={true} showOpenInCodeSandbox={false} style={{ height: "100%" }} />
                      </div>
                    </Panel>
                    <PanelResizeHandle className="w-1 bg-[#1e1e1e] hover:bg-sky-500/50 cursor-col-resize transition-colors" />
                    {/* Server Logs */}
                    <Panel defaultSize={50} minSize={20} className="h-full flex flex-col">
                      <div className="h-8 flex items-center px-4 bg-[#252526] text-[10px] font-mono text-amber-400 border-b border-[#333333] font-bold tracking-widest uppercase">
                        Diagnostics Logs
                      </div>
                      <div className="flex-1 overflow-auto p-4 font-mono text-[11px] bg-[#1e1e1e] text-[#a1a1aa]">
                        {logs.length > 0 ? (
                          logs.map((l, i) => (
                            <div key={i} className={
                              l.includes("[ERROR]") ? "text-rose-400" :
                              l.includes("[SYSTEM]") ? "text-amber-500/80" : "text-[#a1a1aa]"
                            }>{l}</div>
                          ))
                        ) : (
                          <div className="text-[#555562] italic">Waiting for Run/Submit...</div>
                        )}
                      </div>
                    </Panel>
                  </PanelGroup>
                </Panel>

                </PanelGroup>
              </div>
            </SandpackProvider>
          </Panel>

          {/* ═══ RIGHT PANEL (Questions) ═══ */}
          {explanationQuestions.length > 0 && (
            <>
              <PanelResizeHandle className="w-1 bg-[#1e1e1e] hover:bg-sky-500/50 cursor-col-resize transition-colors border-l border-r border-[#333333]" />
              <Panel defaultSize={20} minSize={15} className="flex flex-col bg-[#252526] min-h-0">
                <div className="h-[36px] border-b border-[#333333] bg-[#1e1e1e] flex items-center px-4 flex-shrink-0">
                  <span className="text-[11px] font-mono font-bold text-white uppercase tracking-wider">Concept Checks</span>
                </div>
                <div className="p-4 overflow-y-auto space-y-5 flex-1">
                  <p className="text-[10px] text-zinc-400 font-mono mb-2">
                    Explain your React logic.
                  </p>
                  {explanationQuestions.map((q: string, i: number) => (
                    <div key={i} className="space-y-2">
                      <p className="text-[11px] text-[#d4d4d8] leading-snug font-medium">{q}</p>
                      <div className="relative">
                        <textarea
                          value={explanationAnswers[i] || ""}
                          onChange={(e) => setExplanationAnswers(prev => ({ ...prev, [i]: e.target.value }))}
                          placeholder="Your answer..."
                          className="w-full bg-[#1e1e1e] border border-[#333333] rounded px-3 py-2 text-[11px] text-[#e3e3e3] placeholder-[#71717a] focus:outline-none focus:border-sky-500/50 resize-none font-mono pb-8"
                          rows={4}
                        />
                        <button
                          onClick={() => toggleRecording(i)}
                          className={`absolute bottom-2 right-2 p-1.5 rounded-full transition-colors ${recordingIndex === i ? "bg-rose-500/20 text-rose-500 animate-pulse" : "bg-[#252526] text-[#71717a] hover:text-white border border-[#333333]"}`}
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
