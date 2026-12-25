"use client";

import AgentView from "../AgentView";
import ContactSection from "../ContactSection";
import FocusSection from "../FocusSection";
import HeroPrompt from "../HeroPrompt";
import ProjectsSection from "../ProjectsSection";
import { useWorkspace } from "../WorkspaceProvider";

export default function PortfolioCanvas() {
  const { viewMode } = useWorkspace();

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
