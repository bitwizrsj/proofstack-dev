"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import { X, Lock, CheckCircle2, CreditCard, Globe, Loader2, ShieldCheck } from "lucide-react";
import { useUserRegion, type RegionChoice } from "@/components/TrackPriceLabel";

declare global {
  interface Window {
    Razorpay?: any;
  }
}

interface TrackCheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  trackId: "java" | "javascript" | "react";
  courseTitle: string;
  priceInr: number;
  priceUsd: number;
  totalQuestions: number;
  totalModules: number;
  isAuthenticated: boolean;
  initialRegion?: RegionChoice | "auto";
}

function loadRazorpayScript(): Promise<boolean> {
  if (typeof window === "undefined") return Promise.resolve(false);
  if (window.Razorpay) return Promise.resolve(true);

  return new Promise((resolve) => {
    const existing = document.querySelector<HTMLScriptElement>(
      'script[src="https://checkout.razorpay.com/v1/checkout.js"]'
    );
    if (existing) {
      existing.addEventListener("load", () => resolve(true));
      existing.addEventListener("error", () => resolve(false));
      return;
    }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export default function TrackCheckoutModal({
  isOpen,
  onClose,
  trackId,
  courseTitle,
  priceInr,
  priceUsd,
  totalQuestions,
  totalModules,
  isAuthenticated,
  initialRegion = "auto",
}: TrackCheckoutModalProps) {
  const router = useRouter();
  const region = useUserRegion(initialRegion, isOpen);
  const [busy, setBusy] = useState(false);

  if (!isOpen) return null;

  const isIndia = region === "india";

  const handleRazorpay = async () => {
    setBusy(true);
    try {
      const loaded = await loadRazorpayScript();
      if (!loaded || !window.Razorpay) {
        toast.error("Could not load Razorpay checkout. Please try again.");
        setBusy(false);
        return;
      }

      const orderRes = await fetch("/api/payments/razorpay/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ trackId }),
      });

      const orderData = await orderRes.json();
      if (!orderRes.ok) {
        toast.error(orderData.message || "Unable to start Razorpay checkout.");
        setBusy(false);
        return;
      }

      const rzp = new window.Razorpay({
        key: orderData.keyId,
        amount: orderData.amount,
        currency: orderData.currency,
        name: "code.gessions",
        description: `${courseTitle} — Full Track Unlock`,
        order_id: orderData.orderId,
        prefill: {
          name: orderData.user?.name || "",
          email: orderData.user?.email || "",
        },
        theme: { color: "#f97316" },
        handler: async (response: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          try {
            const verifyRes = await fetch("/api/payments/razorpay/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(response),
            });
            const verifyData = await verifyRes.json();
            if (!verifyRes.ok || !verifyData.unlocked) {
              toast.error(verifyData.message || "Payment verification failed.");
              return;
            }
            toast.success(`${courseTitle} unlocked! Enjoy all challenges.`);
            onClose();
            router.refresh();
          } catch {
            toast.error("Verification failed. Please refresh if payment succeeded.");
          } finally {
            setBusy(false);
          }
        },
        modal: {
          ondismiss: () => setBusy(false),
        },
      });

      rzp.on("payment.failed", (err: any) => {
        toast.error(err?.error?.description || "Payment failed. Please try again.");
        setBusy(false);
      });

      rzp.open();
    } catch {
      toast.error("Failed to initiate payment.");
      setBusy(false);
    }
  };

  const handleStripe = async () => {
    setBusy(true);
    try {
      const res = await fetch("/api/payments/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ trackId }),
      });

      const data = await res.json();
      if (!res.ok || !data.url) {
        toast.error(data.message || "Unable to start Stripe checkout.");
        setBusy(false);
        return;
      }

      window.location.href = data.url;
    } catch {
      toast.error("Failed to connect to Stripe checkout.");
      setBusy(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white dark:bg-[#1e1e1e] border border-slate-200 dark:border-white/10 rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-5 relative">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close checkout"
          className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
        >
          <X size={16} />
        </button>

        <div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-orange-50 dark:bg-orange-950/30 border border-orange-200 dark:border-orange-500/20 text-orange-600 dark:text-orange-400 font-mono text-[10px] font-bold uppercase mb-2">
            <Lock size={11} />
            Lifetime Track Access
          </span>
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            Unlock Full {courseTitle}
          </h2>
          <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1">
            Module 1 is free. Pay once to unlock all {totalModules} modules and {totalQuestions} challenges.
          </p>
        </div>

        {/* Single Region-Matched Price Box */}
        <div className="p-4 rounded-xl border border-orange-500/40 bg-orange-50/60 dark:bg-orange-500/10 flex items-center justify-between">
          <div>
            <div className="text-xs font-mono font-bold text-slate-800 dark:text-zinc-100">
              {isIndia ? "Full Track Access (India)" : "Full Track Access"}
            </div>
            <p className="text-[11px] text-slate-500 dark:text-zinc-400 mt-0.5">
              {isIndia ? "UPI, Cards, Netbanking, Wallets" : "Credit/Debit Cards, Apple Pay"}
            </p>
          </div>
          <div className="text-right">
            <span className="font-display text-2xl font-bold text-orange-600 dark:text-orange-400">
              {isIndia ? `₹${priceInr}` : `$${priceUsd}`}
            </span>
            <div className="text-[10px] font-mono text-slate-400 uppercase">
              {isIndia ? "INR · One-time" : "USD · One-time"}
            </div>
          </div>
        </div>

        {/* Included perks */}
        <div className="bg-slate-50 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/10 rounded-xl p-3.5 space-y-2 text-xs text-slate-600 dark:text-zinc-300">
          <div className="flex items-center gap-2">
            <CheckCircle2 size={13} className="text-emerald-500 shrink-0" />
            <span>All {totalModules} modules &amp; {totalQuestions} runnable problems</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 size={13} className="text-emerald-500 shrink-0" />
            <span>In-browser compilation &amp; automated test grading</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 size={13} className="text-emerald-500 shrink-0" />
            <span>One-time payment — no recurring subscription</span>
          </div>
        </div>

        {!isAuthenticated ? (
          <Link
            href="/login"
            className="w-full py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
          >
            Sign in to Purchase
          </Link>
        ) : isIndia ? (
          <button
            type="button"
            onClick={handleRazorpay}
            disabled={busy}
            className="w-full py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-sm transition-colors disabled:opacity-60 cursor-pointer"
          >
            {busy ? <Loader2 size={14} className="animate-spin" /> : <CreditCard size={14} />}
            <span>{busy ? "Opening Razorpay..." : `Pay ₹${priceInr} INR via Razorpay`}</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={handleStripe}
            disabled={busy}
            className="w-full py-3 rounded-xl bg-slate-900 hover:bg-orange-500 dark:bg-white dark:text-slate-900 dark:hover:bg-orange-500 dark:hover:text-white text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-sm transition-colors disabled:opacity-60 cursor-pointer"
          >
            {busy ? <Loader2 size={14} className="animate-spin" /> : <Globe size={14} />}
            <span>{busy ? "Redirecting to Stripe..." : `Pay $${priceUsd} USD via Stripe`}</span>
          </button>
        )}

        <p className="text-[10px] font-mono text-slate-400 flex items-center justify-center gap-1.5">
          <ShieldCheck size={12} className="text-emerald-500" />
          <span>Secured by {isIndia ? "Razorpay" : "Stripe"} · Instant unlock</span>
        </p>
      </div>
    </div>
  );
}
