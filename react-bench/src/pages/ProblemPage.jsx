import { useMemo } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import {
  SandpackProvider,
  SandpackLayout,
  SandpackFileExplorer,
  SandpackCodeEditor,
  SandpackPreview,
} from "@codesandbox/sandpack-react";
import { ArrowLeft } from "lucide-react";
import Header from "../components/Header";
import DifficultyBadge from "../components/DifficultyBadge";
import Prompt from "../components/Prompt";
import TestConsole from "../components/TestConsole";
import FileSync from "../components/FileSync";
import { getProblemBySlug } from "../data/problems";
import { sandpackTheme } from "../styles/theme";
import { loadSavedFiles } from "../utils/storage";
import { markSolved } from "../utils/storage";

export default function ProblemPage() {
  const { slug } = useParams();
  const problem = getProblemBySlug(slug);

  const initialFiles = useMemo(() => {
    if (!problem) return null;
    const saved = loadSavedFiles(problem.slug);
    const base = { ...problem.files, ...problem.tests };
    if (!saved) return base;
    // Only restore saved content for files that are meant to be editable
    // (i.e. the problem's starter files, not the hidden test file).
    const merged = { ...base };
    Object.keys(problem.files).forEach((path) => {
      if (saved[path] !== undefined) merged[path] = saved[path];
    });
    return merged;
  }, [problem]);

  if (!problem) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="app-shell">
      <Header />
      <div className="workspace">
        <aside className="workspace-sidebar">
          <div className="sidebar-header">
            <Link to="/" className="sidebar-back">
              <ArrowLeft size={13} />
              all problems
            </Link>
            <h2 className="sidebar-title">{problem.title}</h2>
            <div className="sidebar-meta-row">
              <DifficultyBadge difficulty={problem.difficulty} />
              {problem.tags.map((t) => (
                <span key={t} className="tag-chip">
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div className="sidebar-body">
            <Prompt text={problem.prompt} />
          </div>
        </aside>

        <div className="workspace-main">
          <SandpackProvider
            template="react"
            theme={sandpackTheme}
            files={initialFiles}
            customSetup={problem.customSetup}
            options={{
              activeFile: problem.activeFile,
              visibleFiles: [problem.activeFile, "/App.js"].filter(
                (v, i, arr) => arr.indexOf(v) === i
              ),
              recompileMode: "delayed",
              recompileDelay: 300,
            }}
          >
            <FileSync slug={problem.slug} />
            <div className="editor-region">
              <SandpackLayout style={{ height: "100%" }}>
                <SandpackFileExplorer style={{ height: "100%" }} />
                <SandpackCodeEditor
                  style={{ height: "100%", flex: 1.2 }}
                  showTabs
                  showLineNumbers
                  showInlineErrors
                  wrapContent
                />
                <SandpackPreview
                  style={{ height: "100%", flex: 1 }}
                  showRefreshButton
                  showOpenInCodeSandbox={false}
                />
              </SandpackLayout>
            </div>
            <TestConsole onAllPassed={() => markSolved(problem.slug)} />
          </SandpackProvider>
        </div>
      </div>
    </div>
  );
}
