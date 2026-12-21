"use client";

import { useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { 
  Building2, 
  Clock, 
  ArrowRight, 
  Layers, 
  Code2, 
  CheckCircle2, 
  ShieldAlert, 
  Cpu, 
  FileCode, 
  Scale, 
  ChevronRight,
  Sparkles,
  BookOpen
} from "lucide-react";
import { getSimulationById } from "@/data/simulations/projects";

export default function SimulationBriefPage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id as string;

  const simulation = useMemo(() => getSimulationById(id), [id]);
  const [isTimed, setIsTimed] = useState(true);

  if (!simulation) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-20 text-center">
        <h2 className="text-2xl font-display font-semibold mb-2">Simulation Not Found</h2>
        <p className="text-fg-muted mb-6">The requested technical simulation could not be found.</p>
        <Link href="/simulations" className="btn-primary px-4 py-2 text-sm rounded-sm">
          Return to Simulations
        </Link>
      </div>
    );
  }

  const diffClass =
    simulation.difficulty === "Beginner"
      ? "diff-easy"
      : simulation.difficulty === "Intermediate"
      ? "diff-medium"
      : "diff-hard";

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      {/* BREADCRUMB */}
      <div className="flex items-center gap-2 text-xs text-fg-subtle mb-6 font-mono">
        <Link href="/simulations" className="hover:text-fg">Company Projects</Link>
        <ChevronRight size={12} />
        <span className="text-fg">{simulation.title}</span>
      </div>

      {/* HEADER BANNER */}
      <div className="panel p-8 rounded-sm mb-8 relative overflow-hidden border-l-4 border-l-amber-500">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-3">
          <div className="flex items-center gap-2">
            <span className="cat-tag text-amber-500 font-semibold flex items-center gap-1.5">
              <Building2 size={13} />
              {simulation.companyStyle} ASSIGNMENT
            </span>
            <span className={`text-[11px] px-2 py-0.5 rounded-sm font-mono font-medium ${diffClass}`}>
              {simulation.difficulty}
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono text-fg-muted">
            <span className="flex items-center gap-1.5">
              <Clock size={13} />
              Estimated: {simulation.estimatedMinutes} minutes
            </span>
            <span className="flex items-center gap-1.5">
              <Layers size={13} />
              {simulation.tasks.length} Milestone Tasks
            </span>
          </div>
        </div>

        <h1 className="font-display text-3xl font-bold tracking-tight text-fg mb-3">
          {simulation.title}
        </h1>

        <p className="text-fg-muted text-sm leading-relaxed max-w-3xl">
          {simulation.shortDescription}
        </p>

        {/* Tech stack badges */}
        <div className="flex flex-wrap gap-1.5 mt-4">
          {simulation.techStack.map((tech) => (
            <span
              key={tech}
              className="text-[11px] px-2 py-0.5 rounded-sm bg-black/5 dark:bg-white/5 text-fg-subtle font-mono"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* MAIN BRIEF CONTENT GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* LEFT COLUMN: SPECS & DETAILS (2 COLS) */}
        <div className="lg:col-span-2 space-y-8">
          {/* Business Scenario */}
          <section className="panel p-6 rounded-sm">
            <h2 className="cat-tag text-amber-500 mb-3 flex items-center gap-1.5">
              <Building2 size={13} />
              1. Business Scenario & Context
            </h2>
            <div className="text-sm text-fg-muted leading-relaxed whitespace-pre-line">
              {simulation.businessScenario}
            </div>
          </section>

          {/* Problem Statement */}
          <section className="panel p-6 rounded-sm">
            <h2 className="cat-tag text-amber-500 mb-3 flex items-center gap-1.5">
              <Cpu size={13} />
              2. Engineering Objective
            </h2>
            <div className="text-sm text-fg-muted leading-relaxed whitespace-pre-line">
              {simulation.problemStatement}
            </div>
          </section>

          {/* Requirements (Functional & Non-Functional) */}
          <section className="panel p-6 rounded-sm">
            <h2 className="cat-tag text-amber-500 mb-4 flex items-center gap-1.5">
              <CheckCircle2 size={13} />
              3. Requirements & Constraints
            </h2>

            <div className="mb-5">
              <h3 className="text-xs font-semibold text-fg uppercase tracking-wider mb-2 font-mono">
                Functional Requirements
              </h3>
              <ul className="space-y-2">
                {simulation.functionalRequirements.map((req, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs text-fg-muted">
                    <span className="text-amber-500 font-mono mt-0.5">•</span>
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mb-5">
              <h3 className="text-xs font-semibold text-fg uppercase tracking-wider mb-2 font-mono">
                Non-Functional Requirements (Performance & Resilience)
              </h3>
              <ul className="space-y-2">
                {simulation.nonFunctionalRequirements.map((req, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs text-fg-muted">
                    <span className="text-emerald-500 font-mono mt-0.5">•</span>
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-fg uppercase tracking-wider mb-2 font-mono">
                Technical Constraints
              </h3>
              <ul className="space-y-2">
                {simulation.technicalConstraints.map((req, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs text-fg-muted">
                    <span className="text-rose-500 font-mono mt-0.5">•</span>
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Architecture & APIs */}
          <section className="panel p-6 rounded-sm">
            <h2 className="cat-tag text-amber-500 mb-3 flex items-center gap-1.5">
              <BookOpen size={13} />
              4. Architecture & Interface Contract
            </h2>
            <div className="bg-zinc-100 dark:bg-black/80 p-4 rounded-sm font-mono text-xs text-fg overflow-x-auto border border-[var(--border)] mb-4">
              <pre>{simulation.architectureOverview}</pre>
            </div>
            <div className="bg-zinc-100 dark:bg-black/80 p-4 rounded-sm font-mono text-xs text-fg overflow-x-auto border border-[var(--border)]">
              <pre>{simulation.availableAPIs}</pre>
            </div>
          </section>

          {/* Tasks & Milestones Preview */}
          <section className="panel p-6 rounded-sm">
            <h2 className="cat-tag text-amber-500 mb-3 flex items-center gap-1.5">
              <Layers size={13} />
              5. Project Milestones ({simulation.tasks.length} Tasks)
            </h2>
            <div className="space-y-3">
              {simulation.tasks.map((task, idx) => (
                <div
                  key={task.id}
                  className="p-3 rounded-sm bg-black/5 dark:bg-white/[0.02] border border-[var(--border)] flex items-start gap-3"
                >
                  <span className="w-6 h-6 rounded-sm bg-amber-500/10 text-amber-500 text-xs font-mono font-bold flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <div>
                    <h4 className="text-xs font-semibold text-fg mb-1">{task.title}</h4>
                    <p className="text-[11px] text-fg-muted leading-relaxed">{task.description}</p>
                    <div className="flex gap-2 mt-2">
                      {task.associatedFiles.map(f => (
                        <span key={f} className="text-[10px] font-mono px-1.5 py-0.5 rounded-sm bg-[var(--surface)] text-fg-subtle border border-[var(--border)]">
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* RIGHT COLUMN: EVALUATION WEIGHTS & START ACTION (1 COL) */}
        <div className="space-y-6">
          {/* Evaluation Engine Breakdown */}
          <div className="panel p-6 rounded-sm">
            <h3 className="cat-tag text-amber-500 mb-2 flex items-center gap-1.5">
              <Scale size={13} />
              Evaluation Dimensions
            </h3>
            <p className="text-xs text-fg-muted mb-4">
              Your submission is graded across 7 weighted engineering dimensions by automated tests and AI evaluator.
            </p>

            <div className="space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="text-fg font-medium">Functional Correctness</span>
                <span className="font-mono text-amber-500 font-bold">30%</span>
              </div>
              <div className="w-full h-1.5 bg-black/10 dark:bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-amber-500" style={{ width: "30%" }}></div>
              </div>

              <div className="flex justify-between items-center text-xs pt-1">
                <span className="text-fg font-medium">Code Quality & Style</span>
                <span className="font-mono text-blue-500 font-bold">15%</span>
              </div>
              <div className="w-full h-1.5 bg-black/10 dark:bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-blue-500" style={{ width: "15%" }}></div>
              </div>

              <div className="flex justify-between items-center text-xs pt-1">
                <span className="text-fg font-medium">Problem Solving & Edge Cases</span>
                <span className="font-mono text-indigo-500 font-bold">15%</span>
              </div>
              <div className="w-full h-1.5 bg-black/10 dark:bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-indigo-500" style={{ width: "15%" }}></div>
              </div>

              <div className="flex justify-between items-center text-xs pt-1">
                <span className="text-fg font-medium">System Design & Architecture</span>
                <span className="font-mono text-purple-500 font-bold">15%</span>
              </div>
              <div className="w-full h-1.5 bg-black/10 dark:bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-purple-500" style={{ width: "15%" }}></div>
              </div>

              <div className="flex justify-between items-center text-xs pt-1">
                <span className="text-fg font-medium">Testing & Verification</span>
                <span className="font-mono text-emerald-500 font-bold">10%</span>
              </div>
              <div className="w-full h-1.5 bg-black/10 dark:bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500" style={{ width: "10%" }}></div>
              </div>

              <div className="flex justify-between items-center text-xs pt-1">
                <span className="text-fg font-medium">AI Utilization & Autonomy</span>
                <span className="font-mono text-teal-500 font-bold">10%</span>
              </div>
              <div className="w-full h-1.5 bg-black/10 dark:bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-teal-500" style={{ width: "10%" }}></div>
              </div>

              <div className="flex justify-between items-center text-xs pt-1">
                <span className="text-fg font-medium">Documentation & Communication</span>
                <span className="font-mono text-zinc-500 font-bold">5%</span>
              </div>
              <div className="w-full h-1.5 bg-black/10 dark:bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-zinc-500" style={{ width: "5%" }}></div>
              </div>
            </div>
          </div>

          {/* AI Assistance Modes Notice */}
          <div className="panel p-6 rounded-sm border border-amber-500/20 bg-amber-500/[0.02]">
            <h3 className="cat-tag text-amber-500 mb-2 flex items-center gap-1.5">
              <Sparkles size={13} />
              AI Assistant Available
            </h3>
            <p className="text-xs text-fg-muted leading-relaxed mb-3">
              You will have access to an embedded AI engineering co-pilot inside the workspace with 4 modes:
            </p>
            <ul className="text-xs space-y-1.5 text-fg-subtle">
              <li><strong className="text-fg">Learning Mode:</strong> Ask conceptual questions.</li>
              <li><strong className="text-fg">Hint Mode:</strong> Get progressive pointers.</li>
              <li><strong className="text-fg">Development Mode:</strong> Pair-program small snippets.</li>
              <li><strong className="text-fg">Review Mode:</strong> Automated code critique.</li>
            </ul>
          </div>

          {/* Start Simulation Box */}
          <div className="panel p-6 rounded-sm sticky top-20">
            <h3 className="font-display text-base font-semibold text-fg mb-3">
              Ready to start?
            </h3>

            <div className="space-y-3 mb-6">
              <label className="flex items-center gap-2.5 text-xs text-fg cursor-pointer">
                <input
                  type="checkbox"
                  checked={isTimed}
                  onChange={(e) => setIsTimed(e.target.checked)}
                  className="rounded-sm accent-amber-500"
                />
                <span>Enable interview countdown timer ({simulation.estimatedMinutes}m)</span>
              </label>
            </div>

            <button
              onClick={() => {
                router.push(`/simulations/${simulation.slug}/workspace?timed=${isTimed}`);
              }}
              className="w-full btn-primary py-3 rounded-sm text-sm font-semibold flex items-center justify-center gap-2 group hover:bg-amber-500 hover:text-white transition-all shadow-sm"
            >
              <span>Enter Workspace</span>
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </button>

            <p className="text-[11px] text-fg-subtle text-center mt-3">
              Progress autosaves continuously. You can run tests at any point.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
