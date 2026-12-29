"use client";

import Link from "next/link";
import { profile } from "../../data/portfolio";
import { MoonIcon, SearchIcon, SunIcon } from "../Icons";
import { useWorkspace } from "../WorkspaceProvider";

const navItems = [
  { label: "Projects", href: "/#projects" },
  { label: "Focus", href: "/#focus" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const { theme, mounted, toggleTheme, viewMode, setViewMode, openCommand } =
    useWorkspace();

  return (
    <header className="sticky top-0 z-40 h-14 bg-[#faf9f6]/90 dark:bg-[#0f1117]/90 backdrop-blur-md border-b border-stone-200/80 dark:border-slate-800/80 print:hidden">
      <div className="mx-auto flex h-full max-w-4xl items-center justify-between gap-2 px-4 sm:px-5">
        <div className="flex items-center gap-6 min-w-0 shrink-0">
          <Link
            href="/"
            onClick={() => setViewMode("human")}
            className="font-mono text-sm font-semibold tracking-tight text-zinc-900 dark:text-slate-100 hover:opacity-80 transition-opacity whitespace-nowrap"
          >
            {profile.handle}
            <span className="text-accent-600 dark:text-accent-400">.dev</span>
          </Link>

          <nav
            aria-label="Primary"
            className={mounted ? "hidden md:flex items-center gap-5" : "flex items-center gap-2 md:gap-5"}
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setViewMode("human")}
                className="text-sm font-medium text-zinc-600 hover:text-zinc-950 dark:text-slate-400 dark:hover:text-white transition-colors whitespace-nowrap"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className={mounted ? "flex items-center gap-1.5 sm:gap-2 shrink-0" : "hidden"}>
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
            className="inline-flex items-center justify-center gap-2 h-8 w-8 sm:w-auto sm:px-2.5 rounded-lg border border-stone-200 dark:border-slate-800 bg-white/80 hover:bg-stone-100 dark:bg-[#151821]/80 dark:hover:bg-slate-800 text-zinc-600 hover:text-zinc-900 dark:text-slate-400 dark:hover:text-slate-100 transition-colors cursor-pointer shrink-0"
          >
            <SearchIcon className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden sm:inline text-xs font-medium text-zinc-500 dark:text-slate-400">
              Ask…
            </span>
            <kbd className="hidden sm:inline-flex items-center rounded border border-stone-200 dark:border-slate-700 bg-stone-100 dark:bg-slate-900 px-1 py-0.5 font-mono text-[10px] leading-none text-zinc-500 dark:text-slate-400">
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
      </div>
    </header>
  );
}
