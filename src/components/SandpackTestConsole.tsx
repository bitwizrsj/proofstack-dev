"use client";

import { useState } from "react";
import { SandpackTests } from "@codesandbox/sandpack-react";
import { Play, ChevronDown, ChevronUp, Check, X } from "lucide-react";

function tallySpecs(specs: any) {
  let pass = 0;
  let fail = 0;
  let total = 0;

  function walk(node: any) {
    Object.values(node.tests || {}).forEach((t: any) => {
      total += 1;
      if (t.status === "pass") pass += 1;
      if (t.status === "fail") fail += 1;
    });
    Object.values(node.describes || {}).forEach(walk);
  }

  Object.values(specs || {}).forEach(walk);
  return { pass, fail, total };
}

export default function SandpackTestConsole({
  onAllPassed,
  onStatusChange,
  isLight = false,
}: {
  onAllPassed?: () => void;
  onStatusChange?: (summary: { pass: number; fail: number; total: number } | null) => void;
  isLight?: boolean;
}) {
  const [open, setOpen] = useState(true);
  const [runKey, setRunKey] = useState(0);
  const [summary, setSummary] = useState<{ pass: number; fail: number; total: number } | null>(null);

  function runTests() {
    setOpen(true);
    setSummary(null);
    setRunKey((k) => k + 1);
  }

  function handleComplete(specs: any) {
    const tally = tallySpecs(specs);
    setSummary(tally);
    if (onStatusChange) {
      onStatusChange(tally);
    }
    if (tally.total > 0 && tally.fail === 0 && onAllPassed) {
      onAllPassed();
    }
  }

  return (
    <div className={`h-full flex flex-col overflow-hidden ${isLight ? "bg-white text-[#1F2937]" : "bg-[#1e1e1e] text-[#cccccc]"}`}>
      <div
        className={`h-9 px-3 border-b flex items-center justify-between cursor-pointer select-none flex-shrink-0 ${
          isLight ? "bg-[#F8FAFC] border-[#E2E8F0]" : "bg-[#252526] border-[#333333]"
        }`}
        onClick={() => setOpen((o) => !o)}
      >
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-rose-500" />
            <span className="w-2 h-2 rounded-full bg-amber-500" />
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
          </div>
          <span className={`text-[11px] font-mono uppercase tracking-wider ${isLight ? "text-[#64748B]" : "text-[#a1a1aa]"}`}>
            Jest / RTL Test Runner — src/App.test.js
          </span>
          {summary && (
            <span
              className={`text-[11px] font-mono font-bold flex items-center gap-1 px-2 py-0.5 rounded ${
                summary.fail === 0
                  ? isLight ? "bg-emerald-100 text-emerald-800" : "bg-emerald-500/20 text-emerald-400"
                  : isLight ? "bg-rose-100 text-rose-800" : "bg-rose-500/20 text-rose-400"
              }`}
            >
              {summary.fail === 0 ? <Check size={12} /> : <X size={12} />}
              {summary.pass}/{summary.total} passing
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button
            className="px-2.5 py-1 bg-amber-500/10 text-amber-500 hover:bg-amber-500/20 border border-amber-500/30 rounded text-[10px] font-mono font-bold flex items-center gap-1 transition-colors"
            onClick={(e) => {
              e.stopPropagation();
              runTests();
            }}
          >
            <Play size={10} />
            Run Tests
          </button>
          <button
            className={`${isLight ? "text-[#64748B] hover:text-[#1F2937]" : "text-[#71717a] hover:text-white"} transition-colors`}
            aria-label={open ? "Collapse" : "Expand"}
          >
            {open ? <ChevronDown size={14} /> : <ChevronUp size={14} />}
          </button>
        </div>
      </div>
      {open && (
        <div className={`flex-1 p-3 overflow-y-auto font-mono text-[11px] ${isLight ? "bg-[#F8FAFC]" : "bg-[#1e1e1e]"}`}>
          <div className={`text-[10px] pb-2 border-b mb-2 flex items-center gap-1 ${isLight ? "border-[#E2E8F0] text-[#64748B]" : "border-[#333333] text-[#71717a]"}`}>
            <span className="text-amber-500 font-bold">$</span> npm test -- --watchAll=false
          </div>
          <SandpackTests
            key={runKey}
            watchMode={false}
            showWatchButton={false}
            showVerboseButton={false}
            onComplete={handleComplete}
          />
        </div>
      )}
    </div>
  );
}
