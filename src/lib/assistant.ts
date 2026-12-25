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
  id: string;
  query: string;
  toolLabel: string;
  text: string;
  cards: AssistantCard[];
  followUps: string[];
  source: "local" | "gateway";
};

export const SUGGESTED_PROMPTS = [
  "Summarize Brandon",
  "Experience at Strike & NYL",
  "Show TypeScript projects",
  "What's his tech stack?",
  "How to reach him",
] as const;

let replyCounter = 0;

function makeId(query: string): string {
  replyCounter += 1;
  const slug = query
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .slice(0, 20);
  return `${slug || "reply"}-${replyCounter}`;
}

function hasAny(q: string, terms: string[]): boolean {
  return terms.some((term) => q.includes(term));
}

export function resolvePortfolioQuery(rawQuery: string): AssistantReply {
  const query = rawQuery.trim();
  const q = query.toLowerCase();

  if (!q) {
    return {
      id: makeId("empty"),
      query: "Summarize Brandon",
      toolLabel: "get_profile_summary",
      text: `Brandon Cohen (${profile.handle}) is a Software Engineer based in ${profile.location}, currently at Strike helping build better money on Bitcoin after three years as a Senior Software Engineer at New York Life. He focuses on TypeScript, React, and Next.js web applications.`,
      cards: [
        { type: "experience", items: careerHighlights },
        { type: "projects", items: projects.filter((p) => p.featured) },
      ],
      followUps: [
        "Show TypeScript projects",
        "What's his tech stack?",
        "How to reach him",
      ],
      source: "local",
    };
  }

  // 1. Specific single-project questions
  const projectMatchRules: { id: string; terms: string[] }[] = [
    { id: "overseerr", terms: ["overseerr", "plex", "media request"] },
    { id: "sheepdog", terms: ["sheepdog", "theatre", "theater", "ticket"] },
    { id: "sweatdeck", terms: ["sweatdeck", "spotify", "workout", "fitness"] },
    { id: "home-ui", terms: ["home-ui", "home ui", "home assistant", "smart home"] },
    { id: "portfolio", terms: ["this site", "this portfolio", "z3hn.dev", "portfolio repo"] },
  ];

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
            "Show TypeScript projects",
            "Experience at Strike & NYL",
            "How to reach him",
          ],
          source: "local",
        };
      }
    }
  }

  // 2. Career / employer / resume queries
  if (
    hasAny(q, [
      "strike",
      "new york life",
      "nyl",
      "experience",
      "career",
      "work history",
      "job",
      "role",
      "employer",
      "company",
      "background",
      "resume",
      "cv",
      "client switch",
    ])
  ) {
    const asksForResume = hasAny(q, ["resume", "cv"]);
    const mentionsStrike = q.includes("strike");
    const mentionsNyl = hasAny(q, ["new york life", "nyl", "client switch"]);

    let items = careerHighlights;
    let text =
      "Brandon is currently a Software Engineer at Strike (Oct 2025 – Present), owning consumer web apps across TypeScript, React, and Next.js in an Nx monorepo with Playwright testing. Previously, he spent three years as a Senior Software Engineer at New York Life (Sep 2022 – Oct 2025), leading multi-phase frontend/full-stack deliveries including Client Switch.";

    if (asksForResume) {
      text =
        "Here's a quick summary of Brandon's background: he's currently a Software Engineer at Strike (Oct 2025 – Present) working on consumer web apps in TypeScript, React, and Next.js, and previously spent three years as a Senior Software Engineer at New York Life (Sep 2022 – Oct 2025). You can view or save a PDF of his full resume below.";
    } else if (mentionsStrike && !mentionsNyl) {
      items = careerHighlights.filter((c) => c.id === "strike");
      text =
        "Since October 2025, Brandon has been a Software Engineer at Strike, where he owns consumer web experiences built with TypeScript, React, and Next.js inside an Nx monorepo using pnpm and Playwright for E2E testing.";
    } else if (mentionsNyl && !mentionsStrike) {
      items = careerHighlights.filter((c) => c.id === "new-york-life");
      text =
        "From September 2022 to October 2025, Brandon was a Senior Software Engineer at New York Life. He specialized in reusable React, Redux, and MaterialUI code, led multi-phase projects end-to-end, resolved critical production bugs, and built core features like Client Switch.";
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
        "Show TypeScript projects",
        "What's his tech stack?",
        "How to reach him",
      ],
      source: "local",
    };
  }

  // 3. Project filter / showcase queries
  if (
    hasAny(q, [
      "project",
      "open source",
      "open-source",
      "oss",
      "built",
      "apps",
      "full-stack",
      "fullstack",
      "non-profit",
      "nonprofit",
      "show me",
      "shipped",
    ]) ||
    (hasAny(q, ["typescript", "next.js", "nextjs", "supabase", "firebase"]) &&
      hasAny(q, ["show", "list", "filter", "which", "work", "built", "use"]))
  ) {
    let matched = projects;
    let label = "all";

    if (hasAny(q, ["open source", "open-source", "oss"])) {
      matched = projects.filter((p) => p.categories.includes("Open Source"));
      label = "Open Source";
    } else if (hasAny(q, ["full-stack", "fullstack"])) {
      matched = projects.filter((p) => p.categories.includes("Full-Stack"));
      label = "Full-Stack";
    } else if (hasAny(q, ["typescript", "ts"])) {
      matched = projects.filter((p) => p.categories.includes("TypeScript"));
      label = "TypeScript";
    } else if (hasAny(q, ["supabase"])) {
      matched = projects.filter((p) => p.techStack.includes("Supabase"));
      label = "Supabase";
    } else if (hasAny(q, ["firebase"])) {
      matched = projects.filter((p) => p.techStack.includes("Firebase"));
      label = "Firebase";
    }

    const summary =
      label === "all"
        ? `Here are the ${matched.length} curated projects on ${profile.domain}, led by Overseerr and Sheepdog Theatre.`
        : `Found ${matched.length} ${label} project${matched.length === 1 ? "" : "s"} matching your query.`;

    return {
      id: makeId(query),
      query,
      toolLabel: `filter_projects(tag="${label}")`,
      text: summary,
      cards: [{ type: "projects", items: matched }],
      followUps: [
        "Tell me about Overseerr",
        "Tell me about Sheepdog Theatre",
        "What's his tech stack?",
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
      text: `This portfolio is built as a Human + Agent hybrid. All UI sections, the Agent Markdown view, /llms.txt, and this assistant read from a single typed data source (src/data/portfolio.ts). Right now the assistant runs a fast deterministic local engine at zero cost — wired cleanly behind /api/ask so live Vercel AI Gateway streaming can be toggled on later.`,
      cards: [],
      followUps: [
        "Summarize Brandon",
        "Experience at Strike & NYL",
        "Show TypeScript projects",
      ],
      source: "local",
    };
  }

  // 5. Contact & location queries
  if (
    hasAny(q, [
      "contact",
      "email",
      "reach",
      "hire",
      "connect",
      "github",
      "linkedin",
      "social",
      "message",
      "talk",
      "florida",
      "boca",
      "location",
      "where",
      "based",
    ])
  ) {
    const locationFocus = hasAny(q, ["florida", "boca", "location", "where", "based"]);
    return {
      id: makeId(query),
      query,
      toolLabel: "get_contact_info",
      text: locationFocus
        ? `Brandon is based in ${profile.city} (${profile.location}). You can reach him anytime via email at ${profile.email}, GitHub (${profile.github.handle}), or LinkedIn.`
        : `The fastest way to reach Brandon is by email at ${profile.email}. You can also connect on GitHub (${profile.github.handle}) or LinkedIn (${profile.linkedin.handle}).`,
      cards: [{ type: "contact" }],
      followUps: [
        "Summarize Brandon",
        "Experience at Strike & NYL",
        "Show TypeScript projects",
      ],
      source: "local",
    };
  }

  // 6. Skills / tech stack queries
  const matchedSkills = allSkills.filter((skill) => {
    const lowerName = skill.name.toLowerCase();
    return (
      q.includes(lowerName) ||
      (skill.keywords?.some((kw) => q.includes(kw)) ?? false)
    );
  });

  if (
    matchedSkills.length > 0 ||
    hasAny(q, [
      "skill",
      "stack",
      "tech",
      "language",
      "framework",
      "tool",
      "cloud",
      "platform",
      "know",
      "frontend",
      "backend",
      "database",
      "testing",
    ])
  ) {
    const highlighted = matchedSkills.map((s) => s.name);
    const text =
      highlighted.length > 0
        ? `Yes — Brandon works with ${highlighted.join(", ")}. Here's the full stack grouped across languages, frameworks, and cloud platforms.`
        : "Brandon's core stack centers on TypeScript, React, Next.js, Node.js, Tailwind CSS, PostgreSQL/Prisma, Playwright, and Nx monorepos managed with pnpm, deployed on Vercel, AWS, Supabase, and Firebase.";

    return {
      id: makeId(query),
      query,
      toolLabel: "lookup_skills",
      text,
      cards: [{ type: "skills", items: allSkills, highlighted }],
      followUps: [
        "Show TypeScript projects",
        "Experience at Strike & NYL",
        "How to reach him",
      ],
      source: "local",
    };
  }

  // 7. Summary / intro / greeting
  if (
    hasAny(q, [
      "summarize",
      "summary",
      "about",
      "who",
      "brandon",
      "z3hn",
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
      text: `Brandon Cohen (${profile.handle}) is a Software Engineer based in ${profile.location}. He is currently at Strike helping build better money on Bitcoin, after three years as a Senior Software Engineer at New York Life.`,
      cards: [
        { type: "experience", items: careerHighlights },
        { type: "projects", items: projects.filter((p) => p.featured) },
      ],
      followUps: [
        "What's his tech stack?",
        "Show TypeScript projects",
        "How to reach him",
      ],
      source: "local",
    };
  }

  // 8. Honest grounded fallback
  return {
    id: makeId(query),
    query,
    toolLabel: "search_index",
    text: `I only answer questions grounded in Brandon's indexed portfolio profile (his experience at Strike and New York Life, curated projects, tech stack, and contact details). Try one of the prompts below to explore.`,
    cards: [],
    followUps: [
      "Summarize Brandon",
      "Experience at Strike & NYL",
      "Show TypeScript projects",
      "How to reach him",
    ],
    source: "local",
  };
}
