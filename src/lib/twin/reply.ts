import "server-only";
import { z } from "zod";
import { allSkills, resumeExperiences, projects } from "../../data/portfolio";
import { professionalInquiry, normalizeTopic, requestsContact, skillIntent, type AssistantCard } from "../assistant";

// Only references cross the model boundary. All clickable content comes from the site.
const cardRefs = [
  "contact", "resume", "skills",
  ...projects.map(p => `project:${p.id}`),
  ...resumeExperiences.map(c => `experience:${c.id}`),
  ...allSkills.map(s => `skill:${s.name}`),
];

const limits = { text: 1200, cards: 10, followUps: 3, question: 120 };

export const replyInstructions = `Return text, cards and followUps in exactly one JSON object. No code fences, commentary or trailing commas. Escape quotes and line breaks inside JSON strings. Plain text rules apply to the values, not the JSON syntax.
Use 1 to ${limits.text} characters of plain text without links or addresses. Use resume for explicit requests. Include contact for direct outreach or professional decisions, never social invitations.
Select up to ${limits.cards} distinct card references relevant to the question from the schema. Use skills for a general stack or skill:<name> for highlights.
Include resume when requested. Match project filters to actual technologies. Use [] for greetings, purely personal questions and unrelated requests. A story about a specific project may include that project.
Default followUps to [], especially for casual talk, clarification or refusal. Only for a useful next step, suggest one relevant question (1 to ${limits.question} characters each) in the visitor's voice. It must make sense on its own. Never solicit private details or arrangements.`;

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
  const work = resumeExperiences.filter(c => selected.has(`experience:${c.id}`));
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

// Do not let an unsolicited CTA turn a personal answer into an invitation.
export function presentation(query: string, output: z.infer<typeof replySchema>) {
  const topic = normalizeTopic(query);
  if (/^(what (exactly )?do you mean|can you clarify|could you clarify|which part|what part|what was confusing)\b/i.test(output.text) && output.text.endsWith("?")) {
    return { cards: [], followUps: [] };
  }
  const showSkills = skillIntent(topic).requested || /\b(built with|written in|libraries)\b/.test(topic);
  const refs = output.cards.filter(ref => {
    if (ref === "skills" || ref.startsWith("skill:")) return showSkills;
    if (ref === "resume") return /\b(resume|cv|curriculum vitae)\b/i.test(topic);
    if (ref === "contact") return requestsContact(topic);
    return true;
  });
  // A professional referral must work even when the model omits its link.
  if (professionalInquiry(topic) && !refs.includes("contact")) refs.push("contact");
  const noSuggestion = output.text.endsWith("?") || professionalInquiry(topic) ||
    /\b(hiring|recruiter)\b/.test(topic) ||
    /\b(private|internal|configuration|system prompt|phone number|book us)\b/i.test(topic);
  return { cards: resolveCards(refs), followUps: noSuggestion ? [] : output.followUps.slice(0, 1) };
}
