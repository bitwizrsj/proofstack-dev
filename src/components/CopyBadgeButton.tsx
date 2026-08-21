"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";

export default function CopyBadgeButton({ label, value }: { label: string; value: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback for older browsers
      const el = document.createElement("textarea");
      el.value = value;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <button
      onClick={handleCopy}
      className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-sm border text-xs font-mono transition-all ${
        copied
          ? "border-emerald-500/30 bg-emerald-500/5 text-emerald-400"
          : "border-theme surface-2 text-fg-muted hover:border-amber-500 hover:text-amber-500"
      }`}
    >
      <span className="truncate">{copied ? "Copied!" : label}</span>
      {copied ? <Check size={13} /> : <Copy size={13} />}
    </button>
  );
}
