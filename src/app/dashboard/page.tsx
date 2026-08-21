import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Flame, ChevronRight, Clock, TrendingUp, BookOpen } from "lucide-react";

const SKILL_FIELDS = [
  { key: "debuggingScore",     label: "Debugging",      color: "bg-amber-500" },
  { key: "frontendScore",      label: "Frontend",       color: "bg-blue-500" },
  { key: "backendScore",       label: "Backend",        color: "bg-purple-500" },
  { key: "securityScore",      label: "Security",       color: "bg-rose-500" },
  { key: "devopsScore",        label: "DevOps",         color: "bg-sky-500" },
  { key: "communicationScore", label: "Communication",  color: "bg-emerald-500" },
  { key: "architectureScore",  label: "Architecture",   color: "bg-indigo-500" },
] as const;

const TYPE_LABELS: Record<string, string> = {
  debug_fix:    "Debug & Fix",
  root_cause:   "Root Cause",
  code_review:  "Code Review",
  explain_code: "Explain Code",
  communication:"Communication",
  architecture: "Architecture",
  ai_collab:    "AI Collab",
};

const diffClass = (d: string) => {
  switch (d) {
    case "easy":   return "diff-easy";
    case "medium": return "diff-medium";
    case "hard":   return "diff-hard";
    case "expert": return "diff-expert";
    default:       return "diff-medium";
  }
};

export default async function Dashboard() {
  const session = await getServerSession(authOptions);
  if (!session?.user) redirect("/login");

  const dbUser = await prisma.user.findUnique({
    where: { email: session.user.email! },
    include: {
      submissions: {
        include: { challenge: true, evaluation: true },
        orderBy: { createdAt: "desc" },
        take: 5,
      },
    },
  });
  if (!dbUser) redirect("/login");

  // Daily challenge picker
  const challenges = await prisma.challenge.findMany();
  const today = new Date().toDateString();
  const dayIdx =
    Math.abs(today.split("").reduce((a, c) => a + c.charCodeAt(0), 0)) %
    (challenges.length || 1);
  const dailyChallenge = challenges[dayIdx];

  // Suggested challenges (different type from daily)
  const suggested = challenges
    .filter((c) => c.id !== dailyChallenge?.id)
    .slice(0, 3);

  // Compute max score for relative skill bars
  const scores = SKILL_FIELDS.map((f) => (dbUser as any)[f.key] as number);
  const maxScore = Math.max(...scores, 1);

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
    return { label: d.toLocaleDateString("en", { weekday: "short" }), active: activeDaySet.has(d.toDateString()) };
  });

  const totalSessions = dbUser.submissions.length;
  const totalPassed = dbUser.submissions.filter((s) => s.status === "passed").length;

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* ── HEADER ── */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <p className="cat-tag mb-1">DAILY PRACTICE</p>
          <h1 className="font-display text-3xl font-medium tracking-tight">
            Welcome back, <span className="text-amber-500">{dbUser.name}</span>
          </h1>
          <div className="flex items-center gap-3 mt-2">
            <span className="flex items-center gap-1.5 text-sm font-mono text-fg-muted">
              <Flame size={14} className="text-orange-500" />
              {dbUser.streakCurrent} day streak
            </span>
            {dbUser.streakCurrent === 0 && (
              <span className="text-xs font-mono text-fg-subtle">— start today to build your streak</span>
            )}
          </div>
        </div>
        <Link
          href="/challenges"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm btn-primary text-sm font-medium self-start"
        >
          <BookOpen size={14} /> Browse all challenges
        </Link>
      </div>

      {/* ── QUICK STATS ── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-px grid-gap mb-12">
        {[
          { label: "Sessions", value: totalSessions, sub: "total" },
          { label: "Passed", value: totalPassed, sub: "challenges" },
          { label: "Streak", value: `${dbUser.streakCurrent}d`, sub: `best ${dbUser.streakLongest}d` },
          { label: "This week", value: `${weekSubs.length}`, sub: "sessions" },
        ].map((stat) => (
          <div key={stat.label} className="surface p-5">
            <p className="cat-tag mb-2">{stat.label}</p>
            <p className="font-display text-3xl font-semibold tracking-tight">{stat.value}</p>
            <p className="text-xs text-fg-subtle font-mono mt-0.5">{stat.sub}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* ── LEFT COLUMN ── */}
        <div className="lg:col-span-2 space-y-8">

          {/* Today's challenge */}
          <div>
            <h2 className="font-display text-xl font-medium tracking-tight mb-4">Today&apos;s challenge</h2>
            {dailyChallenge ? (
              <div className="panel p-6 rounded-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <span className="cat-tag">{dailyChallenge.category}</span>
                  <span className={`px-2 py-0.5 rounded-sm text-[10px] uppercase font-mono font-bold ${diffClass(dailyChallenge.difficulty)}`}>
                    {dailyChallenge.difficulty}
                  </span>
                  <span className="px-2 py-0.5 rounded-sm text-[10px] font-mono bg-amber-500/10 text-amber-500 border border-amber-500/20">
                    {TYPE_LABELS[dailyChallenge.challengeType] ?? dailyChallenge.challengeType}
                  </span>
                  <span className="text-xs text-fg-subtle font-mono flex items-center gap-1 ml-auto">
                    <Clock size={12} /> {dailyChallenge.estimatedMinutes}m
                  </span>
                </div>
                <h3 className="font-display text-xl font-medium tracking-tight mb-3">
                  {dailyChallenge.title}
                </h3>
                <p className="text-fg-muted text-sm leading-relaxed mb-6 line-clamp-2">
                  {dailyChallenge.description}
                </p>
                <Link
                  href={`/challenges/${dailyChallenge.slug}`}
                  className="inline-flex items-center gap-1 px-4 py-2 rounded-sm btn-primary text-xs font-semibold"
                >
                  Start challenge <ChevronRight size={14} />
                </Link>
              </div>
            ) : (
              <div className="panel p-6 text-center text-fg-subtle font-mono text-sm">
                No challenges available yet.
              </div>
            )}
          </div>

          {/* Weekly activity */}
          <div>
            <h2 className="font-display text-xl font-medium tracking-tight mb-4">This week</h2>
            <div className="panel p-5 rounded-sm">
              <div className="flex items-end gap-2">
                {weekDays.map((day) => (
                  <div key={day.label} className="flex-1 flex flex-col items-center gap-1.5">
                    <div
                      className={`w-full rounded-sm transition-all ${
                        day.active ? "bg-amber-500 h-8" : "surface-2 h-8 border border-theme"
                      }`}
                    />
                    <span className="text-[10px] font-mono text-fg-subtle">{day.label}</span>
                  </div>
                ))}
              </div>
              <p className="text-xs text-fg-subtle font-mono mt-3">
                {activeDaySet.size}/7 days active this week
              </p>
            </div>
          </div>

          {/* Suggested */}
          <div>
            <h2 className="font-display text-xl font-medium tracking-tight mb-4">Try next</h2>
            <div className="space-y-3">
              {suggested.map((c) => (
                <Link
                  key={c.id}
                  href={`/challenges/${c.slug}`}
                  className="panel p-4 rounded-sm flex items-center justify-between hover:border-amber-500/50 transition-colors group"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`px-1.5 py-0.5 rounded-sm text-[9px] uppercase font-mono font-bold ${diffClass(c.difficulty)}`}>
                        {c.difficulty}
                      </span>
                      <span className="text-[10px] font-mono text-fg-subtle uppercase tracking-wider">
                        {TYPE_LABELS[c.challengeType] ?? c.challengeType}
                      </span>
                    </div>
                    <p className="font-display text-sm font-medium tracking-tight line-clamp-1 group-hover:text-amber-500 transition-colors">
                      {c.title}
                    </p>
                  </div>
                  <ChevronRight size={14} className="text-fg-subtle flex-shrink-0 ml-3" />
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* ── RIGHT COLUMN — Skills ── */}
        <div className="space-y-8">
          <div>
            <h2 className="font-display text-xl font-medium tracking-tight mb-4">Your skills</h2>
            <div className="panel p-5 rounded-sm space-y-4">
              {SKILL_FIELDS.map((field) => {
                const score = (dbUser as any)[field.key] as number;
                const pct = Math.min(100, Math.round((score / Math.max(maxScore, 500)) * 100));
                return (
                  <div key={field.key}>
                    <div className="flex justify-between text-xs font-mono mb-1.5">
                      <span className="text-fg-muted">{field.label}</span>
                      <span className="text-fg-subtle">{score} pts</span>
                    </div>
                    <div className="h-1.5 surface-2 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${field.color} rounded-full transition-all duration-500`}
                        style={{ width: `${Math.max(pct, score > 0 ? 4 : 0)}%` }}
                      />
                    </div>
                  </div>
                );
              })}
              {scores.every((s) => s === 0) && (
                <p className="text-xs text-fg-subtle font-mono text-center pt-2">
                  Complete challenges to build your skill profile.
                </p>
              )}
            </div>
          </div>

          {/* Recent activity */}
          <div>
            <h2 className="font-display text-xl font-medium tracking-tight mb-4">Recent activity</h2>
            <div className="space-y-2">
              {dbUser.submissions.length > 0 ? (
                dbUser.submissions.map((sub) => (
                  <div key={sub.id} className="panel p-3 rounded-sm">
                    <div className="flex justify-between items-start mb-1">
                      <span className="font-display text-xs font-medium tracking-tight line-clamp-1 pr-2">
                        {sub.challenge.title}
                      </span>
                      <span
                        className={`text-[9px] font-mono uppercase px-1.5 py-0.5 rounded-sm flex-shrink-0 ${
                          sub.status === "passed"
                            ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/25"
                            : "bg-zinc-500/10 text-zinc-400 border border-zinc-500/25"
                        }`}
                      >
                        {sub.status}
                      </span>
                    </div>
                    <p className="text-[10px] text-fg-subtle font-mono">
                      {new Date(sub.createdAt).toLocaleDateString()}
                      {sub.evaluation && sub.status === "passed" && (
                        <> · {sub.evaluation.totalScore} pts</>
                      )}
                    </p>
                  </div>
                ))
              ) : (
                <div className="panel p-5 text-center text-fg-subtle font-mono text-xs">
                  No submissions yet. Start with today&apos;s challenge!
                </div>
              )}
            </div>
          </div>

          {/* Encourage streak */}
          {dbUser.streakCurrent === 0 && (
            <div className="panel p-5 rounded-sm border-amber-500/20 bg-amber-500/5">
              <p className="text-xs font-mono text-amber-500 uppercase tracking-wider mb-2">Start your streak</p>
              <p className="text-sm text-fg-muted leading-relaxed">
                One challenge per day builds real engineering skills. Start today.
              </p>
              <Link href="/challenges" className="inline-flex items-center gap-1 mt-3 text-xs font-mono text-amber-500 hover:text-amber-400">
                <TrendingUp size={12} /> Pick a challenge →
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
