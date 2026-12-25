"use client";

import { useState } from "react";
import { CheckIcon, CopyIcon } from "../Icons";

export default function CopyEmailButton({
  email,
  compact = false,
}: {
  email: string;
  compact?: boolean;
}) {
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
      className={`inline-flex items-center gap-1.5 font-mono text-xs font-medium rounded-lg border transition-colors cursor-pointer shrink-0 ${
        compact ? "px-2.5 py-1" : "h-8 px-3"
      } ${
        copied
          ? "bg-accent-600/10 text-accent-700 border-accent-600/30 dark:bg-accent-400/10 dark:text-accent-300 dark:border-accent-400/30"
          : "bg-stone-50 border-stone-200 text-zinc-600 hover:text-accent-600 hover:border-accent-600/30 hover:bg-accent-600/10 dark:bg-slate-900/70 dark:border-slate-800 dark:text-slate-300 dark:hover:text-accent-400 dark:hover:border-accent-400/30 dark:hover:bg-accent-400/10"
      }`}
    >
      {copied ? (
        <>
          <CheckIcon className="w-3.5 h-3.5" />
          <span>Copied</span>
        </>
      ) : (
        <>
          <CopyIcon className="w-3.5 h-3.5" />
          <span>Copy</span>
        </>
      )}
    </button>
  );
}
