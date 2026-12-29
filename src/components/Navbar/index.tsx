"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { profile } from "../../data/portfolio";
import { ChevronRightIcon, MoonIcon, SearchIcon, SunIcon } from "../Icons";
import { useWorkspace } from "../WorkspaceProvider";

const wordmark = (
  <span className="font-mono text-sm font-semibold tracking-tight text-zinc-900 dark:text-slate-100 whitespace-nowrap">
    {profile.handle}
    <span className="text-accent-700 dark:text-accent-400">.dev</span>
  </span>
);

const navItems = [
  { label: "Projects", href: "/#projects" },
  { label: "Focus", href: "/#focus" },
  { label: "Contact", href: "/#contact" },
  { label: "Résumé", href: "/resume", visibility: "hidden md:block" },
];

export default function Navbar() {
  const { theme, mounted, toggleTheme, viewMode, setViewMode, openCommand } =
    useWorkspace();

  const [expanded, setExpanded] = useState(false);
  const links = expanded ? [{ label: "Home", href: "/", visibility: "md:hidden" }, ...navItems] : navItems;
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
          className={`${mounted ? "hidden md:block" : ""} hover:underline underline-offset-4`}
        >
          {wordmark}
        </Link>

        <nav ref={nav} aria-label="Primary" className={mounted ? "relative" : "ml-auto md:ml-0"}>
          {mounted && (
            <button
              ref={trigger}
              type="button"
              aria-label={`${profile.domain} navigation menu`}
              aria-expanded={expanded}
              aria-controls="primary-links"
              onClick={() => setExpanded(!expanded)}
              className="flex h-11 items-center gap-1 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 md:hidden"
            >
              {wordmark}
              <ChevronRightIcon className={`h-3.5 w-3.5 ${expanded ? "-rotate-90" : "rotate-90"}`} />
            </button>
          )}
          <div
            id="primary-links"
            className={`${mounted && !expanded ? "hidden" : "flex"} items-center gap-2 text-xs md:flex md:gap-4 md:text-sm lg:gap-5 ${mounted ? "max-md:absolute max-md:left-0 max-md:top-full max-md:mt-1 max-md:w-44 max-md:flex-col max-md:items-stretch max-md:gap-0 max-md:rounded-lg max-md:border max-md:border-stone-200 max-md:bg-white max-md:p-1 max-md:text-sm max-md:shadow-lg dark:max-md:border-slate-800 dark:max-md:bg-[#151821]" : ""}`}
          >
            {links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setExpanded(false)}
                onNavigate={() => {
                  // Focus mounted sections first so Next's focus after scrollIntoView
                  // doesn't recenter the section during a smooth hash scroll.
                  if (item.href.startsWith("/#")) {
                    document.getElementById(item.href.slice(2))?.focus({ preventScroll: true });
                  }
                }}
                className={`${item.visibility ?? ""} ${mounted ? "max-md:px-3 max-md:py-3" : ""} font-medium text-zinc-600 hover:text-zinc-950 dark:text-slate-400 dark:hover:text-white transition-colors whitespace-nowrap`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>

        <div className={mounted ? "ml-auto flex items-center gap-1 sm:gap-2 shrink-0" : "hidden"}>
          {/* Segmented Human | Agent toggle */}
          <div
            role="group"
            aria-label="View mode"
            className="inline-flex items-center rounded-lg border border-stone-200 dark:border-slate-800 bg-stone-100/90 dark:bg-slate-900/90 p-0.5"
          >
            <button
              type="button"
              onClick={() => setViewMode("human")}
              id="human-view"
              aria-pressed={viewMode === "human"}
              className="group flex max-md:h-11 max-md:-my-2.5 max-md:items-center rounded-md cursor-pointer"
            >
              <span
                className={`flex items-center max-md:h-6 px-2 sm:px-2.5 py-1 rounded-md font-mono text-[11px] sm:text-xs font-medium transition-colors whitespace-nowrap ${
                  viewMode === "human"
                    ? "bg-white dark:bg-[#151821] text-zinc-900 dark:text-white shadow-sm"
                    : "text-zinc-600 group-hover:text-zinc-800 dark:text-slate-400 dark:group-hover:text-slate-200"
                }`}
              >
                Human
              </span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("agent")}
              aria-pressed={viewMode === "agent"}
              className="group flex max-md:h-11 max-md:-my-2.5 max-md:items-center rounded-md cursor-pointer"
            >
              <span
                className={`flex items-center max-md:h-6 px-2 sm:px-2.5 py-1 rounded-md font-mono text-[11px] sm:text-xs font-medium transition-colors whitespace-nowrap ${
                  viewMode === "agent"
                    ? "bg-white dark:bg-[#151821] text-accent-700 dark:text-accent-400 shadow-sm"
                    : "text-zinc-600 group-hover:text-zinc-800 dark:text-slate-400 dark:group-hover:text-slate-200"
                }`}
              >
                Agent
              </span>
            </button>
          </div>

          {/* Ask / Command palette trigger */}
          <button
            type="button"
            onClick={() => openCommand("")}
            aria-label="Ask… ⌘K — Open command palette and AI assistant"
            className="inline-flex items-center justify-center gap-2 h-11 w-11 md:h-8 md:w-8 lg:w-auto lg:px-2.5 rounded-lg md:border md:border-stone-200 dark:md:border-slate-800 md:bg-white/80 md:hover:bg-stone-100 dark:md:bg-[#151821]/80 dark:md:hover:bg-slate-800 text-zinc-600 hover:text-zinc-900 dark:text-slate-400 dark:hover:text-slate-100 transition-colors cursor-pointer shrink-0"
          >
            <SearchIcon className="w-[18px] h-[18px] md:w-3.5 md:h-3.5 shrink-0" />
            <span className="hidden lg:inline text-xs font-medium text-zinc-600 dark:text-slate-400">
              Ask…
            </span>
            <kbd className="hidden lg:inline-flex items-center rounded border border-stone-200 dark:border-slate-700 bg-stone-100 dark:bg-slate-900 px-1 py-0.5 font-mono text-[10px] leading-none text-zinc-600 dark:text-slate-400">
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
            className="inline-flex items-center justify-center h-11 w-11 md:h-8 md:w-8 rounded-lg md:border md:border-stone-200 dark:md:border-slate-800 md:bg-white/80 md:hover:bg-stone-100 dark:md:bg-[#151821]/80 dark:md:hover:bg-slate-800 text-zinc-700 hover:text-zinc-950 dark:text-slate-300 dark:hover:text-white transition-colors cursor-pointer shrink-0"
          >
            {mounted ? (
              theme === "dark" ? (
                <SunIcon className="w-[18px] h-[18px] md:w-4 md:h-4" />
              ) : (
                <MoonIcon className="w-[18px] h-[18px] md:w-4 md:h-4" />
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
