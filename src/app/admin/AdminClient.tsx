"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import {
  ShieldCheck,
  BookOpen,
  Clock,
  CheckCircle2,
  ExternalLink,
  Code2,
  Users,
  Terminal,
  Layers,
  Loader2,
  ArrowRight,
} from "lucide-react";
import type { CourseId, CourseItem, CourseStatus } from "@/lib/courses";

interface AdminClientProps {
  initialCourses: CourseItem[];
  stats: {
    totalUsers: number;
    totalChallenges: number;
    totalSubmissions: number;
    totalPurchases: number;
  };
}

export default function AdminClient({ initialCourses, stats }: AdminClientProps) {
  const [courses, setCourses] = useState<CourseItem[]>(initialCourses);
  const [updatingId, setUpdatingId] = useState<CourseId | null>(null);
  const [priceDrafts, setPriceDrafts] = useState<
    Record<string, { priceInr: string; priceUsd: string }>
  >(() =>
    Object.fromEntries(
      initialCourses.map((c) => [
        c.id,
        { priceInr: String(c.priceInr), priceUsd: String(c.priceUsd) },
      ])
    )
  );

  const publishedCount = courses.filter((c) => c.status === "published").length;
  const preparingCount = courses.filter((c) => c.status === "preparing").length;

  const handleToggleStatus = async (course: CourseItem) => {
    const nextStatus: CourseStatus =
      course.status === "published" ? "preparing" : "published";
    setUpdatingId(course.id);

    try {
      const res = await fetch("/api/admin/courses", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: course.id, status: nextStatus }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Failed to update course status");
      }

      setCourses(data.courses);
      toast.success(
        `${course.title} marked as ${nextStatus === "published" ? "Published" : "Preparing"}.`
      );
    } catch (err: any) {
      toast.error(err.message || "Could not update course status.");
    } finally {
      setUpdatingId(null);
    }
  };

  const handleSavePricing = async (course: CourseItem) => {
    const draft = priceDrafts[course.id];
    const priceInr = Number(draft?.priceInr);
    const priceUsd = Number(draft?.priceUsd);
    if (!Number.isFinite(priceInr) || priceInr < 0 || !Number.isFinite(priceUsd) || priceUsd < 0) {
      toast.error("Please enter valid non-negative INR and USD prices.");
      return;
    }

    setUpdatingId(course.id);
    try {
      const res = await fetch("/api/admin/courses", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: course.id, priceInr, priceUsd }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Failed to update pricing");
      }

      setCourses(data.courses);
      toast.success(`${course.title} pricing updated (₹${priceInr} / $${priceUsd}).`);
    } catch (err: any) {
      toast.error(err.message || "Could not update pricing.");
    } finally {
      setUpdatingId(null);
    }
  };

  const accentBadge = (accent: CourseItem["accent"]) => {
    switch (accent) {
      case "orange":
        return "bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/20";
      case "amber":
        return "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20";
      case "sky":
        return "bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/20";
    }
  };

  return (
    <div className="min-h-screen pb-24 bg-[#fafbfc] dark:bg-[#121212] text-slate-900 dark:text-zinc-100">
      <div className="max-w-7xl mx-auto px-6 pt-10">
        {/* ── HEADER ── */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-slate-200/80 dark:border-white/10 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 mb-3 rounded-full border border-orange-200 dark:border-orange-500/20 bg-orange-50 dark:bg-orange-950/30 text-orange-600 dark:text-orange-400 font-mono text-xs font-semibold">
              <ShieldCheck size={13} />
              <span>Admin Control Center</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              Course &amp; Deployment <span className="text-orange-500">Manager</span>
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-zinc-400 max-w-2xl">
              Control which Zero-to-Hero tracks are published live to learners and which tracks remain in preparation mode.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/zero-to-hero"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-700 dark:text-zinc-200 bg-white dark:bg-[#1e1e1e] hover:bg-slate-50 dark:hover:bg-white/5 border border-slate-200/90 dark:border-white/10 shadow-2xs transition-colors"
            >
              <BookOpen size={14} className="text-orange-500" />
              <span>View Public Tracks</span>
            </Link>
            <Link
              href="/admin/challenges"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-slate-900 hover:bg-orange-500 dark:bg-white dark:text-slate-900 dark:hover:bg-orange-500 dark:hover:text-white shadow-xs transition-colors"
            >
              <Code2 size={14} />
              <span>Manage Challenges</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        </div>

        {/* ── OVERVIEW STATS ── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          <div className="bg-white dark:bg-[#1e1e1e] p-5 rounded-2xl border border-slate-200/90 dark:border-white/10 shadow-xs">
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-zinc-400 mb-2">
              <span>Published Courses</span>
              <CheckCircle2 size={15} className="text-emerald-500" />
            </div>
            <p className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              {publishedCount}
            </p>
            <p className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 mt-1">
              Live for learners
            </p>
          </div>

          <div className="bg-white dark:bg-[#1e1e1e] p-5 rounded-2xl border border-slate-200/90 dark:border-white/10 shadow-xs">
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-zinc-400 mb-2">
              <span>Preparing Courses</span>
              <Clock size={15} className="text-amber-500" />
            </div>
            <p className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              {preparingCount}
            </p>
            <p className="text-[11px] font-mono text-amber-600 dark:text-amber-400 mt-1">
              Admin preview only
            </p>
          </div>

          <div className="bg-white dark:bg-[#1e1e1e] p-5 rounded-2xl border border-slate-200/90 dark:border-white/10 shadow-xs">
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-zinc-400 mb-2">
              <span>Registered Learners</span>
              <Users size={15} className="text-sky-500" />
            </div>
            <p className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              {stats.totalUsers}
            </p>
            <p className="text-[11px] font-mono text-slate-400 mt-1">
              Active DB accounts
            </p>
          </div>

          <div className="bg-white dark:bg-[#1e1e1e] p-5 rounded-2xl border border-slate-200/90 dark:border-white/10 shadow-xs">
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-zinc-400 mb-2">
              <span>Submissions Logged</span>
              <Terminal size={15} className="text-purple-500" />
            </div>
            <p className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              {stats.totalSubmissions}
            </p>
            <p className="text-[11px] font-mono text-slate-400 mt-1">
              {stats.totalPurchases} paid track unlocks · {stats.totalChallenges} DB challenges
            </p>
          </div>
        </div>

        {/* ── COURSES MANAGEMENT LIST ── */}
        <div className="bg-white dark:bg-[#1e1e1e] border border-slate-200/90 dark:border-white/10 rounded-2xl overflow-hidden shadow-xs">
          <div className="px-6 py-5 border-b border-slate-200/80 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-slate-50/70 dark:bg-white/[0.02]">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Layers size={18} className="text-orange-500" />
                Zero-to-Hero Courses
              </h2>
              <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">
                Courses marked as <span className="font-semibold text-amber-600 dark:text-amber-400">Preparing</span> are locked for public users on deploy while remaining accessible to Admins.
              </p>
            </div>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-white/5">
            {courses.map((course) => {
              const isPublished = course.status === "published";
              const isBusy = updatingId === course.id;

              return (
                <div
                  key={course.id}
                  className="p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5 hover:bg-slate-50/50 dark:hover:bg-white/[0.02] transition-colors"
                >
                  <div className="space-y-2 max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        className={`px-2.5 py-0.5 rounded-md border font-mono text-[10px] font-bold uppercase ${accentBadge(
                          course.accent
                        )}`}
                      >
                        {course.id}
                      </span>
                      <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                        {course.title}
                      </h3>
                      {isPublished ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-500/25 text-emerald-700 dark:text-emerald-400 font-mono text-[11px] font-semibold">
                          <CheckCircle2 size={12} />
                          Published
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-500/25 text-amber-700 dark:text-amber-400 font-mono text-[11px] font-semibold">
                          <Clock size={12} />
                          Preparing
                        </span>
                      )}
                    </div>

                    <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
                      {course.subtitle}
                    </p>

                    <div className="flex flex-wrap items-center gap-4 pt-1 text-[11px] font-mono text-slate-500 dark:text-zinc-400">
                      <span>{course.totalModules} Modules (Module {course.freeCategoryCount} Free)</span>
                      <span>•</span>
                      <span>
                        {course.activeQuestions} / {course.totalQuestions} Questions Ready
                      </span>
                      <span>•</span>
                      <span className="text-slate-700 dark:text-zinc-200 font-semibold">
                        ₹{course.priceInr} INR / ${course.priceUsd} USD
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 pt-2">
                      <label className="inline-flex items-center gap-1.5 text-[11px] font-mono text-slate-500 dark:text-zinc-400">
                        <span>INR ₹</span>
                        <input
                          type="number"
                          min={0}
                          value={priceDrafts[course.id]?.priceInr ?? String(course.priceInr)}
                          onChange={(e) =>
                            setPriceDrafts((prev) => ({
                              ...prev,
                              [course.id]: {
                                priceInr: e.target.value,
                                priceUsd: prev[course.id]?.priceUsd ?? String(course.priceUsd),
                              },
                            }))
                          }
                          className="w-20 px-2 py-1 rounded-md border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-black text-slate-900 dark:text-white text-xs font-mono"
                        />
                      </label>
                      <label className="inline-flex items-center gap-1.5 text-[11px] font-mono text-slate-500 dark:text-zinc-400">
                        <span>USD $</span>
                        <input
                          type="number"
                          min={0}
                          value={priceDrafts[course.id]?.priceUsd ?? String(course.priceUsd)}
                          onChange={(e) =>
                            setPriceDrafts((prev) => ({
                              ...prev,
                              [course.id]: {
                                priceInr: prev[course.id]?.priceInr ?? String(course.priceInr),
                                priceUsd: e.target.value,
                              },
                            }))
                          }
                          className="w-20 px-2 py-1 rounded-md border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-black text-slate-900 dark:text-white text-xs font-mono"
                        />
                      </label>
                      <button
                        type="button"
                        onClick={() => handleSavePricing(course)}
                        disabled={isBusy}
                        className="px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold border border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors cursor-pointer disabled:opacity-50"
                      >
                        Save Price
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    <Link
                      href={course.href}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-mono font-medium border border-slate-200 dark:border-white/10 text-slate-700 dark:text-zinc-200 hover:bg-slate-100 dark:hover:bg-white/5 transition-colors"
                    >
                      <span>{isPublished ? "Open Course" : "Admin Preview"}</span>
                      <ExternalLink size={12} />
                    </Link>

                    <button
                      type="button"
                      onClick={() => handleToggleStatus(course)}
                      disabled={isBusy}
                      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-mono font-semibold transition-all cursor-pointer disabled:opacity-60 ${
                        isPublished
                          ? "bg-amber-50 hover:bg-amber-100 text-amber-700 border border-amber-200 dark:bg-amber-500/10 dark:hover:bg-amber-500/20 dark:text-amber-400 dark:border-amber-500/25"
                          : "bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs"
                      }`}
                    >
                      {isBusy ? (
                        <Loader2 size={13} className="animate-spin" />
                      ) : isPublished ? (
                        <Clock size={13} />
                      ) : (
                        <CheckCircle2 size={13} />
                      )}
                      <span>
                        {isPublished ? "Set to Preparing" : "Publish Course"}
                      </span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
