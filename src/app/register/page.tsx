"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { toast } from "sonner";
import { Eye, EyeOff } from "lucide-react";

export default function Register() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", username: "", email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);

  const upd = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Registration failed");
      }

      toast.success("Welcome to code.gessions.");
      
      const signInRes = await signIn("credentials", {
        redirect: false,
        email: form.email,
        password: form.password,
      });

      if (!signInRes?.error) {
        router.push("/dashboard");
        router.refresh();
      } else {
        router.push("/login");
      }
    } catch (err: any) {
      toast.error(err.message || "Registration failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-65px)] flex items-center justify-center px-6 bg-grid-dense">
      <div className="w-full max-w-sm panel p-8 rounded-sm">
        <p className="cat-tag mb-2">ONBOARDING</p>
        <h1 className="font-display text-2xl font-medium tracking-tight mb-6">Create profile</h1>
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="cat-tag block mb-2">Full name</label>
            <input required value={form.name} onChange={upd("name")}
              className="w-full bg-zinc-50 dark:bg-black border border-zinc-300 dark:border-white/10 text-zinc-900 dark:text-zinc-100 px-3 py-2.5 rounded-sm font-mono text-sm focus:border-amber-500 focus:bg-white dark:focus:bg-black outline-none transition-colors" />
          </div>
          <div>
            <label className="cat-tag block mb-2">Username</label>
            <input required minLength={3} value={form.username} onChange={upd("username")}
              pattern="[a-zA-Z0-9_-]+"
              className="w-full bg-zinc-50 dark:bg-black border border-zinc-300 dark:border-white/10 text-zinc-900 dark:text-zinc-100 px-3 py-2.5 rounded-sm font-mono text-sm focus:border-amber-500 focus:bg-white dark:focus:bg-black outline-none transition-colors" />
          </div>
          <div>
            <label className="cat-tag block mb-2">Email</label>
            <input type="email" required value={form.email} onChange={upd("email")}
              className="w-full bg-zinc-50 dark:bg-black border border-zinc-300 dark:border-white/10 text-zinc-900 dark:text-zinc-100 px-3 py-2.5 rounded-sm font-mono text-sm focus:border-amber-500 focus:bg-white dark:focus:bg-black outline-none transition-colors" />
          </div>
          <div>
            <label className="cat-tag block mb-2">Password</label>
            <div className="relative">
              <input type={showPassword ? "text" : "password"} required minLength={8} value={form.password} onChange={upd("password")}
                className="w-full bg-zinc-50 dark:bg-black border border-zinc-300 dark:border-white/10 text-zinc-900 dark:text-zinc-100 pl-3 pr-10 py-2.5 rounded-sm font-mono text-sm focus:border-amber-500 focus:bg-white dark:focus:bg-black outline-none transition-colors" />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300 transition-colors focus:outline-none"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            <p className="text-xs text-zinc-500 mt-1.5 font-mono">min. 8 characters</p>
          </div>
          <button disabled={busy} type="submit"
            className="w-full btn-primary py-2.5 rounded-sm text-sm font-medium disabled:opacity-50">
            {busy ? "Creating…" : "Create profile"}
          </button>
        </form>
        <p className="mt-6 text-sm text-zinc-500">
          Already onboard? <Link href="/login" className="text-amber-500 hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
