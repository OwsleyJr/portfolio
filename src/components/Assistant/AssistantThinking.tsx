"use client";

import { motion } from "framer-motion";

export default function AssistantThinking({
  query,
  compact = false,
}: {
  query?: string;
  compact?: boolean;
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={compact ? "p-3 space-y-3" : "p-4 sm:p-5 space-y-3.5"}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0 space-y-1">
          <div className="inline-flex items-center gap-2 rounded-md bg-stone-100 dark:bg-slate-900 border border-stone-200 dark:border-slate-800 px-2.5 py-1 font-mono text-[11px] text-zinc-600 dark:text-slate-300">
            <span className="inline-flex items-center gap-1" aria-hidden="true">
              {[0, 1, 2].map((i) => (
                <motion.span
                  key={i}
                  className="h-1.5 w-1.5 rounded-full bg-accent-600 dark:bg-accent-400"
                  animate={{ opacity: [0.3, 1, 0.3], y: [0, -2, 0] }}
                  transition={{
                    duration: 0.9,
                    repeat: Infinity,
                    delay: i * 0.16,
                    ease: "easeInOut",
                  }}
                />
              ))}
            </span>
            <span>Thinking…</span>
          </div>
          {query && (
            <p className="text-xs text-zinc-500 dark:text-slate-400 truncate">
              Prompt: &ldquo;{query}&rdquo;
            </p>
          )}
        </div>
      </div>

      {/* Subtle skeleton lines */}
      <div className="space-y-2 pt-0.5" aria-hidden="true">
        <div className="h-3 w-11/12 rounded-full bg-stone-200/80 dark:bg-slate-800/80 animate-pulse" />
        <div className="h-3 w-4/5 rounded-full bg-stone-200/70 dark:bg-slate-800/70 animate-pulse" />
        <div className="h-3 w-3/5 rounded-full bg-stone-200/50 dark:bg-slate-800/50 animate-pulse" />
      </div>
    </div>
  );
}
