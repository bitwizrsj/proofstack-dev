import React from "react";

interface MarkdownViewProps {
  content: string;
  isLight?: boolean;
}

export function MarkdownView({ content, isLight = false }: MarkdownViewProps) {
  if (!content) return null;

  const renderInline = (text: string): React.ReactNode[] => {
    // Split by inline code: `code`
    const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
    return parts.map((part, index) => {
      if (part.startsWith("`") && part.endsWith("`") && part.length >= 2) {
        const codeText = part.slice(1, -1);
        return (
          <code
            key={index}
            className={`font-mono text-[11px] px-1.5 py-0.5 rounded border ${
              isLight
                ? "bg-amber-50 text-amber-800 border-amber-200"
                : "bg-amber-500/10 text-amber-400 border-amber-500/20"
            }`}
          >
            {codeText}
          </code>
        );
      }
      if (part.startsWith("**") && part.endsWith("**") && part.length >= 4) {
        const boldText = part.slice(2, -2);
        return (
          <strong key={index} className={`font-semibold ${isLight ? "text-slate-900" : "text-white"}`}>
            {boldText}
          </strong>
        );
      }
      return <React.Fragment key={index}>{part}</React.Fragment>;
    });
  };

  const lines = content.replace(/\r\n/g, "\n").split("\n");
  const elements: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    // 1. Fenced Code Block
    if (trimmed.startsWith("```")) {
      const lang = trimmed.slice(3).trim();
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      if (i < lines.length) i++; // consume closing ```
      elements.push(
        <div
          key={`code-${i}`}
          className={`my-3 rounded border overflow-hidden ${
            isLight ? "border-slate-200 bg-slate-50" : "border-[#333333] bg-[#1a1a1a]"
          }`}
        >
          {lang && (
            <div
              className={`px-3 py-1 text-[10px] font-mono uppercase tracking-wider font-semibold border-b ${
                isLight ? "bg-slate-100 text-slate-500 border-slate-200" : "bg-[#222222] text-[#888888] border-[#333333]"
              }`}
            >
              {lang}
            </div>
          )}
          <pre className="p-3 text-[11px] font-mono overflow-x-auto leading-relaxed">
            <code className={isLight ? "text-slate-800" : "text-[#d4d4d8]"}>
              {codeLines.join("\n")}
            </code>
          </pre>
        </div>
      );
      continue;
    }

    // 2. Markdown Table
    if (trimmed.startsWith("|") && trimmed.endsWith("|")) {
      const tableLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("|") && lines[i].trim().endsWith("|")) {
        tableLines.push(lines[i].trim());
        i++;
      }

      if (tableLines.length >= 2) {
        const headerRow = tableLines[0]
          .slice(1, -1)
          .split("|")
          .map((c) => c.trim());
        // Row 1 is divider (|---|---|)
        const bodyRows = tableLines.slice(2).map((r) =>
          r
            .slice(1, -1)
            .split("|")
            .map((c) => c.trim())
        );

        elements.push(
          <div
            key={`table-${i}`}
            className={`my-3 overflow-x-auto rounded border ${
              isLight ? "border-slate-200" : "border-[#333333]"
            }`}
          >
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className={isLight ? "bg-slate-100 border-b border-slate-200" : "bg-[#252526] border-b border-[#333333]"}>
                  {headerRow.map((h, hIdx) => (
                    <th
                      key={hIdx}
                      className={`px-3 py-2 text-[11px] font-semibold font-mono tracking-wider ${
                        isLight ? "text-slate-700" : "text-[#e4e4e7]"
                      }`}
                    >
                      {renderInline(h)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className={`divide-y ${isLight ? "divide-slate-200" : "divide-[#333333]"}`}>
                {bodyRows.map((row, rIdx) => (
                  <tr
                    key={rIdx}
                    className={
                      rIdx % 2 === 1
                        ? isLight ? "bg-slate-50/50" : "bg-[#1f1f1f]"
                        : isLight ? "bg-white" : "bg-[#181818]"
                    }
                  >
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`px-3 py-2 text-[11px] font-mono leading-relaxed ${
                          isLight ? "text-slate-600" : "text-[#a1a1aa]"
                        }`}
                      >
                        {renderInline(cell)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
        continue;
      }
    }

    // 3. Headings
    if (trimmed.startsWith("# ")) {
      elements.push(
        <h1
          key={`h1-${i}`}
          className={`text-base font-bold tracking-tight mt-5 mb-2.5 pb-1 border-b ${
            isLight ? "text-slate-900 border-slate-200" : "text-white border-[#333333]"
          }`}
        >
          {renderInline(trimmed.slice(2))}
        </h1>
      );
      i++;
      continue;
    }
    if (trimmed.startsWith("## ")) {
      elements.push(
        <h2
          key={`h2-${i}`}
          className={`text-xs uppercase font-bold tracking-wider mt-4 mb-2 flex items-center gap-1.5 ${
            isLight ? "text-amber-700" : "text-amber-400"
          }`}
        >
          {renderInline(trimmed.slice(3))}
        </h2>
      );
      i++;
      continue;
    }
    if (trimmed.startsWith("### ")) {
      elements.push(
        <h3
          key={`h3-${i}`}
          className={`text-xs font-semibold mt-3 mb-1.5 ${
            isLight ? "text-slate-800" : "text-zinc-200"
          }`}
        >
          {renderInline(trimmed.slice(4))}
        </h3>
      );
      i++;
      continue;
    }
    if (trimmed.startsWith("#### ")) {
      elements.push(
        <h4
          key={`h4-${i}`}
          className={`text-[11px] font-semibold mt-2.5 mb-1 ${
            isLight ? "text-slate-700" : "text-zinc-300"
          }`}
        >
          {renderInline(trimmed.slice(5))}
        </h4>
      );
      i++;
      continue;
    }

    // 4. Horizontal Rule
    if (trimmed === "---" || trimmed === "***" || trimmed === "___") {
      elements.push(
        <hr
          key={`hr-${i}`}
          className={`my-3 border-0 border-t ${isLight ? "border-slate-200" : "border-[#333333]"}`}
        />
      );
      i++;
      continue;
    }

    // 5. Bullet List
    if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
      const listItems: string[] = [];
      while (i < lines.length && (lines[i].trim().startsWith("- ") || lines[i].trim().startsWith("* "))) {
        listItems.push(lines[i].trim().slice(2));
        i++;
      }
      elements.push(
        <ul key={`ul-${i}`} className="space-y-1.5 my-2.5 pl-4 list-disc text-xs">
          {listItems.map((item, idx) => (
            <li
              key={idx}
              className={`leading-relaxed text-[11px] ${
                isLight ? "text-slate-600" : "text-[#a1a1aa]"
              }`}
            >
              {renderInline(item)}
            </li>
          ))}
        </ul>
      );
      continue;
    }

    // 6. Blank Line
    if (trimmed === "") {
      i++;
      continue;
    }

    // 7. Regular Paragraph
    const paragraphLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !lines[i].trim().startsWith("#") &&
      !lines[i].trim().startsWith("- ") &&
      !lines[i].trim().startsWith("* ") &&
      !lines[i].trim().startsWith("|") &&
      !lines[i].trim().startsWith("```") &&
      lines[i].trim() !== "---"
    ) {
      paragraphLines.push(lines[i]);
      i++;
    }

    elements.push(
      <p
        key={`p-${i}`}
        className={`text-xs leading-relaxed my-2 ${
          isLight ? "text-slate-600" : "text-[#a1a1aa]"
        }`}
      >
        {renderInline(paragraphLines.join(" "))}
      </p>
    );
  }

  return <div className="space-y-1 text-xs">{elements}</div>;
}
