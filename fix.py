import sys

def process(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    orig_len = len(content)

    # 1. Imports
    if 'PanelResizeHandle' not in content:
        content = content.replace('import { useState, useEffect, useRef, useMemo } from "react";', 'import { useState, useEffect, useRef, useMemo } from "react";\nimport { ALL_JAVA_QUESTIONS } from "@/data/zeroToHeroJava";\nimport { Panel, PanelGroup, PanelResizeHandle } from "react-resizable-panels";')
        
    if 'Columns' not in content:
        content = content.replace('  Check,\n} from "lucide-react";', '  Check,\n  Columns,\n  Rows,\n} from "lucide-react";')

    # 2. State
    if 'explanationQuestions' not in content:
        target3 = '  const [sandpackFiles] = useState(() => {'
        rep3 = '''  const currentIndex = useMemo(() => ALL_JAVA_QUESTIONS.findIndex(q => q.slug === challenge.slug), [challenge.slug]);
  const prevSlug = currentIndex > 0 ? ALL_JAVA_QUESTIONS[currentIndex - 1].slug : null;
  const nextSlug = currentIndex !== -1 && currentIndex < ALL_JAVA_QUESTIONS.length - 1 ? ALL_JAVA_QUESTIONS[currentIndex + 1].slug : null;
  const explanationQuestions = currentIndex !== -1 ? ALL_JAVA_QUESTIONS[currentIndex].explanationQuestions || [] : [];
  const [explanationAnswers, setExplanationAnswers] = useState<Record<number, string>>({});

  const [editorLayout, setEditorLayout] = useState<"horizontal" | "vertical">("horizontal");
  const ResizeHandle = ({ className = "" }: { className?: string }) => (
    <PanelResizeHandle className={`w-1 h-full bg-[#1e1e1e] hover:bg-[#333333] transition-colors cursor-col-resize ${className}`} />
  );
  const ResizeHandleHorizontal = ({ className = "" }: { className?: string }) => (
    <PanelResizeHandle className={`h-1 w-full bg-[#1e1e1e] hover:bg-[#333333] transition-colors cursor-row-resize ${className}`} />
  );

  const [sandpackFiles] = useState(() => {'''
        if target3 in content:
            content = content.replace(target3, rep3)
            print("Replaced State")
        else:
            print("Could not find target3")

    # 3. Top bar toggles
    if 'setEditorLayout' not in content:
        target4 = '''            <button
              onClick={() => router.push("/challenges")}
              className="flex items-center gap-1.5 text-xs font-mono text-[#a1a1aa] hover:text-white transition-colors"
            >
              <ChevronRight size={14} className="rotate-180" />
              Challenges
            </button>
          </div>'''
        if target4 in content:
            rep4 = '''            <button
              onClick={() => router.push("/challenges")}
              className="flex items-center gap-1.5 text-xs font-mono text-[#a1a1aa] hover:text-white transition-colors"
            >
              <ChevronRight size={14} className="rotate-180" />
              Challenges
            </button>
            <div className="h-4 w-px bg-[#424242] ml-2 mr-2 hidden md:block" />
            <div className="hidden md:flex items-center gap-0.5 p-0.5 bg-[#1e1e1e] rounded border border-[#333333]">
              <button
                onClick={() => setEditorLayout("horizontal")}
                className={`p-1 rounded ${editorLayout === "horizontal" ? "bg-[#333333] text-white" : "text-[#71717a] hover:text-[#a1a1aa]"}`}
                title="Side-by-side Layout"
              >
                <Columns size={12} />
              </button>
              <button
                onClick={() => setEditorLayout("vertical")}
                className={`p-1 rounded ${editorLayout === "vertical" ? "bg-[#333333] text-white" : "text-[#71717a] hover:text-[#a1a1aa]"}`}
                title="Stacked Layout"
              >
                <Rows size={12} />
              </button>
            </div>
          </div>'''
            content = content.replace(target4, rep4)
            print("Replaced Top Bar")
        else:
            print("Could not find target4")

    # 4. Wrap body in PanelGroup
    if '<PanelGroup direction="horizontal">' not in content:
        target5 = '''        {/* ══ 3-PANEL BODY ══ */}
        <div className="flex flex-1 overflow-hidden">

          {/* ═══ LEFT PANEL ═══ */}
          <aside className="w-72 flex-shrink-0 border-r border-[#333333] bg-[#252526] flex flex-col overflow-y-auto">'''
        if target5 in content:
            rep5 = '''        {/* ══ 3-PANEL BODY ══ */}
        <div className="flex flex-1 overflow-hidden">
          <PanelGroup direction="horizontal">
            <Panel defaultSize={20} minSize={15} maxSize={30}>
              {/* ═══ LEFT PANEL ═══ */}
              <aside className="w-full h-full border-r border-[#333333] bg-[#252526] flex flex-col overflow-y-auto">'''
            content = content.replace(target5, rep5)
            print("Replaced PanelGroup Start")
        else:
            print("Could not find target5")

    # 5. Close left panel and open Editor panel
    if '<PanelGroup direction={editorLayout}>' not in content:
        target6 = '''              )}
            </div>
          </aside>

          {/* — CENTER + RIGHT — */}
          {isReact ? ('''
        if target6 in content:
            rep6 = '''              )}
            </div>
          </aside>
            </Panel>
            <ResizeHandle />
            <Panel defaultSize={80}>
              <PanelGroup direction={editorLayout}>
                <Panel defaultSize={explanationQuestions.length > 0 ? 70 : 100}>
          {/* — CENTER + RIGHT — */}
          {isReact ? ('''
            content = content.replace(target6, rep6)
            print("Replaced PanelGroup Mid")
        else:
            print("Could not find target6")

    # 6. Close the Editor panel, open Right panel, and close everything
    if '{explanationQuestions.length > 0 && (' not in content.split('/* — RIGHT PANEL — */')[0]: # Just to ensure we inject it
        target7 = '''                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}'''
        if target7 in content:
            rep7 = '''                </div>
              </div>
            </div>
          )}
                </Panel>
                {explanationQuestions.length > 0 && (
                  <>
                    {editorLayout === "horizontal" ? <ResizeHandle /> : <ResizeHandleHorizontal />}
                    <Panel defaultSize={30} minSize={20}>
                      {/* — RIGHT PANEL — */}
                      <div className="w-full h-full border-[#333333] bg-[#252526] flex flex-col min-h-0 overflow-hidden border-l border-t">
                        <div className="h-9 border-b border-[#333333] bg-[#1e1e1e] flex items-center px-4 flex-shrink-0">
                          <span className="text-[11px] font-mono font-bold text-white uppercase tracking-wider">Concept Checks</span>
                        </div>
                        <div className="p-4 overflow-y-auto space-y-4">
                          {explanationQuestions.map((q, i) => (
                            <div key={i} className="space-y-1.5">
                              <p className="text-[11px] text-[#a1a1aa] leading-snug">{q}</p>
                              <textarea
                                value={explanationAnswers[i] || ""}
                                onChange={(e) => setExplanationAnswers(prev => ({ ...prev, [i]: e.target.value }))}
                                placeholder="Your answer..."
                                className="w-full bg-[#1e1e1e] border border-[#333333] rounded px-2 py-1.5 text-[11px] text-[#e3e3e3] placeholder-[#71717a] focus:outline-none focus:border-emerald-500/50 resize-none"
                                rows={3}
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    </Panel>
                  </>
                )}
              </PanelGroup>
            </Panel>
          </PanelGroup>
        </div>
      </div>
    </>
  );
}'''
            content = content.replace(target7, rep7)
            print("Replaced PanelGroup End")
        else:
            print("Could not find target7")

    # 7. Navigation Buttons
    if 'Next Challenge' not in content:
        target8 = '''                  <div className="flex gap-3 text-[10px]">
                    <span>Correctness: <span className="text-white">{evalResult.correctness}/10</span></span>
                    {evalResult.explanation && <span>Explanation: <span className="text-white">{evalResult.explanation}/10</span></span>}
                  </div>
                </div>
              )}'''
        if target8 in content:
            rep8 = '''                  <div className="flex gap-3 text-[10px]">
                    <span>Correctness: <span className="text-white">{evalResult.correctness}/10</span></span>
                    {evalResult.explanation && <span>Explanation: <span className="text-white">{evalResult.explanation}/10</span></span>}
                  </div>

                  {/* Navigation Buttons */}
                  <div className="flex items-center justify-between pt-2 border-t border-[#424242]/30 mt-3">
                    {prevSlug ? (
                      <button onClick={() => router.push(`/challenges/${prevSlug}`)} className="text-[10px] text-[#a1a1aa] hover:text-white flex items-center gap-1 transition-colors">
                        <ChevronRight size={12} className="rotate-180" /> Prev Challenge
                      </button>
                    ) : <span />}
                    {nextSlug ? (
                      <button onClick={() => router.push(`/challenges/${nextSlug}`)} className="text-[10px] bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 px-2 py-1 rounded flex items-center gap-1 transition-colors">
                        Next Challenge <ChevronRight size={12} />
                      </button>
                    ) : <span />}
                  </div>
                </div>
              )}'''
            content = content.replace(target8, rep8)
            print("Replaced Navigation Buttons")
        else:
            print("Could not find target8")

    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)

    print(f"File size changed from {orig_len} to {len(content)}")

if __name__ == "__main__":
    process("src/components/ChallengeWorkspace.tsx")
