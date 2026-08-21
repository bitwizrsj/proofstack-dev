"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { toast } from "sonner";
import { ShieldCheck, User as UserIcon, Loader2, Save, Key } from "lucide-react";

export default function SettingsPage() {
  const router = useRouter();
  const { data: session, update } = useSession();
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  
  const [form, setForm] = useState({
    name: "",
    username: "",
    email: "",
    bio: "",
    password: "",
    confirmPassword: "",
  });

  useEffect(() => {
    // If the session status is loading, wait. If unauthenticated, redirect.
    if (session === null) {
      router.push("/login");
      return;
    }

    const fetchSettings = async () => {
      try {
        const res = await fetch("/api/user/settings");
        if (!res.ok) {
          throw new Error("Failed to load settings");
        }
        const data = await res.json();
        setForm((prev) => ({
          ...prev,
          name: data.name || "",
          username: data.username || "",
          email: data.email || "",
          bio: data.bio || "",
        }));
      } catch (err) {
        toast.error("Could not load settings.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (session?.user) {
      fetchSettings();
    }
  }, [session, router]);

  const handleChange = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [k]: e.target.value });
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name.trim() || !form.username.trim()) {
      toast.error("Name and Username are required.");
      return;
    }

    if (form.password) {
      if (form.password.length < 6) {
        toast.error("New password must be at least 6 characters long.");
        return;
      }
      if (form.password !== form.confirmPassword) {
        toast.error("Passwords do not match.");
        return;
      }
    }

    setBusy(true);

    try {
      const res = await fetch("/api/user/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          username: form.username,
          bio: form.bio,
          password: form.password || undefined,
        }),
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to update settings");
      }

      const resData = await res.json();
      toast.success("Settings updated successfully!");
      
      // Update next-auth session client-side
      await update({
        name: form.name,
      });

      // Clear password fields
      setForm((prev) => ({
        ...prev,
        password: "",
        confirmPassword: "",
      }));

      router.refresh();
    } catch (err: any) {
      toast.error(err.message || "Failed to save settings");
    } finally {
      setBusy(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-65px)] flex items-center justify-center bg-grid-dense">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="animate-spin text-amber-500" size={32} />
          <p className="font-mono text-zinc-500 text-xs">LOADING TELEMETRY...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-65px)] max-w-2xl mx-auto px-6 py-12">
      <div className="panel p-8 rounded-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex items-center gap-1.5 px-2 py-0.5 mb-4 bg-amber-500/10 border border-amber-500/25 rounded-sm w-fit">
          <ShieldCheck size={12} className="text-amber-500" />
          <span className="font-mono text-[10px] uppercase text-amber-500 font-bold">
            TECTONIC SETTINGS
          </span>
        </div>

        <h1 className="font-display text-3xl font-medium tracking-tight mb-8">Profile Settings</h1>

        <form onSubmit={submit} className="space-y-6">
          {/* PROFILE INFO SECTION */}
          <div className="space-y-4">
            <h2 className="text-sm font-semibold font-display text-zinc-300 border-b border-white/[0.06] pb-2 flex items-center gap-2">
              <UserIcon size={14} className="text-amber-500" /> Profile Information
            </h2>
            
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="cat-tag block mb-2">Full name</label>
                <input
                  required
                  value={form.name}
                  onChange={handleChange("name")}
                  className="w-full bg-black border border-white/10 px-3 py-2.5 rounded-sm font-mono text-sm focus:border-amber-500 outline-none transition-colors"
                />
              </div>

              <div>
                <label className="cat-tag block mb-2">Username</label>
                <input
                  required
                  pattern="[a-zA-Z0-9_-]+"
                  value={form.username}
                  onChange={handleChange("username")}
                  className="w-full bg-black border border-white/10 px-3 py-2.5 rounded-sm font-mono text-sm focus:border-amber-500 outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="cat-tag block mb-2">Bio</label>
              <textarea
                value={form.bio}
                onChange={handleChange("bio")}
                rows={3}
                placeholder="A short snippet about your engineering philosophy..."
                className="w-full bg-black border border-white/10 px-3 py-2.5 rounded-sm font-mono text-sm focus:border-amber-500 outline-none transition-colors resize-none"
              />
            </div>

            <div>
              <label className="cat-tag block mb-2">Email Address (Read-only)</label>
              <input
                type="email"
                disabled
                value={form.email}
                className="w-full bg-white/[0.02] border border-white/5 px-3 py-2.5 rounded-sm font-mono text-sm text-zinc-500 cursor-not-allowed outline-none"
              />
            </div>
          </div>

          {/* CHANGE PASSWORD SECTION */}
          <div className="space-y-4 pt-4">
            <h2 className="text-sm font-semibold font-display text-zinc-300 border-b border-white/[0.06] pb-2 flex items-center gap-2">
              <Key size={14} className="text-amber-500" /> Security
            </h2>
            
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="cat-tag block mb-2">New Password</label>
                <input
                  type="password"
                  value={form.password}
                  onChange={handleChange("password")}
                  placeholder="••••••••"
                  className="w-full bg-black border border-white/10 px-3 py-2.5 rounded-sm font-mono text-sm focus:border-amber-500 outline-none transition-colors"
                />
                <p className="text-[10px] text-zinc-500 mt-1 font-mono">Leave blank to keep current password</p>
              </div>

              <div>
                <label className="cat-tag block mb-2">Confirm Password</label>
                <input
                  type="password"
                  value={form.confirmPassword}
                  onChange={handleChange("confirmPassword")}
                  placeholder="••••••••"
                  className="w-full bg-black border border-white/10 px-3 py-2.5 rounded-sm font-mono text-sm focus:border-amber-500 outline-none transition-colors"
                />
              </div>
            </div>
          </div>

          {/* SAVE BUTTON */}
          <div className="pt-6 border-t border-white/[0.06] flex justify-end gap-3">
            <button
              type="button"
              onClick={() => router.push("/dashboard")}
              disabled={busy}
              className="px-5 py-2.5 rounded-sm text-xs font-mono text-zinc-400 hover:text-white transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={busy}
              className="px-6 py-2.5 rounded-sm btn-primary text-xs font-semibold flex items-center gap-2 disabled:opacity-50"
            >
              {busy ? (
                <>
                  <Loader2 size={14} className="animate-spin" /> SAVING...
                </>
              ) : (
                <>
                  <Save size={14} /> SAVE CHANGES
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
