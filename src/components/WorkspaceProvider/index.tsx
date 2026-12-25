"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { flushSync } from "react-dom";

export type ThemeMode = "light" | "dark";
export type ViewMode = "human" | "agent";
export type ThemeTransitionOrigin = { x: number; y: number };

type DocumentWithViewTransition = Document & {
  startViewTransition?: (callback: () => void) => {
    ready: Promise<void>;
  };
};

type WorkspaceContextValue = {
  theme: ThemeMode;
  mounted: boolean;
  toggleTheme: (origin?: ThemeTransitionOrigin) => void;
  setTheme: (next: ThemeMode) => void;
  viewMode: ViewMode;
  setViewMode: (next: ViewMode) => void;
  commandOpen: boolean;
  commandInitialQuery: string;
  openCommand: (initialQuery?: string) => void;
  closeCommand: () => void;
};

const WorkspaceContext = createContext<WorkspaceContextValue | null>(null);

export function WorkspaceProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>("dark");
  const [mounted, setMounted] = useState(false);
  const [viewMode, setViewModeState] = useState<ViewMode>("human");
  const [commandOpen, setCommandOpen] = useState(false);
  const [commandInitialQuery, setCommandInitialQuery] = useState("");

  useEffect(() => {
    const isDark = document.documentElement.classList.contains("dark");
    setThemeState(isDark ? "dark" : "light");

    const params = new URLSearchParams(window.location.search);
    if (params.get("view") === "agent") {
      setViewModeState("agent");
    }

    setMounted(true);
  }, []);

  const setTheme = useCallback((next: ThemeMode) => {
    setThemeState(next);
    const root = document.documentElement;
    if (next === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    try {
      window.localStorage.setItem("theme", next);
    } catch {
      // Ignore storage quota or privacy-mode errors
    }
  }, []);

  const toggleTheme = useCallback(
    (origin?: ThemeTransitionOrigin) => {
      const next: ThemeMode = theme === "dark" ? "light" : "dark";
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (prefersReducedMotion) {
        setTheme(next);
        return;
      }

      const doc = document as DocumentWithViewTransition;
      if (typeof doc.startViewTransition === "function") {
        const x = origin?.x ?? window.innerWidth / 2;
        const y = origin?.y ?? 28;
        const endRadius = Math.hypot(
          Math.max(x, window.innerWidth - x),
          Math.max(y, window.innerHeight - y)
        );

        const transition = doc.startViewTransition(() => {
          flushSync(() => {
            setTheme(next);
          });
        });

        void transition.ready.then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${endRadius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 420,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              pseudoElement: "::view-transition-new(root)",
            }
          );
        });
        return;
      }

      // Fallback for browsers without View Transitions API
      const root = document.documentElement;
      root.classList.add("theme-transition");
      setTheme(next);
      window.setTimeout(() => {
        root.classList.remove("theme-transition");
      }, 280);
    },
    [setTheme, theme]
  );

  const setViewMode = useCallback((next: ViewMode) => {
    setViewModeState(next);
    try {
      const url = new URL(window.location.href);
      if (next === "agent") {
        url.searchParams.set("view", "agent");
      } else {
        url.searchParams.delete("view");
      }
      window.history.replaceState({}, "", url.pathname + url.search + url.hash);
    } catch {
      // Ignore history API errors
    }
  }, []);

  const openCommand = useCallback((initialQuery = "") => {
    setCommandInitialQuery(initialQuery);
    setCommandOpen(true);
  }, []);

  const closeCommand = useCallback(() => {
    setCommandOpen(false);
    setCommandInitialQuery("");
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => {
          if (prev) {
            setCommandInitialQuery("");
          }
          return !prev;
        });
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <WorkspaceContext.Provider
      value={{
        theme,
        mounted,
        toggleTheme,
        setTheme,
        viewMode,
        setViewMode,
        commandOpen,
        commandInitialQuery,
        openCommand,
        closeCommand,
      }}
    >
      {children}
    </WorkspaceContext.Provider>
  );
}

export function useWorkspace(): WorkspaceContextValue {
  const ctx = useContext(WorkspaceContext);
  if (!ctx) {
    throw new Error("useWorkspace must be used inside WorkspaceProvider");
  }
  return ctx;
}
