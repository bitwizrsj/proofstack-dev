"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { ChevronLeft, ChevronRight, Clock, HelpCircle, AlertCircle, Check, X, RefreshCw, LogOut } from "lucide-react";
import IDESkeleton from "@/components/IDESkeleton";
import {
  SandpackProvider,
  SandpackLayout,
  SandpackCodeEditor,
  useActiveCode,
} from "@codesandbox/sandpack-react";
import { ALL_INFOSYS_QUESTIONS } from "@/data/zeroToHeroInfosys";
import { defaultEditorExtensions } from "@/components/editorExtensions";

function CodeUpdater({ onChange, slug, language }: { onChange: (newCode: string) => void, slug?: string, language: string }) {
  const { code } = useActiveCode();
  useEffect(() => {
    onChange(code);
    if (slug && code) {
      localStorage.setItem(`infosys-code-${slug}-${language}`, code);
    }
  }, [code, onChange, slug, language]);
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

export default function InfosysWorkspace({ challenge }: { challenge: Challenge }) {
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

  const allQuestions = ALL_INFOSYS_QUESTIONS;
  const currentIndex = useMemo(() => allQuestions.findIndex(q => q.slug === challenge.slug), [challenge.slug, allQuestions]);
  
  const [timeElapsed, setTimeElapsed] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeElapsed(prev => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const [language, setLanguage] = useState(challenge.language || "python");

  const initialCode = useMemo(() => {
    if (typeof window !== "undefined") {
      const savedCode = localStorage.getItem(`infosys-code-${challenge.slug}-${language}`);
      if (savedCode) return savedCode;
    }
    try {
      const parsed = JSON.parse(challenge.starterCode);
      if (language === "python") return parsed["Main.py"] || "";
      if (language === "java") return parsed["Main.java"] || "";
      if (language === "c") return parsed["main.c"] || "";
      return challenge.starterCode;
    } catch {
      return challenge.starterCode;
    }
  }, [challenge.slug, challenge.starterCode, language]);

  const codeRef = useRef(initialCode);
  
  useEffect(() => {
    codeRef.current = initialCode;
  }, [initialCode]);

  const mainFileName = language === "python" ? "/Main.py" : language === "c" ? "/main.c" : "/Main.java";

  const files = useMemo(() => ({
    [mainFileName]: { code: initialCode, active: true },
  }), [initialCode, mainFileName]);

  const [busy, setBusy] = useState(false);
  const [evalResult, setEvalResult] = useState<any>(null);
  const [logs, setLogs] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<"output" | "testcases">("output");

  const sourceQ = currentIndex !== -1 ? allQuestions[currentIndex] : null;
  const testCases = sourceQ?.testCases || [];

  const runDiagnostics = async (action: "run" | "submit") => {
    setBusy(true);
    setLogs([]);
    setEvalResult(null);
    setActiveTab("output");

    setLogs(["Compiling...", "Running Test Cases..."]);

    try {
      const res = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          challengeId: challenge.id,
          code: codeRef.current,
          explanation: "Infosys track bypass", // Not using explanations here for realism
          action: action,
          language: language,
        }),
      });

      const result = await res.json();
      
      if (!res.ok) {
        if (result.rejected) {
          toast.error(result.feedback || "Submission rejected.");
          setEvalResult(result);
          setLogs(prev => [
            ...prev,
            "--- OUTPUT ---",
            ...(result.stdout ? result.stdout.split('\n') : ["No output"]),
            `[ERROR] ${result.feedback}`
          ]);
          return;
        } else {
          throw new Error(result.message || "Evaluation failed.");
        }
      }

      setEvalResult(result);
      
      setLogs(prev => [
        ...prev, 
        "--- EXECUTION LOG ---", 
        ...(result.stdout ? result.stdout.split('\n') : ["(No output)"]), 
      ]);

      if (action === "run") {
        if (result.correctness >= 7) {
          toast.success("Sample test cases passed!");
        } else {
          toast.error("Compilation failed or logic errors present.");
        }
      } else if (result.passed) {
        toast.success("Successfully submitted!");
      } else {
        toast.error("Hidden test cases failed.");
      }
    } catch (err) {
      toast.error("System Error. Please try again.");
      setLogs((prev) => [...prev, "[FATAL] Execution server unavailable."]);
    } finally {
      setBusy(false);
    }
  };

  if (!mounted || isNavigating) {
    return <IDESkeleton />;
  }

  return (
    <div className="h-screen w-full bg-[#f4f5f7] flex flex-col font-sans text-[#333333] overflow-hidden">
      {/* ══ HEADER (CORPORATE STYLE) ══ */}
      <header className="h-[60px] bg-[#004b8f] text-white flex items-center justify-between px-6 flex-shrink-0 shadow-md z-10">
        <div className="flex items-center gap-4">
          <div className="font-bold text-xl tracking-tight flex items-center gap-2">
            <span className="bg-white text-[#004b8f] px-2 py-0.5 rounded font-black">In</span>
            HackWithInfy Assessment
          </div>
          <div className="w-px h-6 bg-white/20 mx-2" />
          <div className="text-sm opacity-90">Candidate: Rohit</div>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 bg-[#003870] px-4 py-1.5 rounded-full border border-white/10">
            <Clock size={16} className="text-amber-400" />
            <span className="font-mono text-lg font-bold tracking-wider text-white">
              {formatTime(timeElapsed)}
            </span>
          </div>
          <button onClick={() => handleNavigate("/zero-to-hero/infosys")} className="text-sm font-medium hover:text-gray-300 flex items-center gap-1.5 transition-colors">
            <LogOut size={16} /> Exit Assessment
          </button>
        </div>
      </header>

      {/* ══ MAIN WORKSPACE ══ */}
      <div className="flex flex-1 overflow-hidden">
        
        {/* LEFT PANEL: QUESTION PALETTE */}
        <div className="w-[80px] md:w-[220px] bg-white border-r border-gray-200 shadow-sm flex flex-col z-0">
          <div className="p-4 border-b border-gray-100 bg-gray-50 font-semibold text-gray-700 hidden md:block text-sm">
            Question Palette
          </div>
          <div className="flex-1 overflow-y-auto p-3">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
              {allQuestions.map((q, idx) => (
                <button
                  key={q.slug}
                  onClick={() => handleNavigate(`/challenges/${q.slug}`)}
                  className={`
                    w-10 h-10 flex items-center justify-center rounded font-semibold text-sm transition-all shadow-sm
                    ${q.slug === challenge.slug 
                      ? "bg-[#004b8f] text-white ring-2 ring-[#004b8f] ring-offset-1" 
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200 border border-gray-200"}
                  `}
                  title={q.title}
                >
                  {idx + 1}
                </button>
              ))}
            </div>
            
            {/* Palette Legend */}
            <div className="mt-8 space-y-3 hidden md:block">
              <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Legend</div>
              <div className="flex items-center gap-2 text-xs text-gray-600">
                <div className="w-4 h-4 rounded bg-[#004b8f]"></div> Current
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-600">
                <div className="w-4 h-4 rounded bg-emerald-500"></div> Answered
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-600">
                <div className="w-4 h-4 rounded bg-gray-100 border border-gray-200"></div> Not Visited
              </div>
            </div>
          </div>
        </div>

        {/* CENTER PANEL: PROBLEM STATEMENT */}
        <div className="w-[45%] flex flex-col bg-white border-r border-gray-200">
          <div className="h-12 border-b border-gray-200 flex items-center justify-between px-6 bg-gray-50">
            <h2 className="font-bold text-gray-800">Question {currentIndex + 1}</h2>
            <span className="text-xs font-semibold px-2 py-1 bg-gray-200 text-gray-700 rounded-full">{challenge.difficulty.toUpperCase()}</span>
          </div>
          <div className="flex-1 overflow-y-auto p-6 lg:p-8">
            <h1 className="text-2xl font-bold text-[#004b8f] mb-6">{challenge.title}</h1>
            
            <div className="prose prose-sm max-w-none text-gray-700 mb-8 whitespace-pre-wrap">
              {challenge.description}
            </div>

            <div className="mb-8">
              <h3 className="text-lg font-bold text-gray-800 mb-2 border-b pb-2">Constraints</h3>
              <p className="text-sm text-gray-600 italic">As specified in the problem statement bounds.</p>
            </div>

            {testCases.length > 0 && (
              <div className="space-y-6">
                <h3 className="text-lg font-bold text-gray-800 mb-2 border-b pb-2">Sample Testcases</h3>
                {testCases.slice(0, 2).map((tc, idx) => (
                  <div key={idx} className="space-y-2">
                    <p className="font-semibold text-sm text-gray-700">Sample Input {idx + 1}</p>
                    <div className="bg-gray-100 border border-gray-300 p-3 rounded text-sm font-mono text-gray-800 whitespace-pre-wrap">
                      {tc.input || "(No input)"}
                    </div>
                    <p className="font-semibold text-sm text-gray-700 mt-3">Sample Output {idx + 1}</p>
                    <div className="bg-gray-100 border border-gray-300 p-3 rounded text-sm font-mono text-gray-800 whitespace-pre-wrap">
                      {tc.expectedOutput}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* RIGHT PANEL: EDITOR & CONSOLE */}
        <div className="flex-1 flex flex-col bg-[#fdfdfd] min-h-0">
          <div className="h-12 border-b border-gray-200 bg-gray-50 flex items-center justify-between px-4 shadow-sm flex-shrink-0">
            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold text-gray-600">Language:</span>
              <select 
                className="bg-white border border-gray-300 text-gray-800 text-sm rounded px-3 py-1 outline-none focus:border-[#004b8f]"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
              >
                <option value="python">Python 3</option>
                <option value="java">Java 15</option>
                <option value="c">C</option>
              </select>
            </div>
            <button 
              className="text-sm text-[#004b8f] font-semibold hover:bg-blue-50 px-3 py-1 rounded transition-colors flex items-center gap-1"
              onClick={() => {
                if (confirm("Reset code to starter template?")) {
                  localStorage.removeItem(`infosys-code-${challenge.slug}-${language}`);
                  window.location.reload(); 
                }
              }}
            >
              <RefreshCw size={14} /> Reset
            </button>
          </div>

          <div className="flex-1 min-h-0 relative border-b border-gray-200 [&>div]:h-full [&_.sp-wrapper]:h-full [&_.sp-layout]:h-full">
            <SandpackProvider
              template="vanilla"
              theme="light"
              files={files}
              options={{
                visibleFiles: [mainFileName],
                activeFile: mainFileName,
              }}
              style={{ height: "100%" }}
            >
              <CodeUpdater onChange={(c) => { codeRef.current = c; }} slug={challenge.slug} language={language} />
              <SandpackLayout style={{ height: "100%", background: "transparent", border: "none" }}>
                <SandpackCodeEditor
                  showLineNumbers
                  showTabs={false}
                  style={{ height: "100%", fontSize: "14px", fontFamily: "monospace" }}
                  initMode="immediate"
                  extensions={defaultEditorExtensions}
                />
              </SandpackLayout>
            </SandpackProvider>
          </div>

              {/* CONSOLE AREA */}
              <div className="h-[250px] flex-shrink-0 flex flex-col bg-white">
                <div className="h-10 border-b border-gray-200 bg-gray-50 flex items-center px-4 gap-4 flex-shrink-0">
                  <button 
                    onClick={() => setActiveTab("output")}
                    className={`h-full text-sm font-semibold border-b-2 px-2 ${activeTab === "output" ? "border-[#004b8f] text-[#004b8f]" : "border-transparent text-gray-500 hover:text-gray-800"}`}
                  >
                    Execution Output
                  </button>
                  <button 
                    onClick={() => setActiveTab("testcases")}
                    className={`h-full text-sm font-semibold border-b-2 px-2 ${activeTab === "testcases" ? "border-[#004b8f] text-[#004b8f]" : "border-transparent text-gray-500 hover:text-gray-800"}`}
                  >
                    Test Results
                  </button>
                </div>
                <div className="flex-1 overflow-auto p-4 bg-[#f8f9fa] font-mono text-sm text-gray-800">
                  {activeTab === "output" && (
                    logs.length > 0 ? (
                      logs.map((l, i) => (
                        <div key={i} className={
                          l.includes("[ERROR]") || l.includes("Error:") || l.includes("Exception") ? "text-red-600" :
                          l.includes("Test Case") ? "text-blue-700 font-bold mt-2" :
                          l.includes("Input:") ? "text-purple-700" :
                          l.includes("Output:") ? "text-green-700" :
                          l.includes("[SYSTEM]") ? "text-gray-500 italic" : ""
                        }>{l}</div>
                      ))
                    ) : (
                      <div className="text-gray-400 italic">Compile and Run your code to see the output here...</div>
                    )
                  )}

                  {activeTab === "testcases" && (
                    evalResult ? (
                      <div className="space-y-3">
                        <div className={`p-3 rounded border font-semibold flex items-center gap-2 ${evalResult.correctness >= 7 ? "bg-green-50 border-green-200 text-green-700" : "bg-red-50 border-red-200 text-red-700"}`}>
                          {evalResult.correctness >= 7 ? <Check size={18} /> : <X size={18} />}
                          {evalResult.correctness >= 7 ? "Sample Test Cases Passed" : "Some Test Cases Failed"}
                        </div>
                        <p className="text-gray-600 text-xs">Note: Passing sample cases does not guarantee submission success on hidden cases.</p>
                      </div>
                    ) : (
                      <div className="text-gray-400 italic">No tests run yet.</div>
                    )
                  )}
                </div>
                
                {/* ACTION FOOTER */}
                <div className="h-14 flex-shrink-0 border-t border-gray-200 bg-white flex items-center justify-between px-4 shadow-[0_-2px_10px_rgba(0,0,0,0.05)] z-10">
                  <div className="flex gap-2">
                    <button 
                      onClick={() => {
                        if (currentIndex > 0) handleNavigate(`/challenges/${allQuestions[currentIndex - 1].slug}`);
                      }}
                      disabled={currentIndex === 0}
                      className="px-4 py-1.5 border border-gray-300 text-gray-700 font-semibold text-sm rounded bg-gray-50 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1 transition-colors"
                    >
                      <ChevronLeft size={16} /> Previous
                    </button>
                    <button 
                      onClick={() => {
                        if (currentIndex < allQuestions.length - 1) handleNavigate(`/challenges/${allQuestions[currentIndex + 1].slug}`);
                      }}
                      disabled={currentIndex === allQuestions.length - 1}
                      className="px-4 py-1.5 border border-gray-300 text-gray-700 font-semibold text-sm rounded bg-gray-50 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1 transition-colors"
                    >
                      Next <ChevronRight size={16} />
                    </button>
                  </div>
                  
                  <div className="flex gap-3">
                    <button 
                      onClick={() => runDiagnostics("run")}
                      disabled={busy}
                      className="px-6 py-1.5 border border-[#004b8f] text-[#004b8f] font-semibold text-sm rounded bg-white hover:bg-blue-50 transition-colors disabled:opacity-50"
                    >
                      {busy ? "Executing..." : "Compile & Run"}
                    </button>
                    <button 
                      onClick={() => runDiagnostics("submit")}
                      disabled={busy}
                      className="px-6 py-1.5 border border-[#004b8f] text-white font-semibold text-sm rounded bg-[#004b8f] hover:bg-[#003870] shadow-sm transition-colors disabled:opacity-50"
                    >
                      Submit
                    </button>
                  </div>
                </div>
              </div>
        </div>
      </div>
    </div>
  );
}
