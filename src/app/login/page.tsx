"use client";

import { useState } from "react";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await signIn("credentials", {
        redirect: false,
        email,
        password,
      });

      if (res?.error) {
        toast.error("Invalid credentials");
      } else {
        toast.success("Welcome back.");
        router.push("/dashboard");
        router.refresh();
      }
    } catch (err) {
      toast.error("Login failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-65px)] flex items-center justify-center px-6 bg-grid-dense">
      <div className="w-full max-w-sm panel p-8 rounded-sm">
        <p className="cat-tag mb-2">ACCESS</p>
        <h1 className="font-display text-2xl font-medium tracking-tight mb-6">Sign in</h1>
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="cat-tag block mb-2">Email</label>
            <input
              type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-black border border-white/10 px-3 py-2.5 rounded-sm font-mono text-sm focus:border-amber-500 outline-none transition-colors"
            />
          </div>
          <div>
            <label className="cat-tag block mb-2">Password</label>
            <input
              type="password" required value={password} onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-black border border-white/10 px-3 py-2.5 rounded-sm font-mono text-sm focus:border-amber-500 outline-none transition-colors"
            />
          </div>
          <button
            disabled={busy} type="submit"
            className="w-full btn-primary py-2.5 rounded-sm text-sm font-medium disabled:opacity-50"
          >
            {busy ? "Signing in…" : "Sign in"}
          </button>
        </form>
        <p className="mt-6 text-sm text-zinc-500">
          No account? <Link href="/register" className="text-amber-500 hover:underline">Create one</Link>
        </p>
      </div>
    </div>
  );
}
