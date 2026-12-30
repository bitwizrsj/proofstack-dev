"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { ArrowLeft, MailCheck } from "lucide-react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [devResetUrl, setDevResetUrl] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setDevResetUrl(null);
    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.message || "Request failed");
        return;
      }
      setSubmitted(true);
      if (data.devResetUrl) {
        setDevResetUrl(data.devResetUrl);
      }
      toast.success("Reset instructions generated");
    } catch {
      toast.error("Unable to send reset request");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-65px)] flex items-center justify-center px-6 bg-grid-dense">
      <div className="w-full max-w-sm panel p-8 rounded-sm">
        <p className="cat-tag mb-2">RECOVERY</p>
        <h1 className="font-display text-2xl font-medium tracking-tight mb-2">
          Forgot password
        </h1>
        <p className="text-xs text-zinc-500 mb-6">
          Enter your account email and we&apos;ll generate a 15-minute password reset link.
        </p>

        {!submitted ? (
          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="cat-tag block mb-2">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full bg-zinc-50 dark:bg-black border border-zinc-300 dark:border-white/10 text-zinc-900 dark:text-zinc-100 px-3 py-2.5 rounded-sm font-mono text-sm focus:border-amber-500 focus:bg-white dark:focus:bg-black outline-none transition-colors"
              />
            </div>
            <button
              disabled={busy}
              type="submit"
              className="w-full btn-primary py-2.5 rounded-sm text-sm font-medium disabled:opacity-50"
            >
              {busy ? "Sending link…" : "Send reset link"}
            </button>
          </form>
        ) : (
          <div className="space-y-4">
            <div className="p-3.5 rounded-sm border border-emerald-500/30 bg-emerald-500/10 text-xs text-emerald-700 dark:text-emerald-300 flex items-start gap-2.5">
              <MailCheck size={16} className="shrink-0 mt-0.5" />
              <span>
                If an account exists for <strong>{email}</strong>, a reset link has been sent.
              </span>
            </div>

            {devResetUrl && (
              <div className="p-3 rounded-sm border border-amber-500/30 bg-amber-500/10 text-xs space-y-2">
                <p className="font-mono font-semibold text-amber-600 dark:text-amber-400">
                  Local Dev Mode (no RESEND_API_KEY configured):
                </p>
                <Link
                  href={devResetUrl}
                  className="inline-block w-full text-center py-2 px-3 rounded-sm bg-amber-500 hover:bg-amber-400 text-black font-mono font-bold transition-colors"
                >
                  Open Reset Password Page →
                </Link>
              </div>
            )}

            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setDevResetUrl(null);
              }}
              className="w-full py-2 text-xs font-mono text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors"
            >
              Try another email
            </button>
          </div>
        )}

        <p className="mt-6 text-sm text-zinc-500">
          <Link href="/login" className="inline-flex items-center gap-1.5 text-amber-500 hover:underline">
            <ArrowLeft size={14} /> Back to Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
