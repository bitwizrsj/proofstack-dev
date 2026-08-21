import { useState } from "react";
import { SandpackTests } from "@codesandbox/sandpack-react";
import { Play, ChevronDown, ChevronUp, Check, X } from "lucide-react";

function tallySpecs(specs) {
  let pass = 0;
  let fail = 0;
  let total = 0;

  function walk(node) {
    Object.values(node.tests || {}).forEach((t) => {
      total += 1;
      if (t.status === "pass") pass += 1;
      if (t.status === "fail") fail += 1;
    });
    Object.values(node.describes || {}).forEach(walk);
  }

  Object.values(specs || {}).forEach(walk);
  return { pass, fail, total };
}

export default function TestConsole({ onAllPassed }) {
  const [open, setOpen] = useState(true);
  const [runKey, setRunKey] = useState(0);
  const [summary, setSummary] = useState(null);

  function runTests() {
    setOpen(true);
    setSummary(null);
    setRunKey((k) => k + 1);
  }

  function handleComplete(specs) {
    const tally = tallySpecs(specs);
    setSummary(tally);
    if (tally.total > 0 && tally.fail === 0 && onAllPassed) {
      onAllPassed();
    }
  }

  return (
    <div className="terminal">
      <div className="terminal-titlebar" onClick={() => setOpen((o) => !o)}>
        <div className="terminal-titlebar-left">
          <div className="terminal-dots">
            <span style={{ background: "#ff6b6b" }} />
            <span style={{ background: "#ffb454" }} />
            <span style={{ background: "#5eead4" }} />
          </div>
          <span className="terminal-label">tests — App.test.js</span>
          {summary && (
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 11.5,
                display: "inline-flex",
                alignItems: "center",
                gap: 4,
                color: summary.fail === 0 ? "var(--teal)" : "var(--red)",
              }}
            >
              {summary.fail === 0 ? <Check size={12} /> : <X size={12} />}
              {summary.pass}/{summary.total} passing
            </span>
          )}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <button
            className="terminal-run-btn"
            onClick={(e) => {
              e.stopPropagation();
              runTests();
            }}
          >
            <Play size={12} />
            Run Tests
          </button>
          <button className="terminal-toggle" aria-label={open ? "Collapse" : "Expand"}>
            {open ? <ChevronDown size={14} /> : <ChevronUp size={14} />}
          </button>
        </div>
      </div>
      <div className={`terminal-body ${open ? "" : "collapsed"}`}>
        <div className="terminal-prompt-line">
          <span className="prompt-sym">$</span>
          npm test -- --watchAll=false
        </div>
        <SandpackTests
          key={runKey}
          watchMode={false}
          showWatchButton={false}
          showVerboseButton={false}
          onComplete={handleComplete}
        />
      </div>
    </div>
  );
}
