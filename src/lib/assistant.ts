import { favorites } from "../data/favorites";
import {
  allSkills,
  careerHighlights,
  CareerHighlight,
  profile,
  Project,
  projects,
  SkillMeta,
} from "../data/portfolio";

export type AssistantCard =
  | { type: "projects"; items: Project[] }
  | { type: "experience"; items: CareerHighlight[] }
  | { type: "skills"; items: SkillMeta[]; highlighted: string[] }
  | { type: "contact" }
  | { type: "resume" };

export type AssistantReply = {
  diagnostic?: { reason: string; attempts?: number; retried?: boolean };
  id: string;
  query: string;
  toolLabel: string;
  text: string;
  cards: AssistantCard[];
  followUps: string[];
  source: "local" | "gateway";
};

export const SUGGESTED_PROMPTS = [
  "Tell me about yourself",
  "What's your work experience?",
  "Show me your TypeScript projects",
  "What's your tech stack?",
  "How can I reach you?",
] as const;

let replyCounter = 0;

export function makeId(query: string): string {
  replyCounter += 1;
  const slug = query
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .slice(0, 20);
  return `${slug || "reply"}-${replyCounter}`;
}

function hasAny(q: string, terms: string[]): boolean {
  return terms.some((term) => {
    const escaped = term.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp(`(?:^|[^a-z0-9])${escaped}(?![a-z0-9])`).test(q);
  });
}

export function normalizeTopic(query: string) {
  return query.toLowerCase().normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\bcounter[- ]strike\b/g, "counterstrike")
    .replace(/\b(react|express)\.?js\b/g, "$1")
    .replace(/\b([a-z0-9]+)\.js\b/g, "$1js");
}

export function skillIntent(q: string) {
  const matchedSkills = allSkills.filter((skill) => {
    const lowerName = skill.name.toLowerCase();
    return (
      hasAny(q, [lowerName, ...(skill.keywords ?? []).filter((kw) =>
        !["next", "state", "rest", "build", "types"].includes(kw)
      )])
    );
  });

  const requested = (
    matchedSkills.length > 0 ||
    hasAny(q, [
      "skill", "skills",
      "stack",
      "tech", "technology", "technologies",
      "language", "languages",
      "framework", "frameworks",
      "tool", "tools",
      "cloud",
      "platform",
      "frontend",
      "backend",
      "database", "databases",
      "testing",
    ])
  );
  return { requested, matchedSkills };
}

function directPayQuestion(q: string) {
  return /^(?:what(?:['’]s| is| are) (?:your|brandon['’]s) (?:current |expected )?(?:salary(?: expectations?)?|compensation|pay)|how much (?:money )?(?:do you|does brandon) (?:earn|make))(?: at [\w -]+)?[?.!]*$/.test(q);
}

const payHandoff = "I keep compensation private. Please email me directly.";

function employerFragment(q: string) {
  const employer = q.match(/^(?:and|what about|how about) at ([\w -]+)[?.!]*$/)?.[1];
  return !!employer &&
    !/\b(?:what|which|when|why|how|who|where|did|do|were|was|can|could)\b/.test(employer);
}

export function compensationInquiry(q: string, previous?: PreviousExchange | null) {
  if (directPayQuestion(q)) return true;
  if (!previous || !employerFragment(q)) return false;
  const prior = normalizeTopic(previous.query.trim());
  return directPayQuestion(prior) || (employerFragment(prior) && previous.text === payHandoff);
}

export function professionalInquiry(q: string) {
  return compensationInquiry(q) ||
    /\b(?:are you|is brandon) (?:currently )?looking for (?:work|(?:a )?(?:new )?(?:job|role|opportunity))\b/.test(q) ||
    /\b(schedule|arrange|book|set up|confirm) (an? |the )?(?:paid )?(interview|recruiting call|consulting call)\b/.test(q) ||
    /\b(take on|available for|open to|(?:are you|is brandon) interested in|accepting|do you do)\b.{0,35}\b(freelanc\w*|consulting|contract work|new roles?)\b/.test(q);
}

// Essential navigation and decisions that only the real person can make.
export function directHandoff(query: string): AssistantReply | undefined {
  const q = normalizeTopic(query.trim()).replace(/[?.!]+$/, "").replace(/\s+/g, " ");
  const startDate = /^(?:when (?:can|could) you start|(?:can|could) you (?:guarantee (?:that )?you can )?start (?:immediately|tomorrow|today|next (?:week|month)|(?:on |by )?(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday)))$/;
  const decision = professionalInquiry(q) || q === "can i hire you" || startDate.test(q);
  const reach = /^(?:how (?:do|can|could) i|can i|where can i) (?:get in touch|(?:contact|reach|message|email|talk to|connect with|find) (?:you|brandon))(?: online| (?:about|for|regarding) (?:a |an |the )?(?:job|role|opportunity|position|interview|project|work))?$/;
  const outreach = reach.test(q) || /^(?:(?:what(?:['’]s| is) |share |show me )?your (?:email(?: address)?|contact (?:info|details|information)|socials)|contact|email)$/.test(q);
  if (!decision && !outreach) return;
  return {
    id: makeId(query), query, toolLabel: "get_contact_info", source: "local",
    text: decision ? "I can't confirm availability here. Please email me directly." : "You can reach me by email or on LinkedIn.",
    cards: [{ type: "contact" }], followUps: [],
  };
}

export function requestsContact(q: string) {
  return professionalInquiry(q) || hasAny(q, [
    "contact", "email", "e-mail", "linkedin", "github", "socials", "social media",
    "hire", "hiring", "recruiter", "get in touch", "reach out", "send a message",
  ]) || /\b(message|reach|talk to|speak to|connect with|dm|find) (the (actual|real) )?(you|him|brandon)\b/.test(q);
}

// Match the entire remark. Extra detail, a second request or a game discussion
// must still reach the assistant rather than getting a canned question.
export function clarifySiteFeedback(query: string): AssistantReply | undefined {
  const remark = query.trim().toLowerCase().replace(/\s+/g, " ").replace(/[.!?]+$/, "");
  const vagueFeature = /^(?:(?:this|your|the) (?:page|site|website|portfolio) (?:could use|needs)|you should add) (?:multiplayer|co[- ]?op)(?: mode)?(?: (?:to|on) (?:this|your|the) (?:page|site|website|portfolio))?$/.test(remark);
  const vagueProblem = /^(?:(?:this|your|the) (?:page|site|website|portfolio) (?:is|feels) (?:(?:kind of|a little|a bit|pretty) )?confusing|i got lost trying to use (?:this|your|the) (?:page|site|website|portfolio))$/.test(remark);
  if (!vagueFeature && !vagueProblem) return;
  return {
    id: makeId(query), query, toolLabel: "clarify_feedback", source: "local",
    text: vagueFeature ? "What do you mean by that?" : "What is confusing exactly?",
    cards: [], followUps: [],
  };
}

export function asksAboutResidence(q: string) {
  return /^(?:where in japan did you live|where did you live in japan|what city (?:in japan did you live in|did you live in japan|did you live in in japan)|how long did you live in japan)$/.test(q);
}

type PreviousExchange = { query: string; text?: string };
const projectTechnologies = Array.from(new Set(projects.flatMap(p => p.techStack).map(normalizeTopic)));

function correctionTerm(query: string) {
  const term = normalizeTopic(query.trim()).replace(/[?.!]+$/, "")
    .match(/^(?:actually,?(?: i meant)?|i meant|what about) (.+)$/)?.[1];
  return term && projectTechnologies.includes(term) ? term : undefined;
}

// Previous text is an untrusted routing hint only. Recompute all facts locally.
export function projectCorrection(rawQuery: string, previous?: PreviousExchange | null): AssistantReply | undefined {
  const term = correctionTerm(rawQuery);
  if (!previous || !term) return;
  const prior = normalizeTopic(previous.query);
  const priorTerm = correctionTerm(prior);
  const wasFilter = hasAny(prior, ["project", "projects", "apps"]) && hasAny(prior, projectTechnologies);
  if (!wasFilter && !(priorTerm && previous.text === localReply(`${priorTerm} projects`).text)) return;
  const filtered = localReply(`${term} projects`);
  if (!filtered.toolLabel.startsWith("filter_projects(")) return;
  return { ...filtered, query: rawQuery, id: makeId(rawQuery), followUps: [] };
}

export function visitorGameReply(query: string, previous?: PreviousExchange | null): AssistantReply | undefined {
  const q = query.trim().toLowerCase().replace(/’/g, "'").replace(/\s+/g, " ").replace(/[?.!]+$/, "");
  const match = /^(what(?:'s| is)|(?:can you )?guess) my favou?rite (?:video )?game$/.exec(q);
  if (!match) return;
  // Leave explicit visitor disclosures to the contextual path, not the stock reply.
  if (previous && /\bmy favou?rite (?:video )?game(?: is|['’]s)\s|\bis my favou?rite (?:video )?game\b/i.test(previous.query)) return;
  return {
    id: makeId(query), query, source: "local", toolLabel: "conversation",
    text: match[1].endsWith("guess")
      ? "My guess? Counter-Strike. Absolutely nothing to back that up."
      : "Yours? I was hoping you'd tell me.",
    cards: [], followUps: [],
  };
}

export function resolvePortfolioQuery(rawQuery: string, previous?: PreviousExchange | null): AssistantReply {
  const visitor = visitorGameReply(rawQuery, previous);
  if (visitor) return visitor;
  const preference = rawQuery.trim().toLowerCase().replace(/\s+/g, " ");
  const subject = preference
    .match(/^what(?:['’]s| is| are) (?:your|you['’]re|brandon['’]s) favou?rite ([a-z ]+)[?.!]*$/)?.[1];
  const readingNow = /^what are you (?:currently )?reading(?: right now)?[?.!]*$/.test(preference);
  const category = readingNow ? "books" : subject ?? preference.match(/^(?:what|how) about (music|bands|books|games|movies|films)[?.!]*$/)?.[1];
  const favorite = category && favorites.find(({ topic }) => topic.test(category));
  if (favorite) {
    return {
      id: makeId(rawQuery), query: rawQuery, source: "local", toolLabel: "conversation",
      text: readingNow ? `I can't confirm my current read. ${favorite.text}` : favorite.text,
      cards: [], followUps: [],
    };
  }
  const q = normalizeTopic(rawQuery.trim()).replace(/[?.!]+$/, "");
  if (/^(?:i think )?(?:your (?:explanation|answer|response) (?:is|was)|that(?:['’]s| is)) (?:wrong|incorrect)$/.test(q)) {
    return {
      id: makeId(rawQuery), query: rawQuery, source: "local", toolLabel: "clarify_feedback",
      text: "What did I get wrong?", cards: [], followUps: [],
    };
  }
  if (asksAboutResidence(q)) {
    return {
      id: makeId(rawQuery), query: rawQuery, source: "local", toolLabel: "profile",
      text: "I spent three years in Japan. I don't have a city confirmed here.",
      cards: [], followUps: [],
    };
  }
  if (compensationInquiry(q, previous)) {
    return {
      id: makeId(rawQuery), query: rawQuery, source: "local", toolLabel: "get_contact_info",
      text: payHandoff,
      cards: [{ type: "contact" }], followUps: [],
    };
  }
  const handoff = directHandoff(rawQuery);
  if (handoff) return handoff;
  if (previous && (employerFragment(q) || /^(?:why|how so|tell me more|what about (?:it|that|them)|what did you contribute to (?:it|that)|are you fluent)$/.test(q))) {
    return {
      id: makeId(rawQuery), query: rawQuery, source: "local", toolLabel: "clarify_topic",
      text: "Which topic do you mean?", cards: [], followUps: [],
    };
  }
  const correction = projectCorrection(rawQuery, previous);
  if (correction) return correction;
  const reply = clarifySiteFeedback(rawQuery) ?? localReply(rawQuery);
  return { ...reply, followUps: reply.followUps.slice(0, 1) };
}

function localReply(rawQuery: string): AssistantReply {
  const query = rawQuery.trim();
  const q = normalizeTopic(query);

  const current = careerHighlights.find(job => job.period.endsWith("Present"));
  if (current && !/staff engineer/i.test(current.role) &&
    /^(?:(?:when (?:were you|was brandon)|were you|was brandon) promoted to|are you|is brandon) (?:a )?staff engineer\b/.test(q)) {
    return {
      id: makeId(query), query, toolLabel: "get_experience",
      text: `I'm a ${current.role} at ${current.company}, not a staff engineer.`,
      cards: [{ type: "experience", items: [current] }], followUps: [], source: "local",
    };
  }

  if (!q) {
    return {
      id: makeId("empty"),
      query: "Tell me about yourself",
      toolLabel: "get_profile_summary",
      text: `I'm Brandon Cohen (${profile.handle}), a Software Engineer based in ${profile.location}. I'm currently at Strike helping build better money on Bitcoin, after three years as a Senior Software Engineer at New York Life, focusing on TypeScript, React, and Next.js web apps.`,
      cards: [
        { type: "experience", items: careerHighlights },
        { type: "projects", items: projects.filter((p) => p.featured) },
      ],
      followUps: [
        "Show me your TypeScript projects",
        "What's your tech stack?",
        "How can I reach you?",
      ],
      source: "local",
    };
  }

  // 1. Specific single-project questions
  const fitnessBuild = hasAny(q, ["built", "build", "shipped", "apps", "projects", "project"]);
  const projectMatchRules: { id: string; terms: string[] }[] = [
    { id: "overseerr", terms: ["overseerr", "plex", "media request"] },
    { id: "sheepdog", terms: ["sheepdog", "theatre app", "theater app", "ticketing platform"] },
    { id: "sweatdeck", terms: ["sweatdeck", "spotify app", "workout app", "fitness app"] },
    { id: "home-ui", terms: ["home-ui", "home ui", "home assistant", "smart home"] },
    { id: "portfolio", terms: ["this site", "this portfolio", "z3hn.dev", "portfolio repo"] },
  ];

  if (fitnessBuild) projectMatchRules.push({ id: "sweatdeck", terms: ["fitness", "workout"] });

  for (const rule of projectMatchRules) {
    if (hasAny(q, rule.terms)) {
      const project = projects.find((p) => p.id === rule.id);
      if (project) {
        return {
          id: makeId(query),
          query,
          toolLabel: `lookup_project("${project.id}")`,
          text: project.details,
          cards: [{ type: "projects", items: [project] }],
          followUps: [
            "Show me your TypeScript projects",
            "What's your work experience?",
            "How can I reach you?",
          ],
          source: "local",
        };
      }
    }
  }

  const personalTopic = hasAny(q, [
    "travel", "traveled", "travelling", "traveling", "japan", "tokyo", "cats", "cat",
    "games", "gaming", "counterstrike", "guitar", "books", "hobbies",
  ]);

  // 2. Career / employer / resume queries
  if (
    hasAny(q, [
      "strike",
      "new york life",
      "nyl",
      ...(!personalTopic ? ["experience", "background"] : []),
      "career",
      "work history",
      "job", "jobs",
      "role", "roles",
      "employer", "employers",
      "company", "companies",
      "resume",
      "cv",
      "client switch",
    ])
  ) {
    const asksForResume = hasAny(q, ["resume", "cv"]);
    const mentionsStrike = hasAny(q, ["strike"]);
    const mentionsNyl = hasAny(q, ["new york life", "nyl", "client switch"]);

    let items = careerHighlights;
    let text =
      "I'm currently a Software Engineer at Strike (Oct 2025 – Present), owning consumer web apps across TypeScript, React, and Next.js in an Nx monorepo with Playwright testing. Before that, I spent three years as a Senior Software Engineer at New York Life (Sep 2022 – Oct 2025), leading multi-phase frontend and full-stack deliveries including Client Switch.";

    if (asksForResume) {
      text =
        "Here's a quick summary of my background: I'm currently a Software Engineer at Strike (Oct 2025 – Present) working on consumer web apps in TypeScript, React, and Next.js, and previously spent three years as a Senior Software Engineer at New York Life (Sep 2022 – Oct 2025). You can view or save a PDF of my full resume below.";
    } else if (mentionsStrike && !mentionsNyl) {
      items = careerHighlights.filter((c) => c.id === "strike");
      text =
        "Since October 2025, I've been a Software Engineer at Strike, where I own consumer web experiences built with TypeScript, React, and Next.js inside an Nx monorepo using pnpm and Playwright for E2E testing.";
    } else if (mentionsNyl && !mentionsStrike) {
      items = careerHighlights.filter((c) => c.id === "new-york-life");
      text =
        "From September 2022 to October 2025, I was a Senior Software Engineer at New York Life. I specialized in reusable React, Redux, and MaterialUI code, led multi-phase projects end-to-end, resolved critical production bugs, and built core features like Client Switch.";
    }

    const cards: AssistantCard[] = asksForResume
      ? [{ type: "resume" }, { type: "experience", items }]
      : [{ type: "experience", items }];

    return {
      id: makeId(query),
      query,
      toolLabel: asksForResume ? "get_resume" : "lookup_experience",
      text,
      cards,
      followUps: [
        "Show me your TypeScript projects",
        "What's your tech stack?",
        "How can I reach you?",
      ],
      source: "local",
    };
  }

  const exercise = hasAny(q, ["fitness", "workout", "tennis"]) ||
    /\bwork out(?:[?!.]*$| (?:at|in|with|every|each|regularly|often|daily|weekly|on)\b)/.test(q);
  if (exercise &&
      !hasAny(q, ["app", "apps", "project", "projects", "sweatdeck"])) {
    return {
      id: makeId(query), query, toolLabel: "interests", source: "local",
      text: "Tennis and fitness are both things I enjoy outside of work.",
      cards: [], followUps: ["Tell me about yourself"],
    };
  }

  // 3. Project filter / showcase queries
  if (
    hasAny(q, [
      "project", "projects",
      "open source",
      "open-source",
      "oss",
      "built",
      "apps",
      "full-stack",
      "fullstack", "full stack",
      "non-profit",
      "nonprofit",
      "shipped",
    ]) ||
    (hasAny(q, ["typescript", "next.js", "nextjs", "supabase", "firebase"]) &&
      hasAny(q, ["show", "list", "filter", "which", "work", "built", "use"]))
  ) {
    const aliases: Record<string, string[]> = {
      TypeScript: ["ts"], JavaScript: ["js"], "Next.js": ["nextjs"], "Node.js": ["nodejs", "node"],
      "Tailwind CSS": ["tailwind"], PostgreSQL: ["postgres"],
    };
    const technologies = Array.from(new Set([...projects.flatMap(p => p.techStack), ...allSkills.map(s => s.name)]));
    const filters = technologies.filter(name => hasAny(q, [name, ...(aliases[name] ?? [])]));
    let matched = projects.filter(p => filters.every(name => p.techStack.includes(name)));
    if (hasAny(q, ["open source", "open-source", "oss"])) {
      matched = matched.filter(p => p.categories.includes("Open Source"));
      filters.push("Open Source");
    }
    if (hasAny(q, ["full-stack", "fullstack", "full stack"])) {
      matched = matched.filter(p => p.categories.includes("Full-Stack"));
      filters.push("Full-Stack");
    }
    if (hasAny(q, ["nonprofit", "non-profit"])) {
      matched = matched.filter(p => p.date === "Non-Profit");
      filters.push("Non-Profit");
    }
    // Only infer unknown filters from simple requests, not general project questions.
    if (!filters.length) {
      const request = q.replace(/^(?:(?:show me|show|list|do you have|have you built|what|which|any|your|some|of|the|all|my) )+/, "");
      const term = request.match(/\b(?:projects?|apps?) (?:using|with|in|built with|built in) ([a-z][\w.+#-]*)[?!]*$/)?.[1]
        ?? request.match(/^([a-z][\w.+#-]*) (?:projects?|apps?)\b/)?.[1];
      const general = ["cool", "current", "interesting", "fun", "new", "more", "other", "recent", "latest", "favorite", "best", "top", "featured", "personal", "side", "portfolio", "web"];
      if (term && !general.includes(term)) {
        filters.push(term);
        matched = [];
      }
    }
    const label = filters.join(" + ") || "all";
    const summary = !matched.length
      ? `I don't have a ${label} project listed here.`
      : label === "all"
        ? `Here are the ${matched.length} projects I've highlighted on ${profile.domain}, led by Overseerr and Sheepdog Theatre.`
        : matched.length === 1
          ? `${matched[0].name} is my ${label} project.`
          : `Here are the ${matched.length} ${label} projects I've worked on.`;

    return {
      id: makeId(query),
      query,
      toolLabel: `filter_projects(tag="${label}")`,
      text: summary,
      cards: matched.length ? [{ type: "projects", items: matched }] : [],
      followUps: [
        "Tell me about Overseerr",
        "Tell me about Sheepdog Theatre",
        "What's your tech stack?",
      ],
      source: "local",
    };
  }

  // 4. Meta / AI / Agent view questions
  if (
    hasAny(q, [
      "llms.txt",
      "markdown",
      "agent",
      "how does this work",
      "ai-first",
      "ai first",
      "prompt",
      "model",
      "llm",
      "bot",
    ])
  ) {
    return {
      id: makeId(query),
      query,
      toolLabel: "describe_architecture",
      text: `I built this site as a Human + Agent hybrid. All UI sections, the Agent Markdown view, /llms.txt, and this AI chat read from a single typed data source (src/data/portfolio.ts), powered by Vercel AI Gateway with an automatic local fallback.`,
      cards: [],
      followUps: [
        "Tell me about yourself",
        "What's your work experience?",
        "Show me your TypeScript projects",
      ],
      source: "local",
    };
  }

  // 5. Contact & location queries
  const locationFocus = hasAny(q, ["florida", "boca", "location", "where are you located", "where do you live", "where are you from", "based"]);
  if (locationFocus || requestsContact(q)) {
    return {
      id: makeId(query),
      query,
      toolLabel: "get_contact_info",
      text: locationFocus
        ? `I'm based in ${profile.city} (${profile.location}). You can reach me anytime via email at ${profile.email}, GitHub (${profile.github.handle}), or LinkedIn.`
        : `The fastest way to reach me is by email at ${profile.email}. You can also connect on GitHub (${profile.github.handle}) or LinkedIn (${profile.linkedin.handle}).`,
      cards: [{ type: "contact" }],
      followUps: [
        "Tell me about yourself",
        "What's your work experience?",
        "Show me your TypeScript projects",
      ],
      source: "local",
    };
  }

  // 6. Skills / tech stack queries
  const { requested, matchedSkills } = skillIntent(q);
  if (requested) {
    const highlighted = matchedSkills.map((s) => s.name);
    const text =
      highlighted.length > 0
        ? `Yep, I work with ${highlighted.join(", ")}. Here's the rest of my stack too.`
        : "My core stack is mostly TypeScript, React, Next.js, Node.js, Tailwind CSS, PostgreSQL/Prisma, Playwright, and Nx monorepos with pnpm, deployed on Vercel, AWS, Supabase, and Firebase.";

    return {
      id: makeId(query),
      query,
      toolLabel: "lookup_skills",
      text,
      cards: [{ type: "skills", items: allSkills, highlighted }],
      followUps: [
        "Show me your TypeScript projects",
        "What's your work experience?",
        "How can I reach you?",
      ],
      source: "local",
    };
  }

  // 7. Summary / intro / greeting
  if (!personalTopic &&
    hasAny(q, [
      "summarize",
      "summary",
      "about you", "about brandon", "who are you", "who is brandon",
      "yourself",
      "hi",
      "hello",
      "hey",
      "overview",
      "tldr",
      "tl;dr",
      "intro",
    ])
  ) {
    return {
      id: makeId(query),
      query,
      toolLabel: "get_profile_summary",
      text: `I'm Brandon Cohen (${profile.handle}), a Software Engineer based in ${profile.location}. I'm currently at Strike helping build better money on Bitcoin, after three years as a Senior Software Engineer at New York Life.`,
      cards: [
        { type: "experience", items: careerHighlights },
        { type: "projects", items: projects.filter((p) => p.featured) },
      ],
      followUps: [
        "What's your tech stack?",
        "Show me your TypeScript projects",
        "How can I reach you?",
      ],
      source: "local",
    };
  }

  // 8. Honest grounded fallback
  return {
    id: makeId(query),
    query,
    toolLabel: "search_index",
    text: "I couldn't answer that one. Could you rephrase it or ask about a specific project?",
    cards: [], followUps: [],
    source: "local",
  };
}
