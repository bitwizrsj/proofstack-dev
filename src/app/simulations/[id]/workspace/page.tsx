"use client";

import { useState, useMemo, useEffect, useRef, Suspense } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { 
  Building2, 
  Play, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Layers, 
  FileCode, 
  FileText, 
  Sparkles, 
  Send, 
  Terminal as TerminalIcon, 
  RotateCcw, 
  ArrowLeft, 
  ChevronRight, 
  ChevronDown,
  Check, 
  AlertTriangle,
  Code2, 
  Maximize2, 
  Eye, 
  HelpCircle, 
  Compass, 
  Bug, 
  Bot, 
  Sliders, 
  BookOpen, 
  CheckSquare,
  Sun,
  Moon
} from "lucide-react";
import { Panel, Group as PanelGroup, Separator as PanelResizeHandle } from "react-resizable-panels";
import { getSimulationById } from "@/data/simulations/projects";
import { runSimulationTests, RunResults } from "@/lib/simulations/runner";
import { AIInteractionLog } from "@/data/simulations/types";
import { useTheme } from "@/components/ThemeProvider";
import { toast } from "sonner";

function SimulationWorkspaceInner() {
  const params = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();

  const id = params?.id as string;
  const simulation = useMemo(() => getSimulationById(id), [id]);

  // Project Files State
  const [files, setFiles] = useState<Record<string, string>>({});
  const [activeFilePath, setActiveFilePath] = useState<string>("");
  const [openTabs, setOpenTabs] = useState<string[]>([]);

  // Navigation & View State
  const [sidebarTab, setSidebarTab] = useState<"overview" | "tasks" | "files" | "docs">("tasks");
  const [bottomTab, setBottomTab] = useState<"tests" | "terminal" | "specs">("tests");

  // Timer State
  const isTimed = searchParams.get("timed") === "true";
  const initialSeconds = (simulation?.estimatedMinutes || 60) * 60;
  const [secondsRemaining, setSecondsRemaining] = useState<number>(initialSeconds);

  // Active Task
  const [activeTaskId, setActiveTaskId] = useState<string>("");

  // Test Runner State
  const [isRunningTests, setIsRunningTests] = useState(false);
  const [testResults, setTestResults] = useState<RunResults | null>(null);
  const [terminalLogs, setTerminalLogs] = useState<string[]>([]);

  // AI Assistant State
  const [aiMode, setAiMode] = useState<"learning" | "hint" | "development" | "review">("hint");
  const [aiPrompt, setAiPrompt] = useState("");
  const [isAiThinking, setIsAiThinking] = useState(false);
  const [aiHistory, setAiHistory] = useState<{ role: "user" | "assistant"; content: string; mode: string }[]>([
    {
      role: "assistant",
      content: `Welcome to the **${simulation?.companyStyle || "Technical"} Assessment**.\n\nI am your integrated AI Engineering Assistant. I can operate in **4 modes**:\n- 🟢 **Learning Mode**: Explain theoretical concepts & error messages.\n- 🟡 **Hint Mode**: Progressive hints without revealing full solutions.\n- 🔵 **Development Mode**: Suggest small snippets & architecture trade-offs.\n- 🟣 **Review Mode**: Perform a code quality, edge-case, and security audit.\n\nSelect a task from the left to begin!`,
      mode: "hint"
    }
  ]);
  const [aiInteractions, setAiInteractions] = useState<AIInteractionLog[]>([]);

  // Final Submission Modal State
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionSummary, setSubmissionSummary] = useState("");
  const [technicalDecisions, setTechnicalDecisions] = useState("");
  const [challengesFaced, setChallengesFaced] = useState("");
  const [aiUsageExplanation, setAiUsageExplanation] = useState("");
  const [incompleteFeatures, setIncompleteFeatures] = useState("");

  // Initialize files
  useEffect(() => {
    if (simulation) {
      setFiles({ ...simulation.starterFiles });
      const firstFile = Object.keys(simulation.starterFiles)[0] || "";
      setActiveFilePath(firstFile);
      setOpenTabs(Object.keys(simulation.starterFiles).slice(0, 3));
      setActiveTaskId(simulation.tasks[0]?.id || "");
    }
  }, [simulation]);

  // Countdown Timer
  useEffect(() => {
    if (!isTimed) return;
    const interval = setInterval(() => {
      setSecondsRemaining((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [isTimed]);

  const formatTimer = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const s = secs % 60;
    return `${mins.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  // Run tests
  const handleRunTests = async (specificTaskId?: string) => {
    if (!simulation) return;
    setIsRunningTests(true);
    setBottomTab("tests");
    try {
      const results = await runSimulationTests(files, simulation.id, {
        runHidden: false,
        specificTaskId
      });
      setTestResults(results);
      setTerminalLogs(results.outputLogs);
      if (results.allPassed) {
        toast.success("All test cases passed!");
      } else {
        toast.error(`${results.failedCount} test case(s) failing.`);
      }
    } catch (err: any) {
      toast.error("Execution error: " + err.message);
    } finally {
      setIsRunningTests(false);
    }
  };

  // AI Assistant Ask
  const handleAskAi = async () => {
    if (!aiPrompt.trim() || isAiThinking || !simulation) return;

    const userText = aiPrompt.trim();
    setAiPrompt("");
    setAiHistory((prev) => [...prev, { role: "user", content: userText, mode: aiMode }]);
    setIsAiThinking(true);

    try {
      const activeFileCode = files[activeFilePath] || "";
      const currentTask = simulation.tasks.find((t) => t.id === activeTaskId);

      const res = await fetch("/api/simulations/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: userText,
          mode: aiMode,
          simulationTitle: simulation.title,
          companyStyle: simulation.companyStyle,
          activeTask: currentTask?.title,
          activeFile: activeFilePath,
          codeSnippet: activeFileCode,
        })
      });

      const data = await res.json();
      const assistantReply = data.response || "No response received.";

      setAiHistory((prev) => [
        ...prev,
        { role: "assistant", content: assistantReply, mode: aiMode }
      ]);

      // Record interaction log
      setAiInteractions((prev) => [
        ...prev,
        {
          timestamp: Date.now(),
          mode: aiMode,
          prompt: userText,
          response: assistantReply,
          activeFile: activeFilePath,
          activeTask: currentTask?.title
        }
      ]);
    } catch (err: any) {
      setAiHistory((prev) => [
        ...prev,
        {
          role: "assistant",
          content: `⚠️ Failed to get AI response: ${err.message}`,
          mode: aiMode
        }
      ]);
    } finally {
      setIsAiThinking(false);
    }
  };

  // Submit Final Project
  const handleSubmitProject = async () => {
    if (!simulation) return;
    setIsSubmitting(true);
    try {
      const timeSpent = initialSeconds - secondsRemaining;
      const res = await fetch("/api/simulations/evaluate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          simulationId: simulation.id,
          files,
          timeSpentSeconds: timeSpent,
          summary: submissionSummary,
          technicalDecisions,
          challengesFaced,
          aiUsageExplanation,
          incompleteFeatures,
          aiInteractions,
          completedTaskIds: testResults?.results.filter((r) => r.passed && r.taskId).map((r) => r.taskId!) || []
        })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Submission evaluation failed");

      toast.success("Assessment submitted successfully!");
      router.push(data.reportUrl);
    } catch (err: any) {
      toast.error(err.message || "Failed to submit assessment");
      setIsSubmitting(false);
    }
  };

  if (!simulation) return null;

  const passedTestsCount = testResults?.passedCount || 0;
  const totalTestsCount = testResults?.totalCount || simulation.tasks.length;
  const progressPercent = Math.round((passedTestsCount / (totalTestsCount || 1)) * 100);

  return (
    <div className="h-screen w-screen flex flex-col bg-[var(--bg)] text-fg overflow-hidden font-sans select-none">
      {/* WORKSPACE TOP NAV */}
      <header className="h-12 border-b border-[var(--border)] px-4 flex items-center justify-between shrink-0 bg-[var(--surface)] z-20">
        <div className="flex items-center gap-3">
          <Link
            href={`/simulations/${simulation.slug}`}
            className="flex items-center gap-1.5 text-xs text-fg-subtle hover:text-fg font-mono transition-colors"
          >
            <ArrowLeft size={13} />
            <span>Brief</span>
          </Link>
          <div className="h-4 w-[1px] bg-[var(--border)]" />
          <div className="flex items-center gap-2">
            <span className="cat-tag font-semibold text-amber-500 flex items-center gap-1">
              <Building2 size={12} />
              {simulation.companyStyle}
            </span>
            <span className="text-xs font-semibold text-fg font-display">
              {simulation.title}
            </span>
          </div>
        </div>

        {/* Center Progress & Timer */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-mono text-fg-subtle">MILESTONES:</span>
            <div className="w-28 h-2 bg-black/10 dark:bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-amber-500 transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <span className="text-xs font-mono font-medium text-amber-500">
              {passedTestsCount}/{totalTestsCount}
            </span>
          </div>

          {isTimed && (
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-black/5 dark:bg-white/5 border border-[var(--border)] font-mono text-xs">
              <Clock size={12} className={secondsRemaining < 300 ? "text-rose-500 animate-pulse" : "text-amber-500"} />
              <span className={secondsRemaining < 300 ? "text-rose-500 font-bold" : "text-fg"}>
                {formatTimer(secondsRemaining)}
              </span>
            </div>
          )}
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className="w-8 h-8 rounded-sm btn-ghost flex items-center justify-center transition-colors"
            title="Toggle theme"
          >
            {theme === "dark" ? <Sun size={13} /> : <Moon size={13} />}
          </button>

          <button
            onClick={() => handleRunTests()}
            disabled={isRunningTests}
            className="btn-ghost px-3 py-1.5 text-xs font-medium rounded-sm flex items-center gap-1.5 hover:border-amber-500"
          >
            <Play size={12} className={isRunningTests ? "animate-spin" : "text-emerald-500"} />
            <span>{isRunningTests ? "Running..." : "Run Tests"}</span>
          </button>

          <button
            onClick={() => setShowSubmitModal(true)}
            className="btn-primary px-3 py-1.5 text-xs font-semibold rounded-sm bg-amber-500 hover:bg-amber-600 text-white flex items-center gap-1.5 transition-colors"
          >
            <CheckSquare size={13} />
            <span>Submit Project</span>
          </button>
        </div>
      </header>

      {/* MULTI-PANEL IDE BODY */}
      <div className="flex-1 overflow-hidden">
        <PanelGroup id="sim-main-hgroup" orientation="horizontal" className="w-full h-full">
          {/* LEFT SIDEBAR (24%) */}
          <Panel id="sim-left-sidebar" defaultSize="24%" minSize="18%" maxSize="40%">
            <div className="h-full flex flex-col border-r border-[var(--border)] bg-[var(--surface)]">
              {/* Sidebar Tab Switcher */}
              <div className="flex border-b border-[var(--border)] bg-black/5 dark:bg-black/30 shrink-0">
                <button
                  onClick={() => setSidebarTab("tasks")}
                  className={`flex-1 py-2 text-xs font-mono font-medium border-b-2 transition-colors flex items-center justify-center gap-1.5 ${
                    sidebarTab === "tasks"
                      ? "border-amber-500 text-amber-500 bg-[var(--surface)]"
                      : "border-transparent text-fg-subtle hover:text-fg"
                  }`}
                >
                  <Layers size={12} />
                  <span>Tasks</span>
                </button>
                <button
                  onClick={() => setSidebarTab("files")}
                  className={`flex-1 py-2 text-xs font-mono font-medium border-b-2 transition-colors flex items-center justify-center gap-1.5 ${
                    sidebarTab === "files"
                      ? "border-amber-500 text-amber-500 bg-[var(--surface)]"
                      : "border-transparent text-fg-subtle hover:text-fg"
                  }`}
                >
                  <FileCode size={12} />
                  <span>Files</span>
                </button>
                <button
                  onClick={() => setSidebarTab("overview")}
                  className={`flex-1 py-2 text-xs font-mono font-medium border-b-2 transition-colors flex items-center justify-center gap-1.5 ${
                    sidebarTab === "overview"
                      ? "border-amber-500 text-amber-500 bg-[var(--surface)]"
                      : "border-transparent text-fg-subtle hover:text-fg"
                  }`}
                >
                  <FileText size={12} />
                  <span>Specs</span>
                </button>
              </div>

              {/* Sidebar Content */}
              <div className="flex-1 overflow-y-auto p-3 space-y-3">
                {sidebarTab === "tasks" && (
                  <div className="space-y-2">
                    <p className="cat-tag text-[9px] mb-2">MILESTONE CHECKLIST</p>
                    {simulation.tasks.map((task, idx) => {
                      const isSelected = activeTaskId === task.id;
                      const taskTest = testResults?.results.find((r) => r.taskId === task.id);
                      const isPassed = taskTest?.passed;
                      const isFailed = taskTest && !taskTest.passed;

                      return (
                        <div
                          key={task.id}
                          onClick={() => {
                            setActiveTaskId(task.id);
                            if (task.associatedFiles[0] && files[task.associatedFiles[0]]) {
                              setActiveFilePath(task.associatedFiles[0]);
                              if (!openTabs.includes(task.associatedFiles[0])) {
                                setOpenTabs((prev) => [...prev, task.associatedFiles[0]]);
                              }
                            }
                          }}
                          className={`p-2.5 rounded-sm border cursor-pointer transition-all ${
                            isSelected
                              ? "border-amber-500 bg-amber-500/5 shadow-sm"
                              : "border-[var(--border)] hover:border-fg-subtle/50 bg-[var(--surface-2)]"
                          }`}
                        >
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="text-[10px] font-mono text-fg-subtle">
                              TASK 0{idx + 1}
                            </span>
                            {isPassed && (
                              <span className="text-[10px] text-emerald-500 font-mono flex items-center gap-1">
                                <CheckCircle2 size={12} /> PASS
                              </span>
                            )}
                            {isFailed && (
                              <span className="text-[10px] text-rose-500 font-mono flex items-center gap-1">
                                <XCircle size={12} /> FAIL
                              </span>
                            )}
                          </div>
                          <h4 className="text-xs font-semibold text-fg mb-1">{task.title}</h4>
                          <p className="text-[11px] text-fg-muted line-clamp-2 mb-2 leading-relaxed">
                            {task.description}
                          </p>

                          <div className="flex items-center justify-between text-[10px] font-mono text-fg-subtle pt-1 border-t border-[var(--border)]">
                            <span>{task.associatedFiles[0]}</span>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleRunTests(task.id);
                              }}
                              className="text-amber-500 hover:underline"
                            >
                              Verify Task
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {sidebarTab === "files" && (
                  <div className="space-y-1">
                    <p className="cat-tag text-[9px] mb-2">PROJECT EXPLORER</p>
                    {Object.keys(files).map((path) => {
                      const isActive = activeFilePath === path;
                      return (
                        <button
                          key={path}
                          onClick={() => {
                            setActiveFilePath(path);
                            if (!openTabs.includes(path)) {
                              setOpenTabs((prev) => [...prev, path]);
                            }
                          }}
                          className={`w-full text-left px-2.5 py-1.5 rounded-sm text-xs font-mono flex items-center gap-2 transition-colors ${
                            isActive
                              ? "bg-amber-500/10 text-amber-500 font-medium"
                              : "text-fg-muted hover:bg-black/5 dark:hover:bg-white/5 hover:text-fg"
                          }`}
                        >
                          <FileCode size={13} className={isActive ? "text-amber-500" : "text-fg-subtle"} />
                          <span className="truncate">{path}</span>
                        </button>
                      );
                    })}
                  </div>
                )}

                {sidebarTab === "overview" && (
                  <div className="space-y-4 text-xs text-fg-muted">
                    <div>
                      <p className="cat-tag text-[9px] text-amber-500 mb-1">SCENARIO</p>
                      <p className="leading-relaxed">{simulation.businessScenario}</p>
                    </div>
                    <div>
                      <p className="cat-tag text-[9px] text-amber-500 mb-1">OBJECTIVE</p>
                      <p className="leading-relaxed">{simulation.problemStatement}</p>
                    </div>
                    <div>
                      <p className="cat-tag text-[9px] text-amber-500 mb-1">KEY CONSTRAINTS</p>
                      <ul className="space-y-1 list-disc list-inside">
                        {simulation.technicalConstraints.map((c, i) => (
                          <li key={i}>{c}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </Panel>

          <PanelResizeHandle className="w-1 bg-[var(--border)] hover:bg-amber-500 transition-colors cursor-col-resize shrink-0" />

          {/* CENTER PANEL: EDITOR + BOTTOM CONSOLE (50%) */}
          <Panel id="sim-center-panel" defaultSize="50%" minSize="30%">
            <PanelGroup id="sim-center-vgroup" orientation="vertical" className="w-full h-full">
              {/* TOP: CODE EDITOR */}
              <Panel id="sim-editor-panel" defaultSize="65%" minSize="30%">
                <div className="h-full flex flex-col bg-[var(--surface)]">
                  {/* File Tabs Bar */}
                  <div className="flex items-center border-b border-[var(--border)] bg-black/5 dark:bg-black/40 overflow-x-auto shrink-0 no-scrollbar">
                    {openTabs.map((path) => {
                      const isActive = activeFilePath === path;
                      return (
                        <div
                          key={path}
                          onClick={() => setActiveFilePath(path)}
                          className={`group px-3 py-2 text-xs font-mono flex items-center gap-2 border-r border-[var(--border)] cursor-pointer select-none transition-colors ${
                            isActive
                              ? "bg-[var(--surface)] text-amber-500 font-semibold border-t-2 border-t-amber-500"
                              : "text-fg-subtle hover:text-fg hover:bg-black/5 dark:hover:bg-white/5"
                          }`}
                        >
                          <FileCode size={12} />
                          <span>{path.split("/").pop()}</span>
                          {openTabs.length > 1 && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                const newTabs = openTabs.filter((t) => t !== path);
                                setOpenTabs(newTabs);
                                if (activeFilePath === path) {
                                  setActiveFilePath(newTabs[0] || "");
                                }
                              }}
                              className="opacity-0 group-hover:opacity-100 hover:text-rose-500 ml-1 text-xs"
                            >
                              ×
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Active File Editor */}
                  <div className="flex-1 relative overflow-hidden bg-white dark:bg-[#1e1e1e]">
                    <div className="absolute top-2 right-3 z-10 text-[10px] font-mono text-fg-subtle bg-black/5 dark:bg-white/10 px-2 py-0.5 rounded-sm">
                      TypeScript
                    </div>
                    <textarea
                      value={files[activeFilePath] || ""}
                      onChange={(e) => {
                        const val = e.target.value;
                        setFiles((prev) => ({ ...prev, [activeFilePath]: val }));
                      }}
                      className="w-full h-full p-4 font-mono text-xs leading-relaxed outline-none resize-none bg-transparent text-fg border-none"
                      style={{ tabSize: 2 }}
                      spellCheck={false}
                    />
                  </div>
                </div>
              </Panel>

              <PanelResizeHandle className="h-1 bg-[var(--border)] hover:bg-amber-500 transition-colors cursor-row-resize shrink-0" />

              {/* BOTTOM: TEST RESULTS & TERMINAL */}
              <Panel id="sim-bottom-console" defaultSize="35%" minSize="15%">
                <div className="h-full flex flex-col bg-[var(--surface)] border-t border-[var(--border)]">
                  {/* Console Header Tabs */}
                  <div className="flex items-center justify-between px-3 border-b border-[var(--border)] bg-black/5 dark:bg-black/30 shrink-0">
                    <div className="flex">
                      <button
                        onClick={() => setBottomTab("tests")}
                        className={`py-1.5 px-3 text-xs font-mono font-medium border-b-2 transition-colors flex items-center gap-1.5 ${
                          bottomTab === "tests"
                            ? "border-amber-500 text-amber-500"
                            : "border-transparent text-fg-subtle hover:text-fg"
                        }`}
                      >
                        <CheckCircle2 size={12} />
                        <span>Unit Tests ({testResults ? `${testResults.passedCount}/${testResults.totalCount}` : "Ready"})</span>
                      </button>
                      <button
                        onClick={() => setBottomTab("terminal")}
                        className={`py-1.5 px-3 text-xs font-mono font-medium border-b-2 transition-colors flex items-center gap-1.5 ${
                          bottomTab === "terminal"
                            ? "border-amber-500 text-amber-500"
                            : "border-transparent text-fg-subtle hover:text-fg"
                        }`}
                      >
                        <TerminalIcon size={12} />
                        <span>Build Logs</span>
                      </button>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleRunTests()}
                        className="text-[11px] font-mono text-amber-500 hover:underline flex items-center gap-1"
                      >
                        <Play size={10} /> Run All
                      </button>
                    </div>
                  </div>

                  {/* Console Body */}
                  <div className="flex-1 p-3 overflow-y-auto font-mono text-xs bg-zinc-50 dark:bg-black/90 text-fg">
                    {bottomTab === "tests" && (
                      <div className="space-y-2">
                        {!testResults ? (
                          <div className="text-fg-subtle py-4 text-center">
                            Click <strong className="text-amber-500">Run Tests</strong> above or select a task to execute automated unit test assertions.
                          </div>
                        ) : (
                          testResults.results.map((r) => (
                            <div
                              key={r.id}
                              className={`p-2 rounded-sm border flex items-start justify-between ${
                                r.passed
                                  ? "border-emerald-500/20 bg-emerald-500/5 text-emerald-600 dark:text-emerald-400"
                                  : "border-rose-500/20 bg-rose-500/5 text-rose-600 dark:text-rose-400"
                              }`}
                            >
                              <div className="flex items-start gap-2">
                                {r.passed ? (
                                  <CheckCircle2 size={14} className="mt-0.5 shrink-0" />
                                ) : (
                                  <XCircle size={14} className="mt-0.5 shrink-0" />
                                )}
                                <div>
                                  <p className="font-semibold">{r.name}</p>
                                  {r.error && (
                                    <p className="text-[11px] mt-1 text-rose-500 font-mono whitespace-pre-wrap">
                                      {r.error}
                                    </p>
                                  )}
                                </div>
                              </div>
                              <span className="text-[10px] opacity-75 shrink-0 ml-2">
                                {r.durationMs}ms
                              </span>
                            </div>
                          ))
                        )}
                      </div>
                    )}

                    {bottomTab === "terminal" && (
                      <div className="space-y-1">
                        {terminalLogs.length === 0 ? (
                          <div className="text-fg-subtle">Terminal ready. Output will stream here.</div>
                        ) : (
                          terminalLogs.map((line, i) => (
                            <div key={i} className="leading-relaxed">
                              {line}
                            </div>
                          ))
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </Panel>
            </PanelGroup>
          </Panel>

          <PanelResizeHandle className="w-1 bg-[var(--border)] hover:bg-amber-500 transition-colors cursor-col-resize shrink-0" />

          {/* RIGHT PANEL: 4-MODE AI ASSISTANT (26%) */}
          <Panel id="sim-right-assistant" defaultSize="26%" minSize="20%" maxSize="40%">
            <div className="h-full flex flex-col border-l border-[var(--border)] bg-[var(--surface)]">
              {/* AI Header with Mode Switcher */}
              <div className="p-3 border-b border-[var(--border)] bg-black/5 dark:bg-black/30 shrink-0">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-fg font-display">
                    <Sparkles size={13} className="text-amber-500" />
                    <span>AI Engineering Assistant</span>
                  </div>
                  <span className="text-[10px] font-mono text-fg-subtle">
                    {aiInteractions.length} prompts logged
                  </span>
                </div>

                {/* 4 Mode Selector Pills */}
                <div className="grid grid-cols-4 gap-1 p-0.5 bg-black/5 dark:bg-black/40 rounded-sm border border-[var(--border)]">
                  {(["learning", "hint", "development", "review"] as const).map((m) => (
                    <button
                      key={m}
                      onClick={() => setAiMode(m)}
                      className={`py-1 text-[10px] font-mono font-medium rounded-sm capitalize transition-colors ${
                        aiMode === m
                          ? "bg-amber-500 text-white font-bold shadow-sm"
                          : "text-fg-subtle hover:text-fg"
                      }`}
                    >
                      {m === "development" ? "Dev" : m}
                    </button>
                  ))}
                </div>
              </div>

              {/* Chat Conversation History */}
              <div className="flex-1 overflow-y-auto p-3 space-y-3">
                {aiHistory.map((msg, i) => (
                  <div
                    key={i}
                    className={`p-3 rounded-sm text-xs leading-relaxed ${
                      msg.role === "user"
                        ? "bg-amber-500/10 border border-amber-500/20 text-fg ml-4"
                        : "bg-[var(--surface-2)] border border-[var(--border)] text-fg-muted mr-2"
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] font-mono mb-1.5 opacity-70">
                      <span>{msg.role === "user" ? "YOU" : `AI ASSISTANT (${msg.mode.toUpperCase()})`}</span>
                    </div>
                    <div className="whitespace-pre-line font-sans">{msg.content}</div>
                  </div>
                ))}
                {isAiThinking && (
                  <div className="p-3 rounded-sm text-xs bg-[var(--surface-2)] border border-[var(--border)] flex items-center gap-2 text-fg-subtle">
                    <Sparkles size={12} className="animate-spin text-amber-500" />
                    <span>Analyzing project context and active code...</span>
                  </div>
                )}
              </div>

              {/* AI Input Box */}
              <div className="p-3 border-t border-[var(--border)] bg-[var(--surface)] shrink-0">
                <div className="relative">
                  <textarea
                    value={aiPrompt}
                    onChange={(e) => setAiPrompt(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault();
                        handleAskAi();
                      }
                    }}
                    placeholder={`Ask in ${aiMode.toUpperCase()} mode... (e.g. "How does LRU eviction handle concurrent reads?")`}
                    rows={2}
                    className="w-full pl-3 pr-9 py-2 text-xs rounded-sm bg-zinc-50 dark:bg-black border border-zinc-300 dark:border-white/10 text-fg focus:border-amber-500 outline-none resize-none transition-colors"
                  />
                  <button
                    onClick={handleAskAi}
                    disabled={!aiPrompt.trim() || isAiThinking}
                    className="absolute right-2.5 bottom-3 text-amber-500 hover:text-amber-600 disabled:opacity-40 transition-colors"
                  >
                    <Send size={14} />
                  </button>
                </div>
                <div className="flex justify-between items-center text-[10px] font-mono text-fg-subtle mt-1.5">
                  <span>Context: {activeFilePath.split("/").pop()}</span>
                  <span>Shift+Enter for newline</span>
                </div>
              </div>
            </div>
          </Panel>
        </PanelGroup>
      </div>

      {/* FINAL SUBMISSION MODAL */}
      {showSubmitModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="panel w-full max-w-2xl p-6 rounded-sm max-h-[90vh] overflow-y-auto space-y-4 shadow-xl border border-amber-500/40">
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
              <div>
                <span className="cat-tag text-amber-500">FINAL SUBMISSION</span>
                <h3 className="font-display text-lg font-semibold text-fg">
                  Engineering Defense & Reflection
                </h3>
              </div>
              <button
                onClick={() => setShowSubmitModal(false)}
                className="text-fg-subtle hover:text-fg text-sm"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-fg-muted">
              Just like an engineering assignment at a top product company, describe your design decisions, trade-offs, and AI collaboration.
            </p>

            <div className="space-y-3">
              <div>
                <label className="cat-tag block mb-1">1. Implementation Summary</label>
                <textarea
                  rows={2}
                  value={submissionSummary}
                  onChange={(e) => setSubmissionSummary(e.target.value)}
                  placeholder="Summarize the core features you completed and how you approached the problem..."
                  className="w-full p-2.5 text-xs rounded-sm bg-zinc-50 dark:bg-black border border-zinc-300 dark:border-white/10 text-fg focus:border-amber-500 outline-none"
                />
              </div>

              <div>
                <label className="cat-tag block mb-1">2. Technical Decisions & Architecture Trade-offs</label>
                <textarea
                  rows={2}
                  value={technicalDecisions}
                  onChange={(e) => setTechnicalDecisions(e.target.value)}
                  placeholder="Explain why you chose certain data structures, algorithms, or caching eviction policies..."
                  className="w-full p-2.5 text-xs rounded-sm bg-zinc-50 dark:bg-black border border-zinc-300 dark:border-white/10 text-fg focus:border-amber-500 outline-none"
                />
              </div>

              <div>
                <label className="cat-tag block mb-1">3. Challenges Faced & Debugging</label>
                <textarea
                  rows={2}
                  value={challengesFaced}
                  onChange={(e) => setChallengesFaced(e.target.value)}
                  placeholder="What unexpected edge cases or performance hurdles did you encounter and resolve?"
                  className="w-full p-2.5 text-xs rounded-sm bg-zinc-50 dark:bg-black border border-zinc-300 dark:border-white/10 text-fg focus:border-amber-500 outline-none"
                />
              </div>

              <div>
                <label className="cat-tag block mb-1">4. How did you utilize the AI Assistant?</label>
                <textarea
                  rows={2}
                  value={aiUsageExplanation}
                  onChange={(e) => setAiUsageExplanation(e.target.value)}
                  placeholder="Describe where AI helped you (e.g. debugging, syntax, hint generation) and how you independently validated the code..."
                  className="w-full p-2.5 text-xs rounded-sm bg-zinc-50 dark:bg-black border border-zinc-300 dark:border-white/10 text-fg focus:border-amber-500 outline-none"
                />
              </div>

              <div>
                <label className="cat-tag block mb-1">5. Incomplete Features / Future Scalability</label>
                <textarea
                  rows={2}
                  value={incompleteFeatures}
                  onChange={(e) => setIncompleteFeatures(e.target.value)}
                  placeholder="What would you add next if given more time (e.g. distributed locking, Redis replication)?"
                  className="w-full p-2.5 text-xs rounded-sm bg-zinc-50 dark:bg-black border border-zinc-300 dark:border-white/10 text-fg focus:border-amber-500 outline-none"
                />
              </div>
            </div>

            <div className="pt-3 border-t border-[var(--border)] flex justify-end gap-2">
              <button
                onClick={() => setShowSubmitModal(false)}
                className="btn-ghost px-4 py-2 text-xs rounded-sm"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmitProject}
                disabled={isSubmitting}
                className="btn-primary px-5 py-2 text-xs font-semibold rounded-sm bg-amber-500 hover:bg-amber-600 text-white flex items-center gap-1.5"
              >
                {isSubmitting ? (
                  <>
                    <Sparkles size={12} className="animate-spin" />
                    <span>Grading Assessment...</span>
                  </>
                ) : (
                  <>
                    <CheckSquare size={13} />
                    <span>Submit & Generate Performance Report</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function SimulationWorkspacePage() {
  return (
    <Suspense
      fallback={
        <div className="h-screen w-screen flex items-center justify-center bg-[var(--bg)] text-fg font-mono text-xs">
          Loading Technical Simulation Workspace...
        </div>
      }
    >
      <SimulationWorkspaceInner />
    </Suspense>
  );
}
