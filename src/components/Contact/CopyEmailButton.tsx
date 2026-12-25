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
      className={`inline-flex items-center gap-1.5 font-mono text-xs font-medium rounded-md border transition-colors cursor-pointer shrink-0 ${
        compact ? "px-2.5 py-1" : "px-3 py-1.5"
      } ${
        copied
          ? "bg-accent-600/10 text-accent-700 border-accent-600/30 dark:bg-accent-400/10 dark:text-accent-300 dark:border-accent-400/30"
          : "bg-stone-100 hover:bg-stone-200 text-zinc-800 border-stone-300 hover:border-accent-600/40 dark:bg-slate-900 dark:hover:bg-slate-800 dark:text-slate-200 dark:border-slate-700 dark:hover:border-accent-400/40"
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
