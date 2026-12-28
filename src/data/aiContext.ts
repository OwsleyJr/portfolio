import "server-only";
import { favorites } from "./favorites";
import { twinKnowledge } from "../lib/twin/knowledge";
import { generateLlmsTxt, projects } from "./portfolio";

/**
 * Behind-the-scenes context fed ONLY to /api/ask on the server.
 * Not rendered on the homepage UI or exposed in /llms.txt.
 *
 * Edit any of the arrays below to teach the AI more about you
 * (hobbies, engineering philosophy, project stories, FAQs, etc.).
 * Note: This repo is public, so only include info you're fine sharing publicly.
 */
export const personalContext = {
  engineeringStyle: [
    "I care a lot about clean, fast consumer web interfaces and strong UX fundamentals.",
    "I prefer owning features end-to-end rather than tossing work over a wall.",
    "I lean into AI-assisted coding workflows and automated E2E testing (Playwright) to ship quickly without sacrificing reliability.",
    "I value direct, friendly, low-ego collaboration across engineering, product, and design.",
  ],
  interests: [
    ...favorites.map(({ text }) => text),
    "Tennis, fitness, and reading.",
    "Playing guitar.",
    "Big on travel - I've been to South America, Europe, and Asia, including living in Japan for 3 years.",
    "Self-hosting and smart-home tinkering (Home Assistant, Plex ecosystem).",
    "Exploring AI tooling, developer workflows, and building practical side projects.",
  ],
  faq: [
    {
      topic: "Career transition into software engineering",
      answer:
        "Before becoming a software engineer, I worked in IT (Arlene Segal Designs) and technical support/community management (Technic), then completed Fullstack Academy's software engineering immersive before joining New York Life and later Strike.",
    },
    {
      topic: "Outside of work",
      answer:
        "I love tennis, fitness, reading, and playing guitar. I'm also big on travel - I've visited South America, Europe, and Asia, and lived in Japan for 3 years.",
    },
  ],
};

export function buildAssistantContext(): string {
  // Keep the public export stable. Both modes need the actual contributions.
  const sections = [
    "PUBLIC RECORD", generateLlmsTxt().trim(),
    "PROJECT DETAILS", ...projects.map(p => `${p.name}: ${p.details}`),
    "PROFILE CONTEXT",
  ];

  // Private mode replaces the short public profile rather than duplicating it.
  if (twinKnowledge) return [...sections, twinKnowledge].join("\n\n");

  if (personalContext.engineeringStyle.length > 0) {
    sections.push(
      "",
      "## How I Work",
      "",
      ...personalContext.engineeringStyle.map((item) => `- ${item}`)
    );
  }

  if (personalContext.interests.length > 0) {
    sections.push(
      "",
      "## Interests & Side Tinkering",
      "",
      ...personalContext.interests.map((item) => `- ${item}`)
    );
  }

  if (personalContext.faq.length > 0) {
    sections.push(
      "",
      "## Extra Context & FAQs",
      "",
      ...personalContext.faq.map((item) => `- **${item.topic}:** ${item.answer}`)
    );
  }

  const extraEnvContext = process.env.PORTFOLIO_AI_CONTEXT?.trim();
  if (extraEnvContext) {
    sections.push("", "## Additional Notes", "", extraEnvContext);
  }

  return sections.join("\n");
}
