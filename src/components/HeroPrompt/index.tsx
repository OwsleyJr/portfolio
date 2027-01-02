"use client";

import { FormEvent, useCallback, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import * as motion from "framer-motion/m";
import { profile } from "../../data/portfolio";
import { useConversation } from "../Assistant/useConversation";
import { SUGGESTED_PROMPTS } from "../../lib/assistant";
import AssistantAnswer from "../Assistant/AssistantAnswer";
import AssistantCards from "../Assistant/AssistantCards";
import AssistantThinking from "../Assistant/AssistantThinking";
import { useStreamingReply } from "../Assistant/useStreamingReply";
import {
  ArrowUpIcon,
  CloseIcon,
  CommandIcon,
  SparklesIcon,
  TerminalIcon,
} from "../Icons";
import { useWorkspace } from "../WorkspaceProvider";
import { useMotionPreference } from "../useMotionPreference";

export default function HeroPrompt() {
  const { mounted, openCommand } = useWorkspace();
  const [input, setInput] = useState("");
  const { reply, pendingQuery, isLoading, ask, clear } = useConversation();
  const inputRef = useRef<HTMLInputElement>(null);

  const reduceMotion = useMotionPreference();
  const stream = useStreamingReply(isLoading ? null : reply);
  const { showCards } = stream;

  const submittedAt = useRef(0);
  // AnimatePresence may mount the answer only after the loading tray exits.
  // Measure once at mount, never on each token or card layout change.
  const revealAnswer = useCallback((answer: HTMLParagraphElement | null) => {
    if (!answer || document.querySelector("dialog[open]")) return;
    const viewport = window.visualViewport;
    const height = viewport?.height ?? window.innerHeight;
    const offset = viewport?.offsetTop ?? 0;
    if (Math.abs(window.scrollY - submittedAt.current) > 8) return;
    const top = answer.getBoundingClientRect().top - offset;
    if (top < 64 || top + 64 > height) {
      window.scrollBy({ top: top - Math.max(96, height / 3), behavior: "instant" });
    }
  }, []);

  const runQuery = async (raw: string) => {
    const query = raw.trim();
    if (!query || isLoading) return;

    submittedAt.current = window.scrollY;
    setInput("");
    await ask(query);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void runQuery(input);
  };

  const handleClear = () => {
    clear();
    setInput("");
    inputRef.current?.focus();
  };

  return (
    <section className="pt-14 pb-12 sm:pt-20 sm:pb-16">
      <div className="space-y-4">
        <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-5xl">
          Hi, I&apos;m Brandon.
        </h1>
        <div className="space-y-1.5 text-lg sm:text-xl text-zinc-600 dark:text-slate-300 leading-relaxed max-w-2xl">
          <p>I am a Software Engineer based out of South Florida 🌴</p>
          <p>
            Currently at{" "}
            <a
              href={profile.strikeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-zinc-900 dark:text-slate-100 underline decoration-accent-600/50 dark:decoration-accent-400/50 underline-offset-4 hover:decoration-accent-600 dark:hover:decoration-accent-400 hover:text-accent-700 dark:hover:text-accent-400"
            >
              Strike
            </a>
            , helping build better money on Bitcoin.
          </p>
        </div>
      </div>

      {/* Inline AI workspace prompt card */}
      <div className="mt-9 rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-[#151821] shadow-sm shadow-stone-900/5 dark:shadow-black/30 overflow-hidden">
        {/* Status bar */}
        <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-stone-200/80 dark:border-slate-800/80 bg-stone-50/70 dark:bg-slate-900/40">
          <div className="flex items-center gap-2 min-w-0 font-mono text-[11px] text-zinc-600 dark:text-slate-400">
            <span className="inline-flex h-2 w-2 rounded-full bg-accent-600 dark:bg-accent-400 shrink-0" />
            <span className="truncate">brandon (ai)</span>
          </div>
          <button
            type="button"
            disabled={!mounted}
            onClick={() => openCommand("")}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-md border border-stone-200 dark:border-slate-700/80 bg-white dark:bg-[#0f1117] px-2 py-0.5 font-mono text-[10px] text-zinc-600 hover:text-zinc-900 dark:text-slate-400 dark:hover:text-slate-100 transition-colors cursor-pointer shrink-0"
          >
            <CommandIcon className="w-3 h-3" />
            <span>K for commands</span>
          </button>
        </div>

        {/* Prompt form */}
        <form onSubmit={handleSubmit} className="p-3 sm:p-4">
          <div className="hero-prompt-field flex items-center gap-2 rounded-xl border border-stone-200 dark:border-slate-800 bg-stone-50/80 dark:bg-[#0f1117] px-3 py-2 focus-within:border-accent-600/60 dark:focus-within:border-accent-400/60 focus-within:ring-2 focus-within:ring-accent-600/10 dark:focus-within:ring-accent-400/10 transition-all">
            <SparklesIcon className="w-4 h-4 text-accent-600 dark:text-accent-400 shrink-0" />
            <input
              ref={inputRef}
              disabled={!mounted}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={mounted ? "Ask me anything…" : "Chat requires JavaScript"}
              aria-label={mounted ? "Ask Brandon (AI)" : "Chat requires JavaScript"}
              className="flex-1 min-w-0 bg-transparent text-base sm:text-sm text-zinc-900 dark:text-slate-100 disabled:text-[13px] placeholder:text-zinc-600 dark:placeholder:text-slate-400 rounded-sm"
            />
            <button
              type="submit"
              disabled={!mounted || !input.trim() || isLoading}
              aria-label={isLoading ? "Thinking" : "Send prompt"}
              className={`inline-flex h-8 w-8 items-center justify-center rounded-lg bg-accent-600 hover:bg-accent-700 dark:bg-accent-500 dark:hover:bg-accent-400 text-white transition-colors shrink-0 ${
                isLoading
                  ? "cursor-wait"
                  : "cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              }`}
            >
              {isLoading ? (
                <svg
                  className="h-4 w-4 animate-spin text-white"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="9"
                    stroke="currentColor"
                    strokeWidth="3"
                  />
                  <path
                    d="M21 12a9 9 0 0 0-9-9"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              ) : (
                <ArrowUpIcon className="w-4 h-4" />
              )}
            </button>
          </div>

          {/* Suggested chips */}
          <div className="mt-3 flex flex-wrap gap-1.5">
            {SUGGESTED_PROMPTS.map((chip) => (
              <button
                key={chip}
                type="button"
                disabled={!mounted || isLoading}
                onClick={() => void runQuery(chip)}
                className="rounded-full border border-stone-200 dark:border-slate-800 bg-stone-50 hover:bg-stone-100 hover:border-accent-600/40 dark:bg-slate-900/70 dark:hover:bg-slate-800 dark:hover:border-accent-400/40 px-2.5 py-1 text-xs font-medium text-zinc-600 hover:text-zinc-900 dark:text-slate-300 dark:hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                {chip}
              </button>
            ))}
          </div>
        </form>

        {/* Expandable reply tray */}
        <AnimatePresence mode="wait" initial={false}>
          {isLoading ? (
            <motion.div
              key="loading"
              initial={reduceMotion ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.16, ease: "easeOut" }}
              className="overflow-hidden border-t border-stone-200/80 dark:border-slate-800/80 bg-white dark:bg-[#151821]"
            >
              <AssistantThinking query={pendingQuery} />
            </motion.div>
          ) : reply ? (
            <motion.div
              key={reply.id}
              initial={reduceMotion ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.22, ease: "easeOut" }}
              className="overflow-hidden border-t border-stone-200/80 dark:border-slate-800/80 bg-white dark:bg-[#151821]"
            >
              <div className="p-4 sm:p-5 space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 space-y-1">
                    <div className="inline-flex items-center gap-1.5 rounded-md bg-stone-100 dark:bg-slate-900 border border-stone-200 dark:border-slate-800 px-2 py-0.5 font-mono text-[11px] text-zinc-600 dark:text-slate-400">
                      <TerminalIcon className="w-3 h-3 text-accent-600 dark:text-accent-400 shrink-0" />
                      <span className="truncate">{reply.toolLabel}</span>
                    </div>
                    {reply.diagnostic && (
                      <p className="font-mono text-xs break-words text-zinc-600 dark:text-slate-300">
                        {reply.source} · {reply.diagnostic.retried && "voice retry → "}{reply.diagnostic.reason}
                        {reply.diagnostic.attempts !== undefined && ` · attempts: ${reply.diagnostic.attempts}`}
                      </p>
                    )}
                    <p className="text-xs text-zinc-600 dark:text-slate-400 truncate">
                      Prompt: &ldquo;{reply.query}&rdquo;
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleClear}
                    aria-label="Clear assistant reply"
                    className="inline-flex items-center gap-1 rounded-md border border-stone-200 dark:border-slate-800 px-2 py-1 font-mono text-[11px] text-zinc-600 hover:text-zinc-900 hover:bg-stone-100 dark:text-slate-400 dark:hover:text-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
                  >
                    <CloseIcon className="w-3 h-3" />
                    <span>Clear</span>
                  </button>
                </div>

                <p ref={revealAnswer} className="text-sm sm:text-[15px] leading-relaxed text-zinc-800 dark:text-slate-200 whitespace-pre-line">
                  <AssistantAnswer {...stream} />
                </p>

                {showCards && reply.cards.length > 0 && (
                  <motion.div
                    initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: reduceMotion ? 0 : 0.2 }}
                  >
                    <AssistantCards cards={reply.cards} />
                  </motion.div>
                )}

                {showCards && reply.followUps.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-stone-200/70 dark:border-slate-800/70">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-600 dark:text-slate-400 mr-1">
                      Follow-up
                    </span>
                    {reply.followUps.map((next) => (
                      <button
                        key={next}
                        type="button"
                        onClick={() => void runQuery(next)}
                        className="rounded-full border border-stone-200 dark:border-slate-800 hover:border-accent-600/40 dark:hover:border-accent-400/40 bg-stone-50 dark:bg-slate-900/60 px-2.5 py-1 text-xs text-zinc-600 hover:text-accent-700 dark:text-slate-300 dark:hover:text-accent-400 transition-colors cursor-pointer"
                      >
                        {next}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </section>
  );
}
