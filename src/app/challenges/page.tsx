import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Terminal, Clock, ShieldCheck, Cpu, Database, Layout } from "lucide-react";

export default async function Challenges({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | undefined }>;
}) {
  const session = await getServerSession(authOptions);

  if (!session || !session.user) {
    redirect("/login");
  }

  const { category } = await searchParams;

  // Query database for challenges
  const where: any = {};
  if (category && category !== "all") {
    where.category = category;
  }
  const challenges = await prisma.challenge.findMany({
    where,
    orderBy: { createdAt: "desc" },
  });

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

  // Icon mapper
  const getCatIcon = (cat: string) => {
    switch (cat) {
      case "frontend": return <Layout size={16} className="text-blue-400" />;
      case "backend": return <Database size={16} className="text-purple-400" />;
      case "ai_ml": return <Cpu size={16} className="text-pink-400" />;
      case "cybersecurity": return <ShieldCheck size={16} className="text-emerald-400" />;
      default: return <Terminal size={16} className="text-amber-400" />;
    }
  };

  const categories = [
    { id: "all", label: "All Sectors" },
    { id: "frontend", label: "Frontend" },
    { id: "backend", label: "Backend" },
    { id: "ai_ml", label: "AI / ML" },
    { id: "devops", label: "DevOps" },
    { id: "cybersecurity", label: "Cybersecurity" },
    { id: "production_incident", label: "Incidents" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* HEADER */}
      <div className="mb-10">
        <p className="cat-tag mb-1">TELEMETRY INTAKE</p>
        <h1 className="font-display text-3xl font-medium tracking-tight">Active incident queue</h1>
        <p className="text-zinc-500 text-sm mt-1">Select an active problem simulation to prove your manual coding/debugging capabilities.</p>
      </div>

      {/* FILTER TABS */}
      <div className="flex flex-wrap items-center gap-1.5 border-b border-white/[0.08] pb-4 mb-8">
        {categories.map((c) => {
          const isActive = category === c.id || (!category && c.id === "all");
          return (
            <Link
              key={c.id}
              href={`/challenges${c.id === "all" ? "" : `?category=${c.id}`}`}
              className={`px-3 py-1.5 text-xs font-mono rounded-sm transition-colors ${
                isActive ? "text-amber-500 bg-amber-500/10 border border-amber-500/25" : "text-zinc-400 hover:text-white hover:bg-white/5 border border-transparent"
              }`}
            >
              {c.label}
            </Link>
          );
        })}
      </div>

      {/* CHALLENGE LIST */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/[0.06]">
        {challenges.length > 0 ? (
          challenges.map((c) => (
            <div key={c.id} className="bg-black p-6 flex flex-col justify-between panel border-0 group relative overflow-hidden">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1.5">
                    {getCatIcon(c.category)}
                    <span className="cat-tag">{c.category}</span>
                  </div>
                  <span className={`px-2 py-0.5 rounded-sm text-[9px] uppercase font-mono font-bold ${diffClass(c.difficulty)}`}>
                    {c.difficulty}
                  </span>
                </div>
                <h2 className="font-display text-lg font-medium tracking-tight mb-2 group-hover:text-amber-500 transition-colors">
                  {c.title}
                </h2>
                <p className="text-zinc-400 text-xs leading-relaxed mb-6 line-clamp-3">
                  {c.description}
                </p>
              </div>

              <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/[0.06]">
                <div className="flex items-center gap-3 text-xs text-zinc-500 font-mono">
                  <span className="flex items-center gap-1"><Clock size={12} /> {c.estimatedMinutes}m</span>
                  <span>·</span>
                  <span>{c.points} pts</span>
                </div>
                <Link
                  href={`/challenges/${c.slug}`}
                  className="px-3 py-1.5 rounded-sm btn-ghost text-xs font-mono hover:border-amber-500 hover:text-amber-500 transition-all"
                >
                  ./run
                </Link>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-16 text-center text-zinc-500 font-mono text-sm">
            No incidents reported in this sector.
          </div>
        )}
      </div>
    </div>
  );
}
