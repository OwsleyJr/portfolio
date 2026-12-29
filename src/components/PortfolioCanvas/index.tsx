"use client";

import { useEffect } from "react";
import AgentView from "../AgentView";
import ContactSection from "../ContactSection";
import FocusSection from "../FocusSection";
import HeroPrompt from "../HeroPrompt";
import ProjectsSection from "../ProjectsSection";
import { useWorkspace } from "../WorkspaceProvider";

export default function PortfolioCanvas() {
  const { viewMode } = useWorkspace();

  // Next can process a fragment before the new mode has rendered.
  useEffect(() => {
    const { hash, search } = window.location;
    if (!hash) return;
    if (viewMode === "agent") {
      // Keep the Human fragment for the return trip, not its scroll offset.
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }
    if (new URLSearchParams(search).get("view") === "agent") return;
    const target = document.getElementById(hash.slice(1));
    target?.scrollIntoView();
    if (target?.matches("section[tabindex]")) target.focus({ preventScroll: true });
  }, [viewMode]);

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-5">
      {viewMode === "agent" ? (
        <AgentView />
      ) : (
        <>
          <HeroPrompt />
          <ProjectsSection />
          <FocusSection />
          <ContactSection />
        </>
      )}
    </div>
  );
}
