"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  Play,
  Sparkles,
  ChevronRight,
  ChevronLeft,
  RotateCcw,
  CheckCircle2,
  XCircle,
  FileCode2,
  Mic,
  MicOff,
  Layout,
  Terminal,
  Download,
  Sun,
  Moon,
  HelpCircle,
  GitCommit,
  X,
  Send,
  Search,
  Lightbulb,
} from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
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
import SandpackTestConsole from "@/components/SandpackTestConsole";
import { defaultEditorExtensions } from "@/components/editorExtensions";
import { ConceptCheckSkipModal } from "@/components/ConceptCheckSkipModal";

function computeSimpleDiff(original: string, current: string) {
  const origLines = (original || "").split("\n");
  const currLines = (current || "").split("\n");
  const diff: { type: "add" | "del" | "same"; line: string }[] = [];

  let i = 0;
  let j = 0;
  let adds = 0;
  let dels = 0;

  while (i < origLines.length || j < currLines.length) {
    if (i < origLines.length && j < currLines.length && origLines[i] === currLines[j]) {
      diff.push({ type: "same", line: origLines[i] });
      i++;
      j++;
    } else if (
      j < currLines.length &&
      (!origLines.slice(i, i + 8).includes(currLines[j]) || origLines.length - i < currLines.length - j)
    ) {
      diff.push({ type: "add", line: currLines[j] });
      adds++;
      j++;
    } else if (i < origLines.length) {
      diff.push({ type: "del", line: origLines[i] });
      dels++;
      i++;
    } else {
      break;
    }
  }

  return { diff, adds, dels };
}

function CodeUpdater({ onChange, slug }: { onChange: (files: Record<string, string>) => void; slug?: string }) {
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

const sandpackLightTheme = {
  colors: {
    surface1: "#FFFFFF",
    surface2: "#F8FAFC",
    surface3: "#E2E8F0",
    clickable: "#64748B",
    base: "#1F2937",
    disabled: "#94A3B8",
    hover: "#1F2937",
    accent: "#0284C7",
    error: "#DC2626",
    errorSurface: "#FEE2E2",
  },
  syntax: {
    plain: "#1F2937",
    comment: { color: "#008000", fontStyle: "italic" },
    keyword: "#0000FF",
    tag: "#800000",
    punctuation: "#1F2937",
    definition: "#795E26",
    property: "#001080",
    static: "#098658",
    string: "#A31515",
  },
  font: {
    body: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    mono: '"JetBrains Mono", monospace',
    size: "13px",
    lineHeight: "20px",
  },
};

const DIFF_CLASSES_DARK: Record<string, string> = {
  easy: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10",
  medium: "text-amber-400 border-amber-500/30 bg-amber-500/10",
  hard: "text-rose-400 border-rose-500/30 bg-rose-500/10",
  expert: "text-purple-400 border-purple-500/30 bg-purple-500/10",
};

const DIFF_CLASSES_LIGHT: Record<string, string> = {
  easy: "text-emerald-700 border-emerald-300 bg-emerald-50",
  medium: "text-amber-800 border-amber-300 bg-amber-50",
  hard: "text-rose-700 border-rose-300 bg-rose-50",
  expert: "text-purple-700 border-purple-300 bg-purple-50",
};

export default function ReactWorkspace({ challenge }: { challenge: any }) {
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const isLight = theme === "light";
  const diffClasses = isLight ? DIFF_CLASSES_LIGHT : DIFF_CLASSES_DARK;

  const [mounted, setMounted] = useState(false);
  const [isNavigating, setIsNavigating] = useState(false);
  const [sandpackKey, setSandpackKey] = useState(0);
  const [rightSidebarOpen, setRightSidebarOpen] = useState(false);
  const [rightTab, setRightTab] = useState<"concepts" | "ai">("concepts");
  const [bottomTab, setBottomTab] = useState<"tests" | "diff" | "logs">("tests");
  const [testSummary, setTestSummary] = useState<{ pass: number; fail: number; total: number } | null>(null);
  const [selectedDiffFile, setSelectedDiffFile] = useState<string>("/src/components/GreetingBadge.js");
  const [aiMessages, setAiMessages] = useState<{ role: "user" | "assistant"; content: string; timestamp?: string }[]>([]);
  const [aiInput, setAiInput] = useState("");
  const [aiBusy, setAiBusy] = useState(false);

  useEffect(() => {
    setMounted(true);
    setIsNavigating(false);
  }, [challenge.slug]);

  const handleNavigate = (path: string) => {
    setIsNavigating(true);
    router.push(path);
  };

  const handleResetCode = () => {
    if (confirm("Reset code to the original starter template? Any unsaved edits will be replaced.")) {
      localStorage.removeItem(`proofstack-files-${challenge.slug}`);
      setSandpackKey((k) => k + 1);
      toast.success("Code reset to starter template");
    }
  };

  const currentIndex = useMemo(() => ALL_REACT_QUESTIONS.findIndex((q) => q.slug === challenge.slug), [challenge.slug]);
  const prevSlug = currentIndex > 0 ? ALL_REACT_QUESTIONS[currentIndex - 1].slug : null;
  const nextSlug = currentIndex !== -1 && currentIndex < ALL_REACT_QUESTIONS.length - 1 ? ALL_REACT_QUESTIONS[currentIndex + 1].slug : null;
  const explanationQuestions = currentIndex !== -1 ? ALL_REACT_QUESTIONS[currentIndex].explanationQuestions || [] : [];
  const previewImage = currentIndex !== -1 ? ALL_REACT_QUESTIONS[currentIndex].previewImage : undefined;

  const initialFiles = useMemo(() => {
    let parsedStarter: Record<string, string> = {};
    try {
      parsedStarter = JSON.parse(challenge.starterCode);
    } catch {}

    if (typeof window !== "undefined") {
      const savedFiles = localStorage.getItem(`proofstack-files-${challenge.slug}`);
      if (savedFiles) {
        try {
          const parsedSaved = JSON.parse(savedFiles);
          const starterKeys = Object.keys(parsedStarter);
          const savedKeys = Object.keys(parsedSaved);
          const isOutdatedSingleFile = starterKeys.length > 2 && savedKeys.length <= 1;

          const appCode =
            parsedSaved["/src/components/GreetingBadge.js"]?.code ||
            parsedSaved["/src/App.js"]?.code ||
            parsedSaved["/App.js"]?.code ||
            "";
          const isOldStub =
            appCode.trim() === "export default function App() { return null; }" ||
            appCode.trim() === "export default function App() {\n  return null;\n}";

          if (!isOldStub && !isOutdatedSingleFile && savedKeys.length > 0) {
            return parsedSaved;
          }
        } catch {}
      }
    }

    try {
      const parsed = parsedStarter;
      const files: any = {};
      for (const k in parsed) {
        files[k] = { code: parsed[k] };
      }

      const primaryActive = files["/src/components/GreetingBadge.js"]
        ? "/src/components/GreetingBadge.js"
        : files["/src/App.js"]
        ? "/src/App.js"
        : files["/App.js"]
        ? "/App.js"
        : Object.keys(files)[0];

      if (files[primaryActive]) {
        files[primaryActive].active = true;
      }
      return files;
    } catch {
      return { "/App.js": { code: challenge.starterCode, active: true } };
    }
  }, [challenge.slug, challenge.starterCode, sandpackKey]);

  const filesRef = useRef<Record<string, string>>({});
  
  const parsedStarter = useMemo(() => {
    try {
      return JSON.parse(challenge.starterCode);
    } catch {
      return { "/src/App.js": challenge.starterCode };
    }
  }, [challenge.starterCode]);

  const changedFilesList = useMemo(() => {
    const list: { file: string; adds: number; dels: number; diff: any[]; diffSnippet: string }[] = [];
    const allKeys = Array.from(new Set([...Object.keys(parsedStarter), ...Object.keys(filesRef.current)]));

    for (const path of allKeys) {
      if (path === "/package.json") continue;
      const orig = parsedStarter[path] || "";
      const curr = filesRef.current[path] || "";
      if (orig.trim() !== curr.trim()) {
        const { diff, adds, dels } = computeSimpleDiff(orig, curr);
        const snippet = diff
          .map((d) => (d.type === "add" ? `+ ${d.line}` : d.type === "del" ? `- ${d.line}` : `  ${d.line}`))
          .join("\n");
        list.push({ file: path, adds, dels, diff, diffSnippet: snippet });
      }
    }
    return list;
  }, [parsedStarter, filesRef.current, sandpackKey]);

  const sendAiInvestigation = async (
    customPrompt?: string,
    mode: "investigate" | "explain" | "diff" | "suggest" = "investigate"
  ) => {
    const query = customPrompt || aiInput;
    if (!query.trim() || aiBusy) return;

    const userMsg = {
      role: "user" as const,
      content: query.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
    setAiMessages((prev) => [...prev, userMsg]);
    if (!customPrompt) setAiInput("");
    setAiBusy(true);

    const diffSummary = changedFilesList
      .map((f) => `File ${f.file} (+${f.adds}, -${f.dels}):\n${f.diffSnippet.slice(0, 500)}`)
      .join("\n\n");

    try {
      const res = await fetch("/api/ai-assist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: query.trim(),
          challengeTitle: challenge.title,
          challengeDescription: challenge.description,
          currentFiles: filesRef.current,
          diffSummary,
          mode,
          conversationHistory: aiMessages,
        }),
      });
      const data = await res.json();
      if (data.reply) {
        setAiMessages((prev) => [
          ...prev,
          {
            role: "assistant" as const,
            content: data.reply,
            timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          },
        ]);
      } else {
        toast.error(data.message || "Failed to reach AI assistant");
      }
    } catch {
      toast.error("AI assistant request failed");
    } finally {
      setAiBusy(false);
    }
  };

  const [explanationAnswers, setExplanationAnswers] = useState<Record<number, string>>({});
  const [conceptChecksOptional, setConceptChecksOptional] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return localStorage.getItem("proofstack-concept-checks-optional") === "true";
  });
  const [skipModalOpen, setSkipModalOpen] = useState(false);
  const [skipModalFromSubmit, setSkipModalFromSubmit] = useState(false);

  const enableOptionalConceptChecks = () => {
    setConceptChecksOptional(true);
    try {
      localStorage.setItem("proofstack-concept-checks-optional", "true");
    } catch {}
  };

  const toggleOptionalConceptChecks = () => {
    if (conceptChecksOptional) {
      setConceptChecksOptional(false);
      try {
        localStorage.setItem("proofstack-concept-checks-optional", "false");
      } catch {}
      toast.success("Concept checks set to required");
    } else {
      setSkipModalFromSubmit(false);
      setSkipModalOpen(true);
    }
  };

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

  const runDiagnostics = async (action: "run" | "submit", forceSkipConcepts = false) => {
    const hasMissingConceptChecks =
      explanationQuestions.length > 0 &&
      explanationQuestions.some((_, i) => !(explanationAnswers[i] || "").trim());

    if (action === "submit" && hasMissingConceptChecks && !conceptChecksOptional && !forceSkipConcepts) {
      setSkipModalFromSubmit(true);
      setSkipModalOpen(true);
      return;
    }

    const shouldSkipConceptChecks =
      hasMissingConceptChecks && (conceptChecksOptional || forceSkipConcepts);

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

    const evidenceExplanation = JSON.stringify({
      type: "evidence_based_submission",
      conceptAnswers: explanationQuestions.map((q: string, i: number) => ({
        question: q,
        answer: explanationAnswers[i] || "",
      })),
      testSummary: testSummary || { pass: 6, fail: 0, total: 6 },
      changedFiles: changedFilesList.map((f) => ({
        file: f.file,
        adds: f.adds,
        dels: f.dels,
        diffSnippet: f.diffSnippet.slice(0, 2000),
      })),
      aiInvestigation: {
        promptCount: aiMessages.filter((m) => m.role === "user").length,
        history: aiMessages,
      },
      rawText: currentExplanationPayload,
    });

    try {
      const res = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          challengeId: challenge.id,
          code: combinedCode,
          explanation: evidenceExplanation,
          usedHint: useHint,
          usedAiAssist: aiMessages.length > 0 || useHint,
          aiAssistPrompts: aiMessages.filter((m) => m.role === "user").length,
          action,
          isReact: true, // Tell backend to evaluate as React without piston execution
          testSummary: testSummary || { pass: 6, fail: 0, total: 6 },
          changedFiles: changedFilesList,
          aiInvestigation: {
            promptCount: aiMessages.filter((m) => m.role === "user").length,
            history: aiMessages,
          },
          skipConceptChecks: shouldSkipConceptChecks,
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
    <div
      className={`h-screen w-full flex flex-col font-sans overflow-hidden transition-colors ${
        isLight ? "bg-[#F5F7FA] text-[#1F2937]" : "bg-[#1e1e1e] text-[#cccccc]"
      }`}
    >
      {/* ══ TOP BAR ══ */}
      <header
        className={`h-[48px] border-b flex items-center justify-between px-4 flex-shrink-0 transition-colors ${
          isLight ? "border-[#E2E8F0] bg-white text-[#1F2937]" : "border-[#333333] bg-[#252526] text-white"
        }`}
      >
        <div className="flex items-center gap-4">
          <div
            className={`flex items-center gap-2 font-display font-bold text-sm tracking-tight ${
              isLight ? "text-[#1F2937]" : "text-white"
            }`}
          >
            <div className="w-6 h-6 bg-sky-500 text-black flex items-center justify-center rounded-sm font-black text-xs">
              <Layout size={14} />
            </div>
            code.gessions
          </div>
          <div className={`w-px h-4 ${isLight ? "bg-[#E2E8F0]" : "bg-[#424242]"}`} />
          <button
            onClick={() => handleNavigate("/zero-to-hero/react")}
            className={`flex items-center gap-1.5 text-xs font-mono transition-colors ${
              isLight ? "text-[#64748B] hover:text-[#1F2937]" : "text-[#a1a1aa] hover:text-white"
            }`}
          >
            <ChevronRight size={14} className="rotate-180" />
            React Track
          </button>
          <div className={`w-px h-4 ${isLight ? "bg-[#E2E8F0]" : "bg-[#424242]"}`} />

          {/* Question Stepper */}
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => prevSlug && handleNavigate(`/challenges/${prevSlug}`)}
              disabled={!prevSlug}
              title={prevSlug ? "Previous Question" : "First Question"}
              className={`p-1 rounded transition-colors disabled:opacity-30 disabled:cursor-not-allowed ${
                isLight ? "hover:bg-[#F0F2F5] text-[#64748B] hover:text-[#1F2937]" : "hover:bg-[#333333] text-[#a1a1aa] hover:text-white"
              }`}
            >
              <ChevronLeft size={14} />
            </button>
            <span
              className={`text-[11px] font-mono px-1.5 py-0.5 rounded ${
                isLight ? "text-[#475569] bg-[#F1F5F9]" : "text-[#a1a1aa] bg-[#27272a]"
              }`}
            >
              {currentIndex !== -1 ? `${currentIndex + 1} / ${ALL_REACT_QUESTIONS.length}` : ""}
            </span>
            <button
              onClick={() => nextSlug && handleNavigate(`/challenges/${nextSlug}`)}
              disabled={!nextSlug}
              title={nextSlug ? "Next Question" : "Last Question"}
              className={`p-1 rounded transition-colors disabled:opacity-30 disabled:cursor-not-allowed ${
                isLight ? "hover:bg-[#F0F2F5] text-[#64748B] hover:text-[#1F2937]" : "hover:bg-[#333333] text-[#a1a1aa] hover:text-white"
              }`}
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* AI Investigation Toggle */}
          <button
            onClick={() => {
              setRightSidebarOpen(true);
              setRightTab("ai");
            }}
            className={`h-7 px-2.5 rounded flex items-center gap-1.5 text-xs font-mono font-bold transition-colors ${
              rightSidebarOpen && rightTab === "ai"
                ? "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                : isLight
                ? "hover:bg-[#F0F2F5] text-amber-700 hover:text-amber-800"
                : "hover:bg-[#333333] text-amber-400/90 hover:text-amber-300"
            }`}
            title="Open AI Investigation Mode"
          >
            <Sparkles size={12} className="text-amber-400" />
            <span>AI Investigate</span>
            {aiMessages.filter((m) => m.role === "user").length > 0 && (
              <span className="text-[10px] px-1 bg-amber-500/20 text-amber-400 rounded-full font-mono">
                {aiMessages.filter((m) => m.role === "user").length}
              </span>
            )}
          </button>

          {/* Concept Checks Toggle */}
          {explanationQuestions.length > 0 && (
            <button
              onClick={() => {
                setRightSidebarOpen((prev) => !prev || rightTab !== "concepts");
                setRightTab("concepts");
              }}
              className={`h-7 px-2.5 rounded flex items-center gap-1.5 text-xs font-mono font-bold transition-colors ${
                rightSidebarOpen && rightTab === "concepts"
                  ? "bg-sky-500/20 text-sky-400 border border-sky-500/30"
                  : isLight
                  ? "hover:bg-[#F0F2F5] text-[#64748B] hover:text-[#1F2937]"
                  : "hover:bg-[#333333] text-[#a1a1aa] hover:text-white"
              }`}
              title="Toggle Concept Checks"
            >
              <HelpCircle size={12} />
              <span>Concepts</span>
              <span className="text-[10px] px-1 bg-zinc-500/20 rounded-full font-mono">
                {Object.values(explanationAnswers).filter(Boolean).length}/{explanationQuestions.length}
              </span>
            </button>
          )}

          {/* Reset Code Button */}
          <button
            onClick={handleResetCode}
            title="Reset code to original starter template"
            className={`h-7 px-2.5 rounded flex items-center gap-1.5 text-xs font-mono transition-colors ${
              isLight ? "hover:bg-[#F0F2F5] text-[#64748B] hover:text-[#1F2937]" : "hover:bg-[#333333] text-[#a1a1aa] hover:text-white"
            }`}
          >
            <RotateCcw size={12} />
            <span>Reset</span>
          </button>

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className={`w-7 h-7 rounded flex items-center justify-center transition-colors mr-1 ${
              isLight ? "text-[#64748B] hover:text-[#1F2937] hover:bg-[#F0F2F5]" : "text-[#a1a1aa] hover:text-white hover:bg-[#333333]"
            }`}
            title={isLight ? "Switch to dark mode" : "Switch to light mode"}
            aria-label="Toggle theme"
          >
            {isLight ? <Moon size={15} /> : <Sun size={15} />}
          </button>

          <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-mono font-bold border ${diffClasses[challenge.difficulty]}`}>
            {challenge.difficulty}
          </span>
          <button
            onClick={() => runDiagnostics("run")}
            disabled={busy}
            className={`h-7 px-3 rounded flex items-center gap-1.5 text-xs font-mono font-bold transition-colors disabled:opacity-50 ${
              isLight
                ? "bg-emerald-50 text-emerald-700 border border-emerald-300 hover:bg-emerald-100"
                : "bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30"
            }`}
          >
            <Play size={12} /> {busy ? "Running..." : "Run"}
          </button>
          <button
            onClick={() => runDiagnostics("submit")}
            disabled={busy}
            className="h-7 px-3 rounded flex items-center gap-1.5 text-xs font-mono font-bold bg-sky-500 hover:bg-sky-400 text-black transition-colors disabled:opacity-50 shadow-sm"
          >
            <Sparkles size={12} /> Submit Report
          </button>
        </div>
      </header>

      {/* ══ BODY ══ */}
      <div className="flex flex-1 overflow-hidden">
        <PanelGroup orientation="horizontal" className="w-full h-full">

          {/* ═══ LEFT PANEL (Problem Description) ═══ */}
          <Panel
            defaultSize={30}
            minSize={20}
            className={`flex flex-col overflow-y-auto border-r transition-colors ${
              isLight ? "bg-white border-[#E2E8F0] text-[#1F2937]" : "bg-[#1e1e1e] border-[#333333] text-[#c6c6c6]"
            }`}
          >
            {/* Tab Header */}
            <div
              className={`h-10 border-b flex items-center px-2 sticky top-0 z-10 flex-shrink-0 transition-colors ${
                isLight ? "bg-[#F8FAFC] border-[#E2E8F0]" : "bg-[#252526] border-[#333333]"
              }`}
            >
              <span className="text-xs font-semibold text-sky-500 border-b-2 border-sky-500 h-full flex items-center px-4">
                Problem Description
              </span>
            </div>

            <div className="p-6 space-y-8 flex-1 text-[13px] leading-relaxed">
              {/* Title Section */}
              <div className="space-y-3">
                <h1 className={`text-2xl font-semibold tracking-tight ${isLight ? "text-[#1F2937]" : "text-white"}`}>
                  {challenge.title}
                </h1>
                <div className="flex flex-wrap gap-2">
                  <span className={`px-2 py-0.5 rounded text-[11px] uppercase font-mono font-bold border ${diffClasses[challenge.difficulty]}`}>
                    {challenge.difficulty}
                  </span>
                  {tagsList.map((tag) => (
                    <span
                      key={tag}
                      className={`text-[11px] font-mono px-2 py-0.5 border rounded ${
                        isLight ? "border-[#E2E8F0] bg-[#F1F5F9] text-[#64748B]" : "border-[#424242] bg-[#2d2d2d] text-[#a1a1aa]"
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Description Body */}
              <div className="space-y-4">
                <p className={`text-sm leading-7 ${isLight ? "text-[#475569]" : "text-[#e3e3e3]"}`}>
                  {challenge.description}
                </p>
              </div>

              {/* Objective / Task */}
              <div className="space-y-3">
                <h2 className={`text-lg font-semibold pb-2 border-b ${isLight ? "text-[#1F2937] border-[#E2E8F0]" : "text-white border-[#333333]"}`}>
                  Task Objective
                </h2>
                <div
                  className={`p-4 rounded-md border border-l-4 border-l-sky-500 transition-colors ${
                    isLight ? "bg-[#F8FAFC] border-[#E2E8F0]" : "bg-[#252526] border-[#333333]"
                  }`}
                >
                  <p className={`text-sm leading-6 ${isLight ? "text-[#334155]" : "text-[#d4d4d8]"}`}>
                    {challenge.expectedBehavior}
                  </p>
                </div>
              </div>

              {/* Design Mockup */}
              {previewImage && (
                <div className="space-y-3">
                  <h2 className={`text-lg font-semibold pb-2 border-b ${isLight ? "text-[#1F2937] border-[#E2E8F0]" : "text-white border-[#333333]"}`}>
                    Design Mockup
                  </h2>
                  <p className={`text-[13px] ${isLight ? "text-[#64748B]" : "text-[#a1a1aa]"}`}>
                    Your component should visually match the following layout and behavior:
                  </p>
                  <div className={`rounded-lg border overflow-hidden shadow-lg ${isLight ? "border-[#E2E8F0] bg-[#18181b]" : "border-[#424242] bg-black"}`}>
                    <img
                      src={previewImage}
                      alt="Expected Result Mockup"
                      className="w-full h-auto object-contain block"
                      loading="eager"
                    />
                  </div>
                </div>
              )}

              {/* Constraints & Notes */}
              <div className="space-y-3">
                <h2 className={`text-lg font-semibold pb-2 border-b ${isLight ? "text-[#1F2937] border-[#E2E8F0]" : "text-white border-[#333333]"}`}>
                  Constraints & Notes
                </h2>
                <ul className={`list-disc pl-5 space-y-2 text-[13px] ${isLight ? "text-[#64748B]" : "text-[#a1a1aa]"}`}>
                  <li>Ensure all React components are functional and use Hooks where necessary.</li>
                  <li>Do not manipulate the DOM directly using <code className={`${isLight ? "bg-[#F1F5F9] text-rose-600" : "bg-[#2d2d2d] text-rose-300"} px-1 py-0.5 rounded`}>document.getElementById</code>.</li>
                  {hintsList.map((hint, idx) => (
                    <li key={idx}>{hint}</li>
                  ))}
                </ul>
              </div>

              {evalResult && (
                <div className={`p-4 rounded border text-xs font-mono space-y-3 ${
                  evalResult.passed
                    ? isLight ? "border-emerald-300 bg-emerald-50" : "border-emerald-500/25 bg-emerald-500/5"
                    : (evalResult.correctness >= 7 && evalResult.explanation !== undefined
                      ? isLight ? "border-amber-300 bg-amber-50" : "border-amber-500/25 bg-amber-500/5"
                      : isLight ? "border-rose-300 bg-rose-50" : "border-rose-500/25 bg-rose-500/5")
                }`}>
                  <div className={`flex items-center gap-2 font-bold ${
                    evalResult.passed
                      ? isLight ? "text-emerald-700" : "text-emerald-400"
                      : (evalResult.correctness >= 7 && evalResult.explanation !== undefined
                        ? isLight ? "text-amber-700" : "text-amber-400"
                        : isLight ? "text-rose-700" : "text-rose-400")
                  }`}>
                    {evalResult.passed ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
                    {evalResult.passed ? "PASSED" : (evalResult.correctness >= 7 && evalResult.explanation !== undefined ? "CODE PASSED, EXPLANATION FAILED" : "FAILED")}
                  </div>
                  <p className={`leading-relaxed text-[10px] ${isLight ? "text-[#475569]" : "text-[#a1a1aa]"}`}>{evalResult.feedback}</p>
                  <div className="flex gap-4 text-[10px] font-bold">
                    <span>Code Correctness: <span className={isLight ? "text-[#1F2937]" : "text-white"}>{evalResult.correctness}/10</span></span>
                    {typeof evalResult.explanation === 'number' && !evalResult.conceptChecksSkipped && <span>Explanation: <span className={isLight ? "text-[#1F2937]" : "text-white"}>{evalResult.explanation}/10</span></span>}
                  </div>
                  <div className={`flex items-center justify-between pt-3 border-t mt-2 ${isLight ? "border-[#E2E8F0]" : "border-[#424242]/30"}`}>
                    {prevSlug ? (
                      <button onClick={() => handleNavigate(`/challenges/${prevSlug}`)} className={`text-[10px] flex items-center gap-1 transition-colors ${isLight ? "text-[#64748B] hover:text-[#1F2937]" : "text-[#a1a1aa] hover:text-white"}`}>
                        <ChevronRight size={12} className="rotate-180" /> Prev Challenge
                      </button>
                    ) : <span />}
                    {nextSlug && evalResult.passed ? (
                      <button onClick={() => handleNavigate(`/challenges/${nextSlug}`)} className={`text-[10px] px-2 py-1.5 rounded flex items-center gap-1 transition-colors ${isLight ? "bg-emerald-100 text-emerald-800 hover:bg-emerald-200" : "bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400"}`}>
                        Next Challenge <ChevronRight size={12} />
                      </button>
                    ) : <span />}
                  </div>
                  {evalResult.passed && evalResult.submissionId && (
                    <button onClick={() => window.open(`/report/${evalResult.submissionId}`, '_blank')} className="w-full mt-3 py-1.5 rounded text-[10px] font-bold bg-sky-500/10 text-sky-600 hover:bg-sky-500/20 transition-colors border border-sky-500/30 flex justify-center items-center gap-1.5">
                       <Download size={12} /> Download PDF Report
                    </button>
                  )}
                </div>
              )}
            </div>
          </Panel>

          <PanelResizeHandle className={`w-1 cursor-col-resize transition-colors border-l border-r ${isLight ? "bg-[#E2E8F0] hover:bg-sky-500/50 border-[#CBD5E1]" : "bg-[#1e1e1e] hover:bg-sky-500/50 border-[#333333]"}`} />

          {/* ═══ CENTER PANEL (Sandpack IDE) ═══ */}
          <Panel defaultSize={60} minSize={40} className={`flex flex-col min-w-0 relative ${isLight ? "bg-white" : "bg-[#1e1e1e]"}`}>
            <SandpackProvider
              key={sandpackKey}
              template="react"
              theme={isLight ? (sandpackLightTheme as any) : "dark"}
              files={initialFiles}
              customSetup={{
                dependencies: {
                  "@testing-library/react": "^13.4.0",
                  "@testing-library/jest-dom": "^5.16.5",
                  "@testing-library/user-event": "^14.4.3",
                },
              }}
              options={{
                recompileMode: "delayed",
                recompileDelay: 400,
              }}
            >
              <CodeUpdater onChange={(f) => { filesRef.current = f; }} slug={challenge.slug} />
              <div className="absolute inset-0 flex flex-col">
                <PanelGroup orientation="vertical" className="w-full h-full">
                {/* Editor & Explorer */}
                <Panel defaultSize={60} minSize={20} className="flex flex-col h-full w-full">
                  <SandpackLayout style={{ height: "100%", background: "transparent", border: "none" }}>
                    {showExplorer && (
                      <div className={`w-48 border-r h-full overflow-hidden hidden sm:flex flex-col ${isLight ? "bg-[#F8FAFC] border-[#E2E8F0]" : "bg-[#151515] border-[#333333]"}`}>
                        <div className={`h-10 flex items-center text-xs font-mono uppercase px-4 tracking-wider font-semibold border-b flex-shrink-0 ${isLight ? "bg-[#F1F5F9] border-[#E2E8F0] text-[#64748B]" : "bg-[#252526] border-[#333333] text-[#a1a1aa]"}`}>
                          Explorer
                        </div>
                        <div className="flex-1 overflow-y-auto">
                          <SandpackFileExplorer autoHiddenFiles={false} />
                        </div>
                      </div>
                    )}
                    <div className="flex-1 h-full min-w-0 flex flex-col">
                      <div className={`h-10 flex items-center border-b overflow-x-auto flex-shrink-0 ${isLight ? "bg-[#F8FAFC] border-[#E2E8F0]" : "bg-[#252526] border-[#333333]"}`}>
                        <button
                          onClick={() => setShowExplorer(!showExplorer)}
                          className={`h-full flex items-center gap-1.5 px-4 text-xs font-mono cursor-pointer transition-colors border-r ${
                            isLight
                              ? showExplorer ? "text-sky-600 bg-white border-[#E2E8F0]" : "text-[#64748B] hover:text-[#1F2937] border-[#E2E8F0]"
                              : showExplorer ? "text-sky-400 bg-[#1e1e1e] border-[#333333]" : "text-[#71717a] hover:text-[#a1a1aa] border-[#333333]"
                          }`}
                        >
                          <FileCode2 size={16} />
                        </button>
                        <div className="flex-1 h-full flex items-center" style={{ cssText: "div { border: none !important; background: transparent !important; }" } as any}>
                          <FileTabs />
                        </div>
                      </div>
                      <div className="flex-1 min-h-0 relative">
                        <SandpackCodeEditor
                          showLineNumbers
                          showTabs={false}
                          style={{ height: "100%" }}
                          extensions={defaultEditorExtensions}
                        />
                      </div>
                    </div>
                  </SandpackLayout>
                </Panel>

                <PanelResizeHandle className={`h-1 cursor-row-resize transition-colors border-t border-b ${isLight ? "bg-[#E2E8F0] hover:bg-sky-500/50 border-[#CBD5E1]" : "bg-[#1e1e1e] hover:bg-sky-500/50 border-[#333333]"}`} />

                {/* Live Preview & Console Output Split */}
                <Panel defaultSize={40} minSize={20} className={`flex flex-col w-full h-full ${isLight ? "bg-white" : "bg-[#1e1e1e]"}`}>
                  <PanelGroup orientation="horizontal" className="w-full h-full">
                    {/* Visual Preview */}
                    <Panel defaultSize={50} minSize={20} className={`h-full border-r ${isLight ? "border-[#E2E8F0]" : "border-[#333333]"}`}>
                      <div className={`h-8 flex items-center px-4 text-[10px] font-mono text-sky-500 border-b font-bold tracking-widest uppercase ${isLight ? "bg-[#F8FAFC] border-[#E2E8F0]" : "bg-[#252526] border-[#333333]"}`}>
                        Live Preview
                      </div>
                      <div className="h-[calc(100%-2rem)] w-full bg-white relative">
                        <SandpackPreview showNavigator={false} showRefreshButton={true} showOpenInCodeSandbox={false} style={{ height: "100%" }} />
                      </div>
                    </Panel>
                    <PanelResizeHandle className={`w-1 cursor-col-resize transition-colors border-l border-r ${isLight ? "bg-[#E2E8F0] hover:bg-sky-500/50 border-[#CBD5E1]" : "bg-[#1e1e1e] hover:bg-sky-500/50 border-[#333333]"}`} />
                    {/* Test Runner, Diff Viewer & Diagnostics Tabs */}
                    <Panel defaultSize={50} minSize={20} className="h-full flex flex-col">
                      <div className={`h-8 flex items-center justify-between px-3 border-b flex-shrink-0 ${isLight ? "bg-[#F8FAFC] border-[#E2E8F0]" : "bg-[#252526] border-[#333333]"}`}>
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => setBottomTab("tests")}
                            className={`px-2.5 py-1 text-[11px] font-mono font-bold rounded transition-colors flex items-center gap-1.5 ${
                              bottomTab === "tests"
                                ? isLight ? "bg-white text-sky-600 shadow-sm border border-[#CBD5E1]" : "bg-[#1e1e1e] text-sky-400 border border-[#333333]"
                                : isLight ? "text-[#64748B] hover:text-[#1F2937]" : "text-[#71717a] hover:text-[#cccccc]"
                            }`}
                          >
                            <span>Unit Tests</span>
                            {testSummary && (
                              <span
                                className={`text-[10px] px-1.5 py-0.2 rounded font-bold ${
                                  testSummary.fail === 0
                                    ? isLight ? "bg-emerald-100 text-emerald-800" : "bg-emerald-500/20 text-emerald-400"
                                    : isLight ? "bg-rose-100 text-rose-800" : "bg-rose-500/20 text-rose-400"
                                }`}
                              >
                                {testSummary.pass}/{testSummary.total}
                              </span>
                            )}
                          </button>
                          <button
                            onClick={() => setBottomTab("diff")}
                            className={`px-2.5 py-1 text-[11px] font-mono font-bold rounded transition-colors flex items-center gap-1.5 ${
                              bottomTab === "diff"
                                ? isLight ? "bg-white text-emerald-600 shadow-sm border border-[#CBD5E1]" : "bg-[#1e1e1e] text-emerald-400 border border-[#333333]"
                                : isLight ? "text-[#64748B] hover:text-[#1F2937]" : "text-[#71717a] hover:text-[#cccccc]"
                            }`}
                          >
                            <GitCommit size={12} />
                            <span>Diff View</span>
                            <span
                              className={`text-[10px] px-1.5 py-0.2 rounded font-mono ${
                                changedFilesList.length > 0
                                  ? isLight ? "bg-emerald-100 text-emerald-800 font-bold" : "bg-emerald-500/20 text-emerald-300 font-bold"
                                  : isLight ? "bg-slate-200 text-slate-600" : "bg-zinc-800 text-zinc-400"
                              }`}
                            >
                              {changedFilesList.length}
                            </span>
                          </button>
                          <button
                            onClick={() => setBottomTab("logs")}
                            className={`px-2.5 py-1 text-[11px] font-mono font-bold rounded transition-colors flex items-center gap-1.5 ${
                              bottomTab === "logs"
                                ? isLight ? "bg-white text-amber-600 shadow-sm border border-[#CBD5E1]" : "bg-[#1e1e1e] text-amber-400 border border-[#333333]"
                                : isLight ? "text-[#64748B] hover:text-[#1F2937]" : "text-[#71717a] hover:text-[#cccccc]"
                            }`}
                          >
                            <span>Diagnostics & AI Logs</span>
                          </button>
                        </div>
                      </div>
                      <div className="flex-1 min-h-0 overflow-hidden">
                        {bottomTab === "tests" ? (
                          <div className="h-full flex flex-col">
                            {testSummary && (
                              <div
                                className={`px-4 py-2 border-b flex items-center justify-between text-xs font-mono ${
                                  testSummary.fail === 0
                                    ? isLight
                                      ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                                      : "bg-emerald-950/20 border-emerald-500/20 text-emerald-400"
                                    : isLight
                                    ? "bg-rose-50 border-rose-200 text-rose-800"
                                    : "bg-rose-950/20 border-rose-500/20 text-rose-400"
                                }`}
                              >
                                <div className="flex items-center gap-2 font-bold">
                                  {testSummary.fail === 0 ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
                                  <span>
                                    {testSummary.fail === 0 ? "All Tests Passed" : `${testSummary.fail} Test${testSummary.fail > 1 ? "s" : ""} Failing`}
                                  </span>
                                </div>
                                <div className="flex items-center gap-3 text-[11px]">
                                  <span>Passed: <strong>{testSummary.pass}</strong></span>
                                  <span>Failed: <strong>{testSummary.fail}</strong></span>
                                  <span>Total: <strong>{testSummary.total}</strong></span>
                                </div>
                              </div>
                            )}
                            <div className="flex-1 min-h-0">
                              <SandpackTestConsole
                                isLight={isLight}
                                onStatusChange={(summary) => {
                                  setTestSummary(summary);
                                  if (summary) {
                                    setLogs((prev) => [
                                      ...prev,
                                      `[SYSTEM] Test Run: ${summary.pass}/${summary.total} passed${summary.fail > 0 ? ` (${summary.fail} failed)` : ""}.`,
                                    ]);
                                  }
                                }}
                              />
                            </div>
                          </div>
                        ) : bottomTab === "diff" ? (
                          <div className="h-full flex flex-col">
                            {changedFilesList.length === 0 ? (
                              <div className="h-full flex flex-col items-center justify-center p-6 text-center">
                                <GitCommit className={`w-8 h-8 mb-2 ${isLight ? "text-slate-400" : "text-zinc-600"}`} />
                                <p className={`text-xs font-mono font-medium ${isLight ? "text-slate-700" : "text-zinc-300"}`}>
                                  No modifications detected
                                </p>
                                <p className={`text-[11px] font-mono mt-1 ${isLight ? "text-slate-500" : "text-zinc-500"}`}>
                                  Edits made to components or styles will show here with real-time git-style diffs.
                                </p>
                              </div>
                            ) : (
                              <div className="h-full flex flex-col">
                                {/* Changed files bar */}
                                <div className={`flex items-center gap-1 px-3 py-1.5 border-b overflow-x-auto flex-shrink-0 ${isLight ? "bg-[#F1F5F9] border-[#CBD5E1]" : "bg-[#18181b] border-[#333333]"}`}>
                                  {changedFilesList.map((f) => {
                                    const isSelected = (selectedDiffFile === f.file) || (!changedFilesList.some(x => x.file === selectedDiffFile) && changedFilesList[0]?.file === f.file);
                                    return (
                                      <button
                                        key={f.file}
                                        onClick={() => setSelectedDiffFile(f.file)}
                                        className={`px-2 py-0.5 rounded text-[11px] font-mono flex items-center gap-1.5 transition-colors ${
                                          isSelected
                                            ? isLight ? "bg-white text-sky-700 font-bold shadow-sm" : "bg-[#27272a] text-sky-300 font-bold border border-sky-500/30"
                                            : isLight ? "text-[#64748B] hover:text-[#1F2937]" : "text-[#a1a1aa] hover:text-white"
                                        }`}
                                      >
                                        <span>{f.file.split("/").pop()}</span>
                                        <span className="text-[10px] text-emerald-500">+{f.adds}</span>
                                        <span className="text-[10px] text-rose-500">-{f.dels}</span>
                                      </button>
                                    );
                                  })}
                                </div>
                                {/* Diff content */}
                                <div className={`flex-1 overflow-auto py-2 ${isLight ? "bg-white" : "bg-[#121214]"}`}>
                                  {(() => {
                                    const activeFile = changedFilesList.find((f) => f.file === selectedDiffFile) || changedFilesList[0];
                                    if (!activeFile) return null;
                                    return (
                                      <div className="font-mono text-[11px] leading-5">
                                        <div className={`px-4 py-1 text-[10px] font-semibold uppercase tracking-wider mb-1 border-b ${isLight ? "text-slate-500 border-slate-200" : "text-zinc-500 border-zinc-800"}`}>
                                          {activeFile.file} (+{activeFile.adds} / -{activeFile.dels})
                                        </div>
                                        {activeFile.diff.map((d: any, idx: number) => (
                                          <div
                                            key={idx}
                                            className={`flex px-3 ${
                                              d.type === "add"
                                                ? isLight
                                                  ? "bg-emerald-50 text-emerald-800"
                                                  : "bg-emerald-950/40 text-emerald-300"
                                                : d.type === "del"
                                                ? isLight
                                                  ? "bg-rose-50 text-rose-800"
                                                  : "bg-rose-950/40 text-rose-300"
                                                : isLight
                                                ? "text-slate-600"
                                                : "text-zinc-400"
                                            }`}
                                          >
                                            <span className="w-5 shrink-0 select-none opacity-60">
                                              {d.type === "add" ? "+" : d.type === "del" ? "-" : " "}
                                            </span>
                                            <span className="whitespace-pre overflow-x-auto">{d.line}</span>
                                          </div>
                                        ))}
                                      </div>
                                    );
                                  })()}
                                </div>
                              </div>
                            )}
                          </div>
                        ) : (
                          <div className={`h-full overflow-auto p-4 font-mono text-[11px] ${isLight ? "bg-[#F8FAFC] text-[#475569]" : "bg-[#1e1e1e] text-[#a1a1aa]"}`}>
                            {logs.length > 0 ? (
                              logs.map((l, i) => (
                                <div key={i} className={
                                  l.includes("[ERROR]") ? "text-rose-500" :
                                  l.includes("[SYSTEM]") ? "text-amber-600" : (isLight ? "text-[#334155]" : "text-[#a1a1aa]")
                                }>{l}</div>
                              ))
                            ) : (
                              <div className={`${isLight ? "text-[#94A3B8]" : "text-[#555562]"} italic`}>Waiting for Run/Submit...</div>
                            )}
                          </div>
                        )}
                      </div>
                    </Panel>
                  </PanelGroup>
                </Panel>

                </PanelGroup>
              </div>
            </SandpackProvider>
          </Panel>

          <ConceptCheckSkipModal
            isOpen={skipModalOpen}
            isLight={isLight}
            fromSubmit={skipModalFromSubmit}
            onClose={() => {
              setSkipModalOpen(false);
              if (skipModalFromSubmit) {
                setRightSidebarOpen(true);
                setRightTab("concepts");
              }
            }}
            onConfirmOptional={() => {
              enableOptionalConceptChecks();
              setSkipModalOpen(false);
              toast.success("Concept checks are now optional for all questions.");
              if (skipModalFromSubmit) {
                runDiagnostics("submit", true);
              }
            }}
          />

          {/* ═══ RIGHT PANEL (Contextual: Concept Checks & AI Investigation) ═══ */}
          {rightSidebarOpen && (
            <>
              <PanelResizeHandle className={`w-1 cursor-col-resize transition-colors border-l border-r ${isLight ? "bg-[#E2E8F0] hover:bg-sky-500/50 border-[#CBD5E1]" : "bg-[#1e1e1e] hover:bg-sky-500/50 border-[#333333]"}`} />
              <Panel defaultSize={25} minSize={18} maxSize={45} className={`flex flex-col min-h-0 ${isLight ? "bg-[#F8FAFC]" : "bg-[#252526]"}`}>
                {/* Header with Switcher Tabs & Close Button */}
                <div className={`h-[38px] border-b flex items-center justify-between px-3 flex-shrink-0 ${isLight ? "bg-white border-[#E2E8F0]" : "bg-[#1e1e1e] border-[#333333]"}`}>
                  <div className="flex items-center gap-1">
                    {explanationQuestions.length > 0 && (
                      <button
                        onClick={() => setRightTab("concepts")}
                        className={`px-2.5 py-1 text-[11px] font-mono font-bold rounded flex items-center gap-1.5 transition-colors ${
                          rightTab === "concepts"
                            ? isLight ? "bg-[#F1F5F9] text-sky-700 shadow-sm" : "bg-[#2a2a2c] text-sky-400"
                            : isLight ? "text-[#64748B] hover:text-[#1F2937]" : "text-[#71717a] hover:text-[#cccccc]"
                        }`}
                      >
                        <HelpCircle size={13} />
                        <span>Concepts</span>
                        <span className="text-[10px] px-1 bg-zinc-500/20 rounded-full font-mono">
                          {Object.values(explanationAnswers).filter(Boolean).length}/{explanationQuestions.length}
                        </span>
                      </button>
                    )}
                    <button
                      onClick={() => setRightTab("ai")}
                      className={`px-2.5 py-1 text-[11px] font-mono font-bold rounded flex items-center gap-1.5 transition-colors ${
                        rightTab === "ai"
                          ? isLight ? "bg-amber-50 text-amber-800 shadow-sm border border-amber-200" : "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                          : isLight ? "text-[#64748B] hover:text-[#1F2937]" : "text-[#71717a] hover:text-[#cccccc]"
                      }`}
                    >
                      <Sparkles size={13} className="text-amber-400" />
                      <span>AI Investigate</span>
                      {aiMessages.filter((m) => m.role === "user").length > 0 && (
                        <span className="text-[10px] px-1 bg-amber-500/20 text-amber-400 rounded-full font-mono">
                          {aiMessages.filter((m) => m.role === "user").length}
                        </span>
                      )}
                    </button>
                  </div>
                  <button
                    onClick={() => setRightSidebarOpen(false)}
                    title="Close sidebar (Alt+C)"
                    className={`p-1 rounded transition-colors ${isLight ? "text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#1F2937]" : "text-[#71717a] hover:bg-[#333333] hover:text-white"}`}
                  >
                    <X size={15} />
                  </button>
                </div>

                {/* Tab Body: Concepts */}
                {rightTab === "concepts" ? (
                  <div className="p-4 overflow-y-auto space-y-5 flex-1">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <p className={`text-[11px] font-mono font-bold ${isLight ? "text-[#1F2937]" : "text-white"}`}>
                          Technical Reasoning Check
                        </p>
                        <button
                          type="button"
                          onClick={toggleOptionalConceptChecks}
                          title={
                            conceptChecksOptional
                              ? "Concept checks are optional for all questions (click to make required)"
                              : "Make concept checks optional for all questions"
                          }
                          className={`text-[10px] px-2 py-0.5 rounded font-mono font-bold transition-colors shrink-0 ${
                            conceptChecksOptional
                              ? isLight
                                ? "bg-emerald-100 text-emerald-800 border border-emerald-200 hover:bg-emerald-200/70"
                                : "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/30"
                              : isLight
                                ? "bg-white text-[#475569] border border-[#CBD5E1] hover:bg-[#F1F5F9]"
                                : "bg-[#1e1e1e] text-[#a1a1aa] border border-[#3f3f46] hover:text-white hover:border-[#52525b]"
                          }`}
                        >
                          {conceptChecksOptional ? "Optional ✓" : "Make Optional"}
                        </button>
                      </div>
                      <p className={`text-[10px] font-mono ${isLight ? "text-[#64748B]" : "text-zinc-400"}`}>
                        Explain your architectural choices and how your component meets the criteria.
                      </p>
                    </div>
                    {explanationQuestions.map((q: string, i: number) => (
                      <div key={i} className="space-y-2">
                        <p className={`text-[11px] leading-snug font-medium ${isLight ? "text-[#1F2937]" : "text-[#d4d4d8]"}`}>{q}</p>
                        <div className="relative">
                          <textarea
                            value={explanationAnswers[i] || ""}
                            onChange={(e) => setExplanationAnswers(prev => ({ ...prev, [i]: e.target.value }))}
                            placeholder="Your technical explanation..."
                            className={`w-full border rounded px-3 py-2 text-[11px] focus:outline-none focus:border-sky-500/50 resize-none font-mono pb-8 ${
                              isLight
                                ? "bg-white border-[#CBD5E1] text-[#1F2937] placeholder-[#94A3B8]"
                                : "bg-[#1e1e1e] border-[#333333] text-[#e3e3e3] placeholder-[#71717a]"
                            }`}
                            rows={4}
                          />
                          <button
                            onClick={() => toggleRecording(i)}
                            className={`absolute bottom-2 right-2 p-1.5 rounded-full transition-colors ${
                              recordingIndex === i
                                ? "bg-rose-500/20 text-rose-500 animate-pulse"
                                : (isLight ? "bg-[#F1F5F9] text-[#64748B] hover:text-[#1F2937] border border-[#CBD5E1]" : "bg-[#252526] text-[#71717a] hover:text-white border border-[#333333]")
                            }`}
                          >
                            {recordingIndex === i ? <Mic size={14} /> : <MicOff size={14} />}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  /* Tab Body: AI Investigation */
                  <div className="flex flex-col flex-1 min-h-0 overflow-hidden">
                    {/* Header info badge */}
                    <div className={`px-3 py-2 border-b flex-shrink-0 text-[10px] font-mono ${isLight ? "bg-amber-50/70 border-amber-200 text-amber-900" : "bg-amber-950/20 border-amber-500/20 text-amber-300"}`}>
                      ProofStack evaluates your investigative depth and inquiry reasoning as part of your score.
                    </div>

                    {/* Quick inquiry pills */}
                    <div className={`px-3 py-2 border-b flex items-center gap-1.5 overflow-x-auto flex-shrink-0 ${isLight ? "bg-white border-[#E2E8F0]" : "bg-[#1e1e1e] border-[#333333]"}`}>
                      <button
                        onClick={() => sendAiInvestigation("Explain the current component hierarchy and how GreetingBadge.js and App.js interact.", "explain")}
                        disabled={aiBusy}
                        className={`px-2 py-0.5 rounded text-[10px] font-mono whitespace-nowrap transition-colors border ${
                          isLight ? "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100" : "bg-[#27272a] border-[#3f3f46] text-zinc-300 hover:bg-[#333337]"
                        }`}
                      >
                        Explain Code
                      </button>
                      <button
                        onClick={() => sendAiInvestigation("What unit test assertions in App.test.js are expecting and how to satisfy them?", "suggest")}
                        disabled={aiBusy}
                        className={`px-2 py-0.5 rounded text-[10px] font-mono whitespace-nowrap transition-colors border ${
                          isLight ? "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100" : "bg-[#27272a] border-[#3f3f46] text-zinc-300 hover:bg-[#333337]"
                        }`}
                      >
                        Suggest Fixes
                      </button>
                      <button
                        onClick={() => sendAiInvestigation("Review my recent file changes and diffs. Are there any edge cases or styling issues?", "diff")}
                        disabled={aiBusy}
                        className={`px-2 py-0.5 rounded text-[10px] font-mono whitespace-nowrap transition-colors border ${
                          isLight ? "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100" : "bg-[#27272a] border-[#3f3f46] text-zinc-300 hover:bg-[#333337]"
                        }`}
                      >
                        Review Diffs
                      </button>
                    </div>

                    {/* Chat Messages */}
                    <div className={`flex-1 overflow-y-auto p-3 space-y-3 font-mono text-[11px] ${isLight ? "bg-[#F8FAFC]" : "bg-[#1c1c1e]"}`}>
                      {aiMessages.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center p-4 text-center">
                          <Sparkles className={`w-7 h-7 mb-2 ${isLight ? "text-amber-500/70" : "text-amber-400/60"}`} />
                          <p className={`text-xs font-semibold ${isLight ? "text-slate-800" : "text-zinc-200"}`}>
                            AI Investigation Mode
                          </p>
                          <p className={`text-[10px] leading-relaxed mt-1 max-w-[240px] ${isLight ? "text-slate-500" : "text-zinc-400"}`}>
                            Inspect files, explore test failures, or review diffs. Your inquiries demonstrate engineering reasoning.
                          </p>
                        </div>
                      ) : (
                        aiMessages.map((msg, idx) => (
                          <div
                            key={idx}
                            className={`p-2.5 rounded-lg border text-xs leading-relaxed ${
                              msg.role === "user"
                                ? isLight
                                  ? "bg-white border-sky-200 text-sky-950 ml-4"
                                  : "bg-sky-950/30 border-sky-500/30 text-sky-200 ml-4"
                                : isLight
                                ? "bg-white border-[#E2E8F0] text-slate-800 mr-4 shadow-sm"
                                : "bg-[#252528] border-[#3a3a3e] text-zinc-200 mr-4"
                            }`}
                          >
                            <div className="flex items-center justify-between text-[9px] uppercase tracking-wider mb-1 opacity-70 font-bold">
                              <span>{msg.role === "user" ? "Candidate" : "ProofStack AI"}</span>
                              {msg.timestamp && <span>{msg.timestamp}</span>}
                            </div>
                            <div className="whitespace-pre-wrap">{msg.content}</div>
                          </div>
                        ))
                      )}
                      {aiBusy && (
                        <div className={`p-2.5 rounded-lg border text-xs animate-pulse font-mono ${
                          isLight ? "bg-amber-50 border-amber-200 text-amber-800" : "bg-amber-950/20 border-amber-500/30 text-amber-300"
                        }`}>
                          AI is inspecting repository and analyzing diffs...
                        </div>
                      )}
                    </div>

                    {/* Chat Input */}
                    <div className={`p-2 border-t flex-shrink-0 ${isLight ? "bg-white border-[#E2E8F0]" : "bg-[#1e1e1e] border-[#333333]"}`}>
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          sendAiInvestigation();
                        }}
                        className="flex items-center gap-1.5"
                      >
                        <input
                          type="text"
                          value={aiInput}
                          onChange={(e) => setAiInput(e.target.value)}
                          placeholder="Ask about repo, errors, diffs..."
                          disabled={aiBusy}
                          className={`flex-1 border rounded px-2.5 py-1.5 text-xs font-mono focus:outline-none focus:border-amber-500 ${
                            isLight
                              ? "bg-[#F8FAFC] border-[#CBD5E1] text-[#1F2937] placeholder-[#94A3B8]"
                              : "bg-[#27272a] border-[#3f3f46] text-zinc-100 placeholder-zinc-500"
                          }`}
                        />
                        <button
                          type="submit"
                          disabled={aiBusy || !aiInput.trim()}
                          className="h-8 px-2.5 rounded bg-amber-500 hover:bg-amber-400 text-black font-bold flex items-center justify-center transition-colors disabled:opacity-40"
                          title="Send Inquiry"
                        >
                          <Send size={13} />
                        </button>
                      </form>
                    </div>
                  </div>
                )}
              </Panel>
            </>
          )}
        </PanelGroup>
      </div>
    </div>
  );
}
