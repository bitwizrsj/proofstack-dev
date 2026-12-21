import Link from "next/link";
import { ArrowLeft, Clock } from "lucide-react";

interface CoursePreparingNoticeProps {
  courseTitle: string;
}

export default function CoursePreparingNotice({ courseTitle }: CoursePreparingNoticeProps) {
  return (
    <div className="min-h-[calc(100vh-65px)] bg-[#fafbfc] dark:bg-[#121212] text-slate-900 dark:text-zinc-100 flex items-center justify-center px-6 py-20">
      <div className="max-w-md w-full bg-white dark:bg-[#1e1e1e] border border-slate-200/90 dark:border-white/10 rounded-2xl p-8 text-center shadow-xs space-y-5">
        <div className="w-12 h-12 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-600 dark:text-amber-400 flex items-center justify-center mx-auto">
          <Clock size={22} />
        </div>

        <div className="space-y-2">
          <span className="inline-block px-2.5 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-500/20 text-amber-600 dark:text-amber-400 font-mono text-[10px] font-bold uppercase tracking-wider">
            Preparing
          </span>
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            {courseTitle} is Coming Soon
          </h1>
          <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
            This track is currently in preparation and undergoing quality verification before release. Meanwhile, the Java Track is live and ready for practice.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link
            href="/zero-to-hero/java"
            className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-semibold transition-colors"
          >
            Practice Java Track
          </Link>
          <Link
            href="/zero-to-hero"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 text-xs font-medium text-slate-600 dark:text-zinc-300 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors"
          >
            <ArrowLeft size={13} />
            <span>All Tracks</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
