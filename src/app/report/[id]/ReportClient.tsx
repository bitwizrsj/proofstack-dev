"use client";

import { Download } from "lucide-react";
import { useState } from "react";

export default function ReportClient({ submission, parsedExplanation }: any) {
  const [notes, setNotes] = useState("");

  return (
    <div className="max-w-4xl mx-auto p-8 font-sans bg-white text-black min-h-screen">
      <div className="flex justify-between items-center border-b pb-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold">{submission.challenge.title}</h1>
          <p className="text-gray-600 mt-1">Solution Report by {submission.user.username}</p>
        </div>
        <div className="text-right flex flex-col items-end gap-2">
          <p className="text-sm text-gray-500">Date: {new Date(submission.createdAt).toLocaleDateString()}</p>
          <button 
             onClick={() => window.print()}
             className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded text-sm print:hidden flex items-center gap-2 font-bold shadow-sm transition-colors"
          >
            <Download size={16} /> Save as PDF
          </button>
        </div>
      </div>

      <div className="mb-6 print:hidden">
        <label className="block text-sm font-bold text-gray-700 mb-1">Personal Notes (Optional, will appear on PDF)</label>
        <textarea 
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Add any reminders or interview notes here before downloading..."
          className="w-full border border-gray-300 rounded p-3 text-sm focus:outline-none focus:border-emerald-500 bg-gray-50"
          rows={3}
        />
      </div>

      {notes && (
        <div className="mb-8 bg-amber-50 p-4 border-l-4 border-amber-400">
          <h3 className="font-bold text-amber-800 text-sm mb-1">Personal Notes</h3>
          <p className="text-amber-900 whitespace-pre-wrap text-sm">{notes}</p>
        </div>
      )}

      <div className="mb-8">
        <h2 className="text-xl font-bold mb-3 text-gray-800 border-b pb-2">Code Implementation</h2>
        <pre className="bg-[#1e1e1e] p-4 rounded text-sm overflow-x-auto border border-gray-800 font-mono text-emerald-400 whitespace-pre-wrap shadow-inner">
          {submission.code}
        </pre>
      </div>

      <div className="mb-8">
        <h2 className="text-xl font-bold mb-3 text-gray-800 border-b pb-2">Concept Explanations</h2>
        <div className="bg-blue-50/50 p-4 rounded border border-blue-100 whitespace-pre-wrap text-gray-800 leading-relaxed">
          {parsedExplanation}
        </div>
      </div>

      {submission.evaluation && (
        <div className="mb-8">
          <h2 className="text-xl font-bold mb-3 text-gray-800 border-b pb-2">AI Feedback & Score</h2>
          <div className="bg-emerald-50 p-4 rounded border border-emerald-100">
            <p className="font-bold text-emerald-800 text-lg mb-2">Score: {submission.evaluation.totalScore} Points</p>
            <p className="text-emerald-900 leading-relaxed">{submission.evaluation.feedback}</p>
            {submission.evaluation.strengths && (
              <div className="mt-4">
                <p className="font-bold text-emerald-800 text-sm uppercase tracking-wider">Strengths</p>
                <p className="text-emerald-900 mt-1">{submission.evaluation.strengths}</p>
              </div>
            )}
            {submission.evaluation.improvements && (
              <div className="mt-4">
                <p className="font-bold text-amber-700 text-sm uppercase tracking-wider">To Improve</p>
                <p className="text-amber-900 mt-1">{submission.evaluation.improvements}</p>
              </div>
            )}
          </div>
        </div>
      )}
      
      <style dangerouslySetInnerHTML={{__html: `
        @media print {
          body { -webkit-print-color-adjust: exact; print-color-adjust: exact; background: white; }
          .print\\:hidden { display: none !important; }
          @page { margin: 2cm; }
        }
      `}} />
    </div>
  );
}
