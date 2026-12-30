"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import {
  ChevronDown,
  Play,
  CheckCircle2,
  Lock,
  ChevronsUpDown,
  CheckSquare,
  CheckCheck,
  Sparkles,
} from "lucide-react";
import TrackCheckoutModal from "@/components/TrackCheckoutModal";
import TrackPaymentVerifier from "@/components/TrackPaymentVerifier";
import { useUserRegion } from "@/components/TrackPriceLabel";

export interface CategoryInfo {
  id: number;
  stage?: string;
  title: string;
  range?: string;
  description: string;
}

export interface QuestionItem {
  id: number;
  title: string;
  slug: string;
  difficulty: string;
  active: boolean;
  description: string;
  categoryIndex: number;
}

interface TrackSyllabusAccordionProps {
  categories: CategoryInfo[];
  questions: QuestionItem[];
  passedSlugs: string[];
  accentColor?: "orange" | "sky";
  trackId?: "java" | "javascript" | "react";
  courseTitle?: string;
  priceInr?: number;
  priceUsd?: number;
  freeCategoryCount?: number;
  isTrackUnlocked?: boolean;
  isAuthenticated?: boolean;
  initialRegion?: "india" | "global" | "auto";
}

export default function TrackSyllabusAccordion({
  categories,
  questions,
  passedSlugs,
  accentColor = "orange",
  trackId = "java",
  courseTitle = "Course Track",
  priceInr = 799,
  priceUsd = 15,
  freeCategoryCount = 1,
  isTrackUnlocked = true,
  isAuthenticated = false,
  initialRegion = "auto",
}: TrackSyllabusAccordionProps) {
  const passedSet = new Set(passedSlugs);
  const region = useUserRegion(initialRegion);

  // Default: first module expanded
  const [openIds, setOpenIds] = useState<number[]>([categories[0]?.id || 1]);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const toggleCategory = (id: number) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const expandAll = () => {
    setOpenIds(categories.map((c) => c.id));
  };

  const collapseAll = () => {
    setOpenIds([]);
  };

  const isAllExpanded = openIds.length === categories.length;

  const accentStyles = {
    orange: {
      badge: "bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/20",
      hover: "group-hover:text-orange-600 hover:bg-orange-50/30",
      buttonActive: "hover:bg-orange-500 dark:hover:bg-orange-500",
    },
    sky: {
      badge: "bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/20",
      hover: "group-hover:text-sky-600 hover:bg-sky-50/30",
      buttonActive: "hover:bg-sky-500 dark:hover:bg-sky-500",
    },
  }[accentColor];

  return (
    <div className="space-y-6">
      <Suspense fallback={null}>
        <TrackPaymentVerifier onRequestUnlock={() => setCheckoutOpen(true)} />
      </Suspense>

      <TrackCheckoutModal
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        trackId={trackId}
        courseTitle={courseTitle}
        priceInr={priceInr}
        priceUsd={priceUsd}
        totalQuestions={questions.length}
        totalModules={categories.length}
        isAuthenticated={isAuthenticated}
        initialRegion={initialRegion}
      />

      {/* ── FREEMIUM UNLOCK BANNER (when track is not yet unlocked) ── */}
      {!isTrackUnlocked && (priceInr > 0 || priceUsd > 0) && (
        <div className="bg-white dark:bg-[#1e1e1e] border border-orange-200 dark:border-orange-500/25 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-orange-50 dark:bg-orange-950/30 border border-orange-200 dark:border-orange-500/20 text-orange-600 dark:text-orange-400 font-mono text-[10px] font-bold uppercase">
              <Sparkles size={11} />
              <span>Module 1 Free · Full Access Pro</span>
            </div>
            <h2 className="font-display text-base sm:text-lg font-bold text-slate-900 dark:text-white">
              Unlock all {categories.length} modules &amp; {questions.length} challenges
            </h2>
            <p className="text-xs text-slate-600 dark:text-zinc-400">
              Try Module 1 free, or unlock lifetime access for{" "}
              <span className="font-semibold text-slate-900 dark:text-white">
                {region === "india" ? `₹${priceInr} INR` : `$${priceUsd} USD`}
              </span>
              .
            </p>
          </div>
          <button
            type="button"
            onClick={() => setCheckoutOpen(true)}
            className="px-5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-xs shrink-0 transition-colors cursor-pointer"
          >
            <Lock size={13} />
            <span>Unlock Full Track</span>
          </button>
        </div>
      )}

      {/* ── EXPAND / COLLAPSE CONTROLS ── */}
      <div className="flex items-center justify-between px-1">
        <p className="text-xs font-mono text-slate-500 dark:text-zinc-400">
          Showing <span className="font-semibold text-slate-800 dark:text-zinc-200">{categories.length} Modules</span>
          {" · "}
          <span className="text-slate-400">{openIds.length} expanded</span>
        </p>

        <div className="flex items-center gap-2">
          {isAllExpanded ? (
            <button
              onClick={collapseAll}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-600 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-white/5 border border-slate-200/80 dark:border-white/10 transition-colors"
            >
              <ChevronsUpDown size={13} />
              Collapse All
            </button>
          ) : (
            <button
              onClick={expandAll}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-600 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-white/5 border border-slate-200/80 dark:border-white/10 transition-colors"
            >
              <ChevronsUpDown size={13} />
              Expand All
            </button>
          )}
        </div>
      </div>

      {/* ── STAGE-GROUPED STRIPED MODULE TABLES ── */}
      <div className="space-y-6">
        {categories
          .reduce<{ stage: string; items: CategoryInfo[] }[]>((acc, cat) => {
            const stageName = cat.stage || "";
            const last = acc[acc.length - 1];
            if (last && last.stage === stageName) {
              last.items.push(cat);
            } else {
              acc.push({ stage: stageName, items: [cat] });
            }
            return acc;
          }, [])
          .map((group, gIdx) => (
            <div key={`${group.stage}-${gIdx}`} className="space-y-2.5">
              {group.stage && (
                <div className="px-1 flex items-center gap-3">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                    {group.stage}
                  </span>
                  <div className="h-px flex-1 bg-slate-200/80 dark:bg-white/10" />
                </div>
              )}

              <div className="bg-white dark:bg-[#1e1e1e] border border-slate-200/90 dark:border-white/10 rounded-2xl overflow-hidden shadow-xs">
                {/* Table Header */}
                <div className="hidden sm:grid sm:grid-cols-[56px_1fr_110px_150px_52px] items-center px-5 py-2.5 bg-slate-100/80 dark:bg-white/[0.04] border-b border-slate-200/80 dark:border-white/10 text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  <span>#</span>
                  <span>Module</span>
                  <span>Range</span>
                  <span className="text-right pr-3">Progress</span>
                  <span className="text-right">View</span>
                </div>

                {/* Striped Module Rows */}
                <div className="divide-y divide-slate-200/70 dark:divide-white/10">
                  {group.items.map((cat, idxInStage) => {
                    const categoryQuestions = questions.filter((q) => q.categoryIndex === cat.id);
                    const activeQuestions = categoryQuestions.filter((q) => q.active);
                    const solvedInCategory = categoryQuestions.filter((q) => passedSet.has(q.slug)).length;
                    const isOpen = openIds.includes(cat.id);
                    const isFreeModule = cat.id <= freeCategoryCount;
                    const isModuleLocked = !isTrackUnlocked && !isFreeModule;
                    const isStripedRow = idxInStage % 2 === 1;

                    return (
                      <div key={cat.id}>
                        <button
                          type="button"
                          onClick={() => toggleCategory(cat.id)}
                          aria-expanded={isOpen}
                          className={`w-full text-left px-5 py-3.5 grid grid-cols-[44px_1fr_auto] sm:grid-cols-[56px_1fr_110px_150px_52px] items-center gap-2 sm:gap-0 transition-colors select-none cursor-pointer ${
                            isStripedRow
                              ? "bg-slate-50/80 dark:bg-white/[0.025] hover:bg-slate-100/80 dark:hover:bg-white/[0.05]"
                              : "bg-white dark:bg-[#1e1e1e] hover:bg-slate-50/80 dark:hover:bg-white/[0.04]"
                          }`}
                        >
                          {/* # Column */}
                          <div>
                            <span
                              className={`w-7 h-7 rounded-full border inline-flex items-center justify-center font-mono font-bold text-xs ${accentStyles.badge}`}
                            >
                              {cat.id}
                            </span>
                          </div>

                          {/* Module Title + Free/Pro Badges */}
                          <div className="min-w-0 pr-3 flex items-center gap-2 flex-wrap">
                            <span className="font-display text-sm sm:text-[15px] font-bold text-slate-900 dark:text-white truncate">
                              {cat.title}
                            </span>
                            {isFreeModule && !isTrackUnlocked && (
                              <span className="px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-500/20 text-emerald-600 dark:text-emerald-400 font-mono text-[10px] font-bold uppercase shrink-0">
                                Free
                              </span>
                            )}
                            {isModuleLocked && (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-500/20 text-amber-600 dark:text-amber-400 font-mono text-[10px] font-bold uppercase shrink-0">
                                <Lock size={10} />
                                Pro
                              </span>
                            )}
                          </div>

                          {/* Range Column (desktop) */}
                          <div className="hidden sm:block text-xs font-mono text-slate-400 dark:text-zinc-500">
                            {cat.range ? `#${cat.range}` : `${categoryQuestions.length} Qs`}
                          </div>

                          {/* Progress Column */}
                          <div className="hidden sm:flex justify-end pr-3 font-mono text-xs">
                            {activeQuestions.length > 0 ? (
                              <span
                                className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-[11px] font-semibold ${
                                  solvedInCategory === activeQuestions.length
                                    ? "bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-500/20 text-emerald-600 dark:text-emerald-400"
                                    : solvedInCategory > 0
                                    ? "bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-500/20 text-amber-600 dark:text-amber-400"
                                    : "bg-slate-100 dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-500 dark:text-zinc-400"
                                }`}
                              >
                                <CheckSquare size={11} />
                                {solvedInCategory}/{categoryQuestions.length} Solved
                              </span>
                            ) : (
                              <span className="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-400 text-[11px]">
                                Coming Soon
                              </span>
                            )}
                          </div>

                          {/* Toggle Chevron + Mobile Progress */}
                          <div className="flex items-center justify-end gap-2">
                            <span className="sm:hidden text-[11px] font-mono font-semibold text-slate-500 dark:text-zinc-400">
                              {solvedInCategory}/{categoryQuestions.length}
                            </span>
                            <div
                              className={`p-1.5 rounded-lg border border-slate-200 dark:border-white/10 text-slate-500 dark:text-zinc-400 transition-transform duration-200 ${
                                isOpen ? "rotate-180 bg-slate-200/60 dark:bg-white/10" : ""
                              }`}
                            >
                              <ChevronDown size={14} />
                            </div>
                          </div>
                        </button>

                        {/* Expanded Striped Questions Table */}
                        {isOpen && (
                          <div className="border-t border-slate-200/80 dark:border-white/10 bg-slate-50/40 dark:bg-black/20">
                            {categoryQuestions.length === 0 ? (
                              <div className="px-6 py-5 text-center text-xs text-slate-400 font-mono">
                                No questions in this section yet.
                              </div>
                            ) : (
                              <div className="divide-y divide-slate-200/60 dark:divide-white/5">
                                {categoryQuestions.map((q, qIdx) => {
                                  const isSolved = passedSet.has(q.slug);
                                  const isPlayable = q.active && !isModuleLocked;
                                  const qStripe = qIdx % 2 === 1;

                                  return (
                                    <div
                                      key={q.id}
                                      className={`px-6 py-2.5 pl-8 sm:pl-14 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 transition-colors group ${
                                        isPlayable
                                          ? qStripe
                                            ? "bg-slate-100/60 dark:bg-white/[0.03] hover:bg-slate-100 dark:hover:bg-white/[0.05]"
                                            : "bg-white dark:bg-[#19191b] hover:bg-slate-50 dark:hover:bg-white/[0.04]"
                                          : "opacity-75 bg-slate-50/60 dark:bg-black/25"
                                      }`}
                                    >
                                      <div className="flex items-center gap-3 min-w-0">
                                        {isSolved ? (
                                          <CheckCheck size={15} className="text-emerald-500 dark:text-emerald-400 shrink-0 stroke-[2.5]" />
                                        ) : (
                                          <span className="w-4 h-4 shrink-0" />
                                        )}
                                        <span className="font-mono text-xs text-slate-400 dark:text-zinc-500 w-10 font-semibold shrink-0">
                                          #{q.id}
                                        </span>
                                        <h3
                                          className={`text-sm font-medium truncate transition-colors ${
                                            isPlayable
                                              ? "text-slate-900 dark:text-white"
                                              : "text-slate-500 dark:text-zinc-400"
                                          }`}
                                        >
                                          {q.title}
                                        </h3>
                                      </div>

                                      <div className="flex items-center gap-3 sm:self-center shrink-0">
                                        <span className="text-[10px] font-mono uppercase font-semibold px-2 py-0.5 rounded-md border border-slate-200 dark:border-white/10 text-slate-500 dark:text-zinc-400 bg-slate-50 dark:bg-white/5">
                                          {q.difficulty}
                                        </span>

                                        {!q.active ? (
                                          <span className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-white/10 text-xs font-mono text-slate-400 flex items-center gap-1.5 cursor-not-allowed bg-slate-50 dark:bg-white/5">
                                            <Lock size={12} />
                                            Locked
                                          </span>
                                        ) : isModuleLocked ? (
                                          <button
                                            type="button"
                                            onClick={() => setCheckoutOpen(true)}
                                            className="px-3.5 py-1.5 rounded-lg text-xs font-mono font-semibold flex items-center gap-1.5 bg-amber-50 hover:bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:hover:bg-amber-500/20 dark:text-amber-400 border border-amber-200 dark:border-amber-500/25 transition-colors cursor-pointer"
                                          >
                                            <Lock size={12} />
                                            <span>Unlock Track</span>
                                          </button>
                                        ) : (
                                          <Link
                                            href={`/challenges/${q.slug}`}
                                            className={`w-24 py-1.5 rounded-lg text-xs font-mono font-semibold flex items-center justify-center gap-1.5 transition-all shadow-2xs border ${
                                              isSolved
                                                ? "bg-amber-50 hover:bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400 border-amber-200 dark:border-amber-500/20"
                                                : `border-transparent bg-slate-900 text-white dark:bg-white dark:text-slate-900 ${accentStyles.buttonActive} dark:hover:text-white group-hover:bg-slate-800`
                                            }`}
                                          >
                                            {isSolved ? <CheckCircle2 size={13} /> : <Play size={13} />}
                                            <span>{isSolved ? "Review" : "Solve"}</span>
                                          </Link>
                                        )}
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}
