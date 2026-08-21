import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { redirect } from "next/navigation";
import {
  Bug, Search, FileCode, MessageSquare, Zap, TrendingUp,
  Clock, ShieldCheck, Database, Layout, Terminal, BookOpen,
} from "lucide-react";

const TYPE_META: Record<string, { label: string; color: string; bg: string }> = {
  debug_fix:    { label: "Debug & Fix",   color: "text-rose-400",    bg: "bg-rose-500/10 border-rose-500/20" },
  root_cause:   { label: "Root Cause",    color: "text-amber-400",   bg: "bg-amber-500/10 border-amber-500/20" },
  code_review:  { label: "Code Review",   color: "text-blue-400",    bg: "bg-blue-500/10 border-blue-500/20" },
  explain_code: { label: "Explain Code",  color: "text-sky-400",     bg: "bg-sky-500/10 border-sky-500/20" },
  communication:{ label: "Communication", color: "text-emerald-400", bg: "bg-emerald-500/10 border-emerald-500/20" },
  architecture: { label: "Architecture",  color: "text-indigo-400",  bg: "bg-indigo-500/10 border-indigo-500/20" },
  ai_collab:    { label: "AI Collab",     color: "text-purple-400",  bg: "bg-purple-500/10 border-purple-500/20" },
};

const CATEGORY_FILTERS = [
  { id: "all",                label: "All" },
  { id: "frontend",           label: "Frontend" },
  { id: "backend",            label: "Backend" },
  { id: "ai_ml",              label: "AI / ML" },
  { id: "devops",             label: "DevOps" },
  { id: "cybersecurity",      label: "Security" },
  { id: "production_incident",label: "Incidents" },
];

const TYPE_FILTERS = [
  { id: "all",         label: "All types" },
  { id: "debug_fix",   label: "Debug & Fix" },
  { id: "root_cause",  label: "Root Cause" },
  { id: "code_review", label: "Code Review" },
  { id: "explain_code",label: "Explain Code" },
  { id: "communication",label: "Communication" },
];

const diffClass = (d: string) => {
  switch (d) {
    case "easy":   return "diff-easy";
    case "medium": return "diff-medium";
    case "hard":   return "diff-hard";
    case "expert": return "diff-expert";
    default:       return "diff-medium";
  }
};

function getCatIcon(cat: string) {
  switch (cat) {
    case "frontend":    return <Layout size={15} className="text-blue-400" />;
    case "backend":     return <Database size={15} className="text-purple-400" />;
    case "ai_ml":       return <Zap size={15} className="text-pink-400" />;
    case "cybersecurity": return <ShieldCheck size={15} className="text-emerald-400" />;
    case "devops":      return <Terminal size={15} className="text-sky-400" />;
    default:            return <Bug size={15} className="text-amber-400" />;
  }
}

export default async function Challenges({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | undefined }>;
}) {
  const session = await getServerSession(authOptions);
  if (!session?.user) redirect("/login");

  const { category, type } = await searchParams;

  const where: any = {};
  if (category && category !== "all") where.category = category;
  if (type && type !== "all") where.challengeType = type;

  const challenges = await prisma.challenge.findMany({
    where,
    orderBy: { createdAt: "desc" },
  });

  const activeCategory = category || "all";
  const activeType = type || "all";

  function filterHref(c?: string, t?: string) {
    const params = new URLSearchParams();
    if (c && c !== "all") params.set("category", c);
    if (t && t !== "all") params.set("type", t);
    const qs = params.toString();
    return `/challenges${qs ? `?${qs}` : ""}`;
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* HEADER */}
      <div className="mb-10">
        <p className="cat-tag mb-1">ENGINEERING PRACTICE</p>
        <h1 className="font-display text-3xl font-medium tracking-tight">Challenges</h1>
        <p className="text-fg-subtle text-sm mt-1">
          Real scenarios across debugging, code review, incident analysis, and more.
        </p>
      </div>

      {/* FILTER — Category */}
      <div className="mb-3">
        <p className="text-[10px] font-mono text-fg-subtle uppercase tracking-widest mb-2">Category</p>
        <div className="flex flex-wrap items-center gap-1.5">
          {CATEGORY_FILTERS.map((c) => {
            const isActive = activeCategory === c.id;
            return (
              <Link
                key={c.id}
                href={filterHref(c.id, activeType)}
                className={`px-3 py-1.5 text-xs font-mono rounded-sm transition-colors ${
                  isActive
                    ? "text-amber-500 bg-amber-500/10 border border-amber-500/25"
                    : "text-fg-subtle hover:text-fg hover:bg-white/5 border border-transparent"
                }`}
              >
                {c.label}
              </Link>
            );
          })}
        </div>
      </div>

      {/* FILTER — Type */}
      <div className="border-b border-theme-subtle pb-5 mb-8">
        <p className="text-[10px] font-mono text-fg-subtle uppercase tracking-widest mb-2">Challenge type</p>
        <div className="flex flex-wrap items-center gap-1.5">
          {TYPE_FILTERS.map((t) => {
            const isActive = activeType === t.id;
            return (
              <Link
                key={t.id}
                href={filterHref(activeCategory, t.id)}
                className={`px-3 py-1.5 text-xs font-mono rounded-sm transition-colors ${
                  isActive
                    ? "text-amber-500 bg-amber-500/10 border border-amber-500/25"
                    : "text-fg-subtle hover:text-fg hover:bg-white/5 border border-transparent"
                }`}
              >
                {t.label}
              </Link>
            );
          })}
        </div>
      </div>

      {/* CHALLENGE GRID */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px grid-gap">
        {challenges.length > 0 ? (
          challenges.map((c) => {
            const typeMeta = TYPE_META[c.challengeType] ?? TYPE_META["debug_fix"];
            let skillTags: string[] = [];
            try { skillTags = JSON.parse(c.skillTags || "[]"); } catch {}

            return (
              <div
                key={c.id}
                className="surface p-6 flex flex-col justify-between panel border-0 group relative overflow-hidden"
              >
                {/* Type badge top-right */}
                <div className="absolute top-3 right-3">
                  <span className={`px-2 py-0.5 rounded-sm text-[9px] font-mono uppercase border ${typeMeta.bg} ${typeMeta.color}`}>
                    {typeMeta.label}
                  </span>
                </div>

                <div className="pr-20">
                  <div className="flex items-center gap-1.5 mb-4">
                    {getCatIcon(c.category)}
                    <span className="cat-tag">{c.category}</span>
                  </div>
                  <h2 className="font-display text-lg font-medium tracking-tight mb-2 group-hover:text-amber-500 transition-colors">
                    {c.title}
                  </h2>
                  <p className="text-fg-muted text-xs leading-relaxed mb-5 line-clamp-2">
                    {c.description}
                  </p>

                  {/* Skill tags */}
                  {skillTags.length > 0 && (
                    <div className="flex flex-wrap gap-1 mb-4">
                      {skillTags.map((tag) => (
                        <span
                          key={tag}
                          className="px-1.5 py-0.5 text-[9px] font-mono uppercase surface-2 border border-theme text-fg-subtle rounded-sm"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between mt-auto pt-4 border-t border-theme-subtle">
                  <div className="flex items-center gap-3 text-xs text-fg-subtle font-mono">
                    <span className={`px-1.5 py-0.5 rounded-sm text-[9px] font-mono font-bold ${diffClass(c.difficulty)}`}>
                      {c.difficulty}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={11} /> {c.estimatedMinutes}m
                    </span>
                  </div>
                  <Link
                    href={`/challenges/${c.slug}`}
                    className="px-3 py-1.5 rounded-sm btn-ghost text-xs font-mono hover:border-amber-500 hover:text-amber-500 transition-all"
                  >
                    Start →
                  </Link>
                </div>
              </div>
            );
          })
        ) : (
          <div className="col-span-full py-16 text-center text-fg-subtle font-mono text-sm">
            <BookOpen size={32} className="mx-auto mb-3 opacity-30" />
            No challenges found for these filters.
          </div>
        )}
      </div>
    </div>
  );
}
