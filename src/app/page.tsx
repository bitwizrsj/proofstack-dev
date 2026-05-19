import Link from "next/link";
import { ArrowRight, Zap, Bug, Sparkles, Activity, Shield, Cpu } from "lucide-react";
import { getServerSession } from "next-auth/next";

const pillars = [
  { icon: Bug, title: "Real-world bugs", desc: "React hydration, JWT auth, slow SQL, prompt injection — not LeetCode." },
  { icon: Sparkles, title: "AI-graded depth", desc: "Claude Sonnet 4.5 evaluates correctness, reasoning, and debugging — not just output." },
  { icon: Activity, title: "Skill telemetry", desc: "Engineering score, debugging score, AI-dependency score. See how you really think." },
];

const categories = [
  { tag: "FRONTEND", title: "React hydration mismatch", diff: "medium" },
  { tag: "BACKEND", title: "JWT expiry not enforced", diff: "medium" },
  { tag: "AI / ML", title: "Prompt injection leak", diff: "hard" },
  { tag: "DEVOPS", title: "Docker port mismatch", diff: "easy" },
  { tag: "INCIDENT", title: "Runaway billing cron", diff: "expert" },
  { tag: "SECURITY", title: "CORS misconfiguration", diff: "easy" },
];

const diffColor = (d: string) => 
  ({ easy: "text-emerald-400", medium: "text-amber-400", hard: "text-rose-400", expert: "text-purple-400" }[d] || "text-amber-400");

export default async function Landing() {
  const session = await getServerSession();

  return (
    <div className="min-h-screen">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-white/[0.06]">
        <div className="absolute inset-0 bg-grid opacity-40 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-6 pt-24 pb-32 lg:pt-32 lg:pb-40">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 mb-8 border border-white/10 rounded-sm bg-white/[0.02]">
              <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-pulse-glow" />
              <span className="font-mono text-[11px] tracking-[0.25em] uppercase text-zinc-400">
                For engineers in the AI era
              </span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tighter leading-[1.05]">
              Prove you still know <br />
              <span className="text-amber-500">how the code works.</span>
            </h1>
            <p className="mt-8 text-lg text-zinc-400 leading-relaxed max-w-2xl">
              Engineers ship AI-generated code daily. Recruiters know it. Proofstack verifies your
              debugging, reasoning, and engineering judgement on real production bugs — not algorithm puzzles.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Link
                href={session?.user ? "/challenges" : "/register"}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-sm btn-primary text-sm font-medium"
              >
                {session?.user ? "Browse challenges" : "Start solving — free"}
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/leaderboard"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-sm btn-ghost text-sm font-medium"
              >
                See the leaderboard
              </Link>
            </div>

            <div className="mt-16 flex flex-wrap gap-x-10 gap-y-4 text-sm text-zinc-500 font-mono">
              <div className="flex items-center gap-2"><Zap size={14} className="text-amber-500" /> AI-graded</div>
              <div className="flex items-center gap-2"><Shield size={14} className="text-amber-500" /> Real bugs, real systems</div>
              <div className="flex items-center gap-2"><Cpu size={14} className="text-amber-500" /> Skill telemetry</div>
            </div>
          </div>
        </div>
      </section>

      {/* PILLARS */}
      <section className="border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <div className="grid md:grid-cols-3 gap-px bg-white/[0.06]">
            {pillars.map((p) => (
              <div key={p.title} className="bg-black p-8 tracing-beam">
                <p.icon size={20} className="text-amber-500 mb-4" />
                <h3 className="font-display text-xl font-medium tracking-tight mb-2">{p.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SAMPLE CHALLENGES */}
      <section className="border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="cat-tag mb-2">CURRENT INTAKE</p>
              <h2 className="font-display text-3xl lg:text-4xl font-medium tracking-tight">
                Real problems engineers actually ship.
              </h2>
            </div>
            <Link
              href="/challenges"
              className="hidden md:inline-flex items-center gap-1 text-sm text-zinc-400 hover:text-white"
            >
              View all <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/[0.06]">
            {categories.map((c) => (
              <div key={c.title} className="bg-black p-6 panel border-0">
                <p className="cat-tag mb-3">{c.tag}</p>
                <p className="font-display text-lg font-medium tracking-tight mb-6">{c.title}</p>
                <p className={`text-xs font-mono uppercase tracking-[0.2em] ${diffColor(c.diff)}`}>
                  {c.diff}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section>
        <div className="max-w-4xl mx-auto px-6 py-32 text-center">
          <h2 className="font-display text-4xl lg:text-5xl font-medium tracking-tighter leading-[1.1]">
            GitHub shows what you shipped. <br />
            <span className="text-amber-500">Proofstack shows how you think.</span>
          </h2>
          <p className="mt-6 text-zinc-400 max-w-xl mx-auto">
            Build a public engineering profile recruiters trust — verified by AI, owned by you.
          </p>
          <Link
            href={session?.user ? "/challenges" : "/register"}
            className="inline-flex items-center gap-2 mt-10 px-8 py-3 rounded-sm btn-primary text-sm font-medium"
          >
            {session?.user ? "Go to challenges" : "Create your profile"} <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <footer className="border-t border-white/[0.06] py-8">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between text-xs font-mono text-zinc-500">
          <span>© 2026 proofstack.dev</span>
          <span>v1.0.0 · MVP</span>
        </div>
      </footer>
    </div>
  );
}
