import Link from "next/link";
import { ArrowLeft, Play, Lock, CheckCircle2, BookOpen, Code, ChevronDown, Layout } from "lucide-react";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";
import { ALL_REACT_QUESTIONS, REACT_CATEGORIES } from "@/data/zeroToHeroReact";

export const metadata = {
  title: "React Zero to Hero Practice Track | Proofstack",
  description: "Master React step-by-step from zero to hero.",
};

export default async function ReactZeroToHeroPage() {
  const session = await getServerSession(authOptions);
  const passedSlugs = new Set<string>();

  const validSlugs = new Set(ALL_REACT_QUESTIONS.map(q => q.slug));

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

  const totalActive = ALL_REACT_QUESTIONS.filter(q => q.active).length;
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
              <div className="inline-flex items-center gap-2 px-3 py-1 mb-3 rounded border border-sky-500/30 bg-sky-500/10 text-sky-400 font-mono text-xs uppercase tracking-wider">
                <Layout size={12} />
                <span>React Track</span>
                <span>•</span>
                <span className="font-bold">{totalActive} Questions Total</span>
              </div>
              <h1 className="font-display text-3xl lg:text-4xl font-semibold tracking-tight text-white">
                React <span className="text-sky-500">Zero to Hero</span> Practice Roadmap
              </h1>
              <p className="mt-2 text-sm text-[#a1a1aa] max-w-2xl leading-relaxed">
                A structured practice roadmap. Solve foundational component design, hooks, context, state management, and performance optimization problems.
              </p>
            </div>

            <div className="surface p-4 border border-[#424242] rounded font-mono text-[#a1a1aa] text-xs space-y-2 min-w-[240px]">
              <div className="flex justify-between">
                <span>Your Progress:</span>
                <span className="text-sky-400 font-bold">{passedCount} / {totalActive} Solved</span>
              </div>
              <div className="w-full bg-[#1e1e1e] h-2 rounded-full overflow-hidden border border-[#424242]">
                <div className="bg-sky-500 h-full transition-all duration-500" style={{ width: `${progressPercent}%` }} />
              </div>
              <p className="text-[10px] text-[#a1a1aa]">
                {passedCount === totalActive && totalActive > 0
                  ? "Incredible! You've mastered all current challenges." 
                  : "Keep going! Master these to reach hero status."}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TRACK SYLLABUS GRID */}
      <main className="max-w-7xl mx-auto px-6 pt-12 space-y-12">
        {REACT_CATEGORIES.map((cat) => {
          const categoryQuestions = ALL_REACT_QUESTIONS.filter(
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
                  <span className="w-7 h-7 rounded bg-sky-500/10 border border-sky-500/30 flex items-center justify-center font-mono font-bold text-xs text-sky-400">
                    {cat.id}
                  </span>
                  <div>
                    <h2 className="text-lg font-display font-medium text-white">{cat.title}</h2>
                    <p className="text-xs text-[#a1a1aa] font-mono mt-0.5">{cat.description}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-xs font-mono">
                  <span className="text-[#71717a]">{activeCount} / {cat.count} Released</span>
                </div>
              </div>

              {/* Questions List */}
              <div className="divide-y divide-[#333333]">
                {categoryQuestions.map((q, idx) => {
                  const isPassed = passedSlugs.has(q.slug);
                  
                  return (
                    <div 
                      key={q.id}
                      className={`px-6 py-4 flex items-center justify-between gap-4 hover:bg-white/[0.02] transition-colors ${!q.active ? 'opacity-50 grayscale' : ''}`}
                    >
                      <div className="flex items-center gap-4 min-w-0">
                        <div className="text-[#71717a] font-mono text-xs w-6 shrink-0">
                          {(idx + 1).toString().padStart(2, '0')}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className={`font-medium truncate ${isPassed ? 'text-sky-400' : 'text-[#e3e3e3]'}`}>
                              {q.title}
                            </h3>
                            {isPassed && <CheckCircle2 size={14} className="text-sky-400 shrink-0" />}
                            {!q.active && <Lock size={12} className="text-[#71717a] shrink-0" />}
                          </div>
                          <div className="flex flex-wrap items-center gap-3 text-[10px] font-mono uppercase tracking-wider">
                            <span className={`
                              ${q.difficulty === 'easy' ? 'text-emerald-400' : ''}
                              ${q.difficulty === 'medium' ? 'text-amber-400' : ''}
                              ${q.difficulty === 'hard' ? 'text-rose-400' : ''}
                            `}>
                              {q.difficulty}
                            </span>
                            <span className="text-[#71717a]">•</span>
                            <span className="text-[#71717a] flex items-center gap-1">
                              <Code size={10} /> REACT
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="shrink-0">
                        {q.active ? (
                          <Link
                            href={`/challenges/${q.slug}`}
                            className={`px-4 py-2 rounded flex items-center gap-2 text-xs font-mono font-bold transition-all ${
                              isPassed 
                                ? 'bg-sky-500/10 text-sky-400 hover:bg-sky-500/20' 
                                : 'bg-sky-500 text-black hover:bg-sky-400'
                            }`}
                          >
                            <Play size={12} className={isPassed ? "" : "fill-black"} />
                            {isPassed ? 'Solve Again' : 'Solve'}
                          </Link>
                        ) : (
                          <button disabled className="px-4 py-2 rounded bg-[#333333] text-[#71717a] text-xs font-mono font-bold cursor-not-allowed">
                            Locked
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}

                {categoryQuestions.length === 0 && (
                  <div className="px-6 py-8 text-center text-[#71717a] font-mono text-xs">
                    Questions for this category are being authored...
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </main>
    </div>
  );
}
