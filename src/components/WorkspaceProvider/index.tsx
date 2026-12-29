"use client";

import {
  Suspense,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { flushSync } from "react-dom";
import { LazyMotion, domAnimation } from "framer-motion";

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

// Isolate the query reader so the static HTML remains usable without JS.
function ViewSync({ onChange }: { onChange: (mode: ViewMode) => void }) {
  const pathname = usePathname();
  const params = useSearchParams();
  useEffect(() => {
    onChange(pathname === "/" && params.get("view") === "agent" ? "agent" : "human");
  }, [pathname, params, onChange]);
  return null;
}

export function WorkspaceProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>("dark");
  const [mounted, setMounted] = useState(false);
  const [viewMode, setViewModeState] = useState<ViewMode>("human");
  const [commandOpen, setCommandOpen] = useState(false);
  const [commandInitialQuery, setCommandInitialQuery] = useState("");

  useEffect(() => {
    const isDark = document.documentElement.classList.contains("dark");
    setThemeState(isDark ? "dark" : "light");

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

  const router = useRouter();
  const setViewMode = useCallback((next: ViewMode) => {
    const url = new URL(window.location.href);
    if (url.pathname !== "/") {
      router.push(next === "agent" ? "/?view=agent" : "/");
      return;
    }
    const current = url.searchParams.get("view") === "agent" ? "agent" : "human";
    if (next === current) return;
    if (next === "agent") url.searchParams.set("view", "agent");
    else url.searchParams.delete("view");
    // Both views are already local. Next syncs native history changes to
    // useSearchParams without requesting another server component payload.
    window.history.pushState(null, "", url);
    setViewModeState(next);
    if (!url.hash) window.scrollTo({ top: 0, behavior: "instant" });
  }, [router]);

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
      <Suspense fallback={null}>
        <ViewSync onChange={setViewModeState} />
      </Suspense>
      {/* Load animation features synchronously, without drag or layout projection. */}
      <LazyMotion features={domAnimation} strict>{children}</LazyMotion>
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
