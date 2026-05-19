import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { Terminal, Award, Flame, Brain, Cpu, ShieldCheck } from "lucide-react";

export default async function UserProfile({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;

  // Find user by username
  // The username in url can be decoded, let's decode it
  const decodedUsername = decodeURIComponent(username);
  const user = await prisma.user.findFirst({
    where: {
      OR: [
        { username: decodedUsername },
        { name: decodedUsername },
      ],
    },
    include: {
      submissions: {
        include: { challenge: true },
        orderBy: { createdAt: "desc" },
        take: 10,
      },
    },
  });

  if (!user) {
    notFound();
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      {/* PROFILE INFO */}
      <div className="panel p-8 rounded-sm mb-10 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2 py-0.5 mb-3 bg-amber-500/10 border border-amber-500/25 rounded-sm">
              <ShieldCheck size={12} className="text-amber-500" />
              <span className="font-mono text-[10px] uppercase text-amber-500 font-bold">
                VERIFIED AI-NATIVE DEVELOPER
              </span>
            </div>
            <h1 className="font-display text-3xl font-medium tracking-tight">{user.name}</h1>
            <p className="text-zinc-500 font-mono text-xs mt-1">@{user.username}</p>
          </div>

          <div className="flex items-center gap-2">
            <div className="w-12 h-12 flex items-center justify-center bg-white/5 border border-white/10 rounded-sm font-display text-lg font-bold">
              {user.name.substring(0, 2).toUpperCase()}
            </div>
          </div>
        </div>

        {user.bio ? (
          <p className="text-zinc-400 text-sm leading-relaxed">{user.bio}</p>
        ) : (
          <p className="text-zinc-500 text-xs font-mono italic">No telemetry bio provided.</p>
        )}
      </div>

      {/* CORE SKILL TELEMETRY CARD */}
      <h2 className="font-display text-xl font-medium tracking-tight mb-4">Skill telemetry profile</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.06] mb-12">
        <div className="bg-black p-6 tracing-beam">
          <div className="flex justify-between items-start mb-4">
            <span className="cat-tag">ENGINEERING SCORE</span>
            <Cpu size={16} className="text-amber-500" />
          </div>
          <p className="font-display text-3xl font-semibold tracking-tight">{user.engineeringScore}</p>
          <p className="text-xs text-zinc-500 font-mono mt-1">Total points accrued</p>
        </div>

        <div className="bg-black p-6 tracing-beam">
          <div className="flex justify-between items-start mb-4">
            <span className="cat-tag">DEBUGGING CAP</span>
            <Brain size={16} className="text-emerald-500" />
          </div>
          <p className="font-display text-3xl font-semibold tracking-tight">{user.debuggingScore}%</p>
          <p className="text-xs text-zinc-500 font-mono mt-1">Manual patch rate</p>
        </div>

        <div className="bg-black p-6 tracing-beam">
          <div className="flex justify-between items-start mb-4">
            <span className="cat-tag">AI DEPENDENCY</span>
            <Award size={16} className="text-rose-500" />
          </div>
          <p className="font-display text-3xl font-semibold tracking-tight">{user.aiDependencyScore}%</p>
          <p className="text-xs text-zinc-500 font-mono mt-1">Autonomy rating</p>
        </div>

        <div className="bg-black p-6 tracing-beam">
          <div className="flex justify-between items-start mb-4">
            <span className="cat-tag">ACTIVE STREAK</span>
            <Flame size={16} className="text-orange-500" />
          </div>
          <p className="font-display text-3xl font-semibold tracking-tight">{user.streakCurrent}d</p>
          <p className="text-xs text-zinc-500 font-mono mt-1">Longest: {user.streakLongest}d</p>
        </div>
      </div>

      {/* VERIFIED PAT HISTORY */}
      <h2 className="font-display text-xl font-medium tracking-tight mb-4">Verified incident patch logs</h2>
      <div className="space-y-3">
        {user.submissions && user.submissions.length > 0 ? (
          user.submissions.map((s) => (
            <div key={s.id} className="panel p-4 rounded-sm hover:border-white/10 transition-colors">
              <div className="flex justify-between items-start mb-2">
                <span className="font-display text-sm font-medium tracking-tight">
                  {s.challenge.title}
                </span>
                <span className={`text-[9px] font-mono uppercase px-1.5 py-0.5 rounded-sm ${
                  s.status === "passed" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/25" : "bg-zinc-500/10 text-zinc-400 border border-zinc-500/25"
                }`}>
                  {s.status}
                </span>
              </div>
              <p className="text-xs text-zinc-500 font-mono">
                Category: {s.challenge.category} · {new Date(s.createdAt).toLocaleDateString()}
              </p>
            </div>
          ))
        ) : (
          <div className="panel p-6 text-center text-zinc-500 font-mono text-sm">
            No incident patches logged.
          </div>
        )}
      </div>
    </div>
  );
}
