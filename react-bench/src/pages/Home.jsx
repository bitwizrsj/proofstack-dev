import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import DifficultyBadge from "../components/DifficultyBadge";
import { problems } from "../data/problems";
import { getSolvedSet } from "../utils/storage";

export default function Home() {
  const [solved, setSolved] = useState(new Set());

  useEffect(() => {
    setSolved(getSolvedSet());
  }, []);

  return (
    <div className="app-shell">
      <Header />
      <main className="home-main">
        <div className="home-hero">
          <p className="home-eyebrow">// react bench</p>
          <h1 className="home-title">
            Practice React,
            <br />
            <span className="dim">component by component.</span>
          </h1>
          <p className="home-sub">
            Each problem ships a small multi-file starter project. Edit the
            files, watch the live preview update, and run the test suite when
            you think you've got it — all in the browser, nothing to install.
          </p>
        </div>

        <div className="problem-list">
          {problems.map((p, i) => (
            <Link key={p.slug} to={`/problem/${p.slug}`} className="problem-row">
              <span className="problem-line-no">{String(i + 1).padStart(2, "0")}</span>
              <div className="problem-main">
                <p className="problem-title">{p.title}</p>
                <div className="problem-tags">
                  {p.tags.map((t) => (
                    <span key={t} className="tag-chip">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <DifficultyBadge difficulty={p.difficulty} />
              <span
                className={`status-dot ${solved.has(p.slug) ? "solved" : ""}`}
                title={solved.has(p.slug) ? "All tests passing" : "Not solved yet"}
              />
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
