import Link from "next/link";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";
import { getCourses, type CourseId, type CourseItem } from "@/lib/courses";
import { getUserUnlockedTracks } from "@/lib/payments";
import { detectServerRegion } from "@/lib/region";
import { TrackPriceLabel } from "@/components/TrackPriceLabel";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Zero to Hero Practice Tracks | code.gessions",
  description: "Structured roadmaps designed to take you from beginner to expert through hands-on practice.",
};

export default async function ZeroToHeroHubPage() {
  const session = await getServerSession(authOptions);
  const courses = getCourses();
  const isAdmin = session?.user?.role === "ADMIN";
  const courseMap = Object.fromEntries(
    courses.map((c) => [c.id, c])
  ) as Record<CourseId, CourseItem>;

  let dbUserId: string | null = null;
  if (session?.user?.email) {
    const dbUser = await prisma.user.findUnique({
      where: { email: session.user.email },
      select: { id: true },
    });
    dbUserId = dbUser?.id ?? null;
  }
  const unlockedSet = await getUserUnlockedTracks(dbUserId, session?.user?.role);
  const region = await detectServerRegion();
  return (
    <div className="min-h-screen pb-24 bg-[#fafbfc] dark:bg-[#121212] text-slate-900 dark:text-zinc-100">
      {/* ── HERO SECTION ── */}
      <section className="relative overflow-hidden pt-8 pb-10">
        <div className="max-w-7xl mx-auto px-6">
          {/* Back to Home Link */}
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft size={14} /> Back to Home
          </Link>

          <div className="grid lg:grid-cols-12 gap-8 items-center">
            {/* Left Hero Title & Subtitle */}
            <div className="lg:col-span-7">
              <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-slate-900 dark:text-white leading-[1.15]">
                Zero to <span className="text-orange-500">Hero</span> Practice Tracks
              </h1>
              <p className="mt-3 text-sm text-slate-600 dark:text-zinc-400 max-w-xl leading-relaxed">
                Structured roadmaps designed to take you from a beginner to an expert through hands-on practice. Choose a track below to start your journey.
              </p>
            </div>

            {/* Right Hero 3D Desk Graphic */}
            <div className="lg:col-span-5 hidden sm:flex justify-end">
              <div className="relative w-80 h-44 flex items-center justify-center">
                {/* Ambient Soft Glow */}
                <div className="absolute inset-0 bg-gradient-to-tr from-orange-400/15 to-amber-300/10 rounded-full blur-2xl pointer-events-none" />

                {/* Developer Workstation Graphic */}
                <div className="relative w-full h-full flex items-center justify-center select-none pointer-events-none">
                  {/* Laptop Window */}
                  <div className="w-56 h-36 rounded-xl bg-[#1e2330] p-2.5 shadow-xl border border-slate-700/60 transform -rotate-1 hover:rotate-0 transition-transform flex flex-col justify-between">
                    <div className="flex items-center gap-1.5 pb-2 border-b border-slate-700/60">
                      <span className="w-2 h-2 rounded-full bg-rose-500" />
                      <span className="w-2 h-2 rounded-full bg-amber-500" />
                      <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    </div>
                    {/* Simulated Code Lines */}
                    <div className="space-y-1.5 font-mono text-[9px] leading-tight">
                      <div className="flex items-center gap-1">
                        <span className="text-purple-400">const</span>
                        <span className="text-amber-300">track</span>
                        <span className="text-slate-400">=</span>
                        <span className="text-sky-300">&quot;mastery&quot;</span>;
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="text-sky-400">function</span>
                        <span className="text-blue-300">executeCode</span>() &#123;
                      </div>
                      <div className="pl-3 flex items-center gap-1">
                        <span className="text-emerald-400">return</span>
                        <span className="text-slate-300">practice(track);</span>
                      </div>
                      <div className="text-slate-400">&#125;</div>
                    </div>
                    <div className="flex items-center justify-between text-[8px] font-mono text-slate-500 pt-1">
                      <span>ready</span>
                      <span className="text-emerald-400 flex items-center gap-1">● live</span>
                    </div>
                  </div>

                  {/* Floating Badge </ > */}
                  <div className="absolute -right-1 top-6 px-3 py-2 rounded-xl bg-white dark:bg-slate-800 shadow-lg border border-slate-200 dark:border-slate-700 font-mono font-bold text-xs text-orange-500">
                    &lt;/&gt;
                  </div>

                  {/* Floating Coffee Mug */}
                  <div className="absolute -left-2 bottom-1 w-11 h-11 rounded-full bg-white dark:bg-slate-800 shadow-md border border-slate-200 dark:border-slate-700 flex items-center justify-center font-mono font-bold text-[10px] text-orange-500">
                    &lt;/&gt;
                  </div>

                  {/* Stacked Books Graphic */}
                  <div className="absolute -left-4 top-10 space-y-1">
                    <div className="w-12 h-2 rounded-sm bg-sky-500 shadow-xs" />
                    <div className="w-14 h-2.5 rounded-sm bg-orange-400 shadow-xs" />
                    <div className="w-16 h-2 rounded-sm bg-emerald-500 shadow-xs" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TRACKS GRID (THINNER PORTRAIT CARDS STARTING FROM LEFT) ── */}
      <main className="max-w-7xl mx-auto px-6">
        <div className="flex flex-wrap items-stretch justify-start gap-6">

          {/* 1. JAVA TRACK (THINNER PORTRAIT) */}
          {(() => {
            const c = courseMap.java;
            const isPreparing = c.status === "preparing";
            const canOpen = !isPreparing || isAdmin;
            const isUnlocked = unlockedSet.has("java");
            const card = (
              <div
                className={`bg-white dark:bg-[#1e1e1e] border border-slate-200/90 dark:border-white/10 rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-300 h-full p-6 ${
                  canOpen
                    ? "hover:shadow-xl hover:border-orange-300 dark:hover:border-orange-500/30"
                    : "opacity-80"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl bg-[#fff4ed] dark:bg-orange-950/40 flex items-center justify-center text-orange-600 shadow-2xs group-hover:scale-105 transition-transform">
                      <svg className="w-7 h-7 text-orange-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
                        <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
                        <line x1="6" y1="2" x2="6" y2="4" />
                        <line x1="10" y1="2" x2="10" y2="4" />
                        <line x1="14" y1="2" x2="14" y2="4" />
                      </svg>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-white/10 flex items-center justify-center text-slate-400 group-hover:bg-orange-500 group-hover:text-white dark:group-hover:bg-orange-500 dark:group-hover:text-white transition-all shadow-2xs">
                      {isPreparing ? <Clock size={13} /> : <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />}
                    </div>
                  </div>

                  <span className="inline-block px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-600 dark:text-amber-400 font-mono text-[10px] font-bold tracking-wider uppercase mb-2.5">
                    {isPreparing ? (
                      isAdmin ? "PREPARING • ADMIN PREVIEW" : "PREPARING • COMING SOON"
                    ) : isUnlocked ? (
                      `${c.totalQuestions} CHALLENGES • UNLOCKED`
                    ) : (
                      <TrackPriceLabel priceInr={c.priceInr} priceUsd={c.priceUsd} initialRegion={region} />
                    )}
                  </span>

                  <h3 className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-white group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors mb-2.5">
                    Java Track
                  </h3>

                  <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed mb-5">
                    Master core programming logic, algorithms, data structures, recursion, dynamic programming, and advanced system design in Java through hands-on coding.
                  </p>
                </div>

                <div className="border-t border-slate-100 dark:border-white/5 pt-4 space-y-3.5">
                  <div className="flex flex-wrap gap-1">
                    {["Algorithms", "Data Structures", "OOP Design"].map((tag) => (
                      <span key={tag} className="text-[10px] font-mono px-2 py-0.5 rounded-sm bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-zinc-400">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div
                    className={`w-full py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                      canOpen
                        ? "bg-orange-500 hover:bg-orange-600 text-white shadow-xs group-hover:shadow-md"
                        : "bg-slate-100 dark:bg-white/5 text-slate-400 cursor-not-allowed"
                    }`}
                  >
                    <span>{canOpen ? (isPreparing ? "Preview Java Track" : "Start Java Track") : "Coming Soon"}</span>
                    {canOpen ? <ArrowRight size={12} /> : <Clock size={12} />}
                  </div>
                </div>
              </div>
            );
            return canOpen ? (
              <Link href="/zero-to-hero/java" className="group block w-full sm:w-[310px]">
                {card}
              </Link>
            ) : (
              <div className="block w-full sm:w-[310px]">{card}</div>
            );
          })()}

          {/* 2. REACT TRACK (THINNER PORTRAIT) */}
          {(() => {
            const c = courseMap.react;
            const isPreparing = c.status === "preparing";
            const canOpen = !isPreparing || isAdmin;
            const isUnlocked = unlockedSet.has("react");
            const card = (
              <div
                className={`bg-white dark:bg-[#1e1e1e] border border-slate-200/90 dark:border-white/10 rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-300 h-full p-6 ${
                  canOpen
                    ? "hover:shadow-xl hover:border-sky-300 dark:hover:border-sky-500/30"
                    : "opacity-80"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl bg-[#f0f9ff] dark:bg-sky-950/40 flex items-center justify-center text-sky-600 shadow-2xs group-hover:scale-105 transition-transform">
                      <svg className="w-7 h-7 text-sky-600" viewBox="-11.5 -10.23174 23 20.46348" fill="currentColor">
                        <circle cx="0" cy="0" r="2.05" fill="#0284c7"/>
                        <g stroke="#0284c7" strokeWidth="1" fill="none">
                          <ellipse rx="11" ry="4.2"/>
                          <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
                          <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
                        </g>
                      </svg>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-white/10 flex items-center justify-center text-slate-400 group-hover:bg-sky-500 group-hover:text-white dark:group-hover:bg-sky-500 dark:group-hover:text-white transition-all shadow-2xs">
                      {isPreparing ? <Clock size={13} /> : <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />}
                    </div>
                  </div>

                  <span className="inline-block px-2 py-0.5 rounded-md bg-sky-500/10 text-sky-600 dark:text-sky-400 font-mono text-[10px] font-bold tracking-wider uppercase mb-2.5">
                    {isPreparing ? (
                      isAdmin ? "PREPARING • ADMIN PREVIEW" : "PREPARING • COMING SOON"
                    ) : isUnlocked ? (
                      "25 CHALLENGES • UNLOCKED"
                    ) : (
                      <TrackPriceLabel priceInr={c.priceInr} priceUsd={c.priceUsd} initialRegion={region} />
                    )}
                  </span>

                  <h3 className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors mb-2.5">
                    React Track
                  </h3>

                  <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed mb-5">
                    Master React fundamentals, component architecture, hooks, state management, context, refs, and rendering optimization in an interactive IDE.
                  </p>
                </div>

                <div className="border-t border-slate-100 dark:border-white/5 pt-4 space-y-3.5">
                  <div className="flex flex-wrap gap-1">
                    {["Components", "Custom Hooks", "State"].map((tag) => (
                      <span key={tag} className="text-[10px] font-mono px-2 py-0.5 rounded-sm bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-zinc-400">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div
                    className={`w-full py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                      canOpen
                        ? "bg-sky-500 hover:bg-sky-600 text-white shadow-xs group-hover:shadow-md"
                        : "bg-slate-100 dark:bg-white/5 text-slate-400 cursor-not-allowed"
                    }`}
                  >
                    <span>{canOpen ? (isPreparing ? "Preview React Track" : "Start React Track") : "Coming Soon"}</span>
                    {canOpen ? <ArrowRight size={12} /> : <Clock size={12} />}
                  </div>
                </div>
              </div>
            );
            return canOpen ? (
              <Link href="/zero-to-hero/react" className="group block w-full sm:w-[310px]">
                {card}
              </Link>
            ) : (
              <div className="block w-full sm:w-[310px]">{card}</div>
            );
          })()}

          {/* 3. JAVASCRIPT TRACK (THINNER PORTRAIT) */}
          {(() => {
            const c = courseMap.javascript;
            const isPreparing = c.status === "preparing";
            const canOpen = !isPreparing || isAdmin;
            const isUnlocked = unlockedSet.has("javascript");
            const card = (
              <div
                className={`bg-white dark:bg-[#1e1e1e] border border-slate-200/90 dark:border-white/10 rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-300 h-full p-6 ${
                  canOpen
                    ? "hover:shadow-xl hover:border-amber-300 dark:hover:border-amber-500/30"
                    : "opacity-80"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl bg-[#fffbeb] dark:bg-amber-950/40 flex items-center justify-center text-amber-600 dark:text-amber-400 shadow-2xs group-hover:scale-105 transition-transform font-bold text-lg font-mono">
                      JS
                    </div>
                    <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-white/10 flex items-center justify-center text-slate-400 group-hover:bg-amber-500 group-hover:text-white dark:group-hover:bg-amber-500 dark:group-hover:text-white transition-all shadow-2xs">
                      {isPreparing ? <Clock size={13} /> : <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />}
                    </div>
                  </div>

                  <span className="inline-block px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-600 dark:text-amber-400 font-mono text-[10px] font-bold tracking-wider uppercase mb-2.5">
                    {isPreparing ? (
                      isAdmin ? "PREPARING • ADMIN PREVIEW" : "PREPARING • COMING SOON"
                    ) : isUnlocked ? (
                      "52 MODULES • UNLOCKED"
                    ) : (
                      <TrackPriceLabel priceInr={c.priceInr} priceUsd={c.priceUsd} initialRegion={region} />
                    )}
                  </span>

                  <h3 className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors mb-2.5">
                    JavaScript Track
                  </h3>

                  <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed mb-5">
                    Master fundamentals, closures, prototypes, asynchronous event loops, DOM, Node.js, and advanced interview problem solving.
                  </p>
                </div>

                <div className="border-t border-slate-100 dark:border-white/5 pt-4 space-y-3.5">
                  <div className="flex flex-wrap gap-1">
                    {["ES6+", "Async / Await", "Event Loop", "DOM"].map((tag) => (
                      <span key={tag} className="text-[10px] font-mono px-2 py-0.5 rounded-sm bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-zinc-400">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div
                    className={`w-full py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                      canOpen
                        ? "bg-amber-500 hover:bg-amber-600 text-white shadow-xs group-hover:shadow-md"
                        : "bg-slate-100 dark:bg-white/5 text-slate-400 cursor-not-allowed"
                    }`}
                  >
                    <span>{canOpen ? (isPreparing ? "Preview JavaScript Track" : "Start JavaScript Track") : "Coming Soon"}</span>
                    {canOpen ? <ArrowRight size={12} /> : <Clock size={12} />}
                  </div>
                </div>
              </div>
            );
            return canOpen ? (
              <Link href="/zero-to-hero/javascript" className="group block w-full sm:w-[310px]">
                {card}
              </Link>
            ) : (
              <div className="block w-full sm:w-[310px]">{card}</div>
            );
          })()}

        </div>
      </main>
    </div>
  );
}
