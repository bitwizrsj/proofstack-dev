import Link from "next/link";
import { ArrowLeft, Play, Lock, CheckCircle2 } from "lucide-react";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";
import { ALL_INFOSYS_QUESTIONS, INFOSYS_CATEGORIES } from "@/data/zeroToHeroInfosys";

export const metadata = {
  title: "Hack With Infy Practice Track | code.gessions",
  description: "Master Infosys Hack With Infy challenges step-by-step.",
};

export default async function ZeroToHeroInfosysPage() {
  const session = await getServerSession(authOptions);
  const passedSlugs = new Set<string>();

  const validSlugs = new Set(ALL_INFOSYS_QUESTIONS.map(q => q.slug));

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

  const totalActive = ALL_INFOSYS_QUESTIONS.filter(q => q.active).length;
  const passedCount = passedSlugs.size;
  const progressPercent = totalActive > 0 ? (passedCount / totalActive) * 100 : 0;

  return (
    <div className="min-h-screen pb-24">
      {/* HEADER */}
      <section className="border-b border-theme surface py-12">
        <div className="max-w-7xl mx-auto px-6">
          <Link
            href="/zero-to-hero"
            className="inline-flex items-center gap-2 text-xs font-mono text-fg-subtle hover:text-fg mb-6 transition-colors"
          >
            <ArrowLeft size={14} /> Back to Tracks
          </Link>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 mb-3 rounded border border-indigo-500/30 bg-indigo-500/10 text-indigo-500 font-mono text-xs uppercase tracking-wider">
                <span>🚀 Infosys Track</span>
                <span>•</span>
                <span className="font-bold">14 Questions Total</span>
              </div>
              <h1 className="font-display text-3xl lg:text-4xl font-semibold tracking-tight text-fg">
                Hack With Infy <span className="text-indigo-500">Zero to Hero</span> Practice Roadmap
              </h1>
              <p className="mt-2 text-sm text-fg-muted max-w-2xl leading-relaxed">
                A structured practice roadmap. Solve foundational logic, algorithms, math, graph, and tree problems from Hack With Infy.
              </p>
            </div>

            <div className="surface p-4 border border-theme rounded font-mono text-fg-muted text-xs space-y-2 min-w-[240px]">
              <div className="flex justify-between">
                <span>Your Progress:</span>
                <span className="text-indigo-500 font-bold">{passedCount} / {totalActive} Solved</span>
              </div>
              <div className="w-full surface-2 h-2 rounded-full overflow-hidden border border-theme">
                <div className="bg-indigo-500 h-full transition-all duration-500" style={{ width: `${progressPercent}%` }} />
              </div>
              <p className="text-[10px] text-fg-subtle">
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
        {INFOSYS_CATEGORIES.map((cat) => {
          const categoryQuestions = ALL_INFOSYS_QUESTIONS.filter(
            (q) => q.categoryIndex === cat.id
          );
          const activeCount = categoryQuestions.filter((q) => q.active).length;

          return (
            <div
              key={cat.id}
              className="surface border border-theme rounded-lg overflow-hidden shadow-sm"
            >
              {/* Category Header */}
              <div className="surface-2 px-6 py-4 border-b border-theme flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center font-mono font-bold text-xs text-indigo-500">
                    {cat.id}
                  </span>
                  <div>
                    <h2 className="font-display text-lg font-medium text-fg flex items-center gap-2">
                      {cat.title}
                      <span className="text-xs font-mono text-fg-subtle">({cat.range})</span>
                    </h2>
                    <p className="text-xs text-fg-muted">{cat.description}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 font-mono text-xs">
                  {activeCount > 0 ? (
                    <span className="px-2.5 py-1 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-[11px]">
                      {activeCount} / {categoryQuestions.length} Questions Ready
                    </span>
                  ) : (
                    <span className="px-2.5 py-1 rounded surface border border-theme text-fg-subtle text-[11px]">
                      Coming in Draft 2
                    </span>
                  )}
                </div>
              </div>

              {/* Questions List */}
              <div className="divide-y border-theme-subtle">
                {categoryQuestions.map((q) => (
                  <div
                    key={q.id}
                    className={`px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors ${
                      q.active ? "hover:bg-indigo-500/[0.04]" : "opacity-60 surface-2"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span className="font-mono text-xs text-fg-subtle w-8 pt-0.5">
                        #{q.id}
                      </span>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className={`text-sm font-medium ${q.active ? "text-fg" : "text-fg-muted"}`}>
                            {q.title}
                          </h3>
                          {q.active && (
                            <span className={`px-1.5 py-0.5 rounded text-[9px] font-mono font-semibold uppercase border ${
                              passedSlugs.has(q.slug) 
                                ? "bg-indigo-500/10 text-indigo-500 border-indigo-500/20" 
                                : "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
                            }`}>
                              {passedSlugs.has(q.slug) ? "Solved" : "Active"}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-fg-subtle mt-0.5 line-clamp-1">
                          {q.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 sm:self-center">
                      <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded border border-theme text-fg-subtle">
                        {q.difficulty}
                      </span>

                      {q.active ? (
                        <Link
                          href={`/challenges/${q.slug}`}
                          className={`px-3.5 py-1.5 rounded text-xs font-mono font-medium flex items-center gap-1.5 hover:scale-[1.02] active:scale-95 transition-all ${
                            passedSlugs.has(q.slug) 
                              ? "bg-indigo-500/10 text-indigo-500 border border-indigo-500/20 hover:bg-indigo-500/20" 
                              : "btn-primary"
                          }`}
                        >
                          {passedSlugs.has(q.slug) ? <CheckCircle2 size={12} /> : <Play size={12} />}
                          {passedSlugs.has(q.slug) ? "Review Solution" : "Solve & Run"}
                        </Link>
                      ) : (
                        <span className="px-3 py-1.5 rounded border border-theme text-[11px] font-mono text-fg-subtle flex items-center gap-1.5 cursor-not-allowed">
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
