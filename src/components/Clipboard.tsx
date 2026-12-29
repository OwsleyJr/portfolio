"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";

type CopyState = "idle" | "copied" | "failed";

export function useClipboard(text: string, onCopied?: () => void) {
  const [state, setState] = useState<CopyState>("idle");
  const attempt = useRef(0);
  const timer = useRef<number | undefined>(undefined);

  // A pending browser write cannot be canceled. Ignore its eventual result.
  const invalidate = useCallback(() => {
    attempt.current++;
    window.clearTimeout(timer.current);
  }, []);
  const reset = useCallback(() => {
    invalidate();
    setState("idle");
  }, [invalidate]);
  useLayoutEffect(() => {
    reset();
    return invalidate;
  }, [text, reset, invalidate]);

  const copy = useCallback(async () => {
    reset();
    const id = attempt.current;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      if (attempt.current === id) setState("failed");
      return;
    }
    if (attempt.current !== id) return;
    setState("copied");
    timer.current = window.setTimeout(
      () => {
        reset();
        onCopied?.();
      },
      onCopied ? 600 : 2000,
    );
  }, [text, reset, onCopied]);

  return { copy, reset, state, copied: state === "copied" };
}

export function CopyFeedback({
  state,
  text,
  label,
}: {
  state: CopyState;
  text: string;
  label: string;
}) {
  return (
    <div
      className={
        state === "failed"
          ? "w-full min-w-0 p-2 text-sm text-zinc-900 dark:text-slate-100"
          : "sr-only"
      }
    >
      <p role="status">
        {state === "copied" && `${label} copied.`}
        {state === "failed" &&
          `Couldn't copy. Select the ${label.toLowerCase()} below and copy it manually.`}
      </p>
      {state === "failed" && (
        <textarea
          aria-label={`${label} to copy`}
          readOnly
          rows={text.includes("\n") ? 6 : 1}
          value={text}
          onFocus={(e) => e.currentTarget.select()}
          className="mt-2 block w-full rounded border bg-transparent p-1 font-mono text-base select-text"
        />
      )}
    </div>
  );
}
