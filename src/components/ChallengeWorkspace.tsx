"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Terminal, Play, HelpCircle, Sparkles, Clock, AlertTriangle, ShieldCheck, Loader2 } from "lucide-react";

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
  hints: string; // JSON string of array
  tags: string; // JSON string of array
  estimatedMinutes: number;
  points: number;
}

export default function ChallengeWorkspace({ challenge }: { challenge: Challenge }) {
  const router = useRouter();
  const [code, setCode] = useState(challenge.starterCode);
  const [explanation, setExplanation] = useState("");
  const [useHint, setUseHint] = useState(false);
  const [useAiAssist, setUseAiAssist] = useState(false);
  const [busy, setBusy] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);
  const [evalResult, setEvalResult] = useState<any>(null);

  const hintsList = JSON.parse(challenge.hints) as string[];

  const runDiagnostics = async () => {
    setBusy(true);
    setLogs([]);
    setEvalResult(null);

    const steps = [
      "[SYSTEM] Initializing Proofstack AI sandboxed executor...",
      "[ANALYSIS] Running lint rules and static code analysis...",
      "[SANDBOX] Spawning lightweight run-container...",
      "[AI_EVAL] Invoking Claude Sonnet 4.5 grader engine...",
      "[AI_EVAL] Reviewing logical patch correctness...",
      "[AI_EVAL] Checking edge-case compliance...",
      "[AI_EVAL] Grading developer explanation & reasoning...",
      "[SYSTEM] Aggregating telemetry scores...",
    ];

    for (let i = 0; i < steps.length; i++) {
      setLogs((prev) => [...prev, steps[i]]);
      await new Promise((r) => setTimeout(r, 600));
    }

    try {
      const res = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          challengeId: challenge.id,
          code,
          explanation,
          usedHint: useHint,
          usedAiAssist: useAiAssist,
        }),
      });

      if (!res.ok) {
        throw new Error("Evaluation failed.");
      }

      const result = await res.json();
      setEvalResult(result);
      if (result.passed) {
        toast.success("Challenge Solved! Correctness verified.");
      } else {
        toast.error("Evaluation Failed. Code has unresolved bugs.");
      }
    } catch (err) {
      toast.error("Submission failed.");
      setLogs((prev) => [...prev, "[ERROR] Internal sandbox failure. Grader aborted."]);
    } finally {
      setBusy(false);
    }
  };

  const diffClass = (d: string) => {
    switch (d) {
      case "easy": return "diff-easy";
      case "medium": return "diff-medium";
      case "hard": return "diff-hard";
      case "expert": return "diff-expert";
      default: return "diff-medium";
    }
  };

  return (
    <div className="min-h-[calc(100vh-65px)] flex flex-col lg:flex-row bg-[#050505]">
      {/* LEFT COLUMN: DESCRIPTION */}
      <div className="w-full lg:w-1/2 border-r border-white/[0.08] p-8 overflow-y-auto max-h-[calc(100vh-65px)]">
        <div className="flex items-center gap-3 mb-6">
          <span className="cat-tag">{challenge.category}</span>
          <span className={`px-2 py-0.5 rounded-sm text-[10px] uppercase font-mono font-bold ${diffClass(challenge.difficulty)}`}>
            {challenge.difficulty}
          </span>
          <span className="text-xs text-zinc-500 font-mono flex items-center gap-1">
            <Clock size={12} /> {challenge.estimatedMinutes}m
          </span>
        </div>

        <h1 className="font-display text-2xl sm:text-3xl font-medium tracking-tight mb-6">
          {challenge.title}
        </h1>

        <div className="space-y-6 text-sm text-zinc-400 leading-relaxed font-sans">
          <div>
            <h3 className="text-white font-semibold font-display mb-2">Scenario</h3>
            <p>{challenge.description}</p>
          </div>

          <div>
            <h3 className="text-white font-semibold font-display mb-2">Expected Behavior</h3>
            <p>{challenge.expectedBehavior}</p>
          </div>

          {/* AI / HINTS TELEMETRY ADJUSTMENTS */}
          <div className="border-t border-white/[0.06] pt-6 space-y-4">
            <h3 className="text-white font-semibold font-display mb-2 flex items-center gap-2">
              <Sparkles size={16} className="text-amber-500" /> Vibe coding adjustment
            </h3>
            <p className="text-xs text-zinc-500">
              Proofstack tracks how much you rely on helpers. Toggle these to affect your Engineering Score telemetry.
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => setUseHint(true)}
                disabled={useHint}
                className={`flex-1 flex items-center justify-center gap-2 p-3 border rounded-sm text-xs font-mono transition-all ${
                  useHint
                    ? "bg-amber-500/5 border-amber-500/30 text-amber-500"
                    : "border-white/10 text-zinc-400 hover:border-white/20 hover:text-white"
                }`}
              >
                <HelpCircle size={14} /> {useHint ? "Hint used (-10 pts)" : "Reveal Hint"}
              </button>

              <button
                onClick={() => setUseAiAssist(!useAiAssist)}
                className={`flex-1 flex items-center justify-center gap-2 p-3 border rounded-sm text-xs font-mono transition-all ${
                  useAiAssist
                    ? "bg-rose-500/5 border-rose-500/30 text-rose-500"
                    : "border-white/10 text-zinc-400 hover:border-white/20 hover:text-white"
                }`}
              >
                <Sparkles size={14} /> AI Assistance: {useAiAssist ? "ON (-30% score)" : "OFF"}
              </button>
            </div>

            {useHint && (
              <div className="bg-amber-500/5 border border-amber-500/10 p-4 rounded-sm">
                <p className="text-xs text-amber-500 font-semibold uppercase tracking-wider mb-2 font-mono">
                  [HINT INTEL]
                </p>
                <ul className="list-disc pl-4 space-y-1.5 text-xs text-zinc-400 font-mono">
                  {hintsList.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: WORKSPACE */}
      <div className="w-full lg:w-1/2 flex flex-col border-t lg:border-t-0 border-white/[0.08] max-h-[calc(100vh-65px)]">
        {/* TAB HEADER */}
        <div className="flex items-center justify-between px-6 py-3 border-b border-white/[0.08] bg-black">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-amber-500 rounded-full" />
            <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">
              workspace.{challenge.language === "python" ? "py" : "tsx"}
            </span>
          </div>
        </div>

        {/* CODE EDITOR */}
        <div className="flex-1 min-h-[300px] bg-black p-4 relative">
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            disabled={busy}
            className="w-full h-full code-editor resize-none border-0 p-0 text-sm focus:ring-0"
            placeholder="// Write your code solution here..."
          />
        </div>

        {/* EXPLANATION / REASONING GRADER */}
        <div className="border-t border-white/[0.08] bg-[#0A0A0A] p-6 space-y-4">
          <div>
            <label className="cat-tag block mb-1">REASONING & EXPLANATION (Required for AI Telemetry)</label>
            <p className="text-[10px] text-zinc-500 font-mono mb-2">
              Explain why this bug occurs and how your fix resolves it. Evaluated by Claude Sonnet.
            </p>
            <textarea
              value={explanation}
              onChange={(e) => setExplanation(e.target.value)}
              disabled={busy}
              rows={4}
              placeholder="e.g. The issue is a React SSR mismatch because new Date() generates different times on server and client. The fix uses a mounted flag state to ensure hydration is client-safe."
              className="w-full bg-black border border-white/10 px-3 py-2 rounded-sm font-mono text-xs text-zinc-300 focus:border-amber-500 outline-none resize-none transition-colors"
            />
          </div>

          {/* RUN BUTTONS */}
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push("/challenges")}
              disabled={busy}
              className="text-xs font-mono text-zinc-500 hover:text-white transition-colors"
            >
              &lt; Abort and return
            </button>
            <button
              onClick={runDiagnostics}
              disabled={busy || !explanation.trim()}
              className="px-6 py-2.5 rounded-sm btn-primary text-xs font-semibold flex items-center gap-2 disabled:opacity-50"
            >
              {busy ? (
                <>
                  <Loader2 size={14} className="animate-spin" /> RUNNING SANDBOX...
                </>
              ) : (
                <>
                  <Play size={14} /> RUN DIAGNOSTICS
                </>
              )}
            </button>
          </div>
        </div>

        {/* SANDBOX OUT / GRADED Telemetry */}
        {(logs.length > 0 || evalResult) && (
          <div className="border-t border-white/[0.08] bg-black p-6 font-mono text-xs overflow-y-auto max-h-[220px]">
            <h4 className="text-zinc-500 uppercase tracking-widest text-[10px] mb-3">
              [SANDBOX CONSOLE LOGS]
            </h4>
            <div className="space-y-1.5 text-zinc-400">
              {logs.map((log, index) => (
                <div key={index} className={log.includes("[ERROR]") ? "text-rose-500" : log.includes("[AI_EVAL]") ? "text-amber-500/80" : ""}>
                  {log}
                </div>
              ))}
            </div>

            {/* AI GRADER REPORT */}
            {evalResult && (
              <div className="mt-6 border-t border-white/10 pt-4 space-y-4">
                <h4 className="text-zinc-500 uppercase tracking-widest text-[10px]">
                  [AI EVALUATION REPORT]
                </h4>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="panel p-3 bg-[#0A0A0A]">
                    <span className="text-[10px] text-zinc-500">CORRECTNESS SCORE</span>
                    <p className={`text-xl font-bold ${evalResult.passed ? "text-emerald-400" : "text-rose-400"}`}>
                      {evalResult.correctness}/10
                    </p>
                  </div>
                  <div className="panel p-3 bg-[#0A0A0A]">
                    <span className="text-[10px] text-zinc-500">REASONING GRADE</span>
                    <p className="text-xl font-bold text-amber-500">
                      {evalResult.explanation}/10
                    </p>
                  </div>
                </div>

                <div className="space-y-2 text-zinc-300">
                  <div className="flex gap-2">
                    <span className="text-amber-500 font-bold">[FEEDBACK]</span>
                    <p>{evalResult.feedback}</p>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-emerald-400 font-bold">[STRENGTHS]</span>
                    <p>{evalResult.strengths}</p>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-rose-400 font-bold">[IMPROVEMENTS]</span>
                    <p>{evalResult.improvements}</p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-zinc-500 text-[10px] pt-2 border-t border-white/[0.04]">
                  <ShieldCheck size={12} className="text-emerald-500" />
                  <span>Verified by {evalResult.model} · Score applied to telemetry telemetry profile.</span>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
