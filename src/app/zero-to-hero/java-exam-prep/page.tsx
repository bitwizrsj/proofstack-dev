import Link from "next/link";
import { ArrowLeft, Play, Lock, CheckCircle2, ShieldAlert } from "lucide-react";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";
import { ALL_JAVA_EXAM_PREP_QUESTIONS, JAVA_EXAM_PREP_CATEGORIES } from "@/data/javaExamPrep";

export const metadata = {
  title: "Java Exam Prep Practice Track | code.gessions",
  description: "Master multi-file Java exam questions with enterprise object-oriented architecture and automated test cases.",
};

export default async function ZeroToHeroJavaExamPrepPage() {
  const session = await getServerSession(authOptions);
  const passedSlugs = new Set<string>();

  const validSlugs = new Set(ALL_JAVA_EXAM_PREP_QUESTIONS.map(q => q.slug));

  if (session?.user?.email) {
    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
      include: {
        evaluations: {
          where: { passed: true },
          include: { challenge: true },
        },
      },
    });
    if (user) {
      user.evaluations.forEach(ev => {
        if (ev.challenge?.slug && validSlugs.has(ev.challenge.slug)) {
          passedSlugs.add(ev.challenge.slug);
        }
      });
    }
  }

  const totalActive = ALL_JAVA_EXAM_PREP_QUESTIONS.filter(q => q.active).length;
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
              <div className="inline-flex items-center gap-2 px-3 py-1 mb-3 rounded border border-emerald-500/30 bg-emerald-500/10 text-emerald-500 font-mono text-xs uppercase tracking-wider">
                <span>🛡️ Java Exam Prep Track</span>
                <span>•</span>
                <span className="font-bold">{ALL_JAVA_EXAM_PREP_QUESTIONS.length} Project Challenge</span>
              </div>
              <h1 className="font-display text-3xl lg:text-4xl font-semibold tracking-tight text-fg">
                Java <span className="text-emerald-500">Exam Prep & Modular OOP</span> Roadmap
              </h1>
              <p className="mt-2 text-sm text-fg-muted max-w-2xl leading-relaxed">
                Exam preparation modeled on real enterprise certification scenarios. Practice multi-file object-oriented design, business rules, encapsulation, and comprehensive test suites.
              </p>
            </div>

            <div className="surface p-4 border border-theme rounded font-mono text-fg-muted text-xs space-y-2 min-w-[240px]">
              <div className="flex justify-between">
                <span>Your Progress:</span>
                <span className="text-emerald-500 font-bold">{passedCount} / {totalActive} Solved</span>
              </div>
              <div className="w-full surface-2 h-2 rounded-full overflow-hidden border border-theme">
                <div className="bg-emerald-500 h-full transition-all duration-500" style={{ width: `${progressPercent}%` }} />
              </div>
              <p className="text-[10px] text-fg-subtle">
                {passedCount === totalActive 
                  ? "Outstanding! You've mastered all exam prep challenges." 
                  : "Solve each multi-file challenge and verify all background test cases."}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TRACK SYLLABUS GRID */}
      <main className="max-w-7xl mx-auto px-6 pt-12 space-y-12">
        {JAVA_EXAM_PREP_CATEGORIES.map((cat) => {
          const categoryQuestions = ALL_JAVA_EXAM_PREP_QUESTIONS.filter(
            (q) => q.category === cat.id || q.categoryIndex === 1
          );

          return (
            <div
              key={cat.id}
              className="surface border border-theme rounded-lg overflow-hidden shadow-sm"
            >
              {/* Category Header */}
              <div className="p-6 border-b border-theme bg-surface-2 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-display font-medium text-fg flex items-center gap-2">
                    <ShieldAlert size={20} className="text-emerald-500" />
                    {cat.name}
                  </h2>
                  <p className="text-xs text-fg-muted mt-1 leading-relaxed">
                    {cat.description}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="px-2.5 py-1 rounded text-xs font-mono bg-emerald-500/10 text-emerald-500 border border-emerald-500/30">
                    4 Modular Files · 28 Test Cases
                  </span>
                </div>
              </div>

              {/* Questions Table */}
              <div className="divide-y divide-theme">
                {categoryQuestions.map((q, idx) => {
                  const isPassed = passedSlugs.has(q.slug);

                  return (
                    <div
                      key={q.slug}
                      className="p-5 flex items-center justify-between gap-4 hover:bg-surface-2 transition-colors"
                    >
                      <div className="flex items-center gap-4 min-w-0">
                        <span className="w-8 text-center font-mono text-xs text-fg-subtle">
                          #{idx + 1}
                        </span>
                        <div className="min-w-0">
                          <Link
                            href={`/challenges/${q.slug}`}
                            className="font-medium text-sm text-fg hover:text-emerald-500 transition-colors flex items-center gap-2"
                          >
                            <span className="truncate">{q.title}</span>
                          </Link>
                          <div className="flex items-center gap-3 mt-1.5 text-xs text-fg-muted font-mono">
                            <span
                              className={`px-1.5 py-0.5 rounded text-[10px] uppercase font-bold border ${
                                q.difficulty === "easy"
                                  ? "text-emerald-400 border-emerald-500/30 bg-emerald-500/10"
                                  : q.difficulty === "medium"
                                  ? "text-amber-400 border-amber-500/30 bg-amber-500/10"
                                  : "text-rose-400 border-rose-500/30 bg-rose-500/10"
                              }`}
                            >
                              {q.difficulty}
                            </span>
                            <span>•</span>
                            <span>4 Files (Account, Transaction, Ledger, Main)</span>
                            <span>•</span>
                            <span>28 Test Cases</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 flex-shrink-0">
                        {isPassed ? (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded text-xs font-mono font-medium text-emerald-500 bg-emerald-500/10 border border-emerald-500/30">
                            <CheckCircle2 size={14} /> Solved
                          </span>
                        ) : (
                          <Link
                            href={`/challenges/${q.slug}`}
                            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded text-xs font-mono font-medium bg-emerald-500 hover:bg-emerald-400 text-black transition-colors shadow-sm"
                          >
                            <Play size={12} fill="currentColor" /> Solve Project
                          </Link>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </main>
    </div>
  );
}
