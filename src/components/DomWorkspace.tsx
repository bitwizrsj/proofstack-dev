"use client";

import { useState, useMemo, useRef, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  Play,
  ChevronRight,
  RotateCcw,
  CheckCircle2,
  XCircle,
  FileCode2,
  Mic,
  MicOff,
  Download,
  Sun,
  Moon,
  HelpCircle,
  Terminal,
  RefreshCw,
  LayoutGrid,
  X,
  Search,
  Check,
  CheckCheck,
  Lock,
  Globe,
  BookOpen,
} from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import IDESkeleton from "@/components/IDESkeleton";
import { Panel, Group as PanelGroup, Separator as PanelResizeHandle } from "react-resizable-panels";
import {
  SandpackProvider,
  SandpackLayout,
  SandpackCodeEditor,
  FileTabs,
  useSandpack,
} from "@codesandbox/sandpack-react";
import { ALL_JAVASCRIPT_QUESTIONS } from "@/data/zeroToHeroJavaScript";
import { CustomFileExplorer } from "@/components/CustomFileExplorer";
import { defaultEditorExtensions } from "@/components/editorExtensions";
import { ConceptCheckSkipModal } from "@/components/ConceptCheckSkipModal";
import {
  buildDomDocument,
  runDomTestSuite,
  type DomTestCase,
  type DomTestResult,
} from "@/lib/domRunner";

function DomCodeUpdater({
  onFilesChange,
  slug,
}: {
  onFilesChange: (files: Record<string, string>) => void;
  slug: string;
}) {
  const { sandpack } = useSandpack();

  useEffect(() => {
    const fileMap: Record<string, string> = {};
    for (const [k, v] of Object.entries(sandpack.files)) {
      if (!(v as any).hidden) {
        fileMap[k.replace(/^\/+/, "")] = v.code;
      }
    }
    onFilesChange(fileMap);
    try {
      localStorage.setItem(`proofstack-files-${slug}`, JSON.stringify(fileMap));
    } catch { }
  }, [sandpack.files, slug, onFilesChange]);

  return null;
}

export default function DomWorkspace({
  challenge,
  completedSlugs: initialCompletedSlugs = [],
}: {
  challenge: any;
  completedSlugs?: string[];
}) {
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const isLight = theme === "light";

  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const handleNavigate = (url: string) => {
    router.push(url);
  };

  const trackQuestions = ALL_JAVASCRIPT_QUESTIONS;
  const currentTrackIndex = trackQuestions.findIndex((q) => q.slug === challenge.slug);
  const prevSlug = currentTrackIndex > 0 ? trackQuestions[currentTrackIndex - 1].slug : null;
  const nextSlug =
    currentTrackIndex !== -1 && currentTrackIndex < trackQuestions.length - 1
      ? trackQuestions[currentTrackIndex + 1].slug
      : null;

  const sourceQ = currentTrackIndex !== -1 ? trackQuestions[currentTrackIndex] : null;
  const domTests: DomTestCase[] = useMemo(() => (sourceQ as any)?.domTests || [], [sourceQ]);
  const explanationQuestions: string[] = (sourceQ as any)?.explanationQuestions || [];

  const parsedStarter = useMemo(() => {
    try {
      const parsed = JSON.parse(challenge.starterCode);
      if (typeof parsed === "object" && parsed !== null) {
        return {
          "main.js": parsed["main.js"] ?? parsed["/main.js"] ?? "",
          "index.html": parsed["index.html"] ?? parsed["/index.html"] ?? (sourceQ as any)?.htmlStarter ?? "<div id='output'></div>",
        };
      }
    } catch { }
    return {
      "main.js": challenge.starterCode || "",
      "index.html": (sourceQ as any)?.htmlStarter ?? "<div id='output'></div>",
    };
  }, [challenge.starterCode, sourceQ]);

  const initialFilesMap = useMemo(() => {
    let saved: Record<string, any> = {};
    if (typeof window !== "undefined") {
      try {
        const raw = localStorage.getItem(`proofstack-files-${challenge.slug}`);
        if (raw) saved = JSON.parse(raw);
      } catch { }
    }
    const jsSaved = saved["main.js"] ?? saved["/main.js"];
    const htmlSaved = saved["index.html"] ?? saved["/index.html"];
    const jsRaw = typeof jsSaved === "string" ? jsSaved : jsSaved?.code;
    const htmlRaw = typeof htmlSaved === "string" ? htmlSaved : htmlSaved?.code;
    const isStalePreDomDraft =
      typeof jsRaw === "string" &&
      typeof htmlRaw !== "string" &&
      (/\bfunction\s+solve\s*\(/.test(jsRaw) || jsRaw.includes("fs.readFileSync(0, 'utf-8')"));
    const jsCode = !isStalePreDomDraft && typeof jsRaw === "string" ? jsRaw : parsedStarter["main.js"];
    const htmlCode = typeof htmlRaw === "string" ? htmlRaw : parsedStarter["index.html"];
    return {
      "main.js": jsCode,
      "index.html": htmlCode,
    };
  }, [challenge.slug, parsedStarter]);

  const filesRef = useRef<Record<string, string>>(initialFilesMap);
  const debounceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [debouncedCode, setDebouncedCode] = useState<Record<string, string>>(initialFilesMap);
  const [previewKey, setPreviewKey] = useState(0);
  const [previewLogs, setPreviewLogs] = useState<{ level: string; text: string }[]>([]);
  const [showConsole, setShowConsole] = useState(false);
  const consoleDismissedRef = useRef(false);

  const previewRunId = useMemo(() => `preview_${challenge.slug}_${previewKey}`, [challenge.slug, previewKey]);

  const handleFilesChange = useCallback((f: Record<string, string>) => {
    filesRef.current = f;
    if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
    debounceTimerRef.current = setTimeout(() => {
      setDebouncedCode(f);
      setPreviewLogs([]);
      setPreviewKey((k) => k + 1);
    }, 500);
  }, []);

  useEffect(() => {
    return () => {
      if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const onMsg = (ev: MessageEvent) => {
      const data = ev.data;
      if (!data || data.type !== "dom-preview-log" || data.runId !== previewRunId) return;
      setPreviewLogs((prev) => [...prev.slice(-49), { level: data.level || "log", text: String(data.text ?? "") }]);
      if (!consoleDismissedRef.current) {
        setShowConsole(true);
      }
    };
    window.addEventListener("message", onMsg);
    return () => window.removeEventListener("message", onMsg);
  }, [previewRunId]);

  const livePreviewDoc = useMemo(() => {
    return buildDomDocument({
      html: debouncedCode["index.html"] || parsedStarter["index.html"],
      js: debouncedCode["main.js"] ?? parsedStarter["main.js"],
      mode: "preview",
      runId: previewRunId,
    });
  }, [debouncedCode, parsedStarter, previewRunId]);

  const sandpackFiles = useMemo(() => {
    return {
      "/main.js": { code: initialFilesMap["main.js"], active: true },
      "/index.html": { code: initialFilesMap["index.html"] },
      "/index.js": { code: "// hidden", hidden: true },
      "/package.json": { code: "{}", hidden: true },
      "/styles.css": { code: "/* hidden */", hidden: true },
    };
  }, [initialFilesMap]);

  const sandpackOptions = useMemo(
    () => ({
      visibleFiles: ["/main.js", "/index.html"],
      activeFile: "/main.js",
    }),
    []
  );

  const [explanationAnswers, setExplanationAnswers] = useState<Record<number, string>>({});
  const [problemOpen, setProblemOpen] = useState(true);
  const [conceptChecksOpen, setConceptChecksOpen] = useState(explanationQuestions.length > 0);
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

  // Load cloud draft if missing locally
  useEffect(() => {
    const localCode = localStorage.getItem(`proofstack-files-${challenge.slug}`);
    if (!localCode) {
      fetch(`/api/drafts?challengeId=${challenge.id}`)
        .then((r) => r.json())
        .then((data) => {
          if (data.draft) {
            let shouldReload = false;
            if (data.draft.code) {
              try {
                const parsed = JSON.parse(data.draft.code);
                if (parsed && (typeof parsed["main.js"] === "string" || typeof parsed["index.html"] === "string")) {
                  localStorage.setItem(`proofstack-files-${challenge.slug}`, data.draft.code);
                  shouldReload = true;
                }
              } catch { }
            }
            if (data.draft.explanation) {
              localStorage.setItem(`proofstack-answers-${challenge.slug}`, data.draft.explanation);
              try {
                setExplanationAnswers(JSON.parse(data.draft.explanation));
              } catch { }
            }
            if (shouldReload) {
              window.location.reload();
            }
          }
        })
        .catch(() => { });
    }
  }, [challenge.id, challenge.slug]);

  // Cloud autosave every 5s
  useEffect(() => {
    const interval = setInterval(() => {
      fetch("/api/drafts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          challengeId: challenge.id,
          code: JSON.stringify(filesRef.current),
          explanation: JSON.stringify(explanationAnswers),
        }),
      }).catch(() => { });
    }, 5000);
    return () => clearInterval(interval);
  }, [challenge.id, explanationAnswers]);

  const handleResetCode = async () => {
    if (confirm("Reset HTML & JS to the original starter template? Any unsaved edits will be replaced.")) {
      const freshJson = JSON.stringify(parsedStarter);
      try {
        await fetch("/api/drafts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            challengeId: challenge.id,
            code: freshJson,
            explanation: JSON.stringify(explanationAnswers),
          }),
        });
      } catch { }
      localStorage.setItem(`proofstack-files-${challenge.slug}`, freshJson);
      window.location.reload();
    }
  };

  const [useHint, setUseHint] = useState(false);
  const [hintsOpen, setHintsOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);
  const [evalResult, setEvalResult] = useState<any>(null);
  const [testResults, setTestResults] = useState<DomTestResult[]>([]);
  const [activeTestTab, setActiveTestTab] = useState(0);
  const [bottomTab, setBottomTab] = useState<"testcases" | "output">("testcases");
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
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (!SpeechRecognition) {
        toast.error("Speech recognition is not supported in this browser.");
        return;
      }
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = "en-US";
      let base = explanationAnswers[index] || "";
      if (base && !base.endsWith(" ")) base += " ";
      recognition.onresult = (event: any) => {
        let finalT = "";
        let interimT = "";
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) finalT += event.results[i][0].transcript;
          else interimT += event.results[i][0].transcript;
        }
        setExplanationAnswers((prev) => ({ ...prev, [index]: base + finalT + interimT }));
        if (finalT) base += finalT + " ";
      };
      recognition.onend = () => setRecordingIndex((p) => (p === index ? null : p));
      recognitionRef.current = recognition;
      recognition.start();
      setRecordingIndex(index);
    }
  };

  const hintsList: string[] = typeof challenge.hints === "string" ? JSON.parse(challenge.hints || "[]") : challenge.hints || [];
  const tagsList: string[] = typeof challenge.tags === "string" ? JSON.parse(challenge.tags || "[]") : challenge.tags || [];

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
  const completedCount = useMemo(
    () => trackQuestions.filter((q) => completedSlugsSet.has(q.slug)).length,
    [trackQuestions, completedSlugsSet]
  );
  const completedPercent = trackQuestions.length > 0 ? Math.round((completedCount / trackQuestions.length) * 100) : 0;

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [sidebarFilter, setSidebarFilter] = useState<"all" | "completed" | "pending">("all");
  const [sidebarSearch, setSidebarSearch] = useState("");
  const activeQuestionRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (isSidebarOpen && activeQuestionRef.current) {
      setTimeout(() => {
        activeQuestionRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 100);
    }
  }, [isSidebarOpen, challenge.slug]);

  const filteredTrackQuestions = useMemo(() => {
    return trackQuestions.filter((q) => {
      const isComp = completedSlugsSet.has(q.slug);
      if (sidebarFilter === "completed" && !isComp) return false;
      if (sidebarFilter === "pending" && isComp) return false;
      if (sidebarSearch.trim()) {
        const query = sidebarSearch.toLowerCase();
        if (!q.title.toLowerCase().includes(query) && !String(q.id).includes(query)) return false;
      }
      return true;
    });
  }, [trackQuestions, completedSlugsSet, sidebarFilter, sidebarSearch]);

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
    setLogs(["[SANDBOX] Mounting DOM test iframe..."]);
    setEvalResult(null);
    setTestResults([]);
    setBottomTab("testcases");

    const htmlCode = filesRef.current["index.html"] ?? parsedStarter["index.html"];
    const jsCode = filesRef.current["main.js"] ?? parsedStarter["main.js"];
    const casesToRun = action === "run" ? domTests.filter((t) => !t.isHidden) : domTests;

    const results = await runDomTestSuite(htmlCode, jsCode, casesToRun);
    setTestResults(results);
    setActiveTestTab(0);

    const passCount = results.filter((r) => r.passed).length;
    const failCount = results.length - passCount;
    setLogs((prev) => [
      ...prev,
      `[TESTS] Executed ${results.length} browser DOM test(s): ${passCount} passed, ${failCount} failed.`,
      ...results.flatMap((r, idx) => [
        `  Case ${idx + 1} (${r.name}): ${r.passed ? "PASS" : `FAIL - ${r.error || r.actualOutput}`}`,
        ...r.logs.map((line) => `    [console] ${line}`),
      ]),
    ]);

    if (action === "run") {
      setBusy(false);
      if (failCount === 0 && results.length > 0) {
        toast.success(`All ${passCount} visible DOM tests passed!`);
      } else {
        toast.error(`${failCount} test(s) failed. Check Test Cases tab.`);
      }
      return;
    }

    const currentExplanationPayload =
      explanationQuestions.length > 0
        ? explanationQuestions
          .map((q, i) => `Q: ${q}\nA: ${explanationAnswers[i] || "No answer provided"}`)
          .join("\n\n")
        : "DOM Browser challenge submission";

    try {
      const res = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          challengeId: challenge.id,
          code: JSON.stringify(filesRef.current),
          explanation: currentExplanationPayload,
          usedHint: useHint,
          usedAiAssist: useHint,
          action: "submit",
          isDom: true,
          testSummary: { pass: passCount, fail: failCount, total: results.length },
          skipConceptChecks: shouldSkipConceptChecks,
        }),
      });
      const result = await res.json();
      setEvalResult({ ...result, testResults: results });

      if (!res.ok) {
        toast.error(result.message || "Submission failed");
      } else if (result.passed) {
        toast.success("DOM Challenge Passed!");
        setCompletedSlugs((prev) => {
          if (prev.includes(challenge.slug)) return prev;
          const next = [...prev, challenge.slug];
          try {
            localStorage.setItem("proofstack_completed_slugs", JSON.stringify(next));
          } catch { }
          return next;
        });
      } else {
        toast.error(result.feedback || "Some DOM tests failed.");
      }
    } catch {
      toast.error("Failed to connect to submission service.");
    } finally {
      setBusy(false);
    }
  };

  const diffClasses: Record<string, string> = {
    easy: isLight ? "text-emerald-700 bg-emerald-50 border-emerald-200" : "text-emerald-400 bg-emerald-500/10 border-emerald-500/30",
    medium: isLight ? "text-amber-700 bg-amber-50 border-amber-200" : "text-amber-400 bg-amber-500/10 border-amber-500/30",
    hard: isLight ? "text-rose-700 bg-rose-50 border-rose-200" : "text-rose-400 bg-rose-500/10 border-rose-500/30",
    expert: isLight ? "text-purple-700 bg-purple-50 border-purple-200" : "text-purple-400 bg-purple-500/10 border-purple-500/30",
  };

  if (!mounted) {
    return <IDESkeleton />;
  }

  return (
    <div
      className={`h-screen flex flex-col overflow-hidden transition-colors duration-200 ${isLight ? "bg-[#F8FAFC] text-[#1F2937]" : "bg-[#1e1e1e] text-[#cccccc]"
        }`}
    >
      <ConceptCheckSkipModal
        isOpen={skipModalOpen}
        isLight={isLight}
        fromSubmit={skipModalFromSubmit}
        onClose={() => {
          setSkipModalOpen(false);
          if (skipModalFromSubmit) setConceptChecksOpen(true);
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

      {/* TOP BAR */}
      <header
        className={`h-[48px] border-b flex items-center justify-between px-4 flex-shrink-0 transition-colors ${isLight ? "bg-white border-[#E2E8F0]" : "bg-[#252526] border-[#333333]"
          }`}
      >
        <div className="flex items-center gap-3">
          <button
            onClick={() => handleNavigate("/zero-to-hero/javascript")}
            className={`flex items-center gap-1.5 text-xs font-mono transition-colors ${isLight ? "text-[#64748B] hover:text-[#1F2937]" : "text-[#a1a1aa] hover:text-white"
              }`}
          >
            <ChevronRight size={14} className="rotate-180" />
            JavaScript Track
          </button>
          <div className={`w-px h-4 ${isLight ? "bg-[#E2E8F0]" : "bg-[#424242]"}`} />
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20 text-[10px] font-mono font-bold">
            <Globe size={11} /> LIVE DOM SANDBOX
          </span>
          <div className={`w-px h-4 ${isLight ? "bg-[#E2E8F0]" : "bg-[#424242]"}`} />
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => prevSlug && handleNavigate(`/challenges/${prevSlug}`)}
              disabled={!prevSlug}
              title={prevSlug ? "Previous Question" : "First Question"}
              className={`p-1 rounded transition-colors disabled:opacity-30 ${isLight ? "hover:bg-[#F0F2F5] text-[#64748B]" : "hover:bg-[#333333] text-[#a1a1aa]"
                }`}
            >
              <ChevronRight size={15} className="rotate-180" />
            </button>
            <span className={`text-xs font-mono font-bold ${isLight ? "text-[#475569]" : "text-[#a1a1aa]"}`}>
              {currentTrackIndex !== -1 ? `Q${currentTrackIndex + 1} / ${trackQuestions.length}` : "DOM"}
            </span>
            <button
              onClick={() => nextSlug && handleNavigate(`/challenges/${nextSlug}`)}
              disabled={!nextSlug}
              title={nextSlug ? "Next Question" : "Last Question"}
              className={`p-1 rounded transition-colors disabled:opacity-30 ${isLight ? "hover:bg-[#F0F2F5] text-[#64748B]" : "hover:bg-[#333333] text-[#a1a1aa]"
                }`}
            >
              <ChevronRight size={15} />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={toggleTheme}
            title={`Switch to ${isLight ? "Dark" : "Light"} Mode`}
            className={`p-1.5 rounded-md border transition-all ${isLight
                ? "bg-[#F8FAFC] border-[#CBD5E1] text-[#475569] hover:text-[#1F2937]"
                : "bg-[#1e1e1e] border-[#333333] text-[#a1a1aa] hover:text-white"
              }`}
          >
            {isLight ? <Moon size={15} /> : <Sun size={15} />}
          </button>

          <button
            onClick={() => setProblemOpen((o) => !o)}
            title={problemOpen ? "Hide Problem Description" : "Show Problem Description"}
            className={`h-7 px-2.5 rounded flex items-center gap-1.5 text-xs font-mono transition-colors ${problemOpen
                ? isLight
                  ? "bg-amber-100 text-amber-800 border border-amber-300"
                  : "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                : isLight
                  ? "hover:bg-[#F0F2F5] text-[#64748B]"
                  : "hover:bg-[#333333] text-[#a1a1aa]"
              }`}
          >
            <BookOpen size={13} />
            <span>Problem</span>
          </button>

          {explanationQuestions.length > 0 && (
            <button
              onClick={() => setConceptChecksOpen((o) => !o)}
              className={`h-7 px-2.5 rounded flex items-center gap-1.5 text-xs font-mono transition-colors ${conceptChecksOpen
                  ? isLight
                    ? "bg-amber-100 text-amber-800 border border-amber-300"
                    : "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                  : isLight
                    ? "hover:bg-[#F0F2F5] text-[#64748B]"
                    : "hover:bg-[#333333] text-[#a1a1aa]"
                }`}
            >
              <HelpCircle size={13} />
              <span>Concepts</span>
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
            <Play size={12} /> {busy ? "Testing..." : "Run"}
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

      {/* BODY */}
      <div className="flex flex-1 overflow-hidden">
        {/* Q-GRID SIDEBAR */}
        {!isSidebarOpen ? (
          <aside
            onClick={() => setIsSidebarOpen(true)}
            className={`w-12 border-r flex flex-col items-center justify-between py-3.5 cursor-pointer transition-colors select-none z-20 shrink-0 ${isLight ? "bg-white hover:bg-[#F8FAFC] border-[#E2E8F0]" : "bg-[#1e1e1e] hover:bg-[#232325] border-[#333333]"
              }`}
          >
            <div className="flex flex-col items-center gap-1.5">
              <div
                className={`w-8 h-8 rounded flex items-center justify-center ${isLight ? "bg-[#F0F2F5] text-[#64748B]" : "bg-[#28282a] text-[#a1a1aa]"
                  }`}
              >
                <LayoutGrid size={16} />
              </div>
              <span className={`text-[9px] font-mono font-bold ${isLight ? "text-[#64748B]" : "text-[#71717a]"}`}>
                Q-GRID
              </span>
            </div>
            <div className="flex flex-col items-center gap-2 my-2 w-full px-2">
              <span className={`text-[10px] font-mono font-bold ${isLight ? "text-emerald-600" : "text-emerald-400"}`}>
                {completedCount}
              </span>
              <div className={`w-1.5 h-24 rounded-full overflow-hidden flex flex-col justify-end ${isLight ? "bg-[#E2E8F0]" : "bg-[#2a2a2c]"}`}>
                <div className="w-full bg-emerald-500 rounded-full" style={{ height: `${completedPercent}%` }} />
              </div>
              <span className={`text-[9px] font-mono ${isLight ? "text-[#64748B]" : "text-[#71717a]"}`}>
                /{trackQuestions.length}
              </span>
            </div>
          </aside>
        ) : (
          <aside
            className={`w-80 border-r flex flex-col shrink-0 z-20 select-none ${isLight ? "bg-white border-[#E2E8F0]" : "bg-[#1e1e1e] border-[#333333]"
              }`}
          >
            <div
              className={`h-11 px-4 border-b flex items-center justify-between flex-shrink-0 ${isLight ? "border-[#E2E8F0] bg-[#F8FAFC]" : "border-[#333333] bg-[#252526]"
                }`}
            >
              <span className={`font-mono text-xs font-bold uppercase ${isLight ? "text-[#1F2937]" : "text-white"}`}>
                JavaScript Questions
              </span>
              <button onClick={() => setIsSidebarOpen(false)} className="p-1 rounded text-[#64748B] hover:text-white">
                <X size={16} />
              </button>
            </div>
            <div className="p-3 border-b space-y-2 border-inherit">
              <div className="relative">
                <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#64748B]" />
                <input
                  type="text"
                  placeholder="Search questions..."
                  value={sidebarSearch}
                  onChange={(e) => setSidebarSearch(e.target.value)}
                  className={`w-full pl-8 pr-3 py-1.5 text-xs rounded border focus:outline-none ${isLight ? "bg-[#F8FAFC] border-[#CBD5E1]" : "bg-[#181818] border-[#333333] text-white"
                    }`}
                />
              </div>
              <div className="flex gap-1">
                {(["all", "completed", "pending"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setSidebarFilter(tab)}
                    className={`flex-1 py-1 text-[10px] font-mono uppercase rounded font-bold ${sidebarFilter === tab ? "bg-amber-500 text-black" : "text-[#64748B]"
                      }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex-1 overflow-y-auto p-2 space-y-1">
              {filteredTrackQuestions.map((q) => {
                const isActive = q.slug === challenge.slug;
                const isComp = completedSlugsSet.has(q.slug);
                return (
                  <button
                    key={q.id}
                    ref={isActive ? activeQuestionRef : null}
                    onClick={() => handleNavigate(`/challenges/${q.slug}`)}
                    disabled={!q.active}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs flex items-center justify-between gap-2 transition-all ${isActive
                        ? isLight
                          ? "bg-amber-50 border border-amber-300 text-amber-950 font-semibold"
                          : "bg-amber-500/15 border border-amber-500/40 text-amber-200 font-semibold"
                        : isLight
                          ? "hover:bg-[#F1F5F9]"
                          : "hover:bg-[#2a2a2c]"
                      }`}
                  >
                    <span className="truncate flex items-center gap-1.5">
                      {isComp && <CheckCheck size={13} className="text-emerald-500 shrink-0" />}
                      <span className="font-mono text-[10px] text-slate-400">#{q.id}</span>
                      <span className="truncate">{q.title}</span>
                    </span>
                    {!q.active && <Lock size={12} className="text-slate-400 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </aside>
        )}

        <PanelGroup orientation="horizontal" className="flex-1 h-full overflow-hidden">
          {/* LEFT: PROBLEM DESCRIPTION */}
          {problemOpen && (
            <>
              <Panel
                id="dom-problem-panel"
                defaultSize="27%"
                minSize="18%"
                className={`flex flex-col border-r overflow-y-auto ${isLight ? "bg-white border-[#E2E8F0]" : "bg-[#252526] border-[#333333]"
                  }`}
              >
                <div
                  className={`h-9 flex items-center justify-between px-4 border-b flex-shrink-0 ${isLight ? "bg-[#F8FAFC] border-[#E2E8F0]" : "bg-[#1e1e1e] border-[#333333]"
                    }`}
                >
                  <span className="text-xs font-semibold text-amber-500 border-b-2 border-amber-500 h-full flex items-center">
                    Problem Description
                  </span>
                  <button
                    onClick={() => setProblemOpen(false)}
                    title="Hide Problem Description"
                    className={`p-1 rounded transition-colors ${isLight ? "text-[#64748B] hover:text-[#1F2937] hover:bg-[#E2E8F0]" : "text-[#a1a1aa] hover:text-white hover:bg-[#333333]"
                      }`}
                  >
                    <ChevronRight size={15} className="rotate-180" />
                  </button>
                </div>

                <div className="p-5 space-y-5 flex-1 text-[13px] leading-relaxed">
                  <div className="space-y-2">
                    <h1 className={`text-lg font-semibold ${isLight ? "text-[#1F2937]" : "text-white"}`}>
                      {currentTrackIndex !== -1 ? `${currentTrackIndex + 1}. ` : ""}
                      {challenge.title}
                    </h1>
                    <p className={`text-xs whitespace-pre-line leading-6 ${isLight ? "text-[#475569]" : "text-[#d4d4d8]"}`}>
                      {challenge.description}
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <h2 className={`text-[11px] font-mono uppercase tracking-wider font-bold ${isLight ? "text-[#64748B]" : "text-[#a1a1aa]"}`}>
                      Expected DOM Behavior
                    </h2>
                    <div
                      className={`p-3 rounded-lg border text-xs ${isLight ? "bg-[#F8FAFC] border-[#E2E8F0] text-[#334155]" : "bg-[#1e1e1e] border-[#333333] text-[#d4d4d8]"
                        }`}
                    >
                      {challenge.expectedBehavior}
                    </div>
                  </div>

                  {hintsList.length > 0 && (
                    <div className={`border rounded-lg overflow-hidden ${isLight ? "border-[#E2E8F0]" : "border-[#333333]"}`}>
                      <button
                        onClick={() => {
                          setHintsOpen((o) => !o);
                          setUseHint(true);
                        }}
                        className={`w-full px-3.5 py-2 flex items-center justify-between text-[11px] font-mono uppercase font-bold ${isLight ? "bg-[#F8FAFC] text-[#475569]" : "bg-[#1e1e1e] text-[#a1a1aa]"
                          }`}
                      >
                        <span>Hints</span>
                        <ChevronRight size={14} className={`transition-transform ${hintsOpen ? "rotate-90" : ""}`} />
                      </button>
                      {hintsOpen && (
                        <div className={`p-3.5 space-y-2 border-t text-xs ${isLight ? "bg-white border-[#E2E8F0]" : "bg-[#252526] border-[#333333]"}`}>
                          {hintsList.map((h, i) => (
                            <p key={i} className={isLight ? "text-[#475569]" : "text-[#a1a1aa]"}>
                              • {h}
                            </p>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {domTests.filter((t) => !t.isHidden).length > 0 && (
                    <div className="space-y-2">
                      <h2 className={`text-[11px] font-mono uppercase tracking-wider font-bold ${isLight ? "text-[#64748B]" : "text-[#a1a1aa]"}`}>
                        DOM Verification Checks
                      </h2>
                      <div className="space-y-2">
                        {domTests
                          .filter((t) => !t.isHidden)
                          .map((tc, idx) => (
                            <div
                              key={idx}
                              className={`p-3 rounded-lg border font-mono text-[11px] space-y-1 ${isLight ? "bg-[#F8FAFC] border-[#E2E8F0]" : "bg-[#1e1e1e] border-[#333333]"
                                }`}
                            >
                              <div className="font-bold text-amber-500">{tc.name}</div>
                              {tc.inputLabel && <div className="text-[10px] opacity-80">Action: {tc.inputLabel}</div>}
                              <div className="text-[10px] text-emerald-500">Expected: {tc.expectedOutput}</div>
                            </div>
                          ))}
                      </div>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-1.5">
                    {tagsList.map((tag) => (
                      <span
                        key={tag}
                        className={`text-[10px] font-mono px-2 py-0.5 rounded uppercase border ${isLight ? "bg-amber-50 border-amber-200 text-amber-700" : "bg-amber-500/10 border-amber-500/20 text-amber-400"
                          }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {evalResult && (
                    <div
                      className={`p-4 rounded border text-xs font-mono space-y-3 ${evalResult.passed
                          ? isLight
                            ? "border-emerald-300 bg-emerald-50"
                            : "border-emerald-500/25 bg-emerald-500/5"
                          : isLight
                            ? "border-rose-300 bg-rose-50"
                            : "border-rose-500/25 bg-rose-500/5"
                        }`}
                    >
                      <div className={`flex items-center gap-2 font-bold ${evalResult.passed ? "text-emerald-500" : "text-rose-500"}`}>
                        {evalResult.passed ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
                        {evalResult.passed ? "PASSED" : "FAILED"}
                      </div>
                      <p className={`text-[10px] leading-relaxed ${isLight ? "text-[#4B5563]" : "text-[#a1a1aa]"}`}>
                        {evalResult.feedback}
                      </p>
                      <div className="flex gap-4 text-[10px] font-bold">
                        <span>
                          DOM Tests: {testResults.filter((t) => t.passed).length}/{testResults.length}
                        </span>
                        {typeof evalResult.explanation === "number" && !evalResult.conceptChecksSkipped && (
                          <span>Explanation: {evalResult.explanation}/10</span>
                        )}
                      </div>
                      <div className="flex items-center justify-between pt-2 border-t border-current/10">
                        {prevSlug ? (
                          <button onClick={() => handleNavigate(`/challenges/${prevSlug}`)} className="text-[10px] flex items-center gap-1">
                            <ChevronRight size={12} className="rotate-180" /> Prev
                          </button>
                        ) : (
                          <span />
                        )}
                        {nextSlug && evalResult.passed ? (
                          <button
                            onClick={() => handleNavigate(`/challenges/${nextSlug}`)}
                            className="text-[10px] px-2 py-1 rounded bg-emerald-500/20 text-emerald-400 flex items-center gap-1"
                          >
                            Next Challenge <ChevronRight size={12} />
                          </button>
                        ) : (
                          <span />
                        )}
                      </div>
                      {evalResult.passed && evalResult.submissionId && (
                        <button
                          onClick={() => window.open(`/report/${evalResult.submissionId}`, "_blank")}
                          className="w-full py-1.5 rounded text-[10px] font-bold border border-amber-500/30 text-amber-500 flex items-center justify-center gap-1.5"
                        >
                          <Download size={12} /> Download PDF Report
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </Panel>

              <PanelResizeHandle
                className={`w-1 cursor-col-resize border-l border-r ${isLight ? "bg-[#E2E8F0] hover:bg-amber-500/50 border-[#CBD5E1]" : "bg-[#1e1e1e] hover:bg-amber-500/50 border-[#333333]"
                  }`}
              />
            </>
          )}

          {/* CENTER: CODE EDITOR + LIVE PREVIEW & DOM TESTS */}
          <Panel
            id="dom-center-panel"
            defaultSize={
              conceptChecksOpen && explanationQuestions.length > 0
                ? problemOpen
                  ? "51%"
                  : "78%"
                : problemOpen
                  ? "73%"
                  : "100%"
            }
            minSize="32%"
            className="flex flex-col min-w-0"
          >
            <PanelGroup orientation="vertical" className="w-full h-full">
              {/* CODE EDITOR */}
              <Panel id="dom-editor-panel" defaultSize="54%" minSize="20%" className="flex flex-col min-h-0 relative">
                <div className="dom-editor-fill absolute inset-0 flex flex-col">
                  <SandpackProvider
                    template="vanilla"
                    theme={isLight ? "light" : "dark"}
                    files={sandpackFiles}
                    options={sandpackOptions}
                  >
                    <DomCodeUpdater onFilesChange={handleFilesChange} slug={challenge.slug} />
                    <SandpackLayout style={{ height: "100%", background: "transparent", border: "none" }}>
                      {showExplorer && (
                        <div
                          className={`w-44 border-r h-full overflow-hidden hidden sm:flex flex-col shrink-0 ${isLight ? "border-[#E2E8F0] bg-[#F8FAFC]" : "border-[#333333] bg-[#181818]"
                            }`}
                        >
                          <CustomFileExplorer isLight={isLight} projectTitle="dom-sandbox" showWebFiles />
                        </div>
                      )}
                      <div className="flex-1 h-full min-w-0 flex flex-col">
                        <div
                          className={`h-9 flex items-center border-b flex-shrink-0 ${isLight ? "bg-[#F8FAFC] border-[#E2E8F0]" : "bg-[#252526] border-[#333333]"
                            }`}
                        >
                          <button
                            onClick={() => setShowExplorer((s) => !s)}
                            className={`h-full px-3 border-r flex items-center ${isLight ? "border-[#E2E8F0] text-[#64748B]" : "border-[#333333] text-[#a1a1aa]"
                              }`}
                            title="Toggle Explorer"
                          >
                            <FileCode2 size={15} />
                          </button>
                          <div className="flex-1 h-full flex items-center overflow-x-auto">
                            <FileTabs />
                          </div>
                          <button
                            onClick={handleResetCode}
                            className={`h-7 px-2.5 mr-2 rounded text-[11px] font-mono flex items-center gap-1 border ${isLight
                                ? "bg-white border-[#E2E8F0] text-[#64748B]"
                                : "bg-[#252526] border-[#333333] text-[#a1a1aa] hover:text-white"
                              }`}
                          >
                            <RotateCcw size={12} /> Reset
                          </button>
                        </div>
                        <div className="flex-1 min-h-0 relative flex flex-col">
                          <SandpackCodeEditor
                            showLineNumbers
                            showTabs={false}
                            style={{ height: "100%", flex: 1 }}
                            initMode="immediate"
                            extensions={defaultEditorExtensions}
                          />
                        </div>
                      </div>
                    </SandpackLayout>
                  </SandpackProvider>
                </div>
              </Panel>

              <PanelResizeHandle
                className={`h-1 cursor-row-resize border-t border-b ${isLight ? "bg-[#E2E8F0] hover:bg-amber-500/50 border-[#CBD5E1]" : "bg-[#1e1e1e] hover:bg-amber-500/50 border-[#333333]"
                  }`}
              />

              {/* BOTTOM SPLIT: LIVE PREVIEW + TEST RUNNER */}
              <Panel id="dom-bottom-panel" defaultSize="46%" minSize="20%" className="flex flex-col min-h-0">
                <PanelGroup orientation="horizontal" className="w-full h-full">
                  {/* LIVE BROWSER PREVIEW */}
                  <Panel id="dom-preview-panel" defaultSize="50%" minSize="20%" className={`flex flex-col border-r ${isLight ? "border-[#E2E8F0]" : "border-[#333333]"}`}>
                    <div
                      className={`h-8 px-3 border-b flex items-center justify-between flex-shrink-0 ${isLight ? "bg-[#F8FAFC] border-[#E2E8F0]" : "bg-[#252526] border-[#333333]"
                        }`}
                    >
                      <span className="text-[10px] font-mono font-bold tracking-wider uppercase text-sky-500 flex items-center gap-1.5">
                        <Globe size={12} /> Live Browser Preview
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() =>
                            setShowConsole((c) => {
                              const next = !c;
                              consoleDismissedRef.current = !next;
                              return next;
                            })
                          }
                          className={`px-2 py-0.5 rounded text-[10px] font-mono flex items-center gap-1 border ${showConsole
                              ? "bg-amber-500/20 text-amber-500 border-amber-500/30"
                              : isLight
                                ? "bg-white border-[#CBD5E1] text-[#475569]"
                                : "bg-[#1e1e1e] border-[#333333] text-[#a1a1aa]"
                            }`}
                        >
                          <Terminal size={10} /> Console ({previewLogs.length})
                        </button>
                        <button
                          onClick={() => {
                            setPreviewLogs([]);
                            setPreviewKey((k) => k + 1);
                          }}
                          title="Reload Preview"
                          className={`p-1 rounded ${isLight ? "hover:bg-[#E2E8F0] text-[#64748B]" : "hover:bg-[#333333] text-[#a1a1aa]"}`}
                        >
                          <RefreshCw size={12} />
                        </button>
                      </div>
                    </div>
                    <div className="flex-1 min-h-0 flex flex-col bg-white">
                      <iframe
                        key={`${previewKey}_${previewRunId}`}
                        sandbox="allow-scripts"
                        srcDoc={livePreviewDoc}
                        title="Live DOM Preview"
                        className="w-full flex-1 border-0 bg-white"
                      />
                      {showConsole && (
                        <div className="h-28 border-t border-[#333333] bg-[#141416] text-zinc-200 font-mono text-[11px] p-2 overflow-y-auto space-y-1">
                          {previewLogs.length === 0 ? (
                            <div className="text-zinc-500 italic">Preview console logs appear here...</div>
                          ) : (
                            previewLogs.map((l, idx) => (
                              <div key={idx} className={l.level === "error" ? "text-rose-400" : "text-emerald-300"}>
                                {">"} {l.text}
                              </div>
                            ))
                          )}
                        </div>
                      )}
                    </div>
                  </Panel>

                  <PanelResizeHandle
                    className={`w-1 cursor-col-resize border-l border-r ${isLight ? "bg-[#E2E8F0] hover:bg-amber-500/50 border-[#CBD5E1]" : "bg-[#1e1e1e] hover:bg-amber-500/50 border-[#333333]"
                      }`}
                  />

                  {/* DOM TEST RUNNER */}
                  <Panel id="dom-tests-panel" defaultSize="50%" minSize="20%" className={`flex flex-col ${isLight ? "bg-white" : "bg-[#1e1e1e]"}`}>
                    <div
                      className={`h-8 px-2 border-b flex items-center justify-between flex-shrink-0 ${isLight ? "bg-[#F8FAFC] border-[#E2E8F0]" : "bg-[#252526] border-[#333333]"
                        }`}
                    >
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => setBottomTab("testcases")}
                          className={`px-3 py-1 text-[11px] font-mono font-bold rounded flex items-center gap-1.5 ${bottomTab === "testcases"
                              ? isLight
                                ? "bg-white text-amber-700 shadow-sm"
                                : "bg-[#1e1e1e] text-amber-400"
                              : "text-[#64748B]"
                            }`}
                        >
                          DOM Tests
                          {testResults.length > 0 && (
                            <span
                              className={`text-[9px] px-1.5 py-0.5 rounded ${testResults.every((t) => t.passed)
                                  ? "bg-emerald-500/20 text-emerald-500"
                                  : "bg-rose-500/20 text-rose-500"
                                }`}
                            >
                              {testResults.filter((t) => t.passed).length}/{testResults.length}
                            </span>
                          )}
                        </button>
                        <button
                          onClick={() => setBottomTab("output")}
                          className={`px-3 py-1 text-[11px] font-mono rounded ${bottomTab === "output"
                              ? isLight
                                ? "bg-white text-amber-700 shadow-sm font-bold"
                                : "bg-[#1e1e1e] text-amber-400 font-bold"
                              : "text-[#64748B]"
                            }`}
                        >
                          Output
                        </button>
                      </div>
                      <span className="text-[10px] font-mono pr-2 text-[#64748B]">CHROME DOM</span>
                    </div>

                    {bottomTab === "testcases" ? (
                      <div className="flex-1 overflow-y-auto p-3 font-mono text-[11px] space-y-3">
                        {testResults.length === 0 ? (
                          <div className="text-[#64748B] italic p-2">
                            Click <strong>Run</strong> or <strong>Submit</strong> to execute automated browser DOM assertions.
                          </div>
                        ) : (
                          <>
                            <div className="flex flex-wrap gap-1.5">
                              {testResults.map((tc, idx) => (
                                <button
                                  key={idx}
                                  onClick={() => setActiveTestTab(idx)}
                                  className={`px-2.5 py-1 rounded text-[11px] flex items-center gap-1 border ${activeTestTab === idx
                                      ? isLight
                                        ? "bg-[#F1F5F9] border-amber-500 text-[#1F2937] font-bold"
                                        : "bg-[#252526] border-amber-500 text-white font-bold"
                                      : isLight
                                        ? "border-[#E2E8F0] text-[#64748B]"
                                        : "border-[#333333] text-[#a1a1aa]"
                                    }`}
                                >
                                  {tc.passed ? (
                                    <Check size={11} className="text-emerald-500" />
                                  ) : (
                                    <X size={11} className="text-rose-500" />
                                  )}
                                  Case {idx + 1}
                                  {tc.isHidden ? " (Hidden)" : ""}
                                </button>
                              ))}
                            </div>
                            {testResults[activeTestTab] && (
                              <div className="space-y-2.5">
                                <div
                                  className={`text-xs font-bold flex items-center gap-1.5 ${testResults[activeTestTab].passed ? "text-emerald-500" : "text-rose-500"
                                    }`}
                                >
                                  {testResults[activeTestTab].passed ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
                                  {testResults[activeTestTab].name} — {testResults[activeTestTab].passed ? "Passed" : "Failed"}
                                </div>
                                {testResults[activeTestTab].inputLabel && (
                                  <div>
                                    <div className="text-[10px] text-[#64748B] uppercase mb-1">Interaction / Scenario</div>
                                    <div className={`p-2 rounded border ${isLight ? "bg-[#F8FAFC] border-[#E2E8F0]" : "bg-[#161618] border-[#333333]"}`}>
                                      {testResults[activeTestTab].inputLabel}
                                    </div>
                                  </div>
                                )}
                                <div>
                                  <div className="text-[10px] text-[#64748B] uppercase mb-1">Expected</div>
                                  <div className="p-2 rounded border border-emerald-500/20 bg-emerald-500/5 text-emerald-500 whitespace-pre-wrap">
                                    {testResults[activeTestTab].expectedOutput}
                                  </div>
                                </div>
                                <div>
                                  <div className="text-[10px] text-[#64748B] uppercase mb-1">Actual</div>
                                  <div
                                    className={`p-2 rounded border whitespace-pre-wrap ${testResults[activeTestTab].passed
                                        ? "border-emerald-500/20 bg-emerald-500/5 text-emerald-500"
                                        : "border-rose-500/20 bg-rose-500/5 text-rose-500"
                                      }`}
                                  >
                                    {testResults[activeTestTab].actualOutput}
                                  </div>
                                </div>
                                {testResults[activeTestTab].logs.length > 0 && (
                                  <div>
                                    <div className="text-[10px] text-[#64748B] uppercase mb-1">Console Output (console.log)</div>
                                    <div className="p-2 rounded border border-slate-700/40 bg-[#141416] text-emerald-300 whitespace-pre-wrap space-y-0.5">
                                      {testResults[activeTestTab].logs.map((line, lIdx) => (
                                        <div key={lIdx}>{">"} {line}</div>
                                      ))}
                                    </div>
                                  </div>
                                )}
                              </div>
                            )}
                          </>
                        )}
                      </div>
                    ) : (
                      <div className="flex-1 overflow-y-auto p-3 font-mono text-[11px] space-y-1">
                        {logs.length === 0 ? (
                          <div className="text-[#64748B] italic">Execution logs appear here...</div>
                        ) : (
                          logs.map((l, i) => (
                            <div
                              key={i}
                              className={
                                l.includes("FAIL")
                                  ? "text-rose-400"
                                  : l.includes("[console]")
                                    ? isLight ? "text-sky-700" : "text-emerald-300"
                                    : "text-[#a1a1aa]"
                              }
                            >
                              {l}
                            </div>
                          ))
                        )}
                      </div>
                    )}
                  </Panel>
                </PanelGroup>
              </Panel>
            </PanelGroup>
          </Panel>

          {/* RIGHT: CONCEPT CHECKS */}
          {conceptChecksOpen && explanationQuestions.length > 0 && (
            <>
              <PanelResizeHandle
                className={`w-1 cursor-col-resize border-l border-r ${isLight ? "bg-[#E2E8F0] hover:bg-amber-500/50 border-[#CBD5E1]" : "bg-[#1e1e1e] hover:bg-amber-500/50 border-[#333333]"
                  }`}
              />
              <Panel
                id="dom-concepts-panel"
                defaultSize="22%"
                minSize="18%"
                maxSize="35%"
                className={`flex flex-col min-h-0 ${isLight ? "bg-[#F8FAFC]" : "bg-[#252526]"}`}
              >
                <div
                  className={`h-[38px] border-b flex items-center justify-between px-3 flex-shrink-0 ${isLight ? "bg-white border-[#E2E8F0]" : "bg-[#1e1e1e] border-[#333333]"
                    }`}
                >
                  <div className="flex items-center gap-1.5">
                    <HelpCircle size={13} className="text-amber-500" />
                    <span className="font-mono text-[11px] uppercase font-bold">Concept Checks</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={toggleOptionalConceptChecks}
                      className={`text-[10px] px-2 py-0.5 rounded font-mono font-bold transition-colors ${conceptChecksOptional
                          ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                          : isLight
                            ? "bg-white text-[#475569] border border-[#CBD5E1]"
                            : "bg-[#1e1e1e] text-[#a1a1aa] border border-[#3f3f46]"
                        }`}
                    >
                      {conceptChecksOptional ? "Optional ✓" : "Make Optional"}
                    </button>
                    <button onClick={() => setConceptChecksOpen(false)} className="p-1 text-[#64748B]">
                      <ChevronRight size={15} />
                    </button>
                  </div>
                </div>
                <div className="p-4 overflow-y-auto space-y-4 flex-1">
                  {explanationQuestions.map((q: string, i: number) => (
                    <div key={i} className="space-y-1.5">
                      <p className="text-[11px] font-medium">{q}</p>
                      <div className="relative">
                        <textarea
                          value={explanationAnswers[i] || ""}
                          onChange={(e) => setExplanationAnswers((prev) => ({ ...prev, [i]: e.target.value }))}
                          placeholder="Your explanation..."
                          rows={3}
                          className={`w-full border rounded px-3 py-2 text-[11px] font-mono pb-7 resize-none focus:outline-none ${isLight ? "bg-white border-[#CBD5E1]" : "bg-[#1e1e1e] border-[#333333] text-white"
                            }`}
                        />
                        <button
                          onClick={() => toggleRecording(i)}
                          className={`absolute bottom-2 right-2 p-1 rounded-full ${recordingIndex === i ? "bg-rose-500 text-white" : "text-[#64748B]"
                            }`}
                        >
                          {recordingIndex === i ? <MicOff size={12} /> : <Mic size={12} />}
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
