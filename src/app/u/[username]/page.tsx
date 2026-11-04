import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { Flame, Brain, Cpu, ShieldCheck, Award, Copy, ExternalLink } from "lucide-react";
import CopyBadgeButton from "@/components/CopyBadgeButton";

export default async function UserProfile({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;
  const decodedUsername = decodeURIComponent(username);

  const user = await prisma.user.findFirst({
    where: {
      OR: [{ username: decodedUsername }, { name: decodedUsername }],
    },
    include: {
      submissions: {
        include: { challenge: true },
        orderBy: { createdAt: "desc" },
        take: 10,
      },
    },
  });

  if (!user) notFound();

  const solved = user.submissions.filter((s) => s.status === "passed").length;
  const total  = user.submissions.length;
  const passRate = total > 0 ? Math.round((solved / total) * 100) : 0;

  const profileUrl = `${process.env.NEXT_PUBLIC_BASE_URL || "https://code.gessions.com"}/u/${user.username}`;
  const badgeMarkdown = `[![Code.Gessions](https://img.shields.io/badge/Code.Gessions-${encodeURIComponent(user.name)}_${user.rankTotalPoints}_pts-F59E0B?style=flat&logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZmlsbD0iIzAwMCIgZD0iTTEyIDJMMiAxOWgyMEwxMiAyeiIvPjwvc3ZnPg==)](${profileUrl})`;

  return (
    <div className="max-w-4xl mx-auto px-6 py-16">

      {/* ── Profile header ── */}
      <div className="panel p-8 rounded-sm mb-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-40 h-40 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 mb-5">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2 py-0.5 mb-3 bg-amber-500/10 border border-amber-500/25 rounded-sm">
              <ShieldCheck size={12} className="text-amber-500" />
              <span className="font-mono text-[10px] uppercase text-amber-500 font-bold">
                Verified AI-Native Developer
              </span>
            </div>
            <h1 className="font-display text-3xl font-medium tracking-tight">{user.name}</h1>
            <p className="text-fg-subtle font-mono text-xs mt-1">@{user.username}</p>
          </div>

          {/* Avatar initials */}
          <div className="w-14 h-14 flex-shrink-0 flex items-center justify-center surface-2 border border-theme rounded-sm font-display text-xl font-bold text-amber-500">
            {user.name.substring(0, 2).toUpperCase()}
          </div>
        </div>

        {user.bio ? (
          <p className="text-fg-muted text-sm leading-relaxed">{user.bio}</p>
        ) : (
          <p className="text-fg-subtle text-xs font-mono italic">No bio provided.</p>
        )}
      </div>

      {/* ── Shareable badge / embed ── */}
      <div className="panel p-5 rounded-sm mb-10 space-y-4">
        <div className="flex items-center gap-2">
          <ExternalLink size={14} className="text-amber-500" />
          <h2 className="font-display font-medium tracking-tight text-sm">Share your profile</h2>
        </div>

        <p className="text-xs text-fg-subtle font-mono">
          Drop this badge in your GitHub README so recruiters see your verified score at a glance.
        </p>

        {/* Badge preview */}
        <div className="surface-2 border border-theme rounded-sm px-4 py-3 flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://img.shields.io/badge/Proofstack-${encodeURIComponent(user.rankTotalPoints + " pts · " + solved + " solved")}-F59E0B?style=flat-square&labelColor=1e1e1e`}
            alt="Proofstack badge"
            height={20}
          />
          <span className="text-xs text-fg-subtle font-mono ml-auto">{user.rankTotalPoints} pts · {solved} solved</span>
        </div>

        {/* Copy buttons */}
        <div className="grid sm:grid-cols-2 gap-3">
          <div>
            <p className="cat-tag mb-1.5">Profile URL</p>
            <CopyBadgeButton label="Copy URL" value={profileUrl} />
          </div>
          <div>
            <p className="cat-tag mb-1.5">GitHub README Badge (Markdown)</p>
            <CopyBadgeButton label="Copy Badge Markdown" value={badgeMarkdown} />
          </div>
        </div>
      </div>

      {/* ── Skill telemetry ── */}
      <h2 className="font-display text-xl font-medium tracking-tight mb-4">Skill telemetry profile</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px grid-gap mb-12">
        <div className="surface p-6 tracing-beam">
          <div className="flex justify-between items-start mb-4">
            <span className="cat-tag">Engineering Score</span>
            <Cpu size={16} className="text-amber-500" />
          </div>
          <p className="font-display text-3xl font-semibold tracking-tight">{user.rankTotalPoints}</p>
          <p className="text-xs text-fg-subtle font-mono mt-1">Total pts accrued</p>
        </div>

        <div className="surface p-6 tracing-beam">
          <div className="flex justify-between items-start mb-4">
            <span className="cat-tag">Debugging Cap</span>
            <Brain size={16} className="text-emerald-500" />
          </div>
          <p className="font-display text-3xl font-semibold tracking-tight">{user.debuggingScore}%</p>
          <p className="text-xs text-fg-subtle font-mono mt-1">Manual patch rate</p>
        </div>

        <div className="surface p-6 tracing-beam">
          <div className="flex justify-between items-start mb-4">
            <span className="cat-tag">Challenges Solved</span>
            <Award size={16} className="text-emerald-500" />
          </div>
          <p className="font-display text-3xl font-semibold tracking-tight">{solved}</p>
          <p className="text-xs text-fg-subtle font-mono mt-1">Pass rate {passRate}%</p>
        </div>

        <div className="surface p-6 tracing-beam">
          <div className="flex justify-between items-start mb-4">
            <span className="cat-tag">Active Streak</span>
            <Flame size={16} className="text-orange-500" />
          </div>
          <p className="font-display text-3xl font-semibold tracking-tight">{user.streakCurrent}d</p>
          <p className="text-xs text-fg-subtle font-mono mt-1">Longest: {user.streakLongest}d</p>
        </div>
      </div>

      {/* ── Verified patch history ── */}
      <h2 className="font-display text-xl font-medium tracking-tight mb-4">Verified incident patch logs</h2>
      <div className="space-y-3">
        {user.submissions && user.submissions.length > 0 ? (
          user.submissions.map((s) => (
            <div key={s.id} className="panel p-4 rounded-sm hover:border-theme transition-colors">
              <div className="flex justify-between items-start mb-2">
                <span className="font-display text-sm font-medium tracking-tight">
                  {s.challenge.title}
                </span>
                <span className={`text-[9px] font-mono uppercase px-1.5 py-0.5 rounded-sm ${
                  s.status === "passed"
                    ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/25"
                    : "bg-zinc-500/10 text-fg-muted border border-theme"
                }`}>
                  {s.status}
                </span>
              </div>
              <p className="text-xs text-fg-subtle font-mono">
                {s.challenge.category} · {new Date(s.createdAt).toLocaleDateString()}
              </p>
            </div>
          ))
        ) : (
          <div className="panel p-6 text-center text-fg-subtle font-mono text-sm">
            No incident patches logged yet.
          </div>
        )}
      </div>
    </div>
  );
}
