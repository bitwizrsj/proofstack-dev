import Link from "next/link";
import { ArrowLeft, Code, Layout } from "lucide-react";

export const metadata = {
  title: "Zero to Hero Tracks | code.gessions",
  description: "Master programming domains step-by-step from zero to hero.",
};

export default function ZeroToHeroHubPage() {
  return (
    <div className="min-h-screen pb-24">
      {/* HEADER */}
      <section className="border-b border-theme surface py-12">
        <div className="max-w-7xl mx-auto px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-mono text-fg-subtle hover:text-fg mb-6 transition-colors"
          >
            <ArrowLeft size={14} /> Back to Home
          </Link>

          <div>
            <h1 className="font-display text-3xl lg:text-4xl font-semibold tracking-tight text-fg">
              <span className="text-amber-500">Zero to Hero</span> Practice Tracks
            </h1>
            <p className="mt-2 text-sm text-fg-muted max-w-2xl leading-relaxed">
              Structured roadmaps designed to take you from a beginner to an expert through hands-on practice. Choose a track below to start your journey.
            </p>
          </div>
        </div>
      </section>

      {/* TRACKS GRID */}
      <main className="max-w-7xl mx-auto px-6 pt-12">
        <div className="grid md:grid-cols-2 gap-6">
          {/* JAVA TRACK */}
          <Link href="/zero-to-hero/java" className="group">
            <div className="surface border border-theme hover:border-amber-500/50 rounded-lg p-6 transition-all h-full shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded bg-amber-500/10 flex items-center justify-center text-amber-500">
                  <Code size={20} />
                </div>
                <div>
                  <h2 className="text-xl font-display font-medium text-fg group-hover:text-amber-500 transition-colors">Java Track</h2>
                  <p className="text-[10px] font-mono text-amber-500/80 uppercase tracking-widest">150 Challenges</p>
                </div>
              </div>
              <p className="text-sm text-fg-muted leading-relaxed">
                Master core programming logic, algorithms, data structures, recursion, dynamic programming, and advanced system design in Java.
              </p>
            </div>
          </Link>

          {/* REACT TRACK */}
          <Link href="/zero-to-hero/react" className="group">
            <div className="surface border border-theme hover:border-sky-500/50 rounded-lg p-6 transition-all h-full shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded bg-sky-500/10 flex items-center justify-center text-sky-500">
                  <Layout size={20} />
                </div>
                <div>
                  <h2 className="text-xl font-display font-medium text-fg group-hover:text-sky-500 transition-colors">React Track</h2>
                  <p className="text-[10px] font-mono text-sky-500/80 uppercase tracking-widest">25 Challenges</p>
                </div>
              </div>
              <p className="text-sm text-fg-muted leading-relaxed">
                Master React fundamentals, component design, hooks, state management, context, refs, and performance optimization through interactive multi-file challenges.
              </p>
            </div>
          </Link>
          {/* INFOSYS TRACK */}
          <Link href="/zero-to-hero/infosys" className="group">
            <div className="surface border border-theme hover:border-indigo-500/50 rounded-lg p-6 transition-all h-full shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded bg-indigo-500/10 flex items-center justify-center text-indigo-500">
                  <Code size={20} />
                </div>
                <div>
                  <h2 className="text-xl font-display font-medium text-fg group-hover:text-indigo-500 transition-colors">Infosys Track</h2>
                  <p className="text-[10px] font-mono text-indigo-500/80 uppercase tracking-widest">14 Challenges</p>
                </div>
              </div>
              <p className="text-sm text-fg-muted leading-relaxed">
                Master problem-solving with official Hack With Infy questions ranging from easy math problems to complex graph and tree queries.
              </p>
            </div>
          </Link>

          {/* JAVA EXAM PREP TRACK */}
          <Link href="/zero-to-hero/java-exam-prep" className="group">
            <div className="surface border border-theme hover:border-emerald-500/50 rounded-lg p-6 transition-all h-full shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                  <Code size={20} />
                </div>
                <div>
                  <h2 className="text-xl font-display font-medium text-fg group-hover:text-emerald-500 transition-colors">Java Exam Prep</h2>
                  <p className="text-[10px] font-mono text-emerald-500/80 uppercase tracking-widest">Modular OOP Projects</p>
                </div>
              </div>
              <p className="text-sm text-fg-muted leading-relaxed">
                Comprehensive exam preparation featuring multi-file Java enterprise projects, robust business rules, fraud evaluation, and extensive test suites.
              </p>
            </div>
          </Link>
        </div>
      </main>
    </div>
  );
}
