"use client";

import { Download, CheckCircle2, XCircle, Code2, Sparkles, HelpCircle, GitCommit, FileText } from "lucide-react";
import { useState } from "react";

export default function ReportClient({ submission, parsedExplanation, evidenceData }: any) {
  const [notes, setNotes] = useState("");

  const evalData = submission.evaluation;
  const testSummary = evidenceData?.testSummary;
  const changedFiles = evidenceData?.changedFiles || [];
  const aiInvestigation = evidenceData?.aiInvestigation;
  const conceptAnswers = evidenceData?.conceptAnswers;

  const correctnessScore = evalData?.correctness ?? 0;
  const reasoningScore = evalData?.explanation ?? 0;
  const investigationScore = evalData?.debugging ?? (submission.usedAiAssist ? 8 : 10);

  return (
    <div className="max-w-4xl mx-auto p-8 font-sans bg-white text-zinc-900 min-h-screen">
      {/* ══ HEADER ══ */}
      <div className="flex justify-between items-start border-b border-zinc-200 pb-5 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded text-[11px] font-mono font-bold uppercase tracking-wider bg-sky-100 text-sky-800 border border-sky-200">
              Evidence-Based Submission
            </span>
            <span className="text-xs text-zinc-500 font-mono">ID: {submission.id.slice(0, 8)}</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900">{submission.challenge.title}</h1>
          <p className="text-sm text-zinc-600 mt-1">
            Candidate: <span className="font-semibold text-zinc-800">{submission.user.username}</span> ({submission.user.email})
          </p>
        </div>
        <div className="text-right flex flex-col items-end gap-2">
          <p className="text-xs text-zinc-500 font-mono">
            {new Date(submission.createdAt).toLocaleDateString()} {new Date(submission.createdAt).toLocaleTimeString()}
          </p>
          <button
            onClick={() => window.print()}
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded text-xs print:hidden flex items-center gap-2 font-bold shadow-sm transition-colors cursor-pointer"
          >
            <Download size={14} /> Save as PDF
          </button>
        </div>
      </div>

      {/* ══ EXECUTIVE SCORECARD (TRI-PILLAR) ══ */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {/* Pillar 1: Correctness */}
        <div className="p-4 rounded-xl border border-zinc-200 bg-zinc-50 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs font-mono uppercase text-zinc-500 font-bold mb-1">
              <span>1. Code Correctness</span>
              <CheckCircle2 size={16} className={correctnessScore >= 7 ? "text-emerald-500" : "text-rose-500"} />
            </div>
            <div className="text-3xl font-black text-zinc-900">{correctnessScore}<span className="text-lg text-zinc-400 font-medium">/10</span></div>
          </div>
          <div className="mt-3 pt-2 border-t border-zinc-200 text-xs text-zinc-600 font-medium">
            {testSummary ? (
              <span className="flex items-center gap-1 font-mono text-emerald-700">
                ● {testSummary.pass}/{testSummary.total} Automated Tests Passing
              </span>
            ) : (
              <span>Verified against requirements & specifications</span>
            )}
          </div>
        </div>

        {/* Pillar 2: Technical Reasoning */}
        <div className="p-4 rounded-xl border border-zinc-200 bg-zinc-50 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs font-mono uppercase text-zinc-500 font-bold mb-1">
              <span>2. Technical Reasoning</span>
              <HelpCircle size={16} className={reasoningScore >= 7 ? "text-sky-500" : "text-amber-500"} />
            </div>
            <div className="text-3xl font-black text-zinc-900">{reasoningScore}<span className="text-lg text-zinc-400 font-medium">/10</span></div>
          </div>
          <div className="mt-3 pt-2 border-t border-zinc-200 text-xs text-zinc-600 font-medium">
            <span>Concept Checks depth & architectural explanations</span>
          </div>
        </div>

        {/* Pillar 3: Investigation Quality */}
        <div className="p-4 rounded-xl border border-zinc-200 bg-zinc-50 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs font-mono uppercase text-zinc-500 font-bold mb-1">
              <span>3. Investigation Quality</span>
              <Sparkles size={16} className="text-amber-500" />
            </div>
            <div className="text-3xl font-black text-zinc-900">{investigationScore}<span className="text-lg text-zinc-400 font-medium">/10</span></div>
          </div>
          <div className="mt-3 pt-2 border-t border-zinc-200 text-xs text-zinc-600 font-medium">
            <span>
              {aiInvestigation?.promptCount ? `${aiInvestigation.promptCount} AI inquiry prompts evaluated` : "Systematic independent problem solving"}
            </span>
          </div>
        </div>
      </div>

      {/* ══ EVALUATOR FEEDBACK ══ */}
      {evalData && (
        <div className="mb-8 p-5 rounded-xl border border-emerald-200 bg-emerald-50/50">
          <h2 className="text-sm font-bold uppercase tracking-wider text-emerald-800 font-mono mb-2 flex items-center gap-1.5">
            <FileText size={16} /> Evaluation Assessment
          </h2>
          <p className="text-sm leading-relaxed text-zinc-800 mb-4">{evalData.feedback}</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-emerald-200/60">
            {evalData.strengths && (
              <div>
                <p className="font-bold text-xs font-mono uppercase text-emerald-800 mb-1">Key Strengths</p>
                <p className="text-xs text-zinc-700 leading-relaxed">{evalData.strengths}</p>
              </div>
            )}
            {evalData.improvements && (
              <div>
                <p className="font-bold text-xs font-mono uppercase text-amber-800 mb-1">Recommended Growth Areas</p>
                <p className="text-xs text-zinc-700 leading-relaxed">{evalData.improvements}</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Notes Box */}
      <div className="mb-6 print:hidden">
        <label className="block text-xs font-bold font-mono uppercase text-zinc-700 mb-1">
          Interviewer / Personal Notes (will appear on PDF export)
        </label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Add interviewer observations, candidate feedback, or notes before downloading..."
          className="w-full border border-zinc-300 rounded-lg p-3 text-xs focus:outline-none focus:border-emerald-500 bg-zinc-50"
          rows={3}
        />
      </div>

      {notes && (
        <div className="mb-8 bg-amber-50 p-4 rounded-lg border-l-4 border-amber-400">
          <h3 className="font-bold text-amber-900 text-xs uppercase tracking-wider font-mono mb-1">Interviewer Notes</h3>
          <p className="text-zinc-800 whitespace-pre-wrap text-xs">{notes}</p>
        </div>
      )}

      {/* ══ EVIDENCE SECTION 1: AUTOMATED TEST VERIFICATION ══ */}
      {testSummary && (
        <div className="mb-8">
          <div className="flex items-center justify-between border-b border-zinc-200 pb-2 mb-3">
            <h2 className="text-base font-bold text-zinc-900 flex items-center gap-2">
              <CheckCircle2 size={18} className="text-emerald-600" />
              Evidence 1: Automated Test Verification
            </h2>
            <span className="text-xs font-mono text-emerald-700 font-bold bg-emerald-100 px-2.5 py-0.5 rounded">
              {testSummary.pass} / {testSummary.total} Passed
            </span>
          </div>
          <div className="p-4 rounded-lg border border-zinc-200 bg-zinc-50 text-xs font-mono space-y-2">
            <div className="text-zinc-600 pb-2 border-b border-zinc-200 flex items-center justify-between">
              <span>Test Runner: Jest + React Testing Library</span>
              <span className={testSummary.fail === 0 ? "text-emerald-600 font-bold" : "text-rose-600 font-bold"}>
                Exit Status: {testSummary.fail === 0 ? "PASSED (0 failures)" : `FAILED (${testSummary.fail} failures)`}
              </span>
            </div>
            {testSummary.failedSpecs && testSummary.failedSpecs.length > 0 && (
              <div className="mt-2 space-y-1 text-rose-600">
                <span className="font-bold uppercase text-[10px]">Failed Specs:</span>
                {testSummary.failedSpecs.map((spec: string, idx: number) => (
                  <div key={idx} className="p-2 bg-rose-50 border border-rose-200 rounded">
                    {spec}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ══ EVIDENCE SECTION 2: CHANGED FILES & CODE DIFFS ══ */}
      {changedFiles.length > 0 && (
        <div className="mb-8">
          <div className="flex items-center justify-between border-b border-zinc-200 pb-2 mb-3">
            <h2 className="text-base font-bold text-zinc-900 flex items-center gap-2">
              <GitCommit size={18} className="text-sky-600" />
              Evidence 2: Repository Changes & File Diffs
            </h2>
            <span className="text-xs font-mono text-zinc-500">
              {changedFiles.length} file{changedFiles.length > 1 ? "s" : ""} modified
            </span>
          </div>
          <div className="space-y-4">
            {changedFiles.map((fileObj: any, idx: number) => (
              <div key={idx} className="border border-zinc-300 rounded-lg overflow-hidden">
                <div className="bg-zinc-100 px-4 py-2 border-b border-zinc-200 flex items-center justify-between text-xs font-mono">
                  <span className="font-bold text-zinc-800">{fileObj.file}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-emerald-700 font-bold">+{fileObj.adds}</span>
                    <span className="text-rose-700 font-bold">-{fileObj.dels}</span>
                  </div>
                </div>
                {fileObj.diffSnippet && (
                  <pre className="p-3 bg-[#1e1e1e] text-[11px] font-mono text-zinc-200 overflow-x-auto whitespace-pre leading-relaxed">
                    {fileObj.diffSnippet}
                  </pre>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ══ EVIDENCE SECTION 3: TECHNICAL REASONING (CONCEPT CHECKS) ══ */}
      <div className="mb-8">
        <div className="flex items-center justify-between border-b border-zinc-200 pb-2 mb-3">
          <h2 className="text-base font-bold text-zinc-900 flex items-center gap-2">
            <HelpCircle size={18} className="text-indigo-600" />
            Evidence 3: Technical Reasoning & Concept Checks
          </h2>
          <span className="text-xs font-mono text-zinc-500 font-bold">
            Score: {reasoningScore}/10
          </span>
        </div>
        {conceptAnswers && Array.isArray(conceptAnswers) && conceptAnswers.length > 0 ? (
          <div className="space-y-4">
            {conceptAnswers.map((ca: any, idx: number) => (
              <div key={idx} className="p-4 rounded-lg border border-indigo-100 bg-indigo-50/30">
                <p className="text-xs font-bold text-indigo-950 font-mono mb-2">Q: {ca.question}</p>
                <div className="text-xs text-zinc-800 bg-white p-3 rounded border border-indigo-100/60 leading-relaxed whitespace-pre-wrap">
                  {ca.answer || <span className="italic text-zinc-400">No explanation provided</span>}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-zinc-50 p-4 rounded-lg border border-zinc-200 text-xs text-zinc-800 whitespace-pre-wrap leading-relaxed font-mono">
            {parsedExplanation}
          </div>
        )}
      </div>

      {/* ══ EVIDENCE SECTION 4: AI INVESTIGATION & INQUIRY TRACE ══ */}
      {aiInvestigation && aiInvestigation.history && aiInvestigation.history.length > 0 && (
        <div className="mb-8">
          <div className="flex items-center justify-between border-b border-zinc-200 pb-2 mb-3">
            <h2 className="text-base font-bold text-zinc-900 flex items-center gap-2">
              <Sparkles size={18} className="text-amber-500" />
              Evidence 4: AI Investigation & Inquiry Trace
            </h2>
            <span className="text-xs font-mono text-amber-700 font-bold bg-amber-50 border border-amber-200 px-2 py-0.5 rounded">
              {aiInvestigation.promptCount || 0} Inquiries Logged
            </span>
          </div>
          <p className="text-xs text-zinc-600 mb-3">
            ProofStack evaluates how the candidate investigated problems, inspected code, and verified hypotheses with AI tools.
          </p>
          <div className="space-y-3">
            {aiInvestigation.history.map((msg: any, idx: number) => (
              <div
                key={idx}
                className={`p-3 rounded-lg border text-xs leading-relaxed ${
                  msg.role === "user"
                    ? "bg-zinc-100 border-zinc-300 text-zinc-900"
                    : "bg-amber-50/50 border-amber-200 text-zinc-800"
                }`}
              >
                <div className="flex items-center justify-between text-[10px] font-mono uppercase font-bold text-zinc-500 mb-1">
                  <span>{msg.role === "user" ? "Candidate Inquiry" : "Investigation Partner"}</span>
                </div>
                <div className="whitespace-pre-wrap">{msg.content}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Complete Final Code */}
      <div className="mb-8">
        <h2 className="text-base font-bold mb-3 text-zinc-900 border-b border-zinc-200 pb-2 flex items-center gap-2">
          <Code2 size={18} className="text-zinc-600" /> Final Repository Submission
        </h2>
        <pre className="bg-[#18181b] p-4 rounded-lg text-xs overflow-x-auto border border-zinc-800 font-mono text-emerald-400 whitespace-pre-wrap leading-relaxed">
          {submission.code}
        </pre>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @media print {
          body { -webkit-print-color-adjust: exact; print-color-adjust: exact; background: white; }
          .print\\:hidden { display: none !important; }
          @page { margin: 1.5cm; }
        }
      `}} />
    </div>
  );
}
