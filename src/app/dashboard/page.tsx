import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { redirect } from "next/navigation";
import {
  Flame,
  ChevronRight,
  Building2,
  Code2,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Zap,
  Calendar,
  Play,
} from "lucide-react";
import { getSimulations } from "@/data/simulations/projects";
import { ALL_JAVA_QUESTIONS } from "@/data/zeroToHeroJava";
import { ALL_REACT_QUESTIONS } from "@/data/zeroToHeroReact";
import { ALL_JAVASCRIPT_QUESTIONS } from "@/data/zeroToHeroJavaScript";
import { getCourseStatusMap, type CourseId } from "@/lib/courses";

export const dynamic = "force-dynamic";

export default async function Dashboard() {
  const session = await getServerSession(authOptions);
  if (!session?.user) redirect("/login");

  const dbUser = await prisma.user.findUnique({
    where: { email: session.user.email! },
    include: {
      submissions: {
        include: { challenge: true, evaluation: true },
        orderBy: { createdAt: "desc" },
        take: 10,
      },
      evaluations: {
        where: { passed: true },
        include: { challenge: true },
      },
    },
  });
  if (!dbUser) redirect("/login");

  // Solved challenge slugs
  const passedSlugs = new Set<string>();
  dbUser.evaluations.forEach((ev) => {
    if (ev.challenge?.slug) passedSlugs.add(ev.challenge.slug);
  });

  // Track progress calculations
  const activeJava = ALL_JAVA_QUESTIONS.filter((q) => q.active);
  const passedJava = activeJava.filter((q) => passedSlugs.has(q.slug));
  const nextJavaQuestion = activeJava.find((q) => !passedSlugs.has(q.slug)) || activeJava[0];

  const activeReact = ALL_REACT_QUESTIONS.filter((q) => q.active);
  const passedReact = activeReact.filter((q) => passedSlugs.has(q.slug));
  const nextReactQuestion = activeReact.find((q) => !passedSlugs.has(q.slug)) || activeReact[0];

  const activeJs = ALL_JAVASCRIPT_QUESTIONS.filter((q) => q.active);
  const passedJs = activeJs.filter((q) => passedSlugs.has(q.slug));
  const nextJsQuestion = activeJs.find((q) => !passedSlugs.has(q.slug)) || activeJs[0];

  // Currently solving tracks list (only published courses)
  const courseStatuses = getCourseStatusMap();
  const activeTracks = [
    {
      id: "javascript",
      name: "JavaScript Track",
      badgeText: `${passedJs.length} / ${activeJs.length} SOLVED`,
      badgeStyle: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
      iconBg: "bg-[#fffbeb] dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 font-bold text-base font-mono",
      accentHover: "group-hover:text-amber-600 dark:group-hover:text-amber-400",
      btnBg: "bg-amber-500 hover:bg-amber-600 text-white",
      arrowHover: "group-hover:bg-amber-500 group-hover:text-white dark:group-hover:bg-amber-500 dark:group-hover:text-white",
      barColor: "bg-gradient-to-r from-amber-500 to-yellow-400",
      description: "Master fundamentals, closures, async/await, DOM manipulation, and Node.js.",
      topics: ["Fundamentals", "Async", "DOM", "Node.js"],
      solved: passedJs.length,
      total: activeJs.length,
      percent: Math.round((passedJs.length / Math.max(activeJs.length, 1)) * 100),
      href: "/zero-to-hero/javascript",
      nextQuestion: nextJsQuestion,
      icon: <span>JS</span>,
    },
    {
      id: "java",
      name: "Java Track",
      badgeText: `${passedJava.length} / ${activeJava.length} SOLVED`,
      badgeStyle: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
      iconBg: "bg-[#fff4ed] dark:bg-orange-950/40 text-orange-600",
      accentHover: "group-hover:text-orange-600 dark:group-hover:text-orange-400",
      btnBg: "bg-orange-500 hover:bg-orange-600 text-white",
      arrowHover: "group-hover:bg-orange-500 group-hover:text-white dark:group-hover:bg-orange-500 dark:group-hover:text-white",
      barColor: "bg-gradient-to-r from-orange-500 to-amber-400",
      description: "Master algorithms, data structures, recursion, dynamic programming, and OOP.",
      topics: ["Algorithms", "Data Structures", "OOP"],
      solved: passedJava.length,
      total: activeJava.length,
      percent: Math.round((passedJava.length / Math.max(activeJava.length, 1)) * 100),
      href: "/zero-to-hero/java",
      nextQuestion: nextJavaQuestion,
      icon: (
        <svg className="w-6 h-6 text-orange-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
          <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
          <line x1="6" y1="2" x2="6" y2="4" />
          <line x1="10" y1="2" x2="10" y2="4" />
          <line x1="14" y1="2" x2="14" y2="4" />
        </svg>
      ),
    },
    {
      id: "react",
      name: "React Track",
      badgeText: `${passedReact.length} / ${activeReact.length} SOLVED`,
      badgeStyle: "bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/20",
      iconBg: "bg-[#f0f9ff] dark:bg-sky-950/40 text-sky-600",
      accentHover: "group-hover:text-sky-600 dark:group-hover:text-sky-400",
      btnBg: "bg-sky-500 hover:bg-sky-600 text-white",
      arrowHover: "group-hover:bg-sky-500 group-hover:text-white dark:group-hover:bg-sky-500 dark:group-hover:text-white",
      barColor: "bg-sky-500",
      description: "Master React component design, hooks, state management, context, and performance.",
      topics: ["Components", "Hooks", "State"],
      solved: passedReact.length,
      total: activeReact.length,
      percent: Math.round((passedReact.length / Math.max(activeReact.length, 1)) * 100),
      href: "/zero-to-hero/react",
      nextQuestion: nextReactQuestion,
      icon: (
        <svg className="w-6 h-6 text-sky-600" viewBox="-11.5 -10.23174 23 20.46348" fill="currentColor">
          <circle cx="0" cy="0" r="2.05" fill="#0284c7"/>
          <g stroke="#0284c7" strokeWidth="1" fill="none">
            <ellipse rx="11" ry="4.2"/>
            <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
            <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
          </g>
        </svg>
      ),
    },
  ].filter((track) => courseStatuses[track.id as CourseId] === "published");

  // Weekly activity: last 7 days
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6);
  const weekSubs = await prisma.submission.findMany({
    where: { userId: dbUser.id, createdAt: { gte: sevenDaysAgo } },
  });
  const activeDaySet = new Set(weekSubs.map((s) => s.createdAt.toDateString()));
  const weekDays = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return {
      label: d.toLocaleDateString("en", { weekday: "short" }),
      active: activeDaySet.has(d.toDateString()),
    };
  });

  const totalSessions = dbUser.submissions.length;
  const totalPassed = dbUser.submissions.filter((s) => s.status === "passed").length;
  const simulations = getSimulations();

  return (
    <div className="min-h-screen pb-24 bg-[#fafbfc] dark:bg-[#121212] text-slate-900 dark:text-zinc-100">
      <div className="max-w-7xl mx-auto px-6 pt-10">
        {/* ── TOP HERO GREETING BANNER ── */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-slate-200/80 dark:border-white/10 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 mb-3 rounded-full border border-orange-200 dark:border-orange-500/20 bg-orange-50 dark:bg-orange-950/30 text-orange-600 dark:text-orange-400 font-mono text-xs font-semibold">
              <Sparkles size={12} />
              <span>Developer Dashboard</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              Welcome back, <span className="text-orange-500">{dbUser.name}</span>
            </h1>
            <div className="flex items-center gap-3 mt-2">
              <span className="flex items-center gap-1.5 text-xs font-mono font-medium text-slate-600 dark:text-zinc-400">
                <Flame size={14} className="text-orange-500 fill-orange-500" />
                {dbUser.streakCurrent} day streak
              </span>
              <span className="text-slate-300 dark:text-zinc-700">•</span>
              <span className="text-xs text-slate-500 dark:text-zinc-400">
                {dbUser.streakCurrent > 0
                  ? "Consistency is key. Keep pushing forward."
                  : "Practice a challenge today to start your streak."}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 self-start md:self-auto">
            <Link
              href="/zero-to-hero"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-medium text-slate-700 dark:text-zinc-200 bg-white dark:bg-[#1e1e1e] hover:bg-slate-50 dark:hover:bg-white/5 border border-slate-200/90 dark:border-white/10 shadow-2xs transition-colors"
            >
              <Code2 size={14} className="text-orange-500" />
              <span>All Tracks</span>
            </Link>
            <Link
              href="/simulations"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-medium text-white bg-slate-900 hover:bg-orange-500 dark:bg-white dark:text-slate-900 dark:hover:bg-orange-500 dark:hover:text-white shadow-xs transition-colors"
            >
              <Building2 size={14} />
              <span>Company Projects</span>
            </Link>
          </div>
        </div>

        {/* ── MAIN 2-COLUMN DASHBOARD GRID ── */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* ════ LEFT COLUMN (7 COLS): CURRENTLY SOLVING TRACKS (SLIDER) & SIMULATIONS ════ */}
          <div className="lg:col-span-7 space-y-8">
            {/* ── CURRENTLY SOLVING COURSES (HORIZONTAL SLIDER) ── */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Code2 size={18} className="text-orange-500" />
                    Currently Solving Tracks
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">
                    Your in-progress learning roadmaps (scroll to explore)
                  </p>
                </div>
                <div className="hidden sm:flex items-center gap-1.5 text-xs text-slate-400 font-mono">
                  <span>Slide tracks</span>
                  <ArrowRight size={13} />
                </div>
              </div>

              {/* Horizontal Scroll / Slide Container */}
              <div className="flex gap-4.5 overflow-x-auto pb-4 pt-1 snap-x snap-mandatory scrollbar-thin">
                {activeTracks.map((track) => (
                  <div
                    key={track.id}
                    className="w-[280px] sm:w-[305px] shrink-0 snap-start bg-white dark:bg-[#1e1e1e] border border-slate-200/90 dark:border-white/10 rounded-2xl overflow-hidden flex flex-col justify-between shadow-xs hover:shadow-xl hover:border-slate-300 dark:hover:border-white/20 transition-all duration-300 p-5 group"
                  >
                    <div>
                      {/* Top Row: Icon + Arrow Action */}
                      <div className="flex items-center justify-between mb-4">
                        <div className={`w-11 h-11 rounded-xl flex items-center justify-center shadow-2xs group-hover:scale-105 transition-transform ${track.iconBg}`}>
                          {track.icon}
                        </div>
                        <Link
                          href={track.href}
                          className={`w-7 h-7 rounded-full bg-slate-100 dark:bg-white/10 flex items-center justify-center text-slate-400 transition-all shadow-2xs ${track.arrowHover}`}
                          title={`Open ${track.name} roadmap`}
                        >
                          <ArrowRight size={12} className="group-hover:translate-x-0.5 transition-transform" />
                        </Link>
                      </div>

                      {/* Badge Tag */}
                      <span className={`inline-block px-2 py-0.5 rounded-md font-mono text-[10px] font-bold tracking-wider uppercase border mb-2 ${track.badgeStyle}`}>
                        {track.badgeText}
                      </span>

                      {/* Title */}
                      <h3 className={`font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white transition-colors mb-2 ${track.accentHover}`}>
                        {track.name}
                      </h3>

                      {/* Progress Bar */}
                      <div className="space-y-1.5 mb-4">
                        <div className="flex justify-between items-center text-[11px] font-mono">
                          <span className="text-slate-400 dark:text-zinc-500">Mastery Progress</span>
                          <span className="font-semibold text-slate-700 dark:text-zinc-300">{track.percent}%</span>
                        </div>
                        <div className="w-full bg-slate-100 dark:bg-white/10 h-2 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-500 ${track.barColor}`}
                            style={{ width: `${Math.max(track.percent, track.solved > 0 ? 5 : 0)}%` }}
                          />
                        </div>
                      </div>

                      {/* Up Next Snippet */}
                      {track.nextQuestion && (
                        <div className="p-3 rounded-lg bg-slate-50 dark:bg-white/[0.03] border border-slate-100 dark:border-white/5 mb-4">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-[9px] font-mono uppercase tracking-wider text-slate-400">
                              Next Challenge
                            </span>
                            <span className="text-[9px] font-mono uppercase font-semibold text-slate-500 dark:text-zinc-400">
                              {track.nextQuestion.difficulty}
                            </span>
                          </div>
                          <p className="text-xs font-semibold text-slate-800 dark:text-zinc-200 line-clamp-1">
                            #{track.nextQuestion.id} {track.nextQuestion.title}
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Bottom Action CTA */}
                    <div className="pt-3 border-t border-slate-100 dark:border-white/5">
                      <Link
                        href={track.href}
                        className={`w-full py-2.5 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all shadow-xs ${track.btnBg}`}
                      >
                        <Play size={12} />
                        <span>Continue {track.name}</span>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* ── FEATURED COMPANY PROJECTS ── */}
            <div className="bg-white dark:bg-[#1e1e1e] p-6 rounded-xl border border-slate-200/90 dark:border-white/10 shadow-xs">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Building2 size={16} className="text-purple-500" />
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                    Company Projects (FAANG-Style)
                  </h3>
                </div>
                <Link
                  href="/simulations"
                  className="text-xs font-mono font-semibold text-purple-600 dark:text-purple-400 hover:underline inline-flex items-center gap-1"
                >
                  <span>All simulations</span>
                  <ChevronRight size={13} />
                </Link>
              </div>

              <div className="divide-y divide-slate-100 dark:divide-white/5">
                {simulations.slice(0, 3).map((sim) => (
                  <Link
                    key={sim.id}
                    href={`/simulations/${sim.slug}`}
                    className="py-3.5 flex items-center justify-between gap-4 group hover:bg-slate-50/60 dark:hover:bg-white/[0.02] px-2 rounded-lg transition-colors"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-mono text-[10px] font-bold text-purple-600 dark:text-purple-400 uppercase">
                          {sim.companyStyle}
                        </span>
                        <span className="text-slate-300 dark:text-zinc-700">•</span>
                        <span className="text-[10px] font-mono text-slate-400 uppercase">
                          {sim.difficulty}
                        </span>
                        <span className="text-slate-300 dark:text-zinc-700">•</span>
                        <span className="text-[10px] font-mono text-slate-400">
                          {sim.estimatedMinutes} mins
                        </span>
                      </div>
                      <h4 className="text-sm font-semibold text-slate-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors line-clamp-1">
                        {sim.title}
                      </h4>
                    </div>
                    <div className="p-1.5 rounded-md border border-slate-200 dark:border-white/10 text-slate-400 group-hover:text-purple-500 group-hover:border-purple-500/30 transition-colors">
                      <ChevronRight size={14} />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* ════ RIGHT COLUMN (5 COLS): 2x2 STATS & WEEKLY ACTIVITY ════ */}
          <div className="lg:col-span-5 space-y-6">
            {/* 2 ROWS x 2 COLUMNS STATS GRID */}
            <div className="grid grid-cols-2 gap-3.5">
              {[
                {
                  label: "Practice Sessions",
                  value: totalSessions,
                  sub: "Recorded sessions",
                  icon: <Zap size={15} className="text-amber-500" />,
                },
                {
                  label: "Challenges Solved",
                  value: totalPassed,
                  sub: "Evaluated & passed",
                  icon: <CheckCircle2 size={15} className="text-emerald-500" />,
                },
                {
                  label: "Current Streak",
                  value: `${dbUser.streakCurrent}d`,
                  sub: `Best: ${dbUser.streakLongest}d`,
                  icon: <Flame size={15} className="text-orange-500" />,
                },
                {
                  label: "This Week",
                  value: `${weekSubs.length}`,
                  sub: `${activeDaySet.size} active days`,
                  icon: <Calendar size={15} className="text-sky-500" />,
                },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-white dark:bg-[#1e1e1e] p-4.5 rounded-xl border border-slate-200/90 dark:border-white/10 shadow-xs flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="text-xs font-medium text-slate-500 dark:text-zinc-400">
                      {stat.label}
                    </span>
                    <div className="p-1.5 rounded-md bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10">
                      {stat.icon}
                    </div>
                  </div>
                  <div>
                    <p className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                      {stat.value}
                    </p>
                    <p className="text-[11px] font-mono text-slate-400 dark:text-zinc-500 mt-0.5">
                      {stat.sub}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* WEEKLY ACTIVITY BENEATH STATS */}
            <div className="bg-white dark:bg-[#1e1e1e] p-6 rounded-xl border border-slate-200/90 dark:border-white/10 shadow-xs">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                    Weekly Activity
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">
                    {activeDaySet.size} of 7 days completed this week
                  </p>
                </div>
                <span className="text-xs font-mono font-medium text-emerald-600 dark:text-emerald-400">
                  {weekSubs.length} total actions
                </span>
              </div>

              <div className="flex items-end gap-2 pt-2">
                {weekDays.map((day) => (
                  <div key={day.label} className="flex-1 flex flex-col items-center gap-2">
                    <div
                      className={`w-full rounded-md transition-all ${
                        day.active
                          ? "bg-orange-500 h-11 shadow-xs"
                          : "bg-slate-100 dark:bg-white/5 h-11 border border-slate-200/60 dark:border-white/5"
                      }`}
                    />
                    <span className="text-[10px] font-mono text-slate-400 dark:text-zinc-500 font-medium">
                      {day.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
