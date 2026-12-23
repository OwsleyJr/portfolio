"use client";

import { useState } from "react";

export default function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? "Email address copied" : "Copy email address"}
      className="px-3 py-1.5 font-mono text-xs font-medium rounded-md bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 hover:border-orange-400/35 transition-colors cursor-pointer shrink-0"
    >
      {copied ? "Copied!" : "Copy"}
    </button>
  );
}
