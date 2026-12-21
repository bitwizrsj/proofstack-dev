"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { 
  Building2, 
  CheckCircle2, 
  XCircle, 
  ArrowRight, 
  RotateCcw, 
  Scale, 
  Sparkles, 
  Award, 
  ShieldCheck, 
  BrainCircuit, 
  TrendingUp, 
  AlertTriangle,
  Code2,
  Layers,
  ChevronRight
} from "lucide-react";
import { SimulationReport } from "@/data/simulations/types";
import { getSimulationById } from "@/data/simulations/projects";

export default function SimulationReportPage() {
  const params = useParams();
  const router = useRouter();

  const simulationId = params?.id as string;
  const submissionId = params?.submissionId as string;

  const simulation = getSimulationById(simulationId);
  const [report, setReport] = useState<SimulationReport | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadReport() {
      try {
        const res = await fetch(`/api/simulations/evaluate?submissionId=${submissionId}`);
        const data = await res.json();
        if (data.report) {
          setReport(data.report);
        }
      } catch (err) {
        console.error("Failed to load report", err);
      } finally {
        setLoading(false);
      }
    }
    loadReport();
  }, [submissionId]);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-24 text-center">
        <Sparkles size={24} className="animate-spin text-amber-500 mx-auto mb-4" />
        <h2 className="font-display text-xl font-semibold mb-2">Analyzing Assessment Performance...</h2>
        <p className="text-fg-muted text-xs">Evaluating code quality, system design, and running hidden test suites.</p>
      </div>
    );
  }

  if (!report) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-20 text-center">
        <h2 className="text-xl font-display font-semibold mb-2">Report Not Found</h2>
        <p className="text-fg-muted text-xs mb-6">Could not load submission report for {submissionId}.</p>
        <Link href="/simulations" className="btn-primary px-4 py-2 text-xs rounded-sm">
          Return to Simulations
        </Link>
      </div>
    );
  }

  const verdictBadgeColor =
    report.verdict === "Strong Hire"
      ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
      : report.verdict === "Hire"
      ? "bg-amber-500/10 text-amber-500 border-amber-500/20"
      : report.verdict === "Leaning Hire"
      ? "bg-blue-500/10 text-blue-500 border-blue-500/20"
      : "bg-rose-500/10 text-rose-500 border-rose-500/20";

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-fg-subtle mb-6 font-mono">
        <Link href="/simulations" className="hover:text-fg">Company Projects</Link>
        <ChevronRight size={12} />
        <Link href={`/simulations/${simulationId}`} className="hover:text-fg">{report.simulationTitle}</Link>
        <ChevronRight size={12} />
        <span className="text-fg">Evaluation Report</span>
      </div>

      {/* HERO SCORE BANNER */}
      <div className="panel p-8 rounded-sm mb-8 border-l-4 border-l-amber-500">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="cat-tag text-amber-500 font-semibold flex items-center gap-1.5">
                <Building2 size={13} />
                {report.companyStyle} EVALUATION REPORT
              </span>
              <span className={`text-xs px-2.5 py-0.5 rounded-sm font-mono font-semibold border ${verdictBadgeColor}`}>
                {report.verdict}
              </span>
            </div>
            <h1 className="font-display text-3xl font-bold tracking-tight text-fg mb-2">
              {report.simulationTitle}
            </h1>
            <p className="text-xs text-fg-muted max-w-xl leading-relaxed">
              {report.summary}
            </p>
          </div>

          {/* Overall Score Circle/Box */}
          <div className="flex items-center gap-4 bg-[var(--surface-2)] p-4 rounded-sm border border-[var(--border)] shrink-0">
            <div className="text-right">
              <p className="cat-tag text-[9px]">OVERALL SCORE</p>
              <p className="text-3xl font-bold font-mono text-amber-500">
                {report.overallScore}<span className="text-xs text-fg-subtle">/100</span>
              </p>
            </div>
            <div className="w-12 h-12 rounded-sm bg-amber-500/10 text-amber-500 flex items-center justify-center font-bold">
              <Award size={24} />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* LEFT COLUMN: DIMENSIONS & TESTS (2 COLS) */}
        <div className="lg:col-span-2 space-y-8">
          {/* 7 Weighted Categories */}
          <section className="panel p-6 rounded-sm">
            <h2 className="cat-tag text-amber-500 mb-4 flex items-center gap-1.5">
              <Scale size={13} />
              Evaluation Dimensions Breakdown
            </h2>

            <div className="space-y-4">
              {report.categories.map((cat) => (
                <div key={cat.name} className="p-3 rounded-sm bg-black/5 dark:bg-white/[0.02] border border-[var(--border)]">
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="font-medium text-fg flex items-center gap-2">
                      {cat.name}
                      <span className="text-[10px] font-mono text-fg-subtle">({cat.weight}%)</span>
                    </span>
                    <span className="font-mono font-bold text-amber-500">
                      {cat.score} / 100
                    </span>
                  </div>

                  <div className="w-full h-1.5 bg-black/10 dark:bg-white/10 rounded-full overflow-hidden mb-2">
                    <div
                      className={`h-full transition-all duration-500 ${
                        cat.score >= 80 ? "bg-emerald-500" : cat.score >= 60 ? "bg-amber-500" : "bg-rose-500"
                      }`}
                      style={{ width: `${cat.score}%` }}
                    />
                  </div>

                  <p className="text-[11px] text-fg-muted leading-relaxed">
                    {cat.feedback}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Test Case Suite Results */}
          <section className="panel p-6 rounded-sm">
            <h2 className="cat-tag text-amber-500 mb-3 flex items-center gap-1.5">
              <ShieldCheck size={13} />
              Automated Test Suite (Visible & Hidden Resilience Tests)
            </h2>

            <div className="space-y-2">
              {report.testResults.map((t, idx) => (
                <div
                  key={idx}
                  className={`p-3 rounded-sm border flex items-center justify-between text-xs ${
                    t.passed
                      ? "border-emerald-500/20 bg-emerald-500/5 text-emerald-600 dark:text-emerald-400"
                      : "border-rose-500/20 bg-rose-500/5 text-rose-600 dark:text-rose-400"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    {t.passed ? <CheckCircle2 size={15} /> : <XCircle size={15} />}
                    <div>
                      <p className="font-medium font-mono">
                        {t.name}
                        {t.isHidden && (
                          <span className="ml-2 text-[9px] px-1.5 py-0.5 rounded-sm bg-purple-500/10 text-purple-500 border border-purple-500/20">
                            HIDDEN TEST
                          </span>
                        )}
                      </p>
                      {t.error && <p className="text-[10px] text-rose-500 mt-1">{t.error}</p>}
                    </div>
                  </div>
                  <span className="text-[10px] font-mono opacity-75">{t.durationMs}ms</span>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* RIGHT COLUMN: AI UTILIZATION & ACTIONABLE FEEDBACK (1 COL) */}
        <div className="space-y-6">
          {/* AI Collaboration Analysis */}
          <section className="panel p-6 rounded-sm border border-amber-500/20 bg-amber-500/[0.02]">
            <h3 className="cat-tag text-amber-500 mb-3 flex items-center gap-1.5">
              <BrainCircuit size={13} />
              AI Collaboration Scorecard
            </h3>

            <div className="flex items-center justify-between p-3 rounded-sm bg-[var(--surface)] border border-[var(--border)] mb-3">
              <div>
                <p className="cat-tag text-[9px]">ENGINEERING AUTONOMY</p>
                <p className="text-xl font-bold font-mono text-fg">
                  {report.aiCollaborationAnalysis.autonomyScore}%
                </p>
              </div>
              <div className="text-right">
                <p className="cat-tag text-[9px]">TOTAL PROMPTS</p>
                <p className="text-xl font-bold font-mono text-amber-500">
                  {report.aiCollaborationAnalysis.totalPrompts}
                </p>
              </div>
            </div>

            <p className="text-xs text-fg-muted leading-relaxed mb-3">
              {report.aiCollaborationAnalysis.insight}
            </p>

            {/* Mode distribution */}
            <div className="pt-2 border-t border-[var(--border)] text-[11px] font-mono space-y-1 text-fg-subtle">
              <p className="cat-tag text-[9px] mb-1">PROMPTS BY MODE</p>
              {Object.entries(report.aiCollaborationAnalysis.modeBreakdown).map(([mode, count]) => (
                <div key={mode} className="flex justify-between">
                  <span className="capitalize">{mode}</span>
                  <span>{count}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Key Strengths */}
          <section className="panel p-6 rounded-sm">
            <h3 className="cat-tag text-emerald-500 mb-3 flex items-center gap-1.5">
              <TrendingUp size={13} />
              Key Strengths
            </h3>
            <ul className="space-y-2">
              {report.strengths.map((str, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-fg-muted">
                  <span className="text-emerald-500 font-mono mt-0.5">✔</span>
                  <span>{str}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Actionable Areas to Improve */}
          <section className="panel p-6 rounded-sm">
            <h3 className="cat-tag text-amber-500 mb-3 flex items-center gap-1.5">
              <AlertTriangle size={13} />
              Areas for Improvement
            </h3>
            <ul className="space-y-2">
              {report.actionableImprovements.map((imp, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-fg-muted">
                  <span className="text-amber-500 font-mono mt-0.5">→</span>
                  <span>{imp}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Actions */}
          <div className="space-y-2 pt-2">
            <Link
              href={`/simulations/${simulationId}/workspace`}
              className="w-full btn-ghost py-2.5 rounded-sm text-xs font-medium flex items-center justify-center gap-1.5"
            >
              <RotateCcw size={12} />
              <span>Retry Simulation</span>
            </Link>
            <Link
              href="/simulations"
              className="w-full btn-primary py-2.5 rounded-sm text-xs font-semibold flex items-center justify-center gap-1.5"
            >
              <span>Explore More Simulations</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
