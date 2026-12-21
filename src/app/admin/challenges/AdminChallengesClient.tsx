"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Plus, Edit2, Trash2, X, PlusCircle, ShieldAlert, Cpu, Code2, Loader2, ArrowLeft } from "lucide-react";

interface Challenge {
  id: string;
  slug: string;
  title: string;
  difficulty: string;
  category: string;
  language: string;
  estimatedMinutes: number;
  points: number;
  tags: string; // JSON array string
  description: string;
  expectedBehavior: string;
  starterCode: string;
  hints: string; // JSON array string
}

export default function AdminChallengesClient() {
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingChallenge, setEditingChallenge] = useState<Challenge | null>(null);
  
  // Form State
  const [title, setTitle] = useState("");
  const [difficulty, setDifficulty] = useState("medium");
  const [category, setCategory] = useState("frontend");
  const [language, setLanguage] = useState("javascript");
  const [estimatedMinutes, setEstimatedMinutes] = useState(15);
  const [points, setPoints] = useState(100);
  const [description, setDescription] = useState("");
  const [expectedBehavior, setExpectedBehavior] = useState("");
  const [starterCode, setStarterCode] = useState("");
  
  // Dynamic Arrays
  const [tags, setTags] = useState<string[]>([]);
  const [newTag, setNewTag] = useState("");
  const [hints, setHints] = useState<string[]>([]);
  const [newHint, setNewHint] = useState("");

  const [busy, setBusy] = useState(false);

  useEffect(() => {
    fetchChallenges();
  }, []);

  const fetchChallenges = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/challenges");
      if (!res.ok) throw new Error("Failed to load challenges");
      const data = await res.json();
      setChallenges(data);
    } catch (err) {
      toast.error("Failed to load challenges list.");
    } finally {
      setLoading(false);
    }
  };

  const openCreateModal = () => {
    setEditingChallenge(null);
    setTitle("");
    setDifficulty("medium");
    setCategory("frontend");
    setLanguage("javascript");
    setEstimatedMinutes(15);
    setPoints(100);
    setDescription("");
    setExpectedBehavior("");
    setStarterCode("");
    setTags([]);
    setHints([]);
    setModalOpen(true);
  };

  const openEditModal = (ch: Challenge) => {
    setEditingChallenge(ch);
    setTitle(ch.title);
    setDifficulty(ch.difficulty);
    setCategory(ch.category);
    setLanguage(ch.language);
    setEstimatedMinutes(ch.estimatedMinutes);
    setPoints(ch.points);
    setDescription(ch.description);
    setExpectedBehavior(ch.expectedBehavior);
    setStarterCode(ch.starterCode);
    setTags(JSON.parse(ch.tags) as string[]);
    setHints(JSON.parse(ch.hints) as string[]);
    setModalOpen(true);
  };

  const addTag = () => {
    if (newTag.trim() && !tags.includes(newTag.trim())) {
      setTags([...tags, newTag.trim()]);
      setNewTag("");
    }
  };

  const removeTag = (index: number) => {
    setTags(tags.filter((_, i) => i !== index));
  };

  const addHint = () => {
    if (newHint.trim() && !hints.includes(newHint.trim())) {
      setHints([...hints, newHint.trim()]);
      setNewHint("");
    }
  };

  const removeHint = (index: number) => {
    setHints(hints.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !description.trim() || !expectedBehavior.trim() || !starterCode.trim()) {
      toast.error("Please fill in all required fields.");
      return;
    }

    setBusy(true);

    const payload = {
      title,
      difficulty,
      category,
      language,
      estimatedMinutes,
      points,
      description,
      expectedBehavior,
      starterCode,
      tags,
      hints,
    };

    try {
      const url = editingChallenge 
        ? `/api/admin/challenges/${editingChallenge.id}`
        : "/api/admin/challenges";
        
      const method = editingChallenge ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to save challenge");
      }

      toast.success(editingChallenge ? "Challenge updated successfully!" : "Challenge created successfully!");
      setModalOpen(false);
      fetchChallenges();
    } catch (err: any) {
      toast.error(err.message || "An error occurred.");
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this challenge? This will also purge all related submissions and evaluations.")) {
      return;
    }

    try {
      const res = await fetch(`/api/admin/challenges/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to delete challenge");
      }

      toast.success("Challenge deleted successfully!");
      fetchChallenges();
    } catch (err: any) {
      toast.error(err.message || "Failed to delete challenge");
    }
  };

  const getDifficultyBadgeColor = (diff: string) => {
    switch (diff) {
      case "easy": return "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20";
      case "medium": return "bg-amber-500/10 text-amber-400 border border-amber-500/20";
      case "hard": return "bg-rose-500/10 text-rose-400 border border-rose-500/20";
      case "expert": return "bg-purple-500/10 text-purple-400 border border-purple-500/20";
      default: return "bg-zinc-500/10 text-zinc-400 border border-zinc-500/20";
    }
  };

  return (
    <div className="min-h-[calc(100vh-65px)] max-w-7xl mx-auto px-6 py-12">
      {/* HEADER SECTION */}
      <div className="mb-4">
        <Link
          href="/admin"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-fg-subtle hover:text-orange-500 transition-colors"
        >
          <ArrowLeft size={13} /> Back to Admin Control Center
        </Link>
      </div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-1.5 px-2 py-0.5 mb-2 bg-rose-500/10 border border-rose-500/25 rounded-sm w-fit">
            <ShieldAlert size={12} className="text-rose-500 animate-pulse" />
            <span className="font-mono text-[10px] uppercase text-rose-400 font-bold">
              ADMIN CONTROL CENTER
            </span>
          </div>
          <h1 className="font-display text-3xl font-medium tracking-tight">Challenge Management</h1>
          <p className="text-xs text-fg-subtle font-mono mt-1">Configure telemetry nodes and sandboxed incidents</p>
        </div>

        <button
          onClick={openCreateModal}
          className="btn-primary px-5 py-2.5 rounded-sm text-xs font-semibold flex items-center gap-2 self-start sm:self-center"
        >
          <Plus size={14} /> NEW INCIDENT
        </button>
      </div>

      {/* CHALLENGES TABLE/GRID */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 gap-3 surface border border-theme">
          <Loader2 className="animate-spin text-amber-500" size={32} />
          <p className="font-mono text-fg-subtle text-xs">COLLECTING INCIDENT NODE STATE...</p>
        </div>
      ) : challenges.length === 0 ? (
        <div className="panel p-12 text-center text-fg-subtle font-mono text-sm border-dashed">
          No incidents logged in the master server. Click "New Incident" to seed.
        </div>
      ) : (
        <div className="panel overflow-hidden rounded-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse font-mono text-xs">
              <thead>
                <tr className="border-b border-theme surface-2">
                  <th className="p-4 text-fg-subtle font-bold uppercase tracking-wider">Title</th>
                  <th className="p-4 text-fg-subtle font-bold uppercase tracking-wider">Difficulty</th>
                  <th className="p-4 text-fg-subtle font-bold uppercase tracking-wider">Category</th>
                  <th className="p-4 text-fg-subtle font-bold uppercase tracking-wider">Language</th>
                  <th className="p-4 text-fg-subtle font-bold uppercase tracking-wider text-center">Telemetry Pt</th>
                  <th className="p-4 text-fg-subtle font-bold uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)] surface">
                {challenges.map((ch) => (
                  <tr key={ch.id} className="hover:surface-2 transition-colors">
                    <td className="p-4 font-sans font-medium text-fg max-w-xs truncate">{ch.title}</td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded-sm uppercase text-[9px] font-bold ${getDifficultyBadgeColor(ch.difficulty)}`}>
                        {ch.difficulty}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className="text-fg-muted uppercase text-[10px] surface-2 border border-theme px-1.5 py-0.5 rounded-sm">
                        {ch.category}
                      </span>
                    </td>
                    <td className="p-4 flex items-center gap-1.5 text-fg-muted">
                      <Code2 size={12} className="text-amber-500" />
                      <span>{ch.language}</span>
                    </td>
                    <td className="p-4 text-center font-bold text-amber-500">{ch.points}</td>
                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => openEditModal(ch)}
                          title="Edit Incident"
                          className="p-1.5 rounded-sm btn-ghost hover:text-white transition-colors"
                        >
                          <Edit2 size={13} />
                        </button>
                        <button
                          onClick={() => handleDelete(ch.id)}
                          title="Purge Incident"
                          className="p-1.5 rounded-sm btn-ghost hover:text-rose-400 transition-colors"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* FORM MODAL (GLASS SLIDE PANEL) */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/60 backdrop-blur-sm transition-all duration-300">
          <div className="w-full max-w-2xl h-full page-bg border-l border-theme p-8 overflow-y-auto flex flex-col justify-between">
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-6 border-b border-theme">
              <div>
                <span className="cat-tag font-mono">{editingChallenge ? "[RECONFIGURING INCIDENT]" : "[NEW MASTER SEED]"}</span>
                <h2 className="font-display text-2xl font-medium tracking-tight mt-1">
                  {editingChallenge ? "Reconfigure Incident" : "Initialize Incident"}
                </h2>
              </div>
              <button
                onClick={() => setModalOpen(false)}
                className="p-1.5 rounded-sm btn-ghost hover:text-fg transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Modal Body Form */}
            <form onSubmit={handleSubmit} className="flex-1 space-y-6 py-6 font-sans">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="cat-tag block mb-2">Challenge Title (Required)</label>
                  <input
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Memory Leak: Event Listener Mismatch"
                    className="w-full surface-2 border border-theme px-3 py-2 rounded-sm font-mono text-xs text-fg focus:border-amber-500 outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="cat-tag block mb-2">Difficulty</label>
                  <select
                    value={difficulty}
                    onChange={(e) => setDifficulty(e.target.value)}
                    className="w-full surface-2 border border-theme px-3 py-2 rounded-sm font-mono text-xs text-fg focus:border-amber-500 outline-none transition-colors"
                  >
                    <option value="easy">Easy</option>
                    <option value="medium">Medium</option>
                    <option value="hard">Hard</option>
                    <option value="expert">Expert</option>
                  </select>
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <label className="cat-tag block mb-2">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full surface-2 border border-theme px-3 py-2 rounded-sm font-mono text-xs text-fg focus:border-amber-500 outline-none transition-colors"
                  >
                    <option value="frontend">Frontend</option>
                    <option value="backend">Backend</option>
                    <option value="ai_ml">AI / ML</option>
                    <option value="devops">DevOps</option>
                    <option value="cybersecurity">Cybersecurity</option>
                    <option value="production_incident">Production Incident</option>
                    <option value="game_dev">Game Dev</option>
                  </select>
                </div>

                <div>
                  <label className="cat-tag block mb-2">Language</label>
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="w-full surface-2 border border-theme px-3 py-2 rounded-sm font-mono text-xs text-fg focus:border-amber-500 outline-none transition-colors"
                  >
                    <option value="javascript">JavaScript / TypeScript</option>
                    <option value="python">Python</option>
                    <option value="dockerfile">Dockerfile</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="cat-tag block mb-2">Est. Min</label>
                    <input
                      type="number"
                      required
                      min={1}
                      value={estimatedMinutes}
                      onChange={(e) => setEstimatedMinutes(parseInt(e.target.value) || 15)}
                      className="w-full surface-2 border border-theme px-3 py-2 rounded-sm font-mono text-xs text-fg focus:border-amber-500 outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="cat-tag block mb-2">Points</label>
                    <input
                      type="number"
                      required
                      min={10}
                      value={points}
                      onChange={(e) => setPoints(parseInt(e.target.value) || 100)}
                      className="w-full surface-2 border border-theme px-3 py-2 rounded-sm font-mono text-xs text-fg focus:border-amber-500 outline-none transition-colors"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="cat-tag block mb-2">Scenario / Description (Required)</label>
                <textarea
                  required
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Outline the incident or bug scenario..."
                  className="w-full bg-black border border-white/10 px-3 py-2 rounded-sm font-mono text-xs text-white focus:border-amber-500 outline-none transition-colors resize-none"
                />
              </div>

              <div>
                <label className="cat-tag block mb-2">Expected Behavior (Required)</label>
                <textarea
                  required
                  rows={2}
                  value={expectedBehavior}
                  onChange={(e) => setExpectedBehavior(e.target.value)}
                  placeholder="Describe the expected patched functionality..."
                  className="w-full bg-black border border-white/10 px-3 py-2 rounded-sm font-mono text-xs text-white focus:border-amber-500 outline-none transition-colors resize-none"
                />
              </div>

              <div>
                <label className="cat-tag block mb-2">Starter Code (Required)</label>
                <textarea
                  required
                  rows={6}
                  value={starterCode}
                  onChange={(e) => setStarterCode(e.target.value)}
                  placeholder="// Broken starter code here..."
                  className="w-full surface-2 border border-theme px-3 py-2.5 rounded-sm font-mono text-xs text-fg-muted focus:border-amber-500 outline-none resize-none transition-colors"
                />
              </div>

              {/* DYNAMIC TAGS */}
              <div>
                <label className="cat-tag block mb-2">Tags</label>
                <div className="flex gap-2 mb-2">
                  <input
                    value={newTag}
                    onChange={(e) => setNewTag(e.target.value)}
                    placeholder="e.g. ssr"
                    className="flex-1 surface-2 border border-theme px-3 py-1.5 rounded-sm font-mono text-xs text-fg focus:border-amber-500 outline-none transition-colors"
                  />
                  <button
                    type="button"
                    onClick={addTag}
                    className="btn-ghost flex items-center justify-center p-2 rounded-sm"
                  >
                    <PlusCircle size={16} />
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {tags.map((t, idx) => (
                    <span key={idx} className="flex items-center gap-1 font-mono text-[10px] surface-2 border border-theme px-2 py-0.5 rounded-sm text-fg-muted">
                      {t}
                      <button type="button" onClick={() => removeTag(idx)} className="hover:text-rose-400">
                        <X size={10} />
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              {/* DYNAMIC HINTS */}
              <div>
                <label className="cat-tag block mb-2">Hints</label>
                <div className="flex gap-2 mb-2">
                  <input
                    value={newHint}
                    onChange={(e) => setNewHint(e.target.value)}
                    placeholder="Provide a debugging clue..."
                    className="flex-1 surface-2 border border-theme px-3 py-1.5 rounded-sm font-mono text-xs text-fg focus:border-amber-500 outline-none transition-colors"
                  />
                  <button
                    type="button"
                    onClick={addHint}
                    className="btn-ghost flex items-center justify-center p-2 rounded-sm"
                  >
                    <PlusCircle size={16} />
                  </button>
                </div>
                <ul className="space-y-1.5 font-mono text-[11px] text-fg-muted">
                  {hints.map((h, idx) => (
                    <li key={idx} className="flex items-start justify-between gap-4 p-2 surface-2 border border-theme rounded-sm">
                      <span className="flex-1 text-left">{h}</span>
                      <button type="button" onClick={() => removeHint(idx)} className="hover:text-rose-400 self-center">
                        <X size={12} />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </form>

            {/* Modal Footer Buttons */}
            <div className="border-t border-theme pt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                disabled={busy}
                className="px-5 py-2.5 rounded-sm text-xs font-mono text-fg-muted hover:text-fg transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                disabled={busy}
                className="px-6 py-2.5 rounded-sm btn-primary text-xs font-semibold flex items-center gap-2 disabled:opacity-50"
              >
                {busy ? (
                  <>
                    <Loader2 size={14} className="animate-spin" /> COMMITTING...
                  </>
                ) : (
                  <>
                    <Cpu size={14} /> {editingChallenge ? "COMMIT CHANGES" : "SEED INCIDENT"}
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
