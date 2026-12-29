"use client";

import { CopyFeedback, useClipboard } from "../Clipboard";
import { useMemo } from "react";
import { estimateTokenCount, generateLlmsTxt } from "../../data/portfolio";
import { CheckIcon, CopyIcon, ArrowUpRightIcon, TerminalIcon } from "../Icons";
import { useWorkspace } from "../WorkspaceProvider";

const URL_REGEX = /(https?:\/\/[^\s)]+)/g;

function renderWithLinks(text: string, keyPrefix: string) {
  const parts = text.split(URL_REGEX);
  return parts.map((part, idx) => {
    if (part.startsWith("http://") || part.startsWith("https://")) {
      return (
        <a
          key={`${keyPrefix}-${idx}`}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent-700 dark:text-accent-400 underline decoration-accent-600/40 dark:decoration-accent-400/40 underline-offset-2 hover:decoration-accent-600 dark:hover:decoration-accent-400 break-all"
        >
          {part}
        </a>
      );
    }
    return <span key={`${keyPrefix}-${idx}`}>{part}</span>;
  });
}

function renderMarkdownLine(line: string, index: number) {
  const keyPrefix = `line-${index}`;

  if (line.startsWith("# ")) {
    return (
      <span className="font-bold text-accent-700 dark:text-accent-400">
        {line}
      </span>
    );
  }
  if (line.startsWith("## ")) {
    return (
      <span className="font-semibold text-zinc-900 dark:text-white">
        {line}
      </span>
    );
  }
  if (line.startsWith("> ")) {
    return (
      <span className="italic text-zinc-600 dark:text-slate-400">
        {line}
      </span>
    );
  }
  if (line.startsWith("- **")) {
    const endBold = line.indexOf("**", 4);
    if (endBold !== -1) {
      const marker = line.slice(0, 2);
      const boldPart = line.slice(2, endBold + 2);
      const rest = line.slice(endBold + 2);
      return (
        <>
          <span className="text-accent-700 dark:text-accent-400">{marker}</span>
          <span className="font-semibold text-zinc-900 dark:text-slate-100">
            {boldPart}
          </span>
          <span className="text-zinc-700 dark:text-slate-300">
            {renderWithLinks(rest, keyPrefix)}
          </span>
        </>
      );
    }
  }
  if (line.startsWith("- ")) {
    return (
      <>
        <span className="text-accent-700 dark:text-accent-400">- </span>
        <span className="text-zinc-700 dark:text-slate-300">
          {renderWithLinks(line.slice(2), keyPrefix)}
        </span>
      </>
    );
  }
  if (line.startsWith("  ")) {
    return (
      <span className="text-zinc-600 dark:text-slate-400">
        {renderWithLinks(line, keyPrefix)}
      </span>
    );
  }
  return (
    <span className="text-zinc-700 dark:text-slate-300">
      {renderWithLinks(line, keyPrefix)}
    </span>
  );
}

export default function AgentView() {
  const { setViewMode } = useWorkspace();

  const markdown = useMemo(() => generateLlmsTxt(), []);
  const tokenCount = useMemo(() => estimateTokenCount(markdown), [markdown]);
  const lines = useMemo(() => markdown.split("\n"), [markdown]);

  const { copy, state, copied } = useClipboard(markdown);

  return (
    <section className="pt-10 pb-20 sm:pt-14 sm:pb-24">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1.5">
          <p className="font-mono text-xs tracking-widest uppercase text-accent-700 dark:text-accent-400">
            Agent Mode
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Machine-readable profile
          </h1>
          <p className="text-sm text-zinc-600 dark:text-slate-400">
            Canonical Markdown generated from the same data source as the Human
            UI, also served directly at{" "}
            <a
              href="/llms.txt"
              className="font-mono text-accent-700 dark:text-accent-400 underline underline-offset-4 hover:decoration-2"
            >
              /llms.txt
            </a>
            .
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            document.getElementById("human-view")?.focus({ preventScroll: true });
            setViewMode("human");
          }}
          className="inline-flex items-center justify-center rounded-lg border border-stone-200 dark:border-slate-800 bg-white dark:bg-[#151821] hover:border-accent-600/40 dark:hover:border-accent-400/40 px-3 py-1.5 font-mono text-xs font-medium text-zinc-800 dark:text-slate-200 transition-colors cursor-pointer whitespace-nowrap shrink-0 w-fit"
        >
          ← Human view
        </button>
      </div>

      <div className="rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-[#151821] shadow-sm shadow-stone-900/5 dark:shadow-black/30 overflow-hidden">
        {/* Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-stone-200 dark:border-slate-800 bg-stone-50/80 dark:bg-slate-900/60">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
            <span className="inline-flex items-center gap-1.5 font-medium text-zinc-900 dark:text-slate-100">
              <TerminalIcon className="w-3.5 h-3.5 text-accent-600 dark:text-accent-400" />
              llms.txt
            </span>
            <span className="rounded border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-1.5 py-0.5 text-[10px] text-zinc-600 dark:text-slate-400">
              text/markdown
            </span>
            <span className="rounded border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-1.5 py-0.5 text-[10px] text-zinc-600 dark:text-slate-400">
              ~{tokenCount} tokens
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={copy}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-xs font-medium transition-colors cursor-pointer ${
                copied
                  ? "bg-accent-600/10 text-accent-700 border-accent-600/30 dark:bg-accent-400/10 dark:text-accent-300 dark:border-accent-400/30"
                  : "bg-white dark:bg-[#0f1117] text-zinc-700 dark:text-slate-200 border-stone-200 dark:border-slate-700 hover:text-accent-700 hover:border-accent-600/30 hover:bg-accent-600/10 dark:hover:text-accent-400 dark:hover:border-accent-400/30 dark:hover:bg-accent-400/10"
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
                  <span>Copy Markdown</span>
                </>
              )}
            </button>
            <a
              href="/llms.txt"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 dark:border-slate-700 bg-white dark:bg-[#0f1117] px-2.5 py-1 font-mono text-xs font-medium text-zinc-700 dark:text-slate-200 hover:text-accent-700 hover:border-accent-600/30 hover:bg-accent-600/10 dark:hover:text-accent-400 dark:hover:border-accent-400/30 dark:hover:bg-accent-400/10 transition-colors"
            >
              <span>Raw</span>
              <ArrowUpRightIcon className="w-3 h-3" />
            </a>
          </div>
        </div>

        <CopyFeedback state={state} text={markdown} label="Markdown" />

        {/* Line-numbered Markdown view */}
        <div className="overflow-x-auto p-4 sm:p-5 bg-white dark:bg-[#151821]">
          <pre className="font-mono text-xs sm:text-[13px] leading-6 whitespace-pre-wrap break-words">
            <code>
              {lines.map((line, idx) => (
                <div key={idx} className="flex gap-4">
                  <span
                    aria-hidden="true"
                    className="select-none w-7 shrink-0 text-right text-stone-600 dark:text-slate-400 tabular-nums"
                  >
                    {idx + 1}
                  </span>
                  <span className="min-w-0 flex-1">
                    {line.length === 0 ? "\u00A0" : renderMarkdownLine(line, idx)}
                  </span>
                </div>
              ))}
            </code>
          </pre>
        </div>
      </div>
    </section>
  );
}
