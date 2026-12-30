"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Terminal, Play, HelpCircle, Sparkles, Clock, FileCode2, BarChart2, Activity, ChevronRight, ChevronLeft, CheckCircle2, XCircle, LayoutGrid, Columns, Rows, Mic, MicOff, Download, Search, Sun, Moon, RotateCcw } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import IDESkeleton from "@/components/IDESkeleton";
import { Panel, Group as PanelGroup, Separator as PanelResizeHandle } from "react-resizable-panels";
import {
  SandpackProvider,
  SandpackLayout,
  SandpackCodeEditor,
  SandpackFileExplorer,
  FileTabs,
  useActiveCode,
  useSandpack,
} from "@codesandbox/sandpack-react";
import { ALL_JAVA_QUESTIONS } from "@/data/zeroToHeroJava";
import { ALL_INFOSYS_QUESTIONS } from "@/data/zeroToHeroInfosys";
import { ALL_JAVA_EXAM_PREP_QUESTIONS } from "@/data/javaExamPrep";
import { ALL_JAVASCRIPT_QUESTIONS } from "@/data/zeroToHeroJavaScript";
import { MarkdownView } from "@/components/MarkdownView";
import { CustomFileExplorer } from "@/components/CustomFileExplorer";
import { defaultEditorExtensions } from "@/components/editorExtensions";
import { ConceptCheckSkipModal } from "@/components/ConceptCheckSkipModal";

function CodeUpdater({
  onChange,
  onFilesChange,
  slug,
  isMultiFile,
}: {
  onChange: (newCode: string) => void;
  onFilesChange?: (files: Record<string, string>) => void;
  slug?: string;
  isMultiFile?: boolean;
}) {
  const { code } = useActiveCode();
  const { sandpack } = useSandpack();

  useEffect(() => {
    if (isMultiFile && onFilesChange) {
      const files: Record<string, string> = {};
      for (const path in sandpack.files) {
        if (!sandpack.files[path].hidden && (path.endsWith(".java") || path.endsWith(".py") || path.endsWith(".js"))) {
          files[path.replace(/^\/+/, "")] = sandpack.files[path].code;
        }
      }
      onFilesChange(files);
      if (slug && Object.keys(files).length > 0) {
        localStorage.setItem(`proofstack-files-${slug}`, JSON.stringify(files));
      }
    } else {
      onChange(code);
      if (slug && code) {
        localStorage.setItem(`proofstack-code-${slug}`, code);
      }
    }
  }, [code, sandpack.files, onChange, onFilesChange, slug, isMultiFile]);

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

const DIFF_CLASSES_DARK: Record<string, string> = {
  easy: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10",
  medium: "text-amber-400 border-amber-500/30 bg-amber-500/10",
  hard: "text-rose-400 border-rose-500/30 bg-rose-500/10",
  expert: "text-purple-400 border-purple-500/30 bg-purple-500/10",
};

const DIFF_CLASSES_LIGHT: Record<string, string> = {
  easy: "text-emerald-700 border-emerald-300 bg-emerald-50 font-semibold",
  medium: "text-amber-700 border-amber-300 bg-amber-50 font-semibold",
  hard: "text-rose-700 border-rose-300 bg-rose-50 font-semibold",
  expert: "text-purple-700 border-purple-300 bg-purple-50 font-semibold",
};

const sandpackLightTheme = {
  colors: {
    surface1: "#FFFFFF",
    surface2: "#F8FAFC",
    surface3: "#E2E8F0",
    clickable: "#64748B",
    base: "#1F2937",
    disabled: "#94A3B8",
    hover: "#1F2937",
    accent: "#D97706",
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

interface TestCaseItem {
  input?: string;
  expectedOutput?: string;
  actualOutput?: string;
  passed?: boolean;
  isHidden?: boolean;
  stderr?: string;
  [key: string]: any;
}

export default function ChallengeWorkspace({ challenge, completedSlugs: initialCompletedSlugs = [] }: { challenge: Challenge; completedSlugs?: string[] }) {
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const isLight = theme === "light";
  const diffClasses = isLight ? DIFF_CLASSES_LIGHT : DIFF_CLASSES_DARK;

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

  const allQuestions = useMemo(() => [...ALL_JAVA_QUESTIONS, ...ALL_JAVASCRIPT_QUESTIONS, ...ALL_INFOSYS_QUESTIONS, ...ALL_JAVA_EXAM_PREP_QUESTIONS], []);
  const isJavaTrack = useMemo(() => ALL_JAVA_QUESTIONS.some(q => q.slug === challenge.slug), [challenge.slug]);
  const isJsTrack = useMemo(() => ALL_JAVASCRIPT_QUESTIONS.some(q => q.slug === challenge.slug), [challenge.slug]);
  const isInfosysTrack = useMemo(() => ALL_INFOSYS_QUESTIONS.some(q => q.slug === challenge.slug), [challenge.slug]);
  const isJavaExamPrepTrack = useMemo(() => ALL_JAVA_EXAM_PREP_QUESTIONS.some(q => q.slug === challenge.slug), [challenge.slug]);

  const trackQuestions = useMemo(() => {
    if (isJavaExamPrepTrack) return ALL_JAVA_EXAM_PREP_QUESTIONS;
    if (isJavaTrack) return ALL_JAVA_QUESTIONS;
    if (isJsTrack) return ALL_JAVASCRIPT_QUESTIONS;
    if (isInfosysTrack) return ALL_INFOSYS_QUESTIONS;
    return allQuestions;
  }, [isJavaExamPrepTrack, isJavaTrack, isJsTrack, isInfosysTrack, allQuestions]);

  const currentTrackIndex = useMemo(() => trackQuestions.findIndex(q => q.slug === challenge.slug), [challenge.slug, trackQuestions]);
  const currentIndex = useMemo(() => allQuestions.findIndex(q => q.slug === challenge.slug), [challenge.slug, allQuestions]);
  const prevSlug = currentTrackIndex > 0 ? trackQuestions[currentTrackIndex - 1].slug : null;
  const nextSlug = currentTrackIndex !== -1 && currentTrackIndex < trackQuestions.length - 1 ? trackQuestions[currentTrackIndex + 1].slug : null;
  const explanationQuestions: string[] = currentIndex !== -1 ? (allQuestions[currentIndex] as any).explanationQuestions || [] : [];

  const isMultiFile = useMemo(() => {
    try {
      const parsed = JSON.parse(challenge.starterCode);
      if (typeof parsed === "object" && parsed !== null) {
        const keys = Object.keys(parsed);
        return keys.length > 1 || keys.some(k => k.includes(".java") || k.includes(".js"));
      }
    } catch { }
    return false;
  }, [challenge.starterCode]);

  const filesRef = useRef<Record<string, string>>({});

  const isUntouchedLegacyJsStarter = (code: string) => {
    const compact = code
      .replace(/\/\/.*$/gm, "")
      .replace(/\/\*[\s\S]*?\*\//g, "")
      .replace(/\s+/g, "");
    return (
      compact === "constfs=require('fs');functionmain(){constnumbers=fs.readFileSync(0,'utf-8').trim().split(/\\s+/).map(Number);}main();" ||
      compact === "constfs=require('fs');functionmain(){constinput=fs.readFileSync(0,'utf-8').trim();}main();" ||
      compact === "constfs=require('fs');functionmain(){constlines=fs.readFileSync(0,'utf-8').trim().split('\\n');}main();" ||
      compact === "constfs=require('fs');functionmain(){constinput=fs.readFileSync(0,'utf-8').trim();constdata=JSON.parse(input);}main();" ||
      /^functionsolve\([a-zA-Z0-9_,]*\)\{\}$/.test(compact)
    );
  };

  const initialCode = useMemo(() => {
    let starter = challenge.starterCode;
    try {
      const parsed = JSON.parse(challenge.starterCode);
      starter = parsed["Main.java"] || parsed["/Main.java"] || parsed["main.js"] || parsed["/main.js"] || parsed["workspace.tsx"] || parsed["workspace.py"] || challenge.starterCode;
    } catch { }
    if (typeof window !== "undefined") {
      const savedCode = localStorage.getItem(`proofstack-code-${challenge.slug}`);
      if (savedCode && !isUntouchedLegacyJsStarter(savedCode)) return savedCode;
    }
    return starter;
  }, [challenge.slug, challenge.starterCode]);

  const codeRef = useRef(initialCode);

  useEffect(() => {
    codeRef.current = initialCode;
  }, [initialCode]);

  const mainFileName = challenge.language === "python" ? "/Main.py" : (challenge.language === "javascript" || challenge.language === "js") ? "/main.js" : "/Main.java";

  const files = useMemo(() => {
    if (!isMultiFile) {
      return {
        [mainFileName]: { code: initialCode, active: true },
        "/index.html": { code: "<!-- hidden -->", hidden: true },
        "/index.js": { code: "// hidden", hidden: true },
        "/package.json": { code: "{}", hidden: true },
        "/styles.css": { code: "/* hidden */", hidden: true },
      };
    }

    let parsedStarter: Record<string, string> = {};
    try {
      parsedStarter = JSON.parse(challenge.starterCode);
    } catch { }

    let savedFiles: Record<string, string> = {};
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem(`proofstack-files-${challenge.slug}`);
      if (saved) {
        try { savedFiles = JSON.parse(saved); } catch { }
      }
    }

    const res: Record<string, any> = {};
    const keys = Object.keys(parsedStarter);
    const normKeys = keys.map(k => k.startsWith("/") ? k : `/${k}`);
    const activeKey = normKeys.includes("/Employee.java")
      ? "/Employee.java"
      : normKeys.includes("/Main.java")
        ? "/Main.java"
        : (normKeys[0] || "/Employee.java");

    keys.forEach((k) => {
      const normKey = k.startsWith("/") ? k : `/${k}`;
      const bareKey = k.replace(/^\/+/, "");
      const savedVal = savedFiles[bareKey] ?? savedFiles[normKey];
      const savedStr = typeof savedVal === "string" ? savedVal : (savedVal as any)?.code;
      const useSaved = typeof savedStr === "string" && !isUntouchedLegacyJsStarter(savedStr);
      const content = useSaved ? savedVal : parsedStarter[k];
      res[normKey] = {
        code: typeof content === "string" ? content : (content as any)?.code || "",
        active: normKey === activeKey,
      };
    });

    res["/index.html"] = { code: "<!-- hidden -->", hidden: true };
    res["/index.js"] = { code: "// hidden", hidden: true };
    res["/package.json"] = { code: "{}", hidden: true };
    res["/styles.css"] = { code: "/* hidden */", hidden: true };

    return res;
  }, [challenge.slug, challenge.starterCode, initialCode, isMultiFile, mainFileName]);

  const visibleFileNames = useMemo(() => {
    if (!isMultiFile) return [mainFileName];
    return Object.keys(files).filter(f => !files[f].hidden);
  }, [files, isMultiFile, mainFileName]);

  const [explanationAnswers, setExplanationAnswers] = useState<Record<number, string>>({});

  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem(`proofstack-answers-${challenge.slug}`);
      if (saved) {
        try {
          setExplanationAnswers(JSON.parse(saved));
        } catch { }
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
    const localCode = localStorage.getItem(isMultiFile ? `proofstack-files-${challenge.slug}` : `proofstack-code-${challenge.slug}`);
    if (!localCode) {
      fetch(`/api/drafts?challengeId=${challenge.id}`)
        .then(r => r.json())
        .then(data => {
          if (data.draft) {
            let didUpdateCode = false;
            if (data.draft.code) {
              let hasUntouchedLegacy = isUntouchedLegacyJsStarter(data.draft.code);
              if (!hasUntouchedLegacy) {
                try {
                  const parsedDraft = JSON.parse(data.draft.code);
                  const mainJs = parsedDraft?.["main.js"] ?? parsedDraft?.["/main.js"];
                  if (typeof mainJs === "string" && isUntouchedLegacyJsStarter(mainJs)) {
                    hasUntouchedLegacy = true;
                  }
                } catch { }
              }
              if (hasUntouchedLegacy) {
                if (isMultiFile) {
                  localStorage.setItem(`proofstack-files-${challenge.slug}`, challenge.starterCode);
                }
              } else {
                if (isMultiFile) {
                  localStorage.setItem(`proofstack-files-${challenge.slug}`, data.draft.code);
                } else {
                  localStorage.setItem(`proofstack-code-${challenge.slug}`, data.draft.code);
                }
                didUpdateCode = true;
              }
            }
            if (data.draft.explanation) {
              localStorage.setItem(`proofstack-answers-${challenge.slug}`, data.draft.explanation);
              try { setExplanationAnswers(JSON.parse(data.draft.explanation)); } catch { }
            }
            if (didUpdateCode) {
              window.location.reload();
            }
          }
        }).catch(() => { });
    }
  }, [challenge.id, challenge.slug, isMultiFile]);

  // Cloud autosave
  useEffect(() => {
    const interval = setInterval(() => {
      const currentCodePayload = isMultiFile && Object.keys(filesRef.current).length > 0
        ? JSON.stringify(filesRef.current)
        : codeRef.current;
      fetch("/api/drafts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          challengeId: challenge.id,
          code: currentCodePayload,
          explanation: JSON.stringify(explanationAnswers)
        })
      }).catch(() => { });
    }, 5000);
    return () => clearInterval(interval);
  }, [challenge.id, explanationAnswers, isMultiFile]);

  const handleResetCode = async () => {
    if (confirm("Reset code to the original starter template? Any unsaved edits will be replaced.")) {
      try {
        await fetch("/api/drafts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            challengeId: challenge.id,
            code: challenge.starterCode,
            explanation: JSON.stringify(explanationAnswers),
          }),
        });
      } catch { }
      if (isMultiFile) {
        localStorage.setItem(`proofstack-files-${challenge.slug}`, challenge.starterCode);
      } else {
        localStorage.removeItem(`proofstack-code-${challenge.slug}`);
      }
      window.location.reload();
    }
  };

  const [useHint, setUseHint] = useState(false);
  const [hintsOpen, setHintsOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);
  const [evalResult, setEvalResult] = useState<any>(null);
  const [testResults, setTestResults] = useState<TestCaseItem[]>([]);
  const [activeTestTab, setActiveTestTab] = useState<number>(0);
  const [activeTab, setActiveTab] = useState<"output" | "testcases" | "terminal">("output");
  const [showExplorer, setShowExplorer] = useState(isMultiFile);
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

  const hintsList: string[] = typeof challenge.hints === "string" ? JSON.parse(challenge.hints || "[]") : (challenge.hints || []);
  const tagsList: string[] = typeof challenge.tags === "string" ? JSON.parse(challenge.tags || "[]") : (challenge.tags || []);
  const sourceQ = currentTrackIndex !== -1 ? trackQuestions[currentTrackIndex] : (currentIndex !== -1 ? allQuestions[currentIndex] : null);
  const testCases: TestCaseItem[] = (sourceQ as any)?.testCases || [];

  const [completedSlugs, setCompletedSlugs] = useState<string[]>(() => {
    const list = [...(initialCompletedSlugs || [])];
    if (typeof window !== "undefined") {
      try {
        const saved = localStorage.getItem("proofstack_completed_slugs");
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed)) {
            parsed.forEach((s: string) => {
              if (!list.includes(s)) list.push(s);
            });
          }
        }
      } catch { }
    }
    return list;
  });

  const completedSlugsSet = useMemo(() => new Set(completedSlugs), [completedSlugs]);

  const completedCount = useMemo(() => {
    return trackQuestions.filter(q => completedSlugsSet.has(q.slug)).length;
  }, [trackQuestions, completedSlugsSet]);

  const completedPercent = trackQuestions.length > 0
    ? Math.round((completedCount / trackQuestions.length) * 100)
    : 0;

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [conceptChecksOpen, setConceptChecksOpen] = useState(true);
  const [conceptChecksOptional, setConceptChecksOptional] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return localStorage.getItem("proofstack-concept-checks-optional") === "true";
  });
  const [skipModalOpen, setSkipModalOpen] = useState(false);
  const [skipModalFromSubmit, setSkipModalFromSubmit] = useState(false);
  const [sidebarFilter, setSidebarFilter] = useState<"all" | "completed" | "pending">("all");
  const [sidebarSearch, setSidebarSearch] = useState("");
  const activeQuestionRef = useRef<HTMLButtonElement | null>(null);

  const enableOptionalConceptChecks = () => {
    setConceptChecksOptional(true);
    try {
      localStorage.setItem("proofstack-concept-checks-optional", "true");
    } catch { }
  };

  const toggleOptionalConceptChecks = () => {
    if (conceptChecksOptional) {
      setConceptChecksOptional(false);
      try {
        localStorage.setItem("proofstack-concept-checks-optional", "false");
      } catch { }
      toast.success("Concept checks set to required");
    } else {
      setSkipModalFromSubmit(false);
      setSkipModalOpen(true);
    }
  };

  useEffect(() => {
    if (isSidebarOpen && activeQuestionRef.current) {
      activeQuestionRef.current.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  }, [isSidebarOpen]);

  const filteredQuestions = useMemo(() => {
    return trackQuestions.filter((q, idx) => {
      const isDone = completedSlugsSet.has(q.slug);
      if (sidebarFilter === "completed" && !isDone) return false;
      if (sidebarFilter === "pending" && isDone) return false;
      if (sidebarSearch.trim()) {
        const term = sidebarSearch.toLowerCase();
        const matchesNum = String(idx + 1).includes(term);
        const matchesTitle = q.title.toLowerCase().includes(term);
        const matchesDiff = q.difficulty?.toLowerCase().includes(term);
        if (!matchesNum && !matchesTitle && !matchesDiff) return false;
      }
      return true;
    });
  }, [trackQuestions, completedSlugsSet, sidebarFilter, sidebarSearch]);

  const runDiagnostics = async (action: "run" | "submit", forceSkipConcepts = false) => {
    const hasMissingConceptChecks =
      !isInfosysTrack &&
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
    setTestResults([]);

    const steps = [
      "[SYSTEM] Preparing execution environment...",
      action === "run"
        ? "[SYSTEM] Compiling & running sample test cases..."
        : isInfosysTrack
          ? "[SYSTEM] Compiling & running all test cases..."
          : "[SYSTEM] Compiling, testing, and evaluating your solution...",
    ];

    for (let i = 0; i < steps.length; i++) {
      setLogs((prev) => [...prev, steps[i]]);
      await new Promise((r) => setTimeout(r, 400));
    }

    // For Infosys track: bypass AI evaluation
    const currentExplanationPayload = isInfosysTrack
      ? "Infosys track bypass"
      : explanationQuestions.length > 0
        ? explanationQuestions.map((q, i) => `Q: ${q}\nA: ${explanationAnswers[i] || "No answer provided"}`).join("\n\n")
        : Object.values(explanationAnswers).filter(Boolean).join(" | ") || "No explanation provided.";

    const payloadCode = isMultiFile && Object.keys(filesRef.current).length > 0
      ? JSON.stringify(filesRef.current)
      : codeRef.current;

    const currentHash = JSON.stringify({
      code: payloadCode,
      explanation: currentExplanationPayload,
      skipConceptChecks: shouldSkipConceptChecks,
    });

    let finalAction = action as string;
    let cachedResult = null;

    if (action === "submit" && currentHash === lastRunHashRef.current && evalResult) {
      finalAction = "submit_cached";
      cachedResult = evalResult;
      setLogs(prev => [...prev, "[SYSTEM] No changes detected. Using cached evaluation..."]);
    }

    try {
      const res = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          challengeId: challenge.id,
          code: payloadCode,
          explanation: currentExplanationPayload,
          usedHint: useHint,
          usedAiAssist: useHint,
          action: finalAction,
          cachedResult,
          skipConceptChecks: shouldSkipConceptChecks,
        }),
      });

      const result = await res.json();

      if (result.testResults?.length > 0) {
        setTestResults(result.testResults);
        setActiveTestTab(0);
        setActiveTab("testcases");
      }

      if (!res.ok) {
        if (result.rejected) {
          toast.error(result.feedback || "Submission rejected.");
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
        const hasCompileOrRuntimeError = result.testResults?.some((t: any) => Boolean(t.stderr));
        if (hasCompileOrRuntimeError) {
          toast.error("Compilation or runtime error. Check Output / Test Cases.");
          setLogs(prev => [...prev, "[ERROR] Execution failed.", "[SYSTEM] Process finished with exit code 1."]);
        } else if (result.passed) {
          toast.success("All sample test cases passed!");
          setLogs(prev => [...prev, "[SYSTEM] Run complete — all sample cases passed."]);
        } else {
          toast.warning("Some sample test cases failed. Check Test Cases below.");
          setLogs(prev => [...prev, "[ERROR] Output did not match expected.", "[SYSTEM] Process finished with exit code 1."]);
        }
      } else if (result.passed) {
        lastRunHashRef.current = null;
        toast.success("Challenge Solved! All tests passed.");
        setLogs(prev => [...prev, "[SYSTEM] Process finished with exit code 0."]);
        setCompletedSlugs(prev => {
          const next = Array.from(new Set([...prev, challenge.slug]));
          try {
            localStorage.setItem("proofstack_completed_slugs", JSON.stringify(next));
          } catch { }
          return next;
        });
      } else {
        toast.error("Some test cases failed. Fix the bugs and try again.");
        setLogs(prev => [...prev, "[ERROR] Output did not match expected.", "[SYSTEM] Process finished with exit code 1."]);
      }
    } catch (err) {
      toast.error("Submission failed.");
      setLogs((prev) => [...prev, "[ERROR] Internal sandbox failure. Grader aborted."]);
    } finally {
      setBusy(false);
    }
  };

  if (!mounted || isNavigating) {
    return <IDESkeleton />;
  }

  return (
    <div className={`h-screen w-full flex flex-col font-sans overflow-hidden transition-colors ${isLight ? "bg-[#F5F7FA] text-[#1F2937]" : "bg-[#1e1e1e] text-[#cccccc]"
      }`}>
      <ConceptCheckSkipModal
        isOpen={skipModalOpen}
        isLight={isLight}
        fromSubmit={skipModalFromSubmit}
        onClose={() => {
          setSkipModalOpen(false);
          if (skipModalFromSubmit) {
            setConceptChecksOpen(true);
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

      {/* ══ TOP BAR ══ */}
      <header className={`h-[48px] border-b flex items-center justify-between px-4 flex-shrink-0 transition-colors ${isLight ? "border-[#E2E8F0] bg-white text-[#1F2937]" : "border-[#333333] bg-[#252526]"
        }`}>
        <div className="flex items-center gap-4">
          <div className={`flex items-center gap-2 font-display font-bold text-sm tracking-tight ${isLight ? "text-[#1F2937]" : "text-white"
            }`}>
            <div className={`w-6 h-6 flex items-center justify-center rounded-sm font-black text-xs ${isLight ? "bg-black text-white" : "bg-white text-black"
              }`}>C</div>
            code.gessions
          </div>
          <div className={`w-px h-4 ${isLight ? "bg-[#E2E8F0]" : "bg-[#424242]"}`} />
          <button
            onClick={() => handleNavigate(
              isJavaExamPrepTrack ? "/zero-to-hero/java-exam-prep" :
                isJavaTrack ? "/zero-to-hero/java" :
                  (isInfosysTrack ? "/zero-to-hero/infosys" : "/challenges")
            )}
            className={`flex items-center gap-1.5 text-xs font-mono transition-colors ${isLight ? "text-[#64748B] hover:text-[#1F2937]" : "text-[#a1a1aa] hover:text-white"
              }`}
          >
            <ChevronRight size={14} className="rotate-180" />
            {isJavaExamPrepTrack ? "Java Exam Prep" : isJavaTrack ? "Java Track" : (isInfosysTrack ? "Infosys Track" : "Challenges")}
          </button>
          <div className={`w-px h-4 ${isLight ? "bg-[#E2E8F0]" : "bg-[#424242]"}`} />
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => prevSlug && handleNavigate(`/challenges/${prevSlug}`)}
              disabled={!prevSlug}
              title={prevSlug ? "Previous Question" : "First Question"}
              className={`p-1 rounded transition-colors disabled:opacity-30 disabled:cursor-not-allowed ${isLight ? "hover:bg-[#F0F2F5] text-[#64748B] hover:text-[#1F2937]" : "hover:bg-[#333333] text-[#a1a1aa] hover:text-white"
                }`}
            >
              <ChevronLeft size={14} />
            </button>
            <span className={`text-[11px] font-mono px-1 rounded ${isLight ? "text-[#475569] bg-[#F1F5F9]" : "text-[#a1a1aa] bg-[#27272a]"}`}>
              {currentTrackIndex !== -1 ? `${currentTrackIndex + 1} / ${trackQuestions.length}` : ""}
            </span>
            <button
              onClick={() => nextSlug && handleNavigate(`/challenges/${nextSlug}`)}
              disabled={!nextSlug}
              title={nextSlug ? "Next Question" : "Last Question"}
              className={`p-1 rounded transition-colors disabled:opacity-30 disabled:cursor-not-allowed ${isLight ? "hover:bg-[#F0F2F5] text-[#64748B] hover:text-[#1F2937]" : "hover:bg-[#333333] text-[#a1a1aa] hover:text-white"
                }`}
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className={`flex items-center gap-2 text-[10px] font-mono mr-2 ${isLight ? "text-[#64748B]" : "text-[#71717a]"
            }`}>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Autosaved just now
          </div>

          <button
            onClick={toggleTheme}
            className={`w-7 h-7 rounded flex items-center justify-center transition-colors mr-2 ${isLight
              ? "text-[#64748B] hover:text-[#1F2937] hover:bg-[#F0F2F5]"
              : "text-[#a1a1aa] hover:text-white hover:bg-[#333333]"
              }`}
            title={isLight ? "Switch to dark mode" : "Switch to light mode"}
            aria-label="Toggle theme"
          >
            {isLight ? <Moon size={15} /> : <Sun size={15} />}
          </button>

          {explanationQuestions.length > 0 && (
            <button
              onClick={() => setConceptChecksOpen((prev) => !prev)}
              className={`h-7 px-2.5 rounded flex items-center gap-1.5 text-xs font-mono font-bold transition-colors ${conceptChecksOpen
                ? isLight
                  ? "bg-amber-100 text-amber-800 border border-amber-300"
                  : "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                : isLight
                  ? "hover:bg-[#F0F2F5] text-[#64748B] hover:text-[#1F2937]"
                  : "hover:bg-[#333333] text-[#a1a1aa] hover:text-white"
                }`}
              title={conceptChecksOpen ? "Minimize Concept Checks" : "Open Concept Checks"}
            >
              <HelpCircle size={13} />
              <span>Concepts</span>
              <span className="text-[10px] px-1 bg-zinc-500/20 rounded-full font-mono">
                {Object.values(explanationAnswers).filter(Boolean).length}/{explanationQuestions.length}
              </span>
            </button>
          )}

          <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-mono border ${diffClasses[challenge.difficulty] || ""}`}>
            {challenge.difficulty}
          </span>
          <button
            onClick={() => runDiagnostics("run")}
            disabled={busy}
            className={`h-7 px-3 rounded flex items-center gap-1.5 text-xs font-mono font-bold transition-colors disabled:opacity-50 ${isLight
              ? "bg-emerald-50 text-emerald-700 border border-emerald-300 hover:bg-emerald-100"
              : "bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30"
              }`}
          >
            <Play size={12} /> {busy ? "Running..." : "Run"}
          </button>
          <button
            onClick={() => runDiagnostics("submit")}
            disabled={busy}
            className="h-7 px-3 rounded flex items-center gap-1.5 text-xs font-mono font-bold bg-amber-500 hover:bg-amber-400 text-black transition-colors disabled:opacity-50 shadow-sm"
          >
            <CheckCircle2 size={12} /> Submit
          </button>
        </div>
      </header>

      {/* ══ 3-PANEL BODY ══ */}
      <div className="flex flex-1 overflow-hidden">
        {/* ══ QUESTIONS SIDEBAR ══ */}
        {!isSidebarOpen ? (
          <aside
            onClick={() => setIsSidebarOpen(true)}
            title={`Question Grid (${completedCount}/${trackQuestions.length} completed) · Click to expand`}
            className={`w-12 border-r flex flex-col items-center justify-between py-3.5 cursor-pointer transition-colors select-none z-20 shrink-0 ${isLight
              ? "bg-white hover:bg-[#F8FAFC] border-[#E2E8F0]"
              : "bg-[#1e1e1e] hover:bg-[#232325] border-[#333333]"
              }`}
          >
            {/* Top: Grid Icon & Expand indicator */}
            <div className="flex flex-col items-center gap-1.5">
              <div className={`w-8 h-8 rounded flex items-center justify-center transition-colors ${isLight
                ? "bg-[#F0F2F5] text-[#64748B] hover:text-amber-600 hover:bg-amber-50"
                : "bg-[#28282a] group-hover:bg-amber-500/20 text-[#a1a1aa] hover:text-amber-400"
                }`}>
                <LayoutGrid size={16} />
              </div>
              <span className={`text-[9px] font-mono font-bold tracking-tight ${isLight ? "text-[#64748B]" : "text-[#71717a]"
                }`}>
                Q-GRID
              </span>
            </div>

            {/* Middle: Vertical progress bar & completed count */}
            <div className="flex flex-col items-center gap-2 my-2 w-full px-2">
              <span className={`text-[10px] font-mono font-bold ${isLight ? "text-emerald-600" : "text-emerald-400"
                }`}>
                {completedCount}
              </span>
              <div className={`w-1.5 h-24 rounded-full overflow-hidden flex flex-col justify-end ${isLight ? "bg-[#E2E8F0]" : "bg-[#2a2a2c]"
                }`}>
                <div
                  className="w-full bg-emerald-500 transition-all duration-500 rounded-full"
                  style={{ height: `${completedPercent}%` }}
                />
              </div>
              <span className={`text-[9px] font-mono ${isLight ? "text-[#64748B]" : "text-[#71717a]"
                }`}>
                /{trackQuestions.length}
              </span>
            </div>

            {/* Bottom: percentage & expand arrow */}
            <div className="flex flex-col items-center gap-1.5">
              <span className={`text-[10px] font-mono font-bold ${isLight ? "text-amber-600" : "text-amber-400"
                }`}>
                {completedPercent}%
              </span>
              <div className={`w-6 h-6 rounded flex items-center justify-center ${isLight ? "bg-[#F0F2F5] text-[#64748B]" : "bg-[#28282a] text-[#a1a1aa]"
                }`}>
                <ChevronRight size={13} />
              </div>
            </div>
          </aside>
        ) : (
          <aside className={`w-80 border-r flex flex-col z-20 shrink-0 h-full select-none ${isLight ? "bg-white border-[#E2E8F0]" : "bg-[#1e1e1e] border-[#333333]"
            }`}>
            {/* Sidebar Header */}
            <div className={`p-3.5 border-b flex items-center justify-between ${isLight ? "bg-[#F8FAFC] border-[#E2E8F0]" : "bg-[#252526] border-[#333333]"
              }`}>
              <div className="flex items-center gap-2">
                <LayoutGrid size={15} className="text-amber-500" />
                <span className={`text-xs font-mono font-bold uppercase tracking-wider ${isLight ? "text-[#1F2937]" : "text-white"
                  }`}>
                  {isJavaTrack ? "Java Questions" : (isInfosysTrack ? "Infosys Questions" : "Questions")}
                </span>
                <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${isLight ? "bg-[#E2E8F0] text-[#64748B]" : "bg-[#333333] text-[#a1a1aa]"
                  }`}>
                  {trackQuestions.length}
                </span>
              </div>
              <button
                onClick={() => setIsSidebarOpen(false)}
                title="Collapse sidebar"
                className={`p-1 rounded transition-colors ${isLight ? "hover:bg-[#E2E8F0] text-[#64748B] hover:text-[#1F2937]" : "hover:bg-[#333333] text-[#a1a1aa] hover:text-white"
                  }`}
              >
                <ChevronLeft size={16} />
              </button>
            </div>

            {/* Track Progress Bar */}
            <div className={`w-full h-1 overflow-hidden ${isLight ? "bg-[#E2E8F0]" : "bg-[#252526]"
              }`} title={`${completedCount} / ${trackQuestions.length} completed (${completedPercent}%)`}>
              <div
                className="h-full bg-gradient-to-r from-emerald-500 to-amber-500 transition-all duration-500"
                style={{ width: `${completedPercent}%` }}
              />
            </div>

            {/* Filter Tabs */}
            <div className={`p-2 border-b flex gap-1 ${isLight ? "border-[#E2E8F0] bg-white" : "border-[#2e2e30] bg-[#1e1e1e]"
              }`}>
              {(["all", "completed", "pending"] as const).map((filter) => {
                const count =
                  filter === "all"
                    ? trackQuestions.length
                    : filter === "completed"
                      ? completedCount
                      : trackQuestions.length - completedCount;
                return (
                  <button
                    key={filter}
                    onClick={() => setSidebarFilter(filter)}
                    className={`flex-1 py-1 text-[10px] font-mono rounded capitalize transition-colors ${sidebarFilter === filter
                      ? isLight
                        ? "bg-amber-50 text-amber-700 border border-amber-300 font-bold"
                        : "bg-amber-500/20 text-amber-400 border border-amber-500/30 font-bold"
                      : isLight
                        ? "text-[#64748B] hover:bg-[#F0F2F5] hover:text-[#1F2937]"
                        : "text-[#a1a1aa] hover:bg-[#2a2a2a] hover:text-white"
                      }`}
                  >
                    {filter} ({count})
                  </button>
                );
              })}
            </div>

            {/* Question Number Grid */}
            <div className="flex-1 overflow-y-auto p-3">
              {filteredQuestions.length === 0 ? (
                <div className={`p-6 text-center text-xs font-mono ${isLight ? "text-[#94A3B8]" : "text-[#71717a]"
                  }`}>
                  No questions match filter
                </div>
              ) : (
                <div className="grid grid-cols-6 gap-1.5">
                  {filteredQuestions.map((q) => {
                    const originalIndex = trackQuestions.findIndex((item) => item.slug === q.slug);
                    const qNum = originalIndex !== -1 ? originalIndex + 1 : 1;
                    const isCurrent = q.slug === challenge.slug;
                    const isCompleted = completedSlugsSet.has(q.slug);

                    return (
                      <button
                        key={q.slug}
                        ref={isCurrent ? activeQuestionRef : null}
                        onClick={() => {
                          if (q.slug !== challenge.slug) {
                            handleNavigate(`/challenges/${q.slug}`);
                          }
                        }}
                        title={`#${qNum}: ${q.title} (${q.difficulty.toUpperCase()})${isCompleted ? " · Solved" : ""}`}
                        className={`h-9 rounded flex items-center justify-center font-mono text-xs transition-all group relative ${isCurrent
                          ? "bg-amber-500 text-black font-black ring-2 ring-amber-400/80 shadow-md scale-105 z-10"
                          : isCompleted
                            ? isLight
                              ? "bg-emerald-50 text-emerald-700 border border-emerald-300 hover:bg-emerald-100 font-bold"
                              : "bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 hover:bg-emerald-500/30 font-bold"
                            : isLight
                              ? "bg-[#F8FAFC] text-[#64748B] border border-[#E2E8F0] hover:text-[#1F2937] hover:border-[#CBD5E1] hover:bg-[#F1F5F9]"
                              : "bg-[#252526] text-[#888888] border border-[#333333] hover:text-white hover:border-[#555555] hover:bg-[#2e2e30]"
                          }`}
                      >
                        {qNum}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </aside>
        )}

        <PanelGroup orientation="horizontal" className="w-full h-full">

          {/* ═══ LEFT PANEL ═══ */}
          <Panel defaultSize={25} minSize={20} className={`flex flex-col overflow-y-auto transition-colors ${isLight ? "bg-white text-[#1F2937] border-r border-[#E2E8F0]" : "bg-[#252526] text-[#cccccc]"
            }`}>
            <div className="p-5 space-y-6 flex-1">
              <h1 className={`font-display text-sm font-semibold leading-snug tracking-tight ${isLight ? "text-[#1F2937]" : "text-white"
                }`}>
                {(currentTrackIndex !== -1 ? currentTrackIndex + 1 : (currentIndex !== -1 ? currentIndex + 1 : null)) && (
                  <span className="text-amber-500 mr-2 opacity-90">
                    {(currentTrackIndex !== -1 ? currentTrackIndex + 1 : currentIndex + 1)}.
                  </span>
                )}
                {challenge.title}
              </h1>

              <MarkdownView content={challenge.description} isLight={isLight} />

              <div className="space-y-2">
                <p className={`text-[11px] font-mono font-bold uppercase tracking-wider ${isLight ? "text-[#1F2937]" : "text-white"
                  }`}>Your Objective</p>
                <p className={`text-xs leading-relaxed ${isLight ? "text-[#4B5563]" : "text-[#a1a1aa]"}`}>{challenge.expectedBehavior}</p>
              </div>

              <div className="space-y-2">
                <button
                  onClick={() => { setHintsOpen(v => !v); setUseHint(true); }}
                  className={`flex items-center justify-between w-full text-[11px] font-mono font-bold uppercase tracking-wider transition-colors ${isLight ? "text-[#1F2937] hover:text-amber-600" : "text-white hover:text-amber-400"
                    }`}
                >
                  <span>Hints</span>
                  <ChevronRight size={13} className={`transition-transform ${hintsOpen ? "rotate-90" : ""}`} />
                </button>
                {hintsOpen && (
                  hintsList.length > 0
                    ? <ul className="space-y-1.5 pl-3 border-l-2 border-amber-500/30">
                      {hintsList.map((h: string, i: number) => <li key={i} className="text-[11px] text-amber-500 font-mono leading-relaxed">{h}</li>)}
                    </ul>
                    : <p className="text-[11px] text-[#71717a] font-mono">No hints available.</p>
                )}
              </div>

              {testCases.length > 0 && (
                <div className="space-y-2">
                  <p className={`text-[11px] font-mono font-bold uppercase tracking-wider ${isLight ? "text-[#1F2937]" : "text-white"
                    }`}>Example I/O</p>
                  <div className={`surface border rounded overflow-hidden ${isLight ? "border-[#E2E8F0] bg-white" : "border-[#333333]"
                    }`}>
                    <div className={`px-3 py-2 border-b flex items-center justify-between ${isLight ? "bg-[#F8FAFC] border-[#E2E8F0] text-[#64748B]" : "bg-[#1e1e1e] border-[#333333] text-[#a1a1aa]"
                      }`}>
                      <span className="text-[10px] font-mono uppercase tracking-wider">Input</span>
                    </div>
                    <div className={`px-3 py-2 text-xs font-mono whitespace-pre-wrap ${isLight ? "bg-white text-[#1F2937]" : "bg-[#151515] text-white"
                      }`}>
                      {testCases[0].input || "(No Input)"}
                    </div>
                    <div className={`px-3 py-2 border-b border-t flex items-center justify-between ${isLight ? "bg-[#F8FAFC] border-[#E2E8F0] text-[#64748B]" : "bg-[#1e1e1e] border-[#333333] text-[#a1a1aa]"
                      }`}>
                      <span className="text-[10px] font-mono uppercase tracking-wider">Expected Output</span>
                    </div>
                    <div className={`px-3 py-2 text-xs font-mono whitespace-pre-wrap ${isLight ? "bg-white text-emerald-700" : "bg-[#151515] text-emerald-400"
                      }`}>
                      {testCases[0].expectedOutput}
                    </div>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap gap-1">
                {tagsList.map((tag: string) => (
                  <span
                    key={tag}
                    className={`text-[9px] font-mono uppercase px-1.5 py-0.5 border rounded ${isLight
                      ? "text-amber-800 border-amber-300 bg-amber-50"
                      : "text-amber-400 border-amber-500/30 bg-amber-500/5"
                      }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {evalResult && (
                <div className={`p-4 rounded border text-xs font-mono space-y-3 ${isLight
                  ? evalResult.passed
                    ? "border-emerald-300 bg-emerald-50/70"
                    : evalResult.correctness >= 7 && evalResult.explanation !== undefined
                      ? "border-amber-300 bg-amber-50/70"
                      : "border-rose-300 bg-rose-50/70"
                  : evalResult.passed
                    ? "border-emerald-500/25 bg-emerald-500/5"
                    : evalResult.correctness >= 7 && evalResult.explanation !== undefined
                      ? "border-amber-500/25 bg-amber-500/5"
                      : "border-rose-500/25 bg-rose-500/5"
                  }`}>
                  <div className={`flex items-center gap-2 font-bold ${isLight
                    ? evalResult.passed
                      ? "text-emerald-700"
                      : evalResult.correctness >= 7 && evalResult.explanation !== undefined
                        ? "text-amber-700"
                        : "text-rose-700"
                    : evalResult.passed
                      ? "text-emerald-400"
                      : evalResult.correctness >= 7 && evalResult.explanation !== undefined
                        ? "text-amber-400"
                        : "text-rose-400"
                    }`}>
                    {evalResult.passed ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
                    {evalResult.passed ? "PASSED" : (evalResult.correctness >= 7 && evalResult.explanation !== undefined ? "CODE PASSED, EXPLANATION FAILED" : "FAILED")}
                  </div>
                  <p className={`leading-relaxed text-[10px] ${isLight ? "text-[#4B5563]" : "text-[#a1a1aa]"}`}>{evalResult.feedback}</p>
                  <div className="flex gap-4 text-[10px] font-bold">
                    {(() => {
                      const allTests = evalResult.testResults?.length ? evalResult.testResults : testResults;
                      const totalCount = allTests.length || testCases.length;
                      if (totalCount > 0) {
                        const passedCount = allTests.length > 0
                          ? allTests.filter((tc: any) => tc.passed).length
                          : (evalResult.passed ? totalCount : 0);
                        return (
                          <span>
                            Test Cases Passed:{" "}
                            <span className={
                              passedCount === totalCount
                                ? isLight ? "text-emerald-700" : "text-emerald-400"
                                : isLight ? "text-[#1F2937]" : "text-white"
                            }>
                              {passedCount}/{totalCount}
                            </span>
                          </span>
                        );
                      }
                      return <span>Code Correctness: <span className={isLight ? "text-[#1F2937]" : "text-white"}>{evalResult.correctness}/10</span></span>;
                    })()}
                    {typeof evalResult.explanation === 'number' && !evalResult.conceptChecksSkipped && <span>Explanation: <span className={isLight ? "text-[#1F2937]" : "text-white"}>{evalResult.explanation}/10</span></span>}
                  </div>
                  <div className={`flex items-center justify-between pt-3 border-t mt-2 ${isLight ? "border-[#E2E8F0]" : "border-[#424242]/30"
                    }`}>
                    {prevSlug ? (
                      <button onClick={() => handleNavigate(`/challenges/${prevSlug}`)} className={`text-[10px] flex items-center gap-1 transition-colors ${isLight ? "text-[#64748B] hover:text-[#1F2937]" : "text-[#a1a1aa] hover:text-white"
                        }`}>
                        <ChevronRight size={12} className="rotate-180" /> Prev Challenge
                      </button>
                    ) : <span />}
                    {nextSlug && evalResult.passed ? (
                      <button onClick={() => handleNavigate(`/challenges/${nextSlug}`)} className={`text-[10px] px-2 py-1.5 rounded flex items-center gap-1 transition-colors ${isLight ? "bg-emerald-100 text-emerald-800 hover:bg-emerald-200" : "bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400"
                        }`}>
                        Next Challenge <ChevronRight size={12} />
                      </button>
                    ) : <span />}
                  </div>
                  {evalResult.passed && evalResult.submissionId && (
                    <button onClick={() => window.open(`/report/${evalResult.submissionId}`, '_blank')} className={`w-full mt-3 py-1.5 rounded text-[10px] font-bold transition-colors border flex justify-center items-center gap-1.5 ${isLight
                      ? "bg-amber-50 text-amber-800 hover:bg-amber-100 border-amber-300"
                      : "bg-amber-500/10 text-amber-500 hover:bg-amber-500/20 border-amber-500/30"
                      }`}>
                      <Download size={12} /> Download PDF Report
                    </button>
                  )}
                </div>
              )}
            </div>
          </Panel>

          <PanelResizeHandle className={`w-1 cursor-col-resize transition-colors border-l border-r ${isLight
            ? "bg-[#E2E8F0] hover:bg-amber-500/50 border-[#CBD5E1]"
            : "bg-[#1e1e1e] hover:bg-amber-500/50 border-[#333333]"
            }`} />

          {/* ═══ CENTER PANEL (IDE) ═══ */}
          <Panel defaultSize={explanationQuestions.length > 0 ? 55 : 75} minSize={30} className={`flex flex-col min-w-0 relative ${isLight ? "bg-white" : "bg-[#1e1e1e]"
            }`}>
            <SandpackProvider
              template="vanilla"
              theme={isLight ? (sandpackLightTheme as any) : "dark"}
              files={files}
              options={{
                visibleFiles: visibleFileNames,
                activeFile: visibleFileNames.includes("/Employee.java")
                  ? "/Employee.java"
                  : visibleFileNames.includes("/Main.java")
                    ? "/Main.java"
                    : visibleFileNames[0],
              }}
            >
              <CodeUpdater
                onChange={(c) => { codeRef.current = c; }}
                onFilesChange={(f) => { filesRef.current = f; }}
                slug={challenge.slug}
                isMultiFile={isMultiFile}
              />
              <div className="absolute inset-0 flex flex-col">
                {/* TOP EDITOR */}
                <PanelGroup orientation="vertical" className="w-full h-full">
                  <Panel defaultSize={70} minSize={20} className="flex flex-col min-h-0 w-full h-full">
                    <div className={`flex-1 relative ${isLight ? "bg-white" : "bg-[#1e1e1e]"}`}>
                      <SandpackLayout style={{ height: "100%", background: "transparent", border: "none" }}>
                        {showExplorer && (
                          <div className={`w-52 border-r h-full overflow-hidden hidden sm:flex flex-col shrink-0 ${isLight ? "border-[#E2E8F0] bg-[#F8FAFC]" : "border-[#333333] bg-[#181818]"
                            }`}>
                            <CustomFileExplorer
                              isLight={isLight}
                              projectTitle={
                                challenge.language === "javascript" || challenge.language === "js"
                                  ? "src"
                                  : challenge.language === "python"
                                    ? "src"
                                    : challenge.language === "c"
                                      ? "src"
                                      : "src/main/java"
                              }
                            />
                          </div>
                        )}
                        <div className="flex-1 h-full min-w-0 flex flex-col">
                          <div className={`h-10 flex items-center border-b overflow-x-auto custom-scrollbar flex-shrink-0 ${isLight ? "bg-[#F8FAFC] border-[#E2E8F0]" : "bg-[#252526] border-[#333333]"
                            }`}>
                            <button
                              onClick={() => setShowExplorer(!showExplorer)}
                              className={`h-full flex items-center gap-1.5 px-4 text-xs font-mono cursor-pointer transition-colors border-r ${isLight
                                ? showExplorer ? "text-amber-700 bg-white border-[#E2E8F0]" : "text-[#64748B] hover:text-[#1F2937] border-[#E2E8F0]"
                                : showExplorer ? "text-amber-400 bg-[#1e1e1e] border-[#333333]" : "text-[#71717a] hover:text-[#a1a1aa] border-[#333333]"
                                }`}
                              title="Toggle Explorer"
                            >
                              <FileCode2 size={16} />
                            </button>
                            <div className="flex-1 h-full flex items-center" style={{ cssText: "div { border: none !important; background: transparent !important; }" } as any}>
                              {/* Sandpack FileTabs uses its own styling but fits in flex */}
                              <FileTabs />
                            </div>
                            <button
                              onClick={handleResetCode}
                              className={`h-7 px-2.5 mr-2 rounded text-[11px] font-mono flex items-center gap-1 transition-colors border ${isLight
                                ? "bg-white hover:bg-[#F0F2F5] text-[#64748B] hover:text-[#1F2937] border-[#E2E8F0]"
                                : "bg-[#252526] hover:bg-[#333333] text-[#a1a1aa] hover:text-white border-[#333333]"
                                }`}
                              title="Reset code to original starter template"
                            >
                              <RotateCcw size={12} />
                              <span>Reset</span>
                            </button>
                          </div>
                          <div className="flex-1 min-h-0 relative">
                            <SandpackCodeEditor
                              showLineNumbers
                              showTabs={false}
                              style={{ height: "100%" }}
                              initMode="immediate"
                              extensions={defaultEditorExtensions}
                            />
                          </div>
                        </div>
                      </SandpackLayout>
                    </div>
                  </Panel>

                  <PanelResizeHandle className={`h-1 cursor-row-resize transition-colors border-t border-b ${isLight ? "bg-[#E2E8F0] hover:bg-amber-500/50 border-[#CBD5E1]" : "bg-[#1e1e1e] hover:bg-amber-500/50 border-[#333333]"
                    }`} />

                  {/* BOTTOM PANEL */}
                  <Panel defaultSize={30} minSize={10} className={`flex flex-col w-full h-full ${isLight ? "bg-white" : "bg-[#1e1e1e]"
                    }`}>
                    <div className={`flex items-center justify-between px-2 border-b ${isLight ? "border-[#E2E8F0] bg-[#F8FAFC]" : "border-[#333333] bg-[#252526]"
                      }`}>
                      <div className="flex items-center">
                        <button
                          onClick={() => setActiveTab("output")}
                          className={`px-4 py-2 text-[11px] font-mono tracking-wider transition-colors ${activeTab === "output"
                            ? isLight ? "text-amber-700 border-b-2 border-amber-500 bg-white font-bold" : "text-amber-400 border-b-2 border-amber-500 bg-[#1e1e1e]"
                            : isLight ? "text-[#64748B] hover:text-[#1F2937]" : "text-[#71717a] hover:text-[#a1a1aa]"
                            }`}
                        >
                          Output
                        </button>
                        {testCases.length > 0 && (
                          <button
                            onClick={() => setActiveTab("testcases")}
                            className={`px-4 py-2 text-[11px] font-mono tracking-wider transition-colors flex items-center gap-1.5 ${activeTab === "testcases"
                              ? isLight ? "text-amber-700 border-b-2 border-amber-500 bg-white font-bold" : "text-amber-400 border-b-2 border-amber-500 bg-[#1e1e1e]"
                              : isLight ? "text-[#64748B] hover:text-[#1F2937]" : "text-[#71717a] hover:text-[#a1a1aa]"
                              }`}
                          >
                            Test Cases
                            {testResults.length > 0 && (
                              <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${testResults.every(t => t.passed)
                                ? isLight ? "bg-emerald-100 text-emerald-800" : "bg-emerald-500/20 text-emerald-400"
                                : isLight ? "bg-rose-100 text-rose-800" : "bg-rose-500/20 text-rose-400"
                                }`}>
                                {testResults.filter(t => t.passed).length}/{testResults.length}
                              </span>
                            )}
                          </button>
                        )}
                      </div>
                      <div className={`text-[10px] font-mono pr-2 uppercase ${isLight ? "text-[#64748B]" : "text-[#555562]"}`}>
                        {challenge.language || "JAVA"}  UTF-8
                      </div>
                    </div>

                    {/* OUTPUT TAB */}
                    {activeTab === "output" && (
                      <div className={`flex-1 overflow-auto p-4 font-mono text-[11px] ${isLight ? "text-[#1F2937]" : "text-[#a1a1aa]"}`}>
                        <div className={`p-4 rounded min-h-[150px] border ${isLight ? "border-[#E2E8F0] bg-[#F8FAFC] shadow-inner text-[#1F2937]" : "border-[#333333] bg-black text-[#a1a1aa]"
                          }`}>
                          {logs.length > 0 ? (
                            logs.map((l, i) => (
                              <div key={i} className={
                                l.includes("[ERROR]") || l.includes("Error:") || l.includes("Exception")
                                  ? isLight ? "text-rose-600 font-semibold" : "text-rose-400"
                                  : l.includes("Test Case")
                                    ? isLight ? "text-blue-700 font-bold mt-2" : "text-blue-400 font-bold mt-2"
                                    : l.includes("Input:")
                                      ? isLight ? "text-purple-700 font-medium" : "text-purple-400"
                                      : l.includes("Output:")
                                        ? isLight ? "text-emerald-700 font-medium" : "text-emerald-400"
                                        : l.includes("[SYSTEM]")
                                          ? isLight ? "text-amber-700 font-medium" : "text-amber-500/80"
                                          : isLight ? "text-[#374151]" : "text-[#a1a1aa]"
                              }>{l}</div>
                            ))
                          ) : (
                            <div className={`italic ${isLight ? "text-[#94A3B8]" : "text-[#555562]"}`}>No output yet. Click 'Run' to evaluate your code.</div>
                          )}
                        </div>
                      </div>
                    )}

                    {/* TEST CASES TAB */}
                    {activeTab === "testcases" && (
                      <div className="flex flex-col flex-1 min-h-0">
                        {/* Tab bar for each test case */}
                        <div className={`flex items-center gap-1 px-3 py-2 border-b overflow-x-auto ${isLight ? "border-[#E2E8F0] bg-[#F0F2F5]" : "border-[#333333] bg-[#1a1a1a]"
                          }`}>
                          {(testResults.length > 0 ? testResults : testCases.filter((tc: TestCaseItem) => !tc.isHidden)).map((tc: TestCaseItem, i: number) => {
                            const ran = testResults.length > 0;
                            const passed = ran ? testResults[i]?.passed : null;
                            return (
                              <button
                                key={i}
                                onClick={() => setActiveTestTab(i)}
                                className={`flex items-center gap-1.5 px-3 py-1 rounded text-[11px] font-mono whitespace-nowrap transition-colors ${activeTestTab === i
                                  ? isLight
                                    ? "bg-white text-[#1F2937] shadow-sm border border-[#E2E8F0] font-bold"
                                    : "bg-[#252526] text-white"
                                  : isLight
                                    ? "text-[#64748B] hover:text-[#1F2937] hover:bg-white/60"
                                    : "text-[#71717a] hover:text-[#a1a1aa]"
                                  }`}
                              >
                                {ran && passed !== null && (
                                  <span className={passed ? (isLight ? "text-emerald-600" : "text-emerald-400") : (isLight ? "text-rose-600" : "text-rose-400")}>
                                    {passed ? "✓" : "✗"}
                                  </span>
                                )}
                                Case {i + 1}
                                {tc.isHidden && <span className={`text-[9px] ${isLight ? "text-[#94A3B8]" : "text-[#555562]"}`}>(hidden)</span>}
                              </button>
                            );
                          })}
                          {testResults.length === 0 && testCases.filter((tc: TestCaseItem) => tc.isHidden).length > 0 && (
                            <span className={`text-[10px] font-mono ml-2 ${isLight ? "text-[#64748B]" : "text-[#555562]"}`}>
                              + {testCases.filter(tc => tc.isHidden).length} hidden cases run on submit
                            </span>
                          )}
                        </div>

                        {/* Test case detail */}
                        <div className="flex-1 overflow-auto p-4 space-y-3">
                          {testResults.length > 0 ? (() => {
                            const tc = testResults[activeTestTab];
                            if (!tc) return null;
                            return (
                              <>
                                <div className={`flex items-center gap-2 text-xs font-mono font-bold ${tc.passed
                                  ? isLight ? "text-emerald-700" : "text-emerald-400"
                                  : isLight ? "text-rose-700" : "text-rose-400"
                                  }`}>
                                  {tc.passed ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
                                  {tc.passed ? "Accepted" : "Wrong Answer"}
                                </div>
                                <div className="space-y-2">
                                  <div>
                                    <div className={`text-[10px] font-mono uppercase tracking-wider mb-1 ${isLight ? "text-[#64748B]" : "text-[#71717a]"}`}>Input</div>
                                    <pre className={`border rounded px-3 py-2 text-[11px] font-mono whitespace-pre-wrap ${isLight
                                      ? "bg-[#F8FAFC] border-[#E2E8F0] text-[#1F2937]"
                                      : "bg-[#151515] border-[#333333] text-[#cccccc]"
                                      }`}>{tc.input || "(none)"}</pre>
                                  </div>
                                  <div>
                                    <div className={`text-[10px] font-mono uppercase tracking-wider mb-1 ${isLight ? "text-[#64748B]" : "text-[#71717a]"}`}>Expected Output</div>
                                    <pre className={`border rounded px-3 py-2 text-[11px] font-mono whitespace-pre-wrap ${isLight
                                      ? "bg-emerald-50/70 border-emerald-300 text-emerald-800"
                                      : "bg-[#151515] border-emerald-500/20 text-emerald-400"
                                      }`}>{tc.expectedOutput}</pre>
                                  </div>
                                  <div>
                                    <div className={`text-[10px] font-mono uppercase tracking-wider mb-1 ${isLight ? "text-[#64748B]" : "text-[#71717a]"}`}>Your Output</div>
                                    <pre className={`border rounded px-3 py-2 text-[11px] font-mono whitespace-pre-wrap ${isLight
                                      ? tc.passed
                                        ? "bg-emerald-50/70 border-emerald-300 text-emerald-800"
                                        : "bg-rose-50/70 border-rose-300 text-rose-800"
                                      : tc.passed
                                        ? "bg-[#151515] border-emerald-500/20 text-emerald-400"
                                        : "bg-[#151515] border-rose-500/20 text-rose-400"
                                      }`}>{tc.actualOutput?.trim() || "(no output)"}</pre>
                                  </div>
                                  {tc.stderr && (
                                    <div>
                                      <div className={`text-[10px] font-mono uppercase tracking-wider mb-1 ${isLight ? "text-rose-700" : "text-rose-400"}`}>Stderr</div>
                                      <pre className={`border rounded px-3 py-2 text-[11px] font-mono whitespace-pre-wrap ${isLight
                                        ? "bg-rose-50/70 border-rose-300 text-rose-800"
                                        : "bg-[#151515] border-rose-500/20 text-rose-300"
                                        }`}>{tc.stderr}</pre>
                                    </div>
                                  )}
                                </div>
                              </>
                            );
                          })() : (() => {
                            const tc = testCases.filter((t: TestCaseItem) => !t.isHidden)[activeTestTab];
                            if (!tc) return null;
                            return (
                              <>
                                <p className={`text-[11px] font-mono ${isLight ? "text-[#64748B]" : "text-[#71717a]"}`}>Run your code to see results.</p>
                                <div className="space-y-2">
                                  <div>
                                    <div className={`text-[10px] font-mono uppercase tracking-wider mb-1 ${isLight ? "text-[#64748B]" : "text-[#71717a]"}`}>Input</div>
                                    <pre className={`border rounded px-3 py-2 text-[11px] font-mono whitespace-pre-wrap ${isLight
                                      ? "bg-[#F8FAFC] border-[#E2E8F0] text-[#1F2937]"
                                      : "bg-[#151515] border-[#333333] text-[#cccccc]"
                                      }`}>{tc.input || "(none)"}</pre>
                                  </div>
                                  <div>
                                    <div className={`text-[10px] font-mono uppercase tracking-wider mb-1 ${isLight ? "text-[#64748B]" : "text-[#71717a]"}`}>Expected Output</div>
                                    <pre className={`border rounded px-3 py-2 text-[11px] font-mono whitespace-pre-wrap ${isLight
                                      ? "bg-emerald-50/70 border-emerald-300 text-emerald-800"
                                      : "bg-[#151515] border-emerald-500/20 text-emerald-400"
                                      }`}>{tc.expectedOutput}</pre>
                                  </div>
                                </div>
                              </>
                            );
                          })()}
                        </div>
                      </div>
                    )}
                  </Panel>
                </PanelGroup>
              </div>
            </SandpackProvider>
          </Panel>

          {/* ═══ RIGHT PANEL (CONCEPT CHECKS) ═══ */}
          {explanationQuestions.length > 0 && conceptChecksOpen && (
            <>
              <PanelResizeHandle className={`w-1 cursor-col-resize transition-colors border-l border-r ${isLight ? "bg-[#E2E8F0] border-[#CBD5E1] hover:bg-amber-500/50" : "bg-[#1e1e1e] border-[#333333] hover:bg-amber-500/50"
                }`} />
              <Panel defaultSize={20} minSize={15} className={`flex flex-col min-h-0 transition-colors ${isLight ? "bg-white text-[#1F2937] border-l border-[#E2E8F0]" : "bg-[#252526] text-[#cccccc]"
                }`}>
                <div className={`h-[36px] border-b flex items-center justify-between px-3 flex-shrink-0 ${isLight ? "bg-[#F8FAFC] border-[#E2E8F0]" : "bg-[#1e1e1e] border-[#333333]"
                  }`}>
                  <div className="flex items-center gap-2">
                    <span className={`text-[11px] font-mono font-bold uppercase tracking-wider ${isLight ? "text-[#1F2937]" : "text-white"
                      }`}>Concept Checks</span>
                    <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono font-bold ${isLight ? "bg-amber-100 text-amber-800" : "bg-amber-500/20 text-amber-400"
                      }`}>
                      {Object.values(explanationAnswers).filter(Boolean).length}/{explanationQuestions.length}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={toggleOptionalConceptChecks}
                      title={
                        conceptChecksOptional
                          ? "Concept checks are optional for all questions (click to make required)"
                          : "Make concept checks optional for all questions"
                      }
                      className={`text-[10px] px-2 py-0.5 rounded font-mono font-bold transition-colors ${conceptChecksOptional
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
                    <button
                      onClick={() => setConceptChecksOpen(false)}
                      title="Minimize Concept Checks"
                      className={`p-1 rounded transition-colors ${isLight ? "text-[#64748B] hover:text-[#1F2937] hover:bg-[#E2E8F0]" : "text-[#a1a1aa] hover:text-white hover:bg-[#333333]"
                        }`}
                    >
                      <ChevronRight size={15} />
                    </button>
                  </div>
                </div>
                <div className="p-4 overflow-y-auto space-y-5 flex-1">
                  <p className={`text-[10px] font-mono mb-2 ${isLight ? "text-[#64748B]" : "text-zinc-400"}`}>
                    Explain why this code works. Evaluated by AI Assistant.
                  </p>
                  {explanationQuestions.map((q: string, i: number) => (
                    <div key={i} className="space-y-2">
                      <p className={`text-[11px] leading-snug font-medium ${isLight ? "text-[#1F2937]" : "text-[#d4d4d8]"
                        }`}>{q}</p>
                      <div className="relative">
                        <textarea
                          value={explanationAnswers[i] || ""}
                          onChange={(e) => setExplanationAnswers(prev => ({ ...prev, [i]: e.target.value }))}
                          placeholder="Your answer... (or use the microphone to dictate)"
                          className={`w-full rounded px-3 py-2 text-[11px] resize-none font-mono pb-8 focus:outline-none transition-colors ${isLight
                            ? "bg-[#F8FAFC] border border-[#E2E8F0] text-[#1F2937] placeholder-[#94A3B8] focus:border-amber-500 focus:bg-white"
                            : "bg-[#1e1e1e] border border-[#333333] text-[#e3e3e3] placeholder-[#71717a] focus:border-emerald-500/50"
                            }`}
                          rows={4}
                        />
                        <button
                          onClick={() => toggleRecording(i)}
                          className={`absolute bottom-2 right-2 p-1.5 rounded-full transition-colors ${recordingIndex === i
                            ? "bg-rose-500/20 text-rose-500 animate-pulse"
                            : isLight
                              ? "bg-[#F0F2F5] text-[#64748B] hover:text-[#1F2937] border border-[#E2E8F0] hover:bg-[#E2E8F0]"
                              : "bg-[#252526] text-[#71717a] hover:text-white border border-[#333333]"
                            }`}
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

        {/* Collapsed Concept Checks Strip */}
        {explanationQuestions.length > 0 && !conceptChecksOpen && (
          <aside
            onClick={() => setConceptChecksOpen(true)}
            title="Expand Concept Checks"
            className={`w-9 border-l flex flex-col items-center justify-between py-3 cursor-pointer select-none transition-colors shrink-0 z-10 ${isLight
              ? "bg-white hover:bg-[#F8FAFC] border-[#E2E8F0]"
              : "bg-[#1e1e1e] hover:bg-[#252526] border-[#333333]"
              }`}
          >
            <div className="flex flex-col items-center gap-2">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setConceptChecksOpen(true);
                }}
                className={`p-1 rounded transition-colors ${isLight ? "text-amber-700 bg-amber-50 hover:bg-amber-100" : "text-amber-400 bg-amber-500/10 hover:bg-amber-500/20"
                  }`}
                title="Expand Concept Checks"
              >
                <ChevronLeft size={15} />
              </button>
              <span className={`text-[9px] font-mono px-1 rounded ${isLight ? "bg-[#F1F5F9] text-[#475569]" : "bg-zinc-800 text-zinc-300"
                }`}>
                {Object.values(explanationAnswers).filter(Boolean).length}/{explanationQuestions.length}
              </span>
              <span
                className={`text-[10px] font-mono font-bold tracking-wider uppercase mt-6 select-none ${isLight ? "text-[#64748B]" : "text-[#71717a]"
                  }`}
                style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
              >
                Concept Checks
              </span>
            </div>
            <div className={`p-1 rounded ${isLight ? "text-[#94A3B8]" : "text-zinc-600"}`}>
              <HelpCircle size={14} />
            </div>
          </aside>
        )}

      </div>
    </div>
  );
}
