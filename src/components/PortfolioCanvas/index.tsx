"use client";

import AgentView from "../AgentView";
import ContactSection from "../ContactSection";
import HeroPrompt from "../HeroPrompt";
import ProjectsSection from "../ProjectsSection";
import SkillsSection from "../SkillsSection";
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
          <SkillsSection />
          <ContactSection />
        </>
      )}
    </div>
  );
}
