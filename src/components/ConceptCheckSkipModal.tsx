"use client";

import { Brain, MessageSquare, Sparkles, X, CheckCircle2 } from "lucide-react";

interface ConceptCheckSkipModalProps {
  isOpen: boolean;
  isLight?: boolean;
  fromSubmit?: boolean;
  onClose: () => void;
  onConfirmOptional: () => void;
}

export function ConceptCheckSkipModal({
  isOpen,
  isLight = false,
  fromSubmit = false,
  onClose,
  onConfirmOptional,
}: ConceptCheckSkipModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div
        className={`max-w-md w-full rounded-2xl border p-6 shadow-2xl space-y-5 relative ${
          isLight
            ? "bg-white border-[#E2E8F0] text-[#1F2937]"
            : "bg-[#1e1e1e] border-[#333333] text-[#e4e4e7]"
        }`}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close confirmation"
          className={`absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
            isLight
              ? "text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              : "text-zinc-400 hover:text-white hover:bg-white/10"
          }`}
        >
          <X size={16} />
        </button>

        <div className="space-y-1.5">
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase border ${
              isLight
                ? "bg-amber-50 border-amber-200 text-amber-700"
                : "bg-amber-500/10 border-amber-500/25 text-amber-400"
            }`}
          >
            <Sparkles size={11} />
            Why Concept Checks Matter
          </span>
          <h2 className="font-display text-lg font-bold">
            Make Concept Checks Optional?
          </h2>
          <p className={`text-xs leading-relaxed ${isLight ? "text-slate-600" : "text-zinc-400"}`}>
            You can make Concept Checks optional across all questions, but answering them gives you major advantages:
          </p>
        </div>

        <div
          className={`rounded-xl border p-4 space-y-3 text-xs ${
            isLight
              ? "bg-[#F8FAFC] border-[#E2E8F0]"
              : "bg-[#161618] border-[#2e2e32]"
          }`}
        >
          <div className="flex items-start gap-2.5">
            <Brain size={15} className="text-amber-500 shrink-0 mt-0.5" />
            <div>
              <div className="font-semibold">Deeper Algorithmic Retention</div>
              <p className={`text-[11px] mt-0.5 ${isLight ? "text-slate-500" : "text-zinc-400"}`}>
                Explaining why your code works locks in time/space complexity and edge cases far better than passing tests alone.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <MessageSquare size={15} className="text-sky-500 shrink-0 mt-0.5" />
            <div>
              <div className="font-semibold">Technical Interview Readiness</div>
              <p className={`text-[11px] mt-0.5 ${isLight ? "text-slate-500" : "text-zinc-400"}`}>
                Practicing concise technical reasoning prepares you to explain design trade-offs clearly in live interviews.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <CheckCircle2 size={15} className="text-emerald-500 shrink-0 mt-0.5" />
            <div>
              <div className="font-semibold">AI Feedback &amp; Reasoning Insights</div>
              <p className={`text-[11px] mt-0.5 ${isLight ? "text-slate-500" : "text-zinc-400"}`}>
                Unlock personalized AI coaching on your explanation, strengths, and areas to sharpen.
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-2.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-black text-xs font-mono font-bold transition-colors cursor-pointer"
          >
            Answer Concept Checks
          </button>
          <button
            type="button"
            onClick={onConfirmOptional}
            className={`flex-1 py-2.5 px-4 rounded-xl border text-xs font-mono font-semibold transition-colors cursor-pointer ${
              isLight
                ? "border-[#CBD5E1] text-slate-700 hover:bg-slate-100"
                : "border-[#3f3f46] text-zinc-200 hover:bg-white/5"
            }`}
          >
            {fromSubmit ? "Make Optional & Submit" : "Make Optional for All"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConceptCheckSkipModal;
