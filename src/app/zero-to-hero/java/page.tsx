import Link from "next/link";
import { ArrowLeft, Play, Lock, CheckCircle2, BookOpen, Code, ChevronDown } from "lucide-react";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";
import { ALL_JAVA_QUESTIONS, ZERO_TO_HERO_CATEGORIES } from "@/data/zeroToHeroJava";

export const metadata = {
  title: "Zero to Hero Practice Tracks | Proofstack",
  description: "Master Java and core programming step-by-step from zero to hero.",
};

export default async function ZeroToHeroPage() {
  const session = await getServerSession(authOptions);
  const passedSlugs = new Set<string>();

  const validSlugs = new Set(ALL_JAVA_QUESTIONS.map(q => q.slug));

  if (session?.user?.email) {
    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
      include: {
        evaluations: {
          where: { passed: true },
          include: { challenge: true }
        }
      }
    });
    if (user) {
      user.evaluations.forEach(ev => {
        if (ev.challenge?.slug && validSlugs.has(ev.challenge.slug)) {
          passedSlugs.add(ev.challenge.slug);
        }
      });
    }
  }

  const totalActive = ALL_JAVA_QUESTIONS.filter(q => q.active).length;
  const passedCount = passedSlugs.size;
  const progressPercent = totalActive > 0 ? (passedCount / totalActive) * 100 : 0;

  return (
    <div className="min-h-screen bg-[#1e1e1e] text-[#e3e3e3] pb-24">
      {/* HEADER */}
      <section className="border-b border-[#333333] bg-[#252526] py-12">
        <div className="max-w-7xl mx-auto px-6">
          <Link
            href="/zero-to-hero"
            className="inline-flex items-center gap-2 text-xs font-mono text-[#a1a1aa] hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft size={14} /> Back to Tracks
          </Link>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 mb-3 rounded border border-amber-500/30 bg-amber-500/10 text-amber-400 font-mono text-xs uppercase tracking-wider">
                <span>☕ Java Track</span>
                <span>•</span>
                <span className="font-bold">150 Questions Total</span>
              </div>
              <h1 className="font-display text-3xl lg:text-4xl font-semibold tracking-tight text-white">
                Java <span className="text-amber-500">Zero to Hero</span> Practice Roadmap
              </h1>
              <p className="mt-2 text-sm text-[#a1a1aa] max-w-2xl leading-relaxed">
                A structured practice roadmap. Solve foundational logic, array algorithms, data structures, recursion, dynamic programming, and system design problems.
              </p>
            </div>

            <div className="surface p-4 border border-[#424242] rounded font-mono text-[#a1a1aa] text-xs space-y-2 min-w-[240px]">
              <div className="flex justify-between">
                <span>Your Progress:</span>
                <span className="text-amber-400 font-bold">{passedCount} / {totalActive} Solved</span>
              </div>
              <div className="w-full bg-[#1e1e1e] h-2 rounded-full overflow-hidden border border-[#424242]">
                <div className="bg-amber-500 h-full transition-all duration-500" style={{ width: `${progressPercent}%` }} />
              </div>
              <p className="text-[10px] text-[#a1a1aa]">
                {passedCount === totalActive 
                  ? "Incredible! You've mastered all current challenges." 
                  : "Keep going! Master these to reach hero status."}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TRACK SYLLABUS GRID */}
      <main className="max-w-7xl mx-auto px-6 pt-12 space-y-12">
        {ZERO_TO_HERO_CATEGORIES.map((cat) => {
          const categoryQuestions = ALL_JAVA_QUESTIONS.filter(
            (q) => q.categoryIndex === cat.id
          );
          const activeCount = categoryQuestions.filter((q) => q.active).length;

          return (
            <div
              key={cat.id}
              className="surface border border-[#333333] rounded-lg overflow-hidden"
            >
              {/* Category Header */}
              <div className="bg-[#13131a] px-6 py-4 border-b border-[#333333] flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded bg-amber-500/10 border border-amber-500/30 flex items-center justify-center font-mono font-bold text-xs text-amber-400">
                    {cat.id}
                  </span>
                  <div>
                    <h2 className="font-display text-lg font-medium text-white flex items-center gap-2">
                      {cat.title}
                      <span className="text-xs font-mono text-[#a1a1aa]">({cat.range})</span>
                    </h2>
                    <p className="text-xs text-[#a1a1aa]">{cat.description}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 font-mono text-xs">
                  {activeCount > 0 ? (
                    <span className="px-2.5 py-1 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[11px]">
                      {activeCount} / {categoryQuestions.length} Questions Ready
                    </span>
                  ) : (
                    <span className="px-2.5 py-1 rounded bg-zinc-800/80 border border-zinc-700 text-zinc-400 text-[11px]">
                      Coming in Draft 2
                    </span>
                  )}
                </div>
              </div>

              {/* Questions List */}
              <div className="divide-y divide-[#1e1e1e]">
                {categoryQuestions.map((q) => (
                  <div
                    key={q.id}
                    className={`px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors ${
                      q.active ? "hover:bg-[#15151c]" : "opacity-60 bg-[#0d0d10]"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span className="font-mono text-xs text-[#666675] w-8 pt-0.5">
                        #{q.id}
                      </span>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className={`text-sm font-medium ${q.active ? "text-white" : "text-[#9999a5]"}`}>
                            {q.title}
                          </h3>
                          {q.active && (
                            <span className={`px-1.5 py-0.5 rounded text-[9px] font-mono font-semibold uppercase border ${
                              passedSlugs.has(q.slug) 
                                ? "bg-amber-500/10 text-amber-400 border-amber-500/20" 
                                : "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                            }`}>
                              {passedSlugs.has(q.slug) ? "Solved" : "Active"}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-[#777785] mt-0.5 line-clamp-1">
                          {q.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 sm:self-center">
                      <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded border border-[#424242] text-[#a1a1aa]">
                        {q.difficulty}
                      </span>

                      {q.active ? (
                        <Link
                          href={`/challenges/${q.slug}`}
                          className={`px-3.5 py-1.5 rounded text-xs font-mono font-medium flex items-center gap-1.5 hover:scale-[1.02] active:scale-95 transition-all ${
                            passedSlugs.has(q.slug) 
                              ? "bg-amber-500/10 text-amber-400 border border-amber-500/20 hover:bg-amber-500/20" 
                              : "btn-primary"
                          }`}
                        >
                          {passedSlugs.has(q.slug) ? <CheckCircle2 size={12} /> : <Play size={12} />}
                          {passedSlugs.has(q.slug) ? "Review Solution" : "Solve & Run"}
                        </Link>
                      ) : (
                        <span className="px-3 py-1.5 rounded border border-[#23232c] text-[11px] font-mono text-[#71717a] flex items-center gap-1.5 cursor-not-allowed">
                          <Lock size={12} />
                          Locked
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </main>
    </div>
  );
}
