import Link from "next/link";
import { ArrowRight, Bug, Search, FileCode, MessageSquare, Zap, TrendingUp } from "lucide-react";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

const challengeTypes = [
  {
    icon: Bug,
    type: "Debug & Fix",
    desc: "Real production bugs. Find the root cause, fix it, explain why it broke.",
    color: "text-rose-400",
    bg: "bg-rose-500/8 border-rose-500/20",
  },
  {
    icon: Search,
    type: "Root Cause Analysis",
    desc: "Given logs and metrics, identify what went wrong — no coding required.",
    color: "text-amber-400",
    bg: "bg-amber-500/8 border-amber-500/20",
  },
  {
    icon: FileCode,
    type: "Code Review",
    desc: "Read a PR. Find the bugs, security issues, and code quality problems.",
    color: "text-blue-400",
    bg: "bg-blue-500/8 border-blue-500/20",
  },
  {
    icon: MessageSquare,
    type: "Communication",
    desc: "Write incident postmortems, explain bugs to PMs, draft release notes.",
    color: "text-emerald-400",
    bg: "bg-emerald-500/8 border-emerald-500/20",
  },
  {
    icon: Zap,
    type: "AI Collaboration",
    desc: "Use AI as your partner. We evaluate whether you verify and improve its output.",
    color: "text-purple-400",
    bg: "bg-purple-500/8 border-purple-500/20",
  },
  {
    icon: TrendingUp,
    type: "Architecture",
    desc: "Improve a system's scalability, reliability, security, or performance.",
    color: "text-sky-400",
    bg: "bg-sky-500/8 border-sky-500/20",
  },
];

const steps = [
  { n: "01", label: "Read the scenario", desc: "A real production context — not a toy example." },
  { n: "02", label: "Explore the evidence", desc: "Logs, code, metrics — whatever the incident provides." },
  { n: "03", label: "Solve the problem", desc: "Fix code, write analysis, or both depending on the type." },
  { n: "04", label: "Explain your reasoning", desc: "The how matters as much as the what." },
  { n: "05", label: "Receive feedback & reflect", desc: "AI coaching + a moment to note what you learned." },
];

const skills = [
  "Debugging", "Frontend", "Backend", "Security",
  "DevOps", "Architecture", "Communication",
];

export default async function Landing() {
  const session = await getServerSession(authOptions);

  return (
    <div className="min-h-screen">

      {/* ── HERO ── */}
      <section className="relative overflow-hidden border-b border-theme-subtle">
        <div className="absolute inset-0 bg-grid opacity-40 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[var(--bg)] pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-6 pt-24 pb-32 lg:pt-36 lg:pb-44">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 mb-8 border border-theme rounded-sm surface-2">
              <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-pulse-glow" />
              <span className="font-mono text-[11px] tracking-[0.25em] uppercase text-fg-subtle">
                Practice-first · AI era engineering
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tighter leading-[1.05]">
              Practice the engineering<br />
              <span className="text-amber-500">skills AI can&apos;t replace.</span>
            </h1>

            <p className="mt-8 text-lg text-fg-muted leading-relaxed max-w-2xl">
              A gym for software engineers. Solve real production incidents, debug actual code,
              review pull requests, and write postmortems — then get AI coaching on your reasoning.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Link
                href={session?.user ? "/challenges" : "/register"}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-sm btn-primary text-sm font-medium"
              >
                {session?.user ? "Browse challenges" : "Start practicing — free"}
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/leaderboard"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-sm btn-ghost text-sm font-medium"
              >
                See the leaderboard
              </Link>
            </div>

            {/* Skill pills */}
            <div className="mt-14 flex flex-wrap gap-2">
              {skills.map((s) => (
                <span
                  key={s}
                  className="px-3 py-1 rounded-sm surface border border-theme text-xs font-mono text-fg-subtle"
                >
                  {s}
                </span>
              ))}
              <span className="px-3 py-1 rounded-sm surface border border-amber-500/30 text-xs font-mono text-amber-500">
                + more →
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ── ZERO TO HERO PRACTICE TRACKS ── */}
      <section className="border-b border-theme-subtle surface-2">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-2.5 py-0.5 mb-3 border border-amber-500/30 rounded-sm bg-amber-500/10 text-amber-400 font-mono text-[11px] uppercase tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
                Zero to Hero Tracks
              </div>
              <h2 className="font-display text-3xl lg:text-4xl font-medium tracking-tight">
                Structured Language Practice <span className="text-amber-500">Zero to Hero</span>
              </h2>
              <p className="mt-3 text-fg-muted text-sm max-w-2xl leading-relaxed">
                Step-by-step curated problem series to take you from foundational syntax to advanced data structures and dynamic programming.
              </p>
            </div>
            <Link
              href="/zero-to-hero"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm btn-ghost text-xs font-mono hover:text-amber-400 transition-colors whitespace-nowrap"
            >
              Explore all tracks <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Java Card - Active */}
            <div className="surface p-6 border border-amber-500/30 rounded-sm flex flex-col justify-between hover:border-amber-500/60 transition-all group relative overflow-hidden bg-gradient-to-b from-amber-500/5 to-transparent">
              <div className="absolute top-3 right-3">
                <span className="px-2 py-0.5 rounded text-[9px] font-mono font-bold bg-amber-500/20 border border-amber-500/30 text-amber-400 uppercase">
                  25 Questions Ready
                </span>
              </div>
              <div>
                <div className="w-10 h-10 rounded-sm bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 font-mono font-bold text-lg mb-4">
                  ☕
                </div>
                <h3 className="font-display text-xl font-medium tracking-tight mb-2 group-hover:text-amber-400 transition-colors">
                  Java Zero to Hero
                </h3>
                <p className="text-xs text-fg-muted leading-relaxed mb-4">
                  150 curated Java problems covering Basic Programming, Arrays, Strings, Trees, DP & System Design.
                </p>
                <div className="space-y-1 mb-6 text-[10px] font-mono text-fg-subtle">
                  <div className="flex justify-between border-b border-theme-subtle pb-1">
                    <span>Active Module:</span>
                    <span className="text-amber-400 font-bold">1–25 Ready to Run</span>
                  </div>
                  <div className="flex justify-between border-b border-theme-subtle py-1">
                    <span>Syllabus:</span>
                    <span>10 Comprehensive Sections</span>
                  </div>
                </div>
              </div>
              <Link
                href="/zero-to-hero"
                className="w-full py-2 px-3 rounded-sm btn-primary text-xs font-mono font-medium flex items-center justify-center gap-2 group-hover:bg-amber-600 transition-all"
              >
                Start Java Track <ArrowRight size={13} />
              </Link>
            </div>

            {/* Python Card - Preview */}
            <div className="surface p-6 border border-theme rounded-sm flex flex-col justify-between opacity-80 hover:opacity-100 transition-all">
              <div className="absolute top-3 right-3">
                <span className="px-2 py-0.5 rounded text-[9px] font-mono surface-2 border border-theme text-fg-subtle uppercase">
                  Coming Soon
                </span>
              </div>
              <div>
                <div className="w-10 h-10 rounded-sm bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400 font-mono font-bold text-lg mb-4">
                  🐍
                </div>
                <h3 className="font-display text-xl font-medium tracking-tight mb-2">
                  Python Zero to Hero
                </h3>
                <p className="text-xs text-fg-muted leading-relaxed mb-4">
                  150 Python practice problems focused on clean code, list comprehensions, OOP & algorithms.
                </p>
              </div>
              <Link
                href="/zero-to-hero"
                className="w-full py-2 px-3 rounded-sm btn-ghost text-xs font-mono text-fg-subtle flex items-center justify-center gap-2"
              >
                View Syllabus <ArrowRight size={13} />
              </Link>
            </div>

            {/* C++ Card - Preview */}
            <div className="surface p-6 border border-theme rounded-sm flex flex-col justify-between opacity-80 hover:opacity-100 transition-all">
              <div className="absolute top-3 right-3">
                <span className="px-2 py-0.5 rounded text-[9px] font-mono surface-2 border border-theme text-fg-subtle uppercase">
                  Coming Soon
                </span>
              </div>
              <div>
                <div className="w-10 h-10 rounded-sm bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400 font-mono font-bold text-lg mb-4">
                  ⚡
                </div>
                <h3 className="font-display text-xl font-medium tracking-tight mb-2">
                  C++ Zero to Hero
                </h3>
                <p className="text-xs text-fg-muted leading-relaxed mb-4">
                  High-speed competitive programming & memory management track with STL algorithms.
                </p>
              </div>
              <Link
                href="/zero-to-hero"
                className="w-full py-2 px-3 rounded-sm btn-ghost text-xs font-mono text-fg-subtle flex items-center justify-center gap-2"
              >
                View Syllabus <ArrowRight size={13} />
              </Link>
            </div>

            {/* JS/TS Card - Preview */}
            <div className="surface p-6 border border-theme rounded-sm flex flex-col justify-between opacity-80 hover:opacity-100 transition-all">
              <div className="absolute top-3 right-3">
                <span className="px-2 py-0.5 rounded text-[9px] font-mono surface-2 border border-theme text-fg-subtle uppercase">
                  Coming Soon
                </span>
              </div>
              <div>
                <div className="w-10 h-10 rounded-sm bg-yellow-500/10 border border-yellow-500/30 flex items-center justify-center text-yellow-400 font-mono font-bold text-lg mb-4">
                  JS
                </div>
                <h3 className="font-display text-xl font-medium tracking-tight mb-2">
                  JavaScript & TS
                </h3>
                <p className="text-xs text-fg-muted leading-relaxed mb-4">
                  Fullstack JS & TypeScript track: event loop, async/await, closures & algorithms.
                </p>
              </div>
              <Link
                href="/zero-to-hero"
                className="w-full py-2 px-3 rounded-sm btn-ghost text-xs font-mono text-fg-subtle flex items-center justify-center gap-2"
              >
                View Syllabus <ArrowRight size={13} />
              </Link>
            </div>

            {/* Infosys Card */}
            <div className="surface p-6 border border-indigo-500/30 rounded-sm flex flex-col justify-between hover:border-indigo-500/60 transition-all group relative overflow-hidden bg-gradient-to-b from-indigo-500/5 to-transparent">
              <div className="absolute top-3 right-3">
                <span className="px-2 py-0.5 rounded text-[9px] font-mono font-bold bg-indigo-500/20 border border-indigo-500/30 text-indigo-400 uppercase">
                  14 Questions Ready
                </span>
              </div>
              <div>
                <div className="w-10 h-10 rounded-sm bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400 font-mono font-bold text-lg mb-4">
                  🚀
                </div>
                <h3 className="font-display text-xl font-medium tracking-tight mb-2 group-hover:text-indigo-400 transition-colors">
                  Hack With Infy
                </h3>
                <p className="text-xs text-fg-muted leading-relaxed mb-4">
                  14 official Infosys competitive programming questions.
                </p>
              </div>
              <Link
                href="/zero-to-hero/infosys"
                className="w-full py-2 px-3 rounded-sm btn-primary text-xs font-mono font-medium flex items-center justify-center gap-2 group-hover:bg-indigo-600 transition-all"
              >
                Start Infosys Track <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── CHALLENGE TYPES ── */}
      <section className="border-b border-theme-subtle">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <div className="mb-12">
            <p className="cat-tag mb-2">CHALLENGE TYPES</p>
            <h2 className="font-display text-3xl lg:text-4xl font-medium tracking-tight">
              More than just coding exercises.
            </h2>
            <p className="mt-3 text-fg-muted text-sm max-w-xl">
              Real engineering requires debugging, communication, code review, and architectural thinking.
              We practice all of it.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px grid-gap">
            {challengeTypes.map((ct) => (
              <div key={ct.type} className={`surface p-7 border ${ct.bg} tracing-beam`}>
                <ct.icon size={22} className={`${ct.color} mb-4`} />
                <h3 className="font-display text-lg font-medium tracking-tight mb-2">{ct.type}</h3>
                <p className="text-sm text-fg-muted leading-relaxed">{ct.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="border-b border-theme-subtle">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <div className="mb-12">
            <p className="cat-tag mb-2">LEARNING FLOW</p>
            <h2 className="font-display text-3xl lg:text-4xl font-medium tracking-tight">
              Every challenge follows a deliberate practice loop.
            </h2>
          </div>

          <div className="grid md:grid-cols-5 gap-px grid-gap">
            {steps.map((step) => (
              <div key={step.n} className="surface p-6">
                <p className="font-mono text-3xl font-bold text-amber-500/30 mb-4">{step.n}</p>
                <h3 className="font-display text-base font-medium tracking-tight mb-2">{step.label}</h3>
                <p className="text-xs text-fg-muted leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── AI AS PARTNER ── */}
      <section className="border-b border-theme-subtle">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <p className="cat-tag mb-3">AI COLLABORATION</p>
              <h2 className="font-display text-3xl lg:text-4xl font-medium tracking-tight mb-6">
                AI is your learning partner,<br />
                <span className="text-amber-500">not something to penalize.</span>
              </h2>
              <p className="text-fg-muted leading-relaxed mb-4">
                Every workspace includes a built-in AI assistant. Use it freely — ask questions,
                explore ideas, get unstuck. We never penalize you for it.
              </p>
              <p className="text-fg-muted leading-relaxed">
                We do evaluate whether you understood, verified, and improved what the AI gave you.
                That&apos;s the skill that matters.
              </p>
            </div>
            <div className="surface border border-theme rounded-sm p-6 font-mono text-xs space-y-3">
              <p className="cat-tag">AI ASSISTANT</p>
              <div className="space-y-2">
                <div className="bg-amber-500/8 border border-amber-500/20 rounded-sm p-3 text-fg-muted">
                  Why does this cause a hydration mismatch?
                </div>
                <div className="surface-2 border border-theme rounded-sm p-3 text-fg-muted">
                  <span className="text-amber-500">AI:</span> Great question — what&apos;s different between server and client environments that could affect this output?
                </div>
                <div className="bg-amber-500/8 border border-amber-500/20 rounded-sm p-3 text-fg-muted">
                  Oh — the date output depends on the locale, which differs between Node and browser!
                </div>
                <div className="surface-2 border border-theme rounded-sm p-3 text-fg-muted">
                  <span className="text-emerald-400">AI:</span> Exactly. Now how would you fix the component so the first render is deterministic?
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SKILL TRACKING ── */}
      <section className="border-b border-theme-subtle">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1 surface border border-theme rounded-sm p-6 space-y-4">
              <p className="cat-tag mb-2">YOUR SKILLS</p>
              {[
                { label: "Debugging", pct: 72, color: "bg-amber-500" },
                { label: "Backend", pct: 58, color: "bg-blue-500" },
                { label: "Security", pct: 41, color: "bg-rose-500" },
                { label: "Frontend", pct: 65, color: "bg-emerald-500" },
                { label: "Communication", pct: 30, color: "bg-purple-500" },
              ].map((s) => (
                <div key={s.label}>
                  <div className="flex justify-between text-xs font-mono mb-1.5">
                    <span className="text-fg-muted">{s.label}</span>
                    <span className="text-fg-subtle">{s.pct}%</span>
                  </div>
                  <div className="h-1.5 surface-2 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${s.color} rounded-full`}
                      style={{ width: `${s.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="order-1 md:order-2">
              <p className="cat-tag mb-3">SKILL RADAR</p>
              <h2 className="font-display text-3xl lg:text-4xl font-medium tracking-tight mb-6">
                See exactly where<br />
                <span className="text-amber-500">you&apos;re improving.</span>
              </h2>
              <p className="text-fg-muted leading-relaxed">
                Track 7 independent engineering skills. See your strengths clearly.
                Know exactly what to practice next.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section>
        <div className="max-w-4xl mx-auto px-6 py-32 text-center">
          <h2 className="font-display text-4xl lg:text-5xl font-medium tracking-tighter leading-[1.1]">
            Am I becoming a better engineer?<br />
            <span className="text-amber-500">Code.Gessions answers that.</span>
          </h2>
          <p className="mt-6 text-fg-muted max-w-xl mx-auto">
            Deliberate practice. Real engineering scenarios. AI coaching.
            One challenge a day builds real skills.
          </p>
          <Link
            href={session?.user ? "/challenges" : "/register"}
            className="inline-flex items-center gap-2 mt-10 px-8 py-3 rounded-sm btn-primary text-sm font-medium"
          >
            {session?.user ? "Continue practicing" : "Start your first challenge"}{" "}
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <footer className="border-t border-theme-subtle py-8">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between text-xs font-mono text-fg-subtle">
          <span>© 2026 code.gessions</span>
          <span>Practice the engineering skills AI can&apos;t replace.</span>
        </div>
      </footer>
    </div>
  );
}
