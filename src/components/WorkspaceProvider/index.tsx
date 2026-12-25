"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

export type ThemeMode = "light" | "dark";
export type ViewMode = "human" | "agent";

type WorkspaceContextValue = {
  theme: ThemeMode;
  mounted: boolean;
  toggleTheme: () => void;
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

  const toggleTheme = useCallback(() => {
    setTheme(theme === "dark" ? "light" : "dark");
  }, [setTheme, theme]);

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
