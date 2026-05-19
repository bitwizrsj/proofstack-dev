import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { Trophy, Award, Flame, Cpu, Brain } from "lucide-react";

export default async function Leaderboard() {
  const session = await getServerSession(authOptions);

  if (!session || !session.user) {
    redirect("/login");
  }

  // Fetch all users sorted by Engineering Score (Total points)
  const users = await prisma.user.findMany({
    orderBy: { engineeringScore: "desc" },
  });

  const getRankBadge = (rank: number) => {
    switch (rank) {
      case 1: return <Trophy size={16} className="text-amber-400" />;
      case 2: return <Trophy size={16} className="text-zinc-400" />;
      case 3: return <Trophy size={16} className="text-amber-700" />;
      default: return <span className="text-xs text-zinc-500 font-mono">#{rank}</span>;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* HEADER */}
      <div className="mb-10">
        <p className="cat-tag mb-1">REPUTATION SYSTEM</p>
        <h1 className="font-display text-3xl font-medium tracking-tight">Global sector rankings</h1>
        <p className="text-zinc-500 text-sm mt-1">Verified AI-Native engineering scores. Rankings refresh on active sandbox evaluations.</p>
      </div>

      {/* LEADERBOARD TABLE */}
      <div className="panel rounded-sm overflow-hidden border border-white/[0.08]">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/[0.08] bg-white/[0.02]">
              <th className="p-4 cat-tag text-zinc-500 w-16 text-center">Rank</th>
              <th className="p-4 cat-tag text-zinc-500">Engineer</th>
              <th className="p-4 cat-tag text-zinc-500 text-right"><Cpu size={14} className="inline mr-1" /> Score</th>
              <th className="p-4 cat-tag text-zinc-500 text-right"><Brain size={14} className="inline mr-1" /> Debugging</th>
              <th className="p-4 cat-tag text-zinc-500 text-right"><Award size={14} className="inline mr-1" /> AI Dep</th>
              <th className="p-4 cat-tag text-zinc-500 text-right"><Flame size={14} className="inline mr-1" /> Streak</th>
            </tr>
          </thead>
          <tbody>
            {users.length > 0 ? (
              users.map((u, i) => {
                const rank = i + 1;
                const isCurrentUser = u.email === session.user.email;
                return (
                  <tr
                    key={u.id}
                    className={`border-b border-white/[0.04] last:border-0 hover:bg-white/[0.02] transition-colors ${
                      isCurrentUser ? "bg-amber-500/[0.03]" : ""
                    }`}
                  >
                    <td className="p-4 text-center">{getRankBadge(rank)}</td>
                    <td className="p-4 font-display font-medium text-sm">
                      <div className="flex items-center gap-2">
                        <span>{u.name}</span>
                        {isCurrentUser && (
                          <span className="text-[10px] font-mono text-amber-500 bg-amber-500/10 border border-amber-500/20 px-1.5 py-0.5 rounded-sm">
                            YOU
                          </span>
                        )}
                      </div>
                      <p className="text-[10px] text-zinc-500 font-mono mt-0.5">@{u.username}</p>
                    </td>
                    <td className="p-4 text-right font-mono font-semibold text-sm text-white">
                      {u.engineeringScore} pts
                    </td>
                    <td className="p-4 text-right font-mono text-xs text-emerald-400">
                      {u.debuggingScore}%
                    </td>
                    <td className="p-4 text-right font-mono text-xs text-rose-400">
                      {u.aiDependencyScore}%
                    </td>
                    <td className="p-4 text-right font-mono text-xs text-orange-400">
                      {u.streakCurrent} days
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={6} className="p-8 text-center text-zinc-500 font-mono text-xs">
                  No active engineers ranked.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
