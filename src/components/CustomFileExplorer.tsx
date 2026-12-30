import React, { useState, useMemo } from "react";
import { useSandpack } from "@codesandbox/sandpack-react";
import { 
  Folder, 
  FolderOpen, 
  ChevronDown, 
  ChevronRight, 
  Coffee, 
  FileCode, 
  FileCode2, 
  FileText 
} from "lucide-react";

interface CustomFileExplorerProps {
  isLight: boolean;
  projectTitle?: string;
  showWebFiles?: boolean;
}

export function CustomFileExplorer({ isLight, projectTitle = "src", showWebFiles = false }: CustomFileExplorerProps) {
  const { sandpack } = useSandpack();
  const { files, activeFile, openFile } = sandpack;
  const [isOpen, setIsOpen] = useState(true);

  const visibleFiles = useMemo(() => {
    return Object.keys(files)
      .filter((path) => {
        const isInternal = showWebFiles
          ? path === "/index.js" || path === "/package.json" || path === "/styles.css"
          : path === "/index.html" ||
            path === "/index.js" ||
            path === "/package.json" ||
            path === "/styles.css" ||
            path.endsWith(".html") ||
            path.endsWith(".css");
        const isHidden = (files[path] as any)?.hidden === true;
        return !isInternal && !isHidden;
      })
      .sort((a, b) => {
        // Priority order: Employee.java (editable), then Course, Certification, Tester, or alpha
        const order = ["/Employee.java", "/Course.java", "/Certification.java", "/Tester.java"];
        const idxA = order.indexOf(a);
        const idxB = order.indexOf(b);
        if (idxA !== -1 && idxB !== -1) return idxA - idxB;
        if (idxA !== -1) return -1;
        if (idxB !== -1) return 1;
        return a.localeCompare(b);
      });
  }, [files]);

  const getFileIcon = (fileName: string) => {
    if (fileName.endsWith(".java")) {
      return <Coffee size={14} className="text-amber-500 shrink-0" />;
    }
    if (fileName.endsWith(".js") || fileName.endsWith(".ts")) {
      return <FileCode size={14} className="text-amber-400 shrink-0" />;
    }
    if (fileName.endsWith(".html")) {
      return <FileCode2 size={14} className="text-orange-500 shrink-0" />;
    }
    if (fileName.endsWith(".py")) {
      return <FileCode size={14} className="text-sky-400 shrink-0" />;
    }
    if (fileName.endsWith(".c") || fileName.endsWith(".cpp") || fileName.endsWith(".h")) {
      return <FileCode2 size={14} className="text-blue-400 shrink-0" />;
    }
    if (fileName.endsWith(".json")) {
      return <span className="text-[10px] font-mono font-bold text-yellow-500 shrink-0">{"{}"}</span>;
    }
    return <FileText size={14} className="text-slate-400 shrink-0" />;
  };

  const cleanName = (path: string) => path.replace(/^\/+/, "");

  return (
    <div className="flex flex-col h-full select-none font-mono text-xs">
      {/* VS Code Explorer Header */}
      <div
        className={`h-9 px-3 flex items-center justify-between border-b tracking-wider uppercase text-[11px] font-bold shrink-0 ${
          isLight
            ? "bg-[#F1F5F9] border-[#E2E8F0] text-slate-600"
            : "bg-[#252526] border-[#333333] text-zinc-400"
        }`}
      >
        <span>Explorer</span>
        <span className="text-[10px] font-normal lowercase opacity-60">
          {visibleFiles.length} files
        </span>
      </div>

      {/* Project Root Folder */}
      <div className="flex-1 overflow-y-auto py-1 custom-scrollbar">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`w-full flex items-center gap-1.5 px-2.5 py-1 text-left font-semibold text-[11px] tracking-wide transition-colors ${
            isLight
              ? "text-slate-700 hover:bg-slate-200/60"
              : "text-zinc-300 hover:bg-[#2a2d2e]"
          }`}
        >
          {isOpen ? (
            <ChevronDown size={14} className="shrink-0 opacity-70" />
          ) : (
            <ChevronRight size={14} className="shrink-0 opacity-70" />
          )}
          {isOpen ? (
            <FolderOpen size={14} className="text-amber-500 shrink-0" />
          ) : (
            <Folder size={14} className="text-amber-500 shrink-0" />
          )}
          <span className="truncate uppercase text-[11px]">
            {projectTitle || "PROJECT"}
          </span>
        </button>

        {/* Tree-indented File Rows */}
        {isOpen && (
          <div className="pl-3 pr-1 py-0.5 space-y-0.5">
            {visibleFiles.map((filePath) => {
              const fileName = cleanName(filePath);
              const isActive = activeFile === filePath || activeFile === `/${fileName}` || activeFile === fileName;
              const isEditable = fileName.includes("Employee.java");

              return (
                <button
                  key={filePath}
                  onClick={() => openFile(filePath)}
                  title={fileName}
                  className={`w-full flex items-center justify-between gap-1.5 px-2 py-1.5 rounded-sm text-left transition-all group ${
                    isActive
                      ? isLight
                        ? "bg-amber-100/70 text-amber-950 font-semibold border-l-2 border-amber-600"
                        : "bg-[#2a2d2e] text-white font-medium border-l-2 border-amber-500 shadow-sm"
                      : isLight
                      ? "text-slate-600 hover:bg-slate-100 hover:text-slate-900 border-l-2 border-transparent"
                      : "text-zinc-400 hover:bg-[#222224] hover:text-zinc-200 border-l-2 border-transparent"
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0 flex-1">
                    {getFileIcon(fileName)}
                    <span className="truncate text-[12px]">{fileName}</span>
                  </div>
                  {isEditable && (
                    <span
                      className={`text-[9px] px-1 py-0.5 rounded font-sans uppercase tracking-tight shrink-0 font-bold ${
                        isActive
                          ? isLight
                            ? "bg-amber-200 text-amber-900"
                            : "bg-amber-500/25 text-amber-300"
                          : isLight
                          ? "bg-slate-200 text-slate-500 group-hover:text-slate-700"
                          : "bg-zinc-800 text-zinc-500 group-hover:text-zinc-400"
                      }`}
                    >
                      edit
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
