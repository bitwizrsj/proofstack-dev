"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { 
  Terminal, 
  Cpu, 
  Search, 
  Filter, 
  Clock, 
  Layers, 
  CheckCircle2, 
  ArrowRight, 
  Building2, 
  Sparkles,
  Shield,
  Zap,
  Code2
} from "lucide-react";
import { getSimulations } from "@/data/simulations/projects";
import { CompanyStyle, DifficultyLevel } from "@/data/simulations/types";

export default function SimulationsPage() {
  const allSimulations = useMemo(() => getSimulations(), []);

  const [search, setSearch] = useState("");
  const [selectedCompany, setSelectedCompany] = useState<string>("ALL");
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("ALL");

  const companies: string[] = ["ALL", "Amazon-style", "Google-style", "Stripe-style"];
  const difficulties: string[] = ["ALL", "Beginner", "Intermediate", "Advanced"];

  const filteredSimulations = useMemo(() => {
    return allSimulations.filter((sim) => {
      const matchSearch =
        sim.title.toLowerCase().includes(search.toLowerCase()) ||
        sim.shortDescription.toLowerCase().includes(search.toLowerCase()) ||
        sim.techStack.some((t) => t.toLowerCase().includes(search.toLowerCase()));

      const matchCompany = selectedCompany === "ALL" || sim.companyStyle === selectedCompany;
      const matchDiff = selectedDifficulty === "ALL" || sim.difficulty === selectedDifficulty;

      return matchSearch && matchCompany && matchDiff;
    });
  }, [allSimulations, search, selectedCompany, selectedDifficulty]);

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* HEADER HERO */}
      <div className="mb-10 border-b border-[var(--border)] pb-8">
        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-500 text-xs font-mono mb-4 border border-amber-500/20">
          <Sparkles size={12} />
          <span>REAL-WORLD FAANG-STYLE LABS</span>
        </div>
        <h1 className="font-display text-4xl font-semibold tracking-tight text-fg mb-3">
          Company Engineering Projects
        </h1>
        <p className="text-fg-muted max-w-3xl text-base leading-relaxed">
          Step into realistic software engineering environments modeled after leading product companies (Amazon, Google, Stripe, Microsoft).
          Receive an existing codebase, collaborate with an integrated 4-mode AI co-pilot, build resilient features, and prove your engineering judgment.
        </p>

        {/* STATS STRIP */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8">
          <div className="panel p-4 rounded-sm">
            <p className="cat-tag">FORMAT</p>
            <p className="font-display text-xl font-medium mt-1">Multi-file Codebases</p>
          </div>
          <div className="panel p-4 rounded-sm">
            <p className="cat-tag">AI INTEGRATION</p>
            <p className="font-display text-xl font-medium mt-1">4 Assistance Modes</p>
          </div>
          <div className="panel p-4 rounded-sm">
            <p className="cat-tag">EVALUATION</p>
            <p className="font-display text-xl font-medium mt-1">7 Weighted Dimensions</p>
          </div>
          <div className="panel p-4 rounded-sm">
            <p className="cat-tag">STANDARDS</p>
            <p className="font-display text-xl font-medium mt-1">FAANG / Tier-1</p>
          </div>
        </div>
      </div>

      {/* CONTROLS & FILTERS */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center mb-8">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-fg-subtle" />
          <input
            type="text"
            placeholder="Search simulations, technologies, or keywords..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm rounded-sm bg-zinc-50 dark:bg-black border border-zinc-300 dark:border-white/10 text-fg focus:border-amber-500 outline-none transition-colors"
          />
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Company Filter */}
          <div className="flex items-center gap-1 bg-zinc-100 dark:bg-zinc-900/60 p-1 rounded-sm border border-[var(--border)]">
            {companies.map((c) => (
              <button
                key={c}
                onClick={() => setSelectedCompany(c)}
                className={`px-2.5 py-1 text-xs rounded-sm transition-colors ${
                  selectedCompany === c
                    ? "bg-amber-500 text-white font-medium shadow-sm"
                    : "text-fg-muted hover:text-fg hover:bg-black/5 dark:hover:bg-white/5"
                }`}
              >
                {c.replace("-style", "")}
              </button>
            ))}
          </div>

          {/* Difficulty Filter */}
          <div className="flex items-center gap-1 bg-zinc-100 dark:bg-zinc-900/60 p-1 rounded-sm border border-[var(--border)]">
            {difficulties.map((d) => (
              <button
                key={d}
                onClick={() => setSelectedDifficulty(d)}
                className={`px-2.5 py-1 text-xs rounded-sm transition-colors ${
                  selectedDifficulty === d
                    ? "bg-zinc-800 dark:bg-zinc-200 text-white dark:text-black font-medium"
                    : "text-fg-muted hover:text-fg hover:bg-black/5 dark:hover:bg-white/5"
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* SIMULATIONS GRID */}
      {filteredSimulations.length === 0 ? (
        <div className="panel p-12 text-center rounded-sm">
          <p className="text-fg-muted">No technical simulations match your filters.</p>
          <button
            onClick={() => {
              setSearch("");
              setSelectedCompany("ALL");
              setSelectedDifficulty("ALL");
            }}
            className="mt-4 btn-ghost px-4 py-2 text-xs rounded-sm"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSimulations.map((sim) => {
            const diffClass =
              sim.difficulty === "Beginner"
                ? "diff-easy"
                : sim.difficulty === "Intermediate"
                ? "diff-medium"
                : "diff-hard";

            return (
              <div
                key={sim.id}
                className="panel p-6 rounded-sm flex flex-col justify-between hover:border-amber-500/50 transition-all group"
              >
                <div>
                  {/* Card Header badges */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="cat-tag font-semibold text-amber-500 flex items-center gap-1.5">
                      <Building2 size={12} />
                      {sim.companyStyle}
                    </span>
                    <span className={`text-[11px] px-2 py-0.5 rounded-sm font-mono font-medium ${diffClass}`}>
                      {sim.difficulty}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-display text-lg font-semibold tracking-tight text-fg mb-2 group-hover:text-amber-500 transition-colors">
                    {sim.title}
                  </h3>

                  {/* Description */}
                  <p className="text-fg-muted text-xs leading-relaxed mb-4 line-clamp-3">
                    {sim.shortDescription}
                  </p>

                  {/* Skills Evaluated */}
                  <div className="mb-4">
                    <p className="cat-tag text-[9px] mb-1.5">SKILLS EVALUATED</p>
                    <div className="flex flex-wrap gap-1">
                      {sim.skillsEvaluated.slice(0, 3).map((skill) => (
                        <span
                          key={skill}
                          className="text-[10px] px-2 py-0.5 rounded-sm bg-black/5 dark:bg-white/5 text-fg-muted font-mono"
                        >
                          {skill}
                        </span>
                      ))}
                      {sim.skillsEvaluated.length > 3 && (
                        <span className="text-[10px] px-1 py-0.5 text-fg-subtle font-mono">
                          +{sim.skillsEvaluated.length - 3}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Metadata line */}
                  <div className="flex items-center gap-4 text-xs text-fg-subtle mb-4 pt-3 border-t border-[var(--border)]">
                    <div className="flex items-center gap-1">
                      <Clock size={13} />
                      <span>{sim.estimatedMinutes} mins</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Layers size={13} />
                      <span>{sim.tasks.length} tasks</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Code2 size={13} />
                      <span>{Object.keys(sim.starterFiles).length} files</span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 pt-2">
                  <Link
                    href={`/simulations/${sim.slug}`}
                    className="flex-1 text-center py-2 px-3 text-xs font-medium rounded-sm btn-ghost hover:border-amber-500 transition-colors"
                  >
                    Project Brief
                  </Link>
                  <Link
                    href={`/simulations/${sim.slug}/workspace`}
                    className="flex-1 text-center py-2 px-3 text-xs font-medium rounded-sm btn-primary flex items-center justify-center gap-1.5 group-hover:bg-amber-500 group-hover:text-white transition-colors"
                  >
                    <span>Start</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
