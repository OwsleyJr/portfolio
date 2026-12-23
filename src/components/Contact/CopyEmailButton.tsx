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
      className="px-3 py-1.5 font-mono text-xs font-medium rounded-md bg-stone-900 hover:bg-stone-800 text-stone-200 border border-stone-800 hover:border-amber-400/40 transition-colors cursor-pointer shrink-0"
    >
      {copied ? "Copied!" : "Copy"}
    </button>
  );
}
