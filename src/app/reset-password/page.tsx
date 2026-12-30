"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { Eye, EyeOff, ArrowLeft } from "lucide-react";

function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token") || "";

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) {
      toast.error("Missing reset token");
      return;
    }
    if (password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }
    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    setBusy(true);
    try {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.message || "Reset failed");
        return;
      }
      toast.success("Password updated! Sign in with your new password.");
      router.push("/login");
    } catch {
      toast.error("Unable to reset password");
    } finally {
      setBusy(false);
    }
  };

  if (!token) {
    return (
      <div className="space-y-4">
        <p className="text-xs text-rose-500 font-mono">
          Invalid or missing reset token. Request a new password reset link.
        </p>
        <Link
          href="/forgot-password"
          className="inline-block w-full text-center btn-primary py-2.5 rounded-sm text-sm font-medium"
        >
          Request New Link
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div>
        <label className="cat-tag block mb-2">New Password</label>
        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-zinc-50 dark:bg-black border border-zinc-300 dark:border-white/10 text-zinc-900 dark:text-zinc-100 pl-3 pr-10 py-2.5 rounded-sm font-mono text-sm focus:border-amber-500 focus:bg-white dark:focus:bg-black outline-none transition-colors"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300 transition-colors focus:outline-none"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>
      </div>

      <div>
        <label className="cat-tag block mb-2">Confirm Password</label>
        <input
          type={showPassword ? "text" : "password"}
          required
          minLength={6}
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          className="w-full bg-zinc-50 dark:bg-black border border-zinc-300 dark:border-white/10 text-zinc-900 dark:text-zinc-100 px-3 py-2.5 rounded-sm font-mono text-sm focus:border-amber-500 focus:bg-white dark:focus:bg-black outline-none transition-colors"
        />
      </div>

      <button
        disabled={busy}
        type="submit"
        className="w-full btn-primary py-2.5 rounded-sm text-sm font-medium disabled:opacity-50"
      >
        {busy ? "Updating…" : "Update password"}
      </button>
    </form>
  );
}

export default function ResetPasswordPage() {
  return (
    <div className="min-h-[calc(100vh-65px)] flex items-center justify-center px-6 bg-grid-dense">
      <div className="w-full max-w-sm panel p-8 rounded-sm">
        <p className="cat-tag mb-2">RECOVERY</p>
        <h1 className="font-display text-2xl font-medium tracking-tight mb-6">
          Set new password
        </h1>
        <Suspense fallback={<p className="text-xs font-mono text-zinc-500">Loading…</p>}>
          <ResetPasswordForm />
        </Suspense>
        <p className="mt-6 text-sm text-zinc-500">
          <Link href="/login" className="inline-flex items-center gap-1.5 text-amber-500 hover:underline">
            <ArrowLeft size={14} /> Back to Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
