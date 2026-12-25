export type ProjectCategory = "Open Source" | "Full-Stack" | "TypeScript";
export type ProjectFilter = "All" | ProjectCategory;

export type Project = {
  id: string;
  name: string;
  href: string;
  linkType: "github" | "live";
  description: string;
  details: string;
  techStack: string[];
  categories: ProjectCategory[];
  date: string;
  featured?: boolean;
};

export type CareerHighlight = {
  id: string;
  company: string;
  role: string;
  period: string;
  summary: string;
  tags: string[];
};

export type ResumeExperience = {
  period: string;
  company: string;
  role: string;
  highlights: string[];
};

export type OpenSourceSummary = {
  name: string;
  href: string;
  description: string;
};

export type SkillMeta = {
  name: string;
  href: string;
  group: "Languages & Frameworks" | "Cloud & Platforms";
  keywords?: string[];
};

export type FocusArea = {
  id: string;
  title: string;
  description: string;
  tools: string[];
};

export const profile = {
  name: "Brandon Cohen",
  handle: "z3hn",
  domain: "z3hn.dev",
  url: "https://z3hn.dev",
  location: "South Florida",
  city: "Boca Raton, Florida",
  email: "brandon@z3hn.dev",
  github: {
    url: "https://github.com/OwsleyJr",
    handle: "@OwsleyJr",
  },
  linkedin: {
    url: "https://www.linkedin.com/in/cohbrandon/",
    handle: "in/cohbrandon",
  },
  headline: "I am a Software Engineer based out of South Florida",
  strikeUrl: "https://strike.me",
  description:
    "Software Engineer based in South Florida, currently at Strike helping build better money on Bitcoin.",
} as const;

export const careerHighlights: CareerHighlight[] = [
  {
    id: "strike",
    company: "Strike",
    role: "Software Engineer",
    period: "October 2025 to Present",
    summary:
      "Owns consumer web experiences across TypeScript, React, and Next.js applications in an Nx monorepo using pnpm and Playwright for E2E testing.",
    tags: ["TypeScript", "React", "Next.js", "Nx", "pnpm", "Playwright"],
  },
  {
    id: "new-york-life",
    company: "New York Life",
    role: "Senior Software Engineer",
    period: "September 2022 to October 2025",
    summary:
      "Frontend-oriented full-stack engineer building reusable React, Redux, and MaterialUI systems, leading multi-phase deliveries, resolving production bugs, and shipping core features such as Client Switch.",
    tags: ["React", "Redux", "MaterialUI", "Full-Stack"],
  },
];

export const resumeExperiences: ResumeExperience[] = [
  {
    period: "October 2025 to Present",
    company: "Strike",
    role: "Software Engineer",
    highlights: [],
  },
  {
    period: "September 2022 to October 2025",
    company: "New York Life",
    role: "Senior Software Engineer",
    highlights: [
      "Frontend-oriented full-stack software engineer that specialized in crafting efficient and reusable frontend code using React, Redux, and MaterialUI.",
      "Led the successful delivery of a multi-phase project, overseeing all aspects of development from initial requirements gathering to deployment.",
      "Regularly identified and resolved critical production bugs that were impacting existing services.",
      "Responsible for building core platform features such as the Client Switch, enabling agents to seamlessly switch clients on-demand.",
    ],
  },
  {
    period: "November 2021 to February 2022",
    company: "Fullstack Academy",
    role: "Software Engineer",
    highlights: [
      "Fullstack Academy’s Full-Time Software Engineering Immersive is a 17-week preparation course for software engineer roles at top-tier technology companies.",
      "Through an advanced curriculum and project-based structure, students learn today’s cutting edge development technologies. The JavaScript-driven curriculum provides immersion in the latest web technologies.",
      "Front-End Skills: Javascript, React, Redux, HTML, CSS",
      "Back-End Skills: Node.js, Express, PostgreSQL, Sequelize",
    ],
  },
  {
    period: "June 2015 to January 2022",
    company: "Arlene Segal Designs",
    role: "IT Technician",
    highlights: [
      "Complete proper software installation on all employee computers, while safeguarding all security, backup, and network solutions.",
      "Troubleshoot hardware and software issues, making sure performance was at 100%.",
      "Set up an entirely new user workspace, providing secure passwords and profiles in the company software systems.",
      "Implement, manage, and monitor devices across the network, backing up all essential data daily.",
    ],
  },
  {
    period: "March 2012 to May 2015",
    company: "Technic",
    role: "Support Manager",
    highlights: [
      "Developed and managed project schedules, including performing production tasks directly or with a team member.",
      "Identified and provided technical support for the use of any new website and modpack features.",
      "Frequently collaborated with team members to find solutions for improving the user experience.",
      "Effectively managed and maintained a quality discussion board by clearly communicating between users and team members.",
    ],
  },
];

export const openSourceProjects: OpenSourceSummary[] = [
  {
    name: "Overseerr",
    href: "https://github.com/sct/overseerr",
    description:
      "Request management and media discovery tool for the Plex ecosystem.",
  },
  {
    name: "Sheepdog Theatre",
    href: "https://sheepdogtheatre.com/en",
    description:
      "Built a ticketing full-stack application from scratch to streamline scanning, creation/editing, and viewing of tickets.",
  },
  {
    name: "Sweatdeck",
    href: "https://github.com/Charmander-Cluster/sweatdeck",
    description:
      "Sweatdeck is a full stack RESTful web application to log your cardio and strength workouts along with one of your Spotify playlists.",
  },
];

export const projectFilters: readonly ProjectFilter[] = [
  "All",
  "Open Source",
  "Full-Stack",
  "TypeScript",
] as const;

export const projects: Project[] = [
  {
    id: "overseerr",
    name: "Overseerr",
    href: "https://github.com/sct/overseerr",
    linkType: "github",
    description:
      "Free and open-source software application for managing requests and media discovery for your Plex library.",
    details:
      "Overseerr is an open-source media request and discovery tool for Plex ecosystems built with TypeScript, Next.js, Node.js, Tailwind CSS, and Express. Brandon has contributed to the project as an open-source contributor.",
    techStack: ["TypeScript", "Next.js", "Node.js", "Tailwind CSS", "Express"],
    categories: ["Open Source", "Full-Stack", "TypeScript"],
    date: "Aug 2020",
    featured: true,
  },
  {
    id: "sheepdog",
    name: "Sheepdog Theatre",
    href: "https://sheepdogtheatre.com/en",
    linkType: "live",
    description:
      "Full-stack ticketing platform built from scratch to streamline ticket creation, editing, viewing, and live scanning.",
    details:
      "Sheepdog Theatre is a non-profit ticketing platform Brandon built from scratch with TypeScript, Next.js, Tailwind CSS, Supabase, and Vercel to streamline ticket management and live scanning.",
    techStack: ["TypeScript", "Next.js", "Tailwind CSS", "Supabase", "Vercel"],
    categories: ["Full-Stack", "TypeScript"],
    date: "Non-Profit",
    featured: true,
  },
  {
    id: "sweatdeck",
    name: "Sweatdeck",
    href: "https://github.com/Charmander-Cluster/sweatdeck",
    linkType: "github",
    description:
      "Full-stack PWA to log cardio and strength workouts paired directly with your Spotify playlists.",
    details:
      "Sweatdeck is a full-stack RESTful Progressive Web App combining cardio and strength workout logging with Spotify playlist integration, built on JavaScript, React, Redux, and Firebase.",
    techStack: ["JavaScript", "React", "Redux", "Spotify API", "Firebase"],
    categories: ["Open Source", "Full-Stack"],
    date: "Jan 2022",
  },
  {
    id: "home-ui",
    name: "Home-UI",
    href: "https://github.com/OwsleyJr/Home-UI",
    linkType: "github",
    description:
      "Custom-built Home Assistant frontend tailored for fast, personalized smart-home control.",
    details:
      "Home-UI is a custom frontend for Home Assistant designed for fast, tailored smart-home controls, built with TypeScript, Next.js, Node.js, and Tailwind CSS.",
    techStack: ["TypeScript", "Next.js", "Node.js", "Tailwind CSS"],
    categories: ["Open Source", "Full-Stack", "TypeScript"],
    date: "Jan 2022",
  },
  {
    id: "portfolio",
    name: "Portfolio",
    href: "https://github.com/OwsleyJr/portfolio",
    linkType: "github",
    description:
      "AI-first personal portfolio featuring a workspace prompt bar, command palette, light/dark themes, and /llms.txt.",
    details:
      "This site (z3hn.dev) is a hybrid Human + Agent portfolio built with Next.js 15, React 19, TypeScript, Tailwind CSS, and Framer Motion, with canonical Markdown output served at /llms.txt.",
    techStack: ["TypeScript", "Next.js", "Tailwind CSS", "Framer Motion"],
    categories: ["Open Source", "TypeScript"],
    date: "Feb 2022",
  },
];

export const skillGroups: {
  title: "Languages & Frameworks" | "Cloud & Platforms";
  skills: SkillMeta[];
}[] = [
  {
    title: "Languages & Frameworks",
    skills: [
      { name: "TypeScript", href: "https://www.typescriptlang.org/", group: "Languages & Frameworks", keywords: ["ts", "types", "typed"] },
      { name: "JavaScript", href: "https://www.javascript.com/", group: "Languages & Frameworks", keywords: ["js", "es6"] },
      { name: "React", href: "https://react.dev/", group: "Languages & Frameworks", keywords: ["frontend", "ui", "hooks"] },
      { name: "Next.js", href: "https://nextjs.org/", group: "Languages & Frameworks", keywords: ["next", "nextjs", "ssr", "rsc", "app router"] },
      { name: "Redux", href: "https://redux.js.org/", group: "Languages & Frameworks", keywords: ["state"] },
      { name: "Node.js", href: "https://nodejs.org/en/", group: "Languages & Frameworks", keywords: ["node", "backend", "runtime"] },
      { name: "Tailwind CSS", href: "https://tailwindcss.com/", group: "Languages & Frameworks", keywords: ["tailwind", "css", "styling"] },
      { name: "Express", href: "https://expressjs.com/", group: "Languages & Frameworks", keywords: ["api", "rest", "backend"] },
      { name: "PostgreSQL", href: "https://www.postgresql.org/", group: "Languages & Frameworks", keywords: ["postgres", "sql", "database", "db"] },
      { name: "Prisma", href: "https://www.prisma.io/", group: "Languages & Frameworks", keywords: ["orm", "database", "sql"] },
      { name: "Sequelize", href: "https://sequelize.org/", group: "Languages & Frameworks", keywords: ["orm", "database", "sql"] },
      { name: "Playwright", href: "https://playwright.dev/", group: "Languages & Frameworks", keywords: ["e2e", "testing", "tests", "qa"] },
      { name: "Cypress", href: "https://www.cypress.io/", group: "Languages & Frameworks", keywords: ["e2e", "testing", "tests"] },
      { name: "Nx", href: "https://nx.dev/", group: "Languages & Frameworks", keywords: ["monorepo", "tooling", "build"] },
      { name: "pnpm", href: "https://pnpm.io/", group: "Languages & Frameworks", keywords: ["package manager", "monorepo", "tooling"] },
      { name: "React Native", href: "https://reactnative.dev/", group: "Languages & Frameworks", keywords: ["mobile", "ios", "android", "expo"] },
    ],
  },
  {
    title: "Cloud & Platforms",
    skills: [
      { name: "Vercel", href: "https://vercel.com/", group: "Cloud & Platforms", keywords: ["hosting", "deploy", "edge", "cloud"] },
      { name: "AWS", href: "https://aws.amazon.com/", group: "Cloud & Platforms", keywords: ["amazon", "cloud", "infra"] },
      { name: "Supabase", href: "https://supabase.com/", group: "Cloud & Platforms", keywords: ["postgres", "auth", "database", "baas"] },
      { name: "Firebase", href: "https://firebase.google.com/", group: "Cloud & Platforms", keywords: ["google", "auth", "firestore", "baas"] },
      { name: "Clerk", href: "https://clerk.com/", group: "Cloud & Platforms", keywords: ["auth", "authentication"] },
      { name: "Netlify", href: "https://www.netlify.com/", group: "Cloud & Platforms", keywords: ["hosting", "deploy"] },
      { name: "Heroku", href: "https://www.heroku.com/", group: "Cloud & Platforms", keywords: ["hosting", "deploy"] },
    ],
  },
];

export const allSkills: SkillMeta[] = skillGroups.flatMap((g) => g.skills);

export const focusAreas: FocusArea[] = [
  {
    id: "consumer-web",
    title: "Consumer Web & UI Systems",
    description:
      "Fast, accessible React and Next.js interfaces with strong component architecture and design-system discipline.",
    tools: ["TypeScript", "React", "Next.js", "Tailwind CSS"],
  },
  {
    id: "full-stack",
    title: "Full-Stack Product Delivery",
    description:
      "Owning features end-to-end from requirements and data modeling to APIs, auth, and production rollout.",
    tools: ["Node.js", "PostgreSQL", "Prisma", "Supabase"],
  },
  {
    id: "reliability",
    title: "Monorepo & E2E Reliability",
    description:
      "Shipping confidently with automated Playwright test suites, shared workspace tooling, and fast CI feedback loops.",
    tools: ["Nx", "pnpm", "Playwright", "Vercel"],
  },
  {
    id: "ai-native",
    title: "AI-Native Engineering",
    description:
      "Pairing agentic coding workflows with pragmatic engineering judgment — and building interfaces for humans and agents.",
    tools: ["AI SDK", "LLMs", "Agent Workflows"],
  },
];

export function generateLlmsTxt(): string {
  const highlightSummaryByCompany = new Map(
    careerHighlights.map((c) => [c.company, c.summary])
  );

  const experienceLines = resumeExperiences
    .map((exp) => {
      const header = `- **${exp.company}** — ${exp.role} (${exp.period})`;
      if (exp.highlights.length > 0) {
        const bullets = exp.highlights.map((h) => `  - ${h}`).join("\n");
        return `${header}\n${bullets}`;
      }
      const summary = highlightSummaryByCompany.get(exp.company);
      return summary ? `${header}\n  - ${summary}` : header;
    })
    .join("\n");

  const focusLines = focusAreas
    .map(
      (area) =>
        `- **${area.title}:** ${area.description} (${area.tools.join(", ")})`
    )
    .join("\n");

  const projectLines = projects
    .map(
      (p) =>
        `- **${p.name}** (${p.date}) — ${p.description}\n  Stack: ${p.techStack.join(", ")}\n  Link: ${p.href}`
    )
    .join("\n");

  const skillLines = skillGroups
    .map(
      (group) =>
        `- **${group.title}:** ${group.skills.map((s) => s.name).join(", ")}`
    )
    .join("\n");

  const interestLines = [
    "- Tennis, fitness, reading, and playing guitar",
    "- Travel (South America, Europe, Asia — lived in Japan for 3 years)",
    "- Self-hosting, smart-home tinkering (Home Assistant, Plex), and AI developer workflows",
  ].join("\n");

  return [
    `# ${profile.name} (${profile.handle})`,
    "",
    `> ${profile.description}`,
    "",
    "## About",
    "",
    `${profile.name} is a Software Engineer based in ${profile.location}. Currently at Strike (${profile.strikeUrl}), helping build better money on Bitcoin.`,
    "",
    "## Experience",
    "",
    experienceLines,
    "",
    "## Focus Areas",
    "",
    focusLines,
    "",
    "## Selected Projects",
    "",
    projectLines,
    "",
    "## Technical Skills",
    "",
    skillLines,
    "",
    "## Interests",
    "",
    interestLines,
    "",
    "## Contact",
    "",
    `- Email: ${profile.email}`,
    `- GitHub: ${profile.github.url} (${profile.github.handle})`,
    `- LinkedIn: ${profile.linkedin.url} (${profile.linkedin.handle})`,
    `- Location: ${profile.city}`,
    "",
    "## Canonical Links",
    "",
    `- Portfolio (Human View): ${profile.url}`,
    `- Portfolio (Agent Markdown View): ${profile.url}/?view=agent`,
    `- Plain-text Agent Profile: ${profile.url}/llms.txt`,
    "",
  ].join("\n");
}

export function estimateTokenCount(text: string): number {
  return Math.ceil(text.length / 4);
}
