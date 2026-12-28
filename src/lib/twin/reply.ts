import "server-only";
import { z } from "zod";
import { allSkills, careerHighlights, projects } from "../../data/portfolio";
import type { AssistantCard } from "../assistant";

// Only references cross the model boundary. All clickable content comes from the site.
const cardRefs = [
  "contact", "resume", "skills",
  ...projects.map(p => `project:${p.id}`),
  ...careerHighlights.map(c => `experience:${c.id}`),
  ...allSkills.map(s => `skill:${s.name}`),
];

const limits = { text: 1200, cards: 10, followUps: 3, question: 120 };

export const replyInstructions = `Return text, cards and followUps together.
Use 1 to ${limits.text} characters of plain text without links or addresses. Use contact or resume cards for links.
Select up to ${limits.cards} distinct card references relevant to the question from the schema. Use skills for a general stack or skill:<name> for highlights.
Include resume when requested. Match project filters to actual technologies. Use [] for greetings, purely personal questions and unrelated requests. A story about a specific project may include that project.
Suggest up to ${limits.followUps} distinct, relevant questions (1 to ${limits.question} characters each) in the visitor's voice. Each must make sense on its own. Use [] if none.`;

function plainText(limit: number) {
  return z.string().trim().min(1).max(limit).refine(text =>
    // Allow a prose list after “JavaScript: ”, not a URI or a script expression.
    !/javascript:(?:\S|\s*[^\s\w]|\s*[\w$.]+[(=[`])/i.test(text) &&
    !/(?:[a-z]+:\/\/|www\.|mailto:|\]\(|\S+@\S+)/i.test(text)
  );
}

export const replySchema = z.strictObject({
  text: plainText(limits.text),
  cards: z.array(z.enum(cardRefs)).max(limits.cards).refine(ids => new Set(ids).size === ids.length),
  followUps: z.array(plainText(limits.question)).max(limits.followUps).refine(items => new Set(items).size === items.length),
});

export function resolveCards(refs: string[]): AssistantCard[] {
  const cards: AssistantCard[] = [];
  const selected = new Set(refs);
  const work = careerHighlights.filter(c => selected.has(`experience:${c.id}`));
  const portfolio = projects.filter(p => selected.has(`project:${p.id}`));
  const highlighted = allSkills.filter(s => selected.has(`skill:${s.name}`)).map(s => s.name);
  if (selected.has("resume")) cards.push({ type: "resume" });
  if (work.length) cards.push({ type: "experience", items: work });
  if (portfolio.length) cards.push({ type: "projects", items: portfolio });
  if (selected.has("skills") || highlighted.length) {
    cards.push({ type: "skills", items: allSkills, highlighted });
  }
  if (selected.has("contact")) cards.push({ type: "contact" });
  return cards;
}
