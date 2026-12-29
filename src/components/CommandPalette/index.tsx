"use client";

import { useLayoutEffect, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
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
  ContactIcon,
  CopyIcon,
  ArrowUpRightIcon,
  GitHubIcon,
  LinkedInIcon,
  MoonIcon,
  ProjectsIcon,
  SearchIcon,
  SkillsIcon,
  SparklesIcon,
  SunIcon,
  TerminalIcon,
} from "../Icons";
import { useWorkspace } from "../WorkspaceProvider";
import { CopyFeedback, useClipboard } from "../Clipboard";
import { useMotionPreference } from "../useMotionPreference";

type CommandAction = {
  id: string;
  label: string;
  group: "Navigate" | "Actions" | "Links";
  keywords: string;
  icon: React.ReactNode;
  run: () => void;
};

export default function CommandPalette() {
  const router = useRouter();
  const {
    theme,
    toggleTheme,
    viewMode,
    setViewMode,
    commandOpen,
    commandInitialQuery,
    closeCommand,
  } = useWorkspace();

  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const { reply, pendingQuery, isLoading, ask, clear } = useConversation();
  const { copy, reset, state, copied } = useClipboard(profile.email, closeCommand);
  useLayoutEffect(reset, [reset, commandOpen, query, isLoading]);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const reduceMotion = useMotionPreference();
  const stream = useStreamingReply(isLoading ? null : reply);
  const { showCards } = stream;

  useEffect(() => {
    clear();
    if (commandOpen) {
      setQuery(commandInitialQuery);
      setSelectedIndex(0);
    }
  }, [commandOpen, commandInitialQuery, clear]);

  useLayoutEffect(() => {
    if (!commandOpen) return;
    dialogRef.current?.showModal();
    inputRef.current?.focus({ preventScroll: true });
    // Mobile keyboards can shrink and pan the visual viewport without
    // changing CSS vh or the fixed-position containing block.
    const viewport = window.visualViewport;
    const dialog = dialogRef.current;
    const fitPalette = () => {
      // Pinch zoom is magnification, not a keyboard resize. Keep the
      // previous layout so users can pan across it at their chosen scale.
      if (!viewport || !dialog || viewport.scale > 1) return;
      dialog.style.setProperty("--palette-top", `${viewport.offsetTop + viewport.height * 0.12}px`);
      dialog.style.setProperty("--palette-height", `${viewport.height * 0.76}px`);
    };
    fitPalette();
    viewport?.addEventListener("resize", fitPalette);
    viewport?.addEventListener("scroll", fitPalette);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      viewport?.removeEventListener("resize", fitPalette);
      viewport?.removeEventListener("scroll", fitPalette);
      document.body.style.overflow = prevOverflow;
    };
  }, [commandOpen]);

  const jumpToSection = (sectionId: string) => {
    closeCommand();
    router.push(`/#${sectionId}`);
  };

  const actions = useMemo<CommandAction[]>(
    () => [
      {
        id: "nav-projects",
        label: "Jump to Projects",
        group: "Navigate",
        keywords: "work apps overseerr sheepdog sweatdeck",
        icon: <ProjectsIcon className="w-4 h-4" />,
        run: () => jumpToSection("projects"),
      },
      {
        id: "nav-focus",
        label: "Jump to Focus",
        group: "Navigate",
        keywords: "focus areas skills stack tech tools experience",
        icon: <SkillsIcon className="w-4 h-4" />,
        run: () => jumpToSection("focus"),
      },
      {
        id: "nav-contact",
        label: "Jump to Contact",
        group: "Navigate",
        keywords: "email reach connect hire",
        icon: <ContactIcon className="w-4 h-4" />,
        run: () => jumpToSection("contact"),
      },
      {
        id: "act-copy-email",
        label: copied ? `Copied ${profile.email}!` : "Copy email address",
        group: "Actions",
        keywords: `copy email address mail clipboard ${profile.email}`,
        icon: <CopyIcon className="w-4 h-4" />,
        run: copy,
      },
      {
        id: "act-view-mode",
        label:
          viewMode === "human"
            ? "Switch to Agent view (llms.txt)"
            : "Switch to Human view",
        group: "Actions",
        keywords: "markdown agent human mode toggle llms.txt",
        icon: <TerminalIcon className="w-4 h-4" />,
        run: () => {
          setViewMode(viewMode === "human" ? "agent" : "human");
          closeCommand();
        },
      },
      {
        id: "act-theme",
        label:
          theme === "dark" ? "Switch to Light theme" : "Switch to Dark theme",
        group: "Actions",
        keywords: "dark light mode theme appearance color",
        icon:
          theme === "dark" ? (
            <SunIcon className="w-4 h-4" />
          ) : (
            <MoonIcon className="w-4 h-4" />
          ),
        run: () => {
          toggleTheme();
          closeCommand();
        },
      },
      {
        id: "link-github",
        label: `Open GitHub (${profile.github.handle})`,
        group: "Links",
        keywords: "code repos open source",
        icon: <GitHubIcon className="w-4 h-4" />,
        run: () => {
          window.open(profile.github.url, "_blank", "noopener,noreferrer");
          closeCommand();
        },
      },
      {
        id: "link-linkedin",
        label: `Open LinkedIn (${profile.linkedin.handle})`,
        group: "Links",
        keywords: "social profile career",
        icon: <LinkedInIcon className="w-4 h-4" />,
        run: () => {
          window.open(profile.linkedin.url, "_blank", "noopener,noreferrer");
          closeCommand();
        },
      },
      {
        id: "link-llms",
        label: "Open raw /llms.txt",
        group: "Links",
        keywords: "markdown plain text agent spec",
        icon: <ArrowUpRightIcon className="w-4 h-4" />,
        run: () => {
          window.open("/llms.txt", "_blank", "noopener,noreferrer");
          closeCommand();
        },
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [theme, viewMode, copied, copy]
  );

  const trimmed = query.trim().toLowerCase();

  const filteredActions = useMemo(() => {
    if (!trimmed) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(trimmed) ||
        a.keywords.toLowerCase().includes(trimmed) ||
        a.group.toLowerCase().includes(trimmed)
    );
  }, [actions, trimmed]);

  const askAssistant = async (promptText: string) => {
    const clean = promptText.trim();
    if (!clean || isLoading) return;
    inputRef.current?.focus();
    setQuery("");
    await ask(clean);
  };

  // Show an explicit "Ask AI" row whenever user types something
  const totalItems = trimmed ? filteredActions.length + 1 : filteredActions.length;

  const selectedLabel = trimmed && selectedIndex === 0
    ? "Ask Brandon (AI)"
    : filteredActions[selectedIndex - (trimmed ? 1 : 0)]?.label;

  useLayoutEffect(() => {
    setSelectedIndex(0);
    if (listRef.current) listRef.current.scrollTop = 0;
  }, [trimmed, commandOpen, reply, isLoading]);

  const handleDialogKey = (e: React.KeyboardEvent<HTMLDialogElement>) => {
    if (e.nativeEvent.isComposing) return;
    if (e.key === "Escape") {
      e.preventDefault();
      if (reply && !isLoading) {
        clear();
        inputRef.current?.focus();
      } else {
        closeCommand();
      }
      return;
    }

    if (e.key !== "Tab") return;
    // Native modal isolation makes the page inert. Cycle at the edges
    // instead of tabbing into browser chrome. Results change while open.
    const items = Array.from(e.currentTarget.querySelectorAll<HTMLElement>(
      "a[href], button:enabled, input:enabled, textarea:enabled"
    )).filter((el) => el.tabIndex >= 0 && el.getClientRects().length);
    const first = items[0];
    const last = items[items.length - 1];
    if (e.target === (e.shiftKey ? first : last) || e.target === e.currentTarget) {
      e.preventDefault();
      (e.shiftKey ? last : first)?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.nativeEvent.isComposing || isLoading) return;
    if (reply) {
      if (e.key === "Enter" && query.trim()) {
        e.preventDefault();
        askAssistant(query);
      }
      return;
    }

    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const delta = e.key === "ArrowDown" ? 1 : -1;
      const next = (selectedIndex + delta + totalItems) % totalItems;
      setSelectedIndex(next);
      dialogRef.current?.querySelector(`[data-command-index="${next}"]`)
        ?.scrollIntoView({ block: "nearest", behavior: "instant" });
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (trimmed && selectedIndex === 0) {
        askAssistant(query);
        return;
      }
      const actionIdx = trimmed ? selectedIndex - 1 : selectedIndex;
      const target = filteredActions[actionIdx];
      if (target) {
        target.run();
      } else if (trimmed) {
        askAssistant(query);
      }
    }
  };

  const overlay = (
    <AnimatePresence onExitComplete={() => {
      if (!commandOpen) dialogRef.current?.close();
    }}>
      {commandOpen && (
        <motion.div
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.15 }}
          onClick={closeCommand}
          className="fixed inset-0 z-50 flex items-start justify-center bg-zinc-950/40 dark:bg-black/65 backdrop-blur-sm px-4 pt-[var(--palette-top,12vh)] pb-8"
        >
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: reduceMotion ? 0 : 0.16, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-[#151821] shadow-2xl shadow-zinc-950/20 dark:shadow-black/60 overflow-hidden flex flex-col max-h-[var(--palette-height,76vh)]"
          >
            {/* Input row */}
            <div className="flex items-center gap-2.5 px-4 py-3 border-b border-stone-200 dark:border-slate-800">
              {reply ? (
                <SparklesIcon className="w-4 h-4 text-accent-600 dark:text-accent-400 shrink-0" />
              ) : (
                <SearchIcon className="w-4 h-4 text-zinc-600 dark:text-slate-400 shrink-0" />
              )}
              <input
                ref={inputRef}
                aria-label="Ask me or run a command"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask me or run a command…"
                className="flex-1 min-w-0 bg-transparent text-base sm:text-sm text-zinc-900 dark:text-slate-100 placeholder:text-zinc-600 dark:placeholder:text-slate-400 rounded-sm"
              />
              {trimmed && reply && (
                <button
                  type="button"
                  onClick={() => askAssistant(query)}
                  aria-label="Ask follow-up question"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-accent-600 dark:bg-accent-500 text-white cursor-pointer shrink-0"
                >
                  <ArrowUpIcon className="w-3.5 h-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={closeCommand}
                aria-label="Close command palette"
                className="inline-flex h-7 w-7 items-center justify-center rounded-md text-zinc-600 hover:text-zinc-700 hover:bg-stone-100 dark:text-slate-400 dark:hover:text-slate-200 dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
              >
                <CloseIcon className="w-4 h-4" />
              </button>
            </div>

            <CopyFeedback state={state} text={profile.email} label="Email address" />

            {/* Body */}
            <span className="sr-only" aria-live="polite" aria-atomic="true">
              {commandOpen && !reply && !isLoading && selectedLabel &&
                `${selectedLabel}, ${selectedIndex + 1} of ${totalItems}`}
            </span>
            <div ref={listRef} className="overflow-y-auto flex-1 p-2">
              {isLoading ? (
                <AssistantThinking query={pendingQuery} compact />
              ) : reply ? (
                <div className="p-3 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        clear();
                        setQuery("");
                        inputRef.current?.focus();
                      }}
                      className="font-mono text-xs text-zinc-600 hover:text-zinc-900 dark:text-slate-400 dark:hover:text-white transition-colors cursor-pointer"
                    >
                      ← Back to commands
                    </button>
                    <span className="inline-flex items-center gap-1 rounded bg-stone-100 dark:bg-slate-900 border border-stone-200 dark:border-slate-800 px-1.5 py-0.5 font-mono text-[10px] text-zinc-600 dark:text-slate-400">
                      <TerminalIcon className="w-3 h-3 text-accent-600 dark:text-accent-400" />
                      {reply.toolLabel}
                    </span>
                  </div>

                  {reply.diagnostic && (
                    <p className="font-mono text-xs break-words text-zinc-600 dark:text-slate-300">
                      {reply.source} · {reply.diagnostic.retried && "voice retry → "}{reply.diagnostic.reason}
                      {reply.diagnostic.attempts !== undefined && ` · attempts: ${reply.diagnostic.attempts}`}
                    </p>
                  )}
                  <p className="text-sm leading-relaxed text-zinc-800 dark:text-slate-200 whitespace-pre-line">
                    <AssistantAnswer {...stream} />
                  </p>

                  {showCards && reply.cards.length > 0 && (
                    <AssistantCards cards={reply.cards} compact onNavigate={closeCommand} />
                  )}

                  {showCards && reply.followUps.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-stone-200/80 dark:border-slate-800/80">
                      {reply.followUps.map((next) => (
                        <button
                          key={next}
                          type="button"
                          onClick={() => askAssistant(next)}
                          className="rounded-full border border-stone-200 dark:border-slate-800 hover:border-accent-600/40 dark:hover:border-accent-400/40 bg-stone-50 dark:bg-slate-900/60 px-2.5 py-1 text-xs text-zinc-600 hover:text-accent-700 dark:text-slate-300 dark:hover:text-accent-400 transition-colors cursor-pointer"
                        >
                          {next}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-2">
                  {/* Ask AI primary action when typing */}
                  {trimmed && (
                    <button
                      type="button"
                      data-command-index={0}
                      onMouseMove={() => setSelectedIndex(0)}
                      onClick={() => askAssistant(query)}
                      className={`w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors cursor-pointer ${
                        selectedIndex === 0
                          ? "bg-accent-600/10 text-accent-700 dark:bg-accent-400/10 dark:text-accent-300"
                          : "text-zinc-800 dark:text-slate-200 hover:bg-stone-100 dark:hover:bg-slate-800/70"
                      }`}
                    >
                      <SparklesIcon className="w-4 h-4 text-accent-600 dark:text-accent-400 shrink-0" />
                      <span className="flex-1 truncate">
                        Ask Brandon (AI):{" "}
                        <span className="font-medium">&ldquo;{query.trim()}&rdquo;</span>
                      </span>
                      <kbd className="font-mono text-[10px] text-zinc-600 dark:text-slate-400">
                        ↵
                      </kbd>
                    </button>
                  )}

                  {/* Quick prompts when empty */}
                  {!trimmed && (
                    <div className="px-2 pt-1 pb-2 border-b border-stone-200/70 dark:border-slate-800/70">
                      <p className="mb-2 px-1 font-mono text-[10px] uppercase tracking-wider text-zinc-600 dark:text-slate-400">
                        Quick questions
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {SUGGESTED_PROMPTS.slice(0, 4).map((prompt) => (
                          <button
                            key={prompt}
                            type="button"
                            onClick={() => askAssistant(prompt)}
                            className="inline-flex items-center gap-1 rounded-full border border-stone-200 dark:border-slate-800 bg-stone-50 dark:bg-slate-900/60 hover:border-accent-600/40 dark:hover:border-accent-400/40 px-2.5 py-1 text-xs text-zinc-600 hover:text-zinc-900 dark:text-slate-300 dark:hover:text-white transition-colors cursor-pointer"
                          >
                            <SparklesIcon className="w-3 h-3 text-accent-600 dark:text-accent-400" />
                            <span>{prompt}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Commands list */}
                  {filteredActions.length > 0 && (
                    <div className="space-y-0.5 pt-1">
                      <p className="px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-zinc-600 dark:text-slate-400">
                        Commands
                      </p>
                      {filteredActions.map((action, idx) => {
                        const listIdx = trimmed ? idx + 1 : idx;
                        const active = selectedIndex === listIdx;
                        return (
                          <button
                            key={action.id}
                            type="button"
                            data-command-index={listIdx}
                            onMouseMove={() => setSelectedIndex(listIdx)}
                            onClick={action.run}
                            className={`w-full flex items-center gap-3 rounded-xl px-3 py-2 text-left text-sm transition-colors cursor-pointer ${
                              active
                                ? "bg-stone-100 dark:bg-slate-800/80 text-zinc-950 dark:text-white"
                                : "text-zinc-700 dark:text-slate-300 hover:bg-stone-100 dark:hover:bg-slate-800/60"
                            }`}
                          >
                            <span
                              className={
                                active
                                  ? "text-accent-700 dark:text-accent-400"
                                  : "text-zinc-600 dark:text-slate-400"
                              }
                            >
                              {action.icon}
                            </span>
                            <span className="flex-1 truncate">{action.label}</span>
                            <span className="font-mono text-[10px] text-zinc-600 dark:text-slate-400">
                              {action.group}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Footer hints */}
            <div className="flex items-center justify-between gap-2 px-4 py-2 border-t border-stone-200/80 dark:border-slate-800/80 bg-stone-50/70 dark:bg-slate-900/40 font-mono text-[10px] text-zinc-600 dark:text-slate-400">
              <div className="flex items-center gap-3">
                <span>↑↓ navigate</span>
                <span>↵ select</span>
                <span>esc close</span>
              </div>
              <span>{profile.domain}</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <dialog
      ref={dialogRef}
      aria-label="Command palette and AI assistant"
      className="m-0 h-full w-full max-h-none max-w-none border-0 bg-transparent p-0 text-inherit backdrop:bg-transparent"
      onKeyDown={handleDialogKey}
      onCancel={(e) => {
        e.preventDefault();
        closeCommand();
      }}
    >
      {overlay}
    </dialog>
  );
}
