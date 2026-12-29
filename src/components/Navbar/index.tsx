"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { profile } from "../../data/portfolio";
import { MoonIcon, SearchIcon, SunIcon } from "../Icons";
import { useWorkspace } from "../WorkspaceProvider";

const navItems = [
  { label: "Projects", href: "/#projects" },
  { label: "Focus", href: "/#focus" },
  { label: "Contact", href: "/#contact" },
  { label: "Résumé", href: "/resume" },
];

export default function Navbar() {
  const { theme, mounted, toggleTheme, viewMode, setViewMode, openCommand } =
    useWorkspace();

  const [expanded, setExpanded] = useState(false);
  const nav = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!expanded) return;
    const close = () => setExpanded(false);
    const outside = (event: Event) => {
      if (!nav.current?.contains(event.target as Node)) close();
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        trigger.current?.focus();
      }
    };
    const desktop = window.matchMedia("(min-width: 768px)");
    desktop.addEventListener("change", close);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    window.addEventListener("popstate", close);
    return () => {
      desktop.removeEventListener("change", close);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
      window.removeEventListener("popstate", close);
    };
  }, [expanded]);

  return (
    <header className="sticky top-0 z-40 h-14 bg-[#faf9f6]/90 dark:bg-[#0f1117]/90 backdrop-blur-md border-b border-stone-200/80 dark:border-slate-800/80 print:hidden">
      <div className="mx-auto flex h-full max-w-4xl items-center gap-1 px-2 min-[375px]:px-4 sm:px-5 md:gap-4 lg:gap-6">
        <Link
          href="/"
          aria-label={profile.domain}
          className="font-mono text-sm font-semibold tracking-tight text-zinc-900 dark:text-slate-100 hover:opacity-80 transition-opacity whitespace-nowrap"
        >
          {profile.handle}
          <span className="hidden min-[375px]:inline text-accent-600 dark:text-accent-400">.dev</span>
        </Link>

        <div className={mounted ? "ml-auto flex items-center gap-1 sm:gap-2 shrink-0 md:order-last" : "hidden"}>
          {/* Segmented Human | Agent toggle */}
          <div
            role="group"
            aria-label="View mode"
            className="inline-flex items-center rounded-lg border border-stone-200 dark:border-slate-800 bg-stone-100/90 dark:bg-slate-900/90 p-0.5"
          >
            <button
              type="button"
              onClick={() => setViewMode("human")}
              aria-pressed={viewMode === "human"}
              className={`px-2 sm:px-2.5 py-1 rounded-md font-mono text-[11px] sm:text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                viewMode === "human"
                  ? "bg-white dark:bg-[#151821] text-zinc-900 dark:text-white shadow-sm"
                  : "text-zinc-500 hover:text-zinc-800 dark:text-slate-400 dark:hover:text-slate-200"
              }`}
            >
              Human
            </button>
            <button
              type="button"
              onClick={() => setViewMode("agent")}
              aria-pressed={viewMode === "agent"}
              className={`px-2 sm:px-2.5 py-1 rounded-md font-mono text-[11px] sm:text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                viewMode === "agent"
                  ? "bg-white dark:bg-[#151821] text-accent-600 dark:text-accent-400 shadow-sm"
                  : "text-zinc-500 hover:text-zinc-800 dark:text-slate-400 dark:hover:text-slate-200"
              }`}
            >
              Agent
            </button>
          </div>

          {/* Ask / Command palette trigger */}
          <button
            type="button"
            onClick={() => openCommand("")}
            aria-label="Open command palette and AI assistant"
            className="inline-flex items-center justify-center gap-2 h-8 w-8 lg:w-auto lg:px-2.5 rounded-lg border border-stone-200 dark:border-slate-800 bg-white/80 hover:bg-stone-100 dark:bg-[#151821]/80 dark:hover:bg-slate-800 text-zinc-600 hover:text-zinc-900 dark:text-slate-400 dark:hover:text-slate-100 transition-colors cursor-pointer shrink-0"
          >
            <SearchIcon className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden lg:inline text-xs font-medium text-zinc-500 dark:text-slate-400">
              Ask…
            </span>
            <kbd className="hidden lg:inline-flex items-center rounded border border-stone-200 dark:border-slate-700 bg-stone-100 dark:bg-slate-900 px-1 py-0.5 font-mono text-[10px] leading-none text-zinc-500 dark:text-slate-400">
              ⌘K
            </kbd>
          </button>

          {/* Theme toggle */}
          <button
            type="button"
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              toggleTheme({
                x: rect.left + rect.width / 2,
                y: rect.top + rect.height / 2,
              });
            }}
            aria-label={
              mounted
                ? theme === "dark"
                  ? "Switch to light mode"
                  : "Switch to dark mode"
                : "Toggle color theme"
            }
            className="inline-flex items-center justify-center h-8 w-8 rounded-lg border border-stone-200 dark:border-slate-800 bg-white/80 hover:bg-stone-100 dark:bg-[#151821]/80 dark:hover:bg-slate-800 text-zinc-700 hover:text-zinc-950 dark:text-slate-300 dark:hover:text-white transition-colors cursor-pointer shrink-0"
          >
            {mounted ? (
              theme === "dark" ? (
                <SunIcon className="w-4 h-4" />
              ) : (
                <MoonIcon className="w-4 h-4" />
              )
            ) : (
              <span className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>

        <nav ref={nav} aria-label="Primary" className={mounted ? "relative" : "ml-auto md:ml-0"}>
          {mounted && (
            <button
              ref={trigger}
              type="button"
              aria-label="Navigation menu"
              aria-expanded={expanded}
              aria-controls="primary-links"
              onClick={() => setExpanded(!expanded)}
              className="grid h-8 w-8 place-items-center rounded-lg border border-stone-200 dark:border-slate-800 md:hidden"
            >
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path d={expanded ? "M5 5l14 14M19 5L5 19" : "M3 6h18M3 12h18M3 18h18"} />
              </svg>
            </button>
          )}
          <div
            id="primary-links"
            className={`${mounted && !expanded ? "hidden" : "flex"} items-center gap-2 text-xs md:flex md:gap-4 md:text-sm lg:gap-5 ${mounted ? "max-md:absolute max-md:right-0 max-md:top-full max-md:mt-2 max-md:w-44 max-md:flex-col max-md:items-stretch max-md:gap-0 max-md:rounded-lg max-md:border max-md:border-stone-200 max-md:bg-white max-md:p-1 max-md:text-sm max-md:shadow-lg dark:max-md:border-slate-800 dark:max-md:bg-[#151821]" : ""}`}
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setExpanded(false)}
                className={`${mounted ? "max-md:px-3 max-md:py-3" : ""} font-medium text-zinc-600 hover:text-zinc-950 dark:text-slate-400 dark:hover:text-white transition-colors whitespace-nowrap`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
}
