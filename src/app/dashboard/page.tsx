import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Terminal, Award, Flame, Brain, Cpu, Clock, ChevronRight } from "lucide-react";

export default async function Dashboard() {
  const session = await getServerSession(authOptions);

  if (!session || !session.user) {
    redirect("/login");
  }

  // Fetch full user stats
  const dbUser = await prisma.user.findUnique({
    where: { email: session.user.email! },
    include: {
      submissions: {
        include: { challenge: true },
        orderBy: { createdAt: "desc" },
        take: 5,
      },
    },
  });

  if (!dbUser) {
    redirect("/login");
  }

  // Fetch a daily challenge (deterministic by day or just the first medium one)
  const today = new Date().toDateString();
  const challenges = await prisma.challenge.findMany();
  // Simple deterministic picker using the day hash
  const dayIndex = Math.abs(today.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0)) % (challenges.length || 1);
  const dailyChallenge = challenges[dayIndex];

  // Helper for difficulty class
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
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <p className="cat-tag mb-1">CONSTRUCT SYSTEM</p>
          <h1 className="font-display text-3xl font-medium tracking-tight">
            Welcome back, <span className="text-amber-500">{dbUser.name}</span>
          </h1>
          <p className="text-zinc-500 text-sm font-mono mt-1">
            UID: {dbUser.id.substring(0, 8)} · STREAK: {dbUser.streakCurrent} days
          </p>
        </div>
        <Link
          href="/challenges"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm btn-primary text-sm font-medium self-start"
        >
          <Terminal size={14} /> Open terminal
        </Link>
      </div>

      {/* STATS TELEMETRY */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.06] mb-12">
        <div className="bg-black p-6 tracing-beam">
          <div className="flex justify-between items-start mb-4">
            <span className="cat-tag">ENGINEERING SCORE</span>
            <Cpu size={16} className="text-amber-500" />
          </div>
          <p className="font-display text-4xl font-semibold tracking-tight">{dbUser.engineeringScore}</p>
          <p className="text-xs text-zinc-500 font-mono mt-1">Normalized telemetry</p>
        </div>

        <div className="bg-black p-6 tracing-beam">
          <div className="flex justify-between items-start mb-4">
            <span className="cat-tag">DEBUGGING CAP</span>
            <Brain size={16} className="text-emerald-500" />
          </div>
          <p className="font-display text-4xl font-semibold tracking-tight">{dbUser.debuggingScore}%</p>
          <p className="text-xs text-zinc-500 font-mono mt-1">Manual patch rate</p>
        </div>

        <div className="bg-black p-6 tracing-beam">
          <div className="flex justify-between items-start mb-4">
            <span className="cat-tag">AI DEPENDENCY</span>
            <Award size={16} className="text-rose-500" />
          </div>
          <p className="font-display text-4xl font-semibold tracking-tight">{dbUser.aiDependencyScore}%</p>
          <p className="text-xs text-zinc-500 font-mono mt-1">Lower is more autonomous</p>
        </div>

        <div className="bg-black p-6 tracing-beam">
          <div className="flex justify-between items-start mb-4">
            <span className="cat-tag">STREAK CURRENT</span>
            <Flame size={16} className="text-orange-500" />
          </div>
          <p className="font-display text-4xl font-semibold tracking-tight">{dbUser.streakCurrent}d</p>
          <p className="text-xs text-zinc-500 font-mono mt-1">Longest: {dbUser.streakLongest}d</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* DAILY CHALLENGE */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="font-display text-xl font-medium tracking-tight mb-4">Daily pick</h2>
          {dailyChallenge ? (
            <div className="panel p-6 rounded-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />
              <div className="flex items-center gap-3 mb-4">
                <span className="cat-tag">{dailyChallenge.category}</span>
                <span className={`px-2 py-0.5 rounded-sm text-[10px] uppercase font-mono font-bold ${diffClass(dailyChallenge.difficulty)}`}>
                  {dailyChallenge.difficulty}
                </span>
                <span className="text-xs text-zinc-500 font-mono flex items-center gap-1">
                  <Clock size={12} /> {dailyChallenge.estimatedMinutes}m
                </span>
              </div>
              <h3 className="font-display text-xl font-medium tracking-tight mb-3">
                {dailyChallenge.title}
              </h3>
              <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                {dailyChallenge.description.substring(0, 180)}...
              </p>
              <Link
                href={`/challenges/${dailyChallenge.slug}`}
                className="inline-flex items-center gap-1 px-4 py-2 rounded-sm btn-primary text-xs font-semibold"
              >
                Inspect challenge <ChevronRight size={14} />
              </Link>
            </div>
          ) : (
            <div className="panel p-6 text-center text-zinc-500 font-mono text-sm">
              No challenges available yet.
            </div>
          )}
        </div>

        {/* RECENT SUBMISSIONS */}
        <div>
          <h2 className="font-display text-xl font-medium tracking-tight mb-4">Recent submissions</h2>
          <div className="space-y-3">
            {dbUser.submissions && dbUser.submissions.length > 0 ? (
              dbUser.submissions.map((sub) => (
                <div key={sub.id} className="panel p-4 rounded-sm hover:border-white/10 transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-display text-sm font-medium tracking-tight line-clamp-1">
                      {sub.challenge.title}
                    </span>
                    <span className={`text-[10px] font-mono uppercase px-1.5 py-0.5 rounded-sm ${
                      sub.status === "passed" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/25" : "bg-zinc-500/10 text-zinc-400 border border-zinc-500/25"
                    }`}>
                      {sub.status}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-500 font-mono">
                    {new Date(sub.createdAt).toLocaleDateString()} · score: {sub.status === "passed" ? "100" : "0"}
                  </p>
                </div>
              ))
            ) : (
              <div className="panel p-6 text-center text-zinc-500 font-mono text-sm">
                No submissions yet.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
