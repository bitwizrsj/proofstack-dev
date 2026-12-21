import Link from "next/link";
import { ArrowLeft, Clock } from "lucide-react";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";
import { ALL_JAVA_QUESTIONS, ZERO_TO_HERO_CATEGORIES } from "@/data/zeroToHeroJava";
import { getCourseById } from "@/lib/courses";
import { hasUserUnlockedTrack } from "@/lib/payments";
import { detectServerRegion } from "@/lib/region";
import TrackSyllabusAccordion from "@/components/TrackSyllabusAccordion";
import CoursePreparingNotice from "@/components/CoursePreparingNotice";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Java Zero to Hero Practice Roadmap | code.gessions",
  description: "Master Java and core programming step-by-step from zero to hero.",
};

export default async function ZeroToHeroJavaPage() {
  const session = await getServerSession(authOptions);
  const course = getCourseById("java");
  const status = course.status;
  const isAdmin = session?.user?.role === "ADMIN";

  if (status === "preparing" && !isAdmin) {
    return <CoursePreparingNotice courseTitle="Java Track" />;
  }

  const passedSlugs = new Set<string>();
  const validSlugs = new Set(ALL_JAVA_QUESTIONS.map(q => q.slug));
  let dbUserId: string | null = null;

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
      dbUserId = user.id;
      user.evaluations.forEach(ev => {
        if (ev.challenge?.slug && validSlugs.has(ev.challenge.slug)) {
          passedSlugs.add(ev.challenge.slug);
        }
      });
    }
  }

  const isTrackUnlocked = await hasUserUnlockedTrack(dbUserId, session?.user?.role, "java");
  const region = await detectServerRegion();

  const totalActive = ALL_JAVA_QUESTIONS.filter(q => q.active).length;
  const passedCount = passedSlugs.size;
  const progressPercent = totalActive > 0 ? (passedCount / totalActive) * 100 : 0;

  return (
    <div className="min-h-screen pb-24 bg-[#fafbfc] dark:bg-[#121212] text-slate-900 dark:text-zinc-100">
      {status === "preparing" && isAdmin && (
        <div className="bg-amber-500/10 border-b border-amber-500/20 px-6 py-2 text-center text-xs font-mono text-amber-700 dark:text-amber-300 flex items-center justify-center gap-2">
          <Clock size={13} />
          <span>Admin Preview Mode — Java Track is currently set to Preparing.</span>
          <Link href="/admin" className="underline font-semibold ml-1">
            Manage in Admin
          </Link>
        </div>
      )}
      {/* ── HEADER ── */}
      <section className="relative overflow-hidden pt-8 pb-10 border-b border-slate-200/80 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <Link
            href="/zero-to-hero"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft size={14} /> Back to Tracks
          </Link>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 mb-3 rounded-full border border-orange-200 dark:border-orange-500/20 bg-orange-50 dark:bg-orange-950/30 text-orange-600 dark:text-orange-400 font-mono text-xs font-semibold">
                <span>☕ Java Track</span>
                <span>•</span>
                <span>6 Stages · {ZERO_TO_HERO_CATEGORIES.length} Modules · {ALL_JAVA_QUESTIONS.length} Challenges</span>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
                Java <span className="text-orange-500">Zero to Hero</span> Practice Roadmap
              </h1>
              <p className="mt-2 text-sm text-slate-600 dark:text-zinc-400 max-w-2xl leading-relaxed">
                Complete Java curriculum from fundamentals, casting, OOP, enums, records, exceptions, Collections, Generics, Lambdas, Streams, and Concurrency to Trees, Graphs, Dynamic Programming, and System Design.
              </p>
            </div>

            {/* Progress Card */}
            <div className="bg-white dark:bg-[#1e1e1e] p-5 border border-slate-200/90 dark:border-white/10 rounded-2xl shadow-xs text-xs space-y-2.5 min-w-[280px]">
              <div className="flex justify-between items-center">
                <span className="text-slate-500 dark:text-zinc-400 font-medium">Your Progress:</span>
                <span className="text-orange-600 dark:text-orange-400 font-bold font-mono">
                  {passedCount} / {totalActive} Solved
                </span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-white/10 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-gradient-to-r from-orange-500 to-amber-400 h-full rounded-full transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <p className="text-[11px] text-slate-500 dark:text-zinc-400">
                {passedCount === totalActive 
                  ? "🎉 Incredible! You've mastered all current challenges." 
                  : "Keep going! Master these to reach hero status."}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── TRACK SYLLABUS GRID ── */}
      <main className="max-w-7xl mx-auto px-6 pt-10">
        <TrackSyllabusAccordion
          categories={ZERO_TO_HERO_CATEGORIES}
          questions={ALL_JAVA_QUESTIONS}
          passedSlugs={Array.from(passedSlugs)}
          accentColor="orange"
          trackId="java"
          courseTitle={course.title}
          priceInr={course.priceInr}
          priceUsd={course.priceUsd}
          freeCategoryCount={course.freeCategoryCount}
          isTrackUnlocked={isTrackUnlocked}
          isAuthenticated={Boolean(session?.user)}
          initialRegion={region}
        />
      </main>
    </div>
  );
}
