export type ProjectCategory = "Open Source" | "Full-Stack" | "TypeScript";
export type ProjectFilter = "All" | ProjectCategory;

export type Project = {
  id: "overseerr" | "sheepdog" | "sweatdeck" | "home-ui" | "portfolio";
  name: string;
  href: string;
  linkType: "github" | "live";
  description: string;
  details: string;
  contribution?: string;
  resumeDescription?: string;
  techStack: string[];
  categories: ProjectCategory[];
  date: string;
  featured?: boolean;
};

export type Job = ResumeExperience & {
  id: "strike" | "new-york-life" | "arlene-segal-designs";
  summary: string;
  tags: string[];
  aliases?: string[];
  tooling?: string;
};

export type ResumeExperience = {
  period: string;
  company: string;
  role: string;
  highlights: string[];
};

export type SkillMeta = {
  name: string;
  href: string;
  group: "Languages & Frameworks" | "Cloud & Platforms";
  keywords?: string[];
  resumeName?: string;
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
  resumeAbout:
    "I'm a software engineer based in South Florida, currently at Strike. I love building web apps and taking ideas from scratch all the way to production. Outside of work I'm usually tinkering with new tools, running my own Plex server, or contributing to open-source projects like Overseerr.",
} as const;

export const resumeExperiences: Job[] = [
  {
    id: "strike",
    company: "Strike",
    role: "Software Engineer",
    period: "October 2025 to Present",
    summary: "I own consumer web experiences built with TypeScript, React, and Next.js and use Playwright for end-to-end testing.",
    tooling: "The applications share an Nx monorepo using pnpm.",
    tags: ["TypeScript", "React", "Next.js", "Nx", "pnpm", "Playwright"],
    highlights: [
      "Own consumer-facing web applications at Strike using TypeScript, React, and Next.js, with Playwright for end-to-end testing.",
    ],
  },
  {
    id: "new-york-life",
    company: "New York Life",
    aliases: ["nyl", "client switch"],
    role: "Senior Software Engineer",
    period: "September 2022 to October 2025",
    summary: "I built reusable React, Redux, and MaterialUI systems, led multi-phase full-stack deliveries, resolved critical production bugs, and shipped a proprietary PDF viewer and Client Switch.",
    tags: ["React", "Redux", "MaterialUI", "Full-Stack"],
    highlights: [
      "Frontend-oriented full-stack software engineer specializing in efficient and reusable frontend code using React, Redux, and MaterialUI.",
      "Led the successful delivery of a multi-phase project, overseeing all aspects of development from initial requirements gathering to deployment.",
      "Regularly identified and resolved critical production bugs that were impacting existing services.",
      "Developed core platform features, including a proprietary PDF viewer enabling business teams to view and edit PDFs and a Client Switch tool for switching clients on-demand.",
    ],
  },
  {
    id: "arlene-segal-designs",
    summary: "I installed software, troubleshot hardware and software issues, managed network devices, and ran daily backups.",
    tags: ["IT Support", "Networking", "Backups"],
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
];

// The short profile highlights engineering roles; work history includes IT too.
export const careerHighlights = resumeExperiences.filter(job =>
  job.id === "strike" || job.id === "new-york-life"
);
export const currentJob = resumeExperiences.find(job => job.id === "strike");

export const resumeEducation: ResumeExperience[] = [
  {
    period: "November 2021 to February 2022",
    company: "Fullstack Academy",
    role: "Software Engineering Immersive",
    highlights: [
      "17-week full-time software engineering bootcamp focused on JavaScript, React, Redux, Node.js, Express, PostgreSQL, and Sequelize.",
    ],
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
    resumeDescription:
      "Open-source media request and discovery tool for Plex — developed multiple features including an availability sync integrating media availability status between Plex and Overseerr.",
    details:
      "Overseerr is an open-source media request and discovery tool for Plex ecosystems built with TypeScript, Next.js, Node.js, Tailwind CSS, and Express.",
    contribution: "I built the availability sync between Plex and Overseerr.",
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
    resumeDescription:
      "Tokyo-based international theatre ensemble — built a full-stack ticketing application from scratch to streamline scanning, creation/editing, and viewing of tickets.",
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
    resumeDescription:
      "Full-stack RESTful web application to log cardio and strength workouts along with your Spotify playlists.",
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

function selectResumeProjects(ids: Project["id"][]) {
  return ids.map(id => {
    const project = projects.find(p => p.id === id);
    if (!project?.resumeDescription) throw new Error(`Missing resume project: ${id}`);
    return project;
  });
}

export const resumeProjects = selectResumeProjects(["sheepdog", "overseerr", "sweatdeck"]);
export const pdfProjects = selectResumeProjects(["sheepdog", "overseerr"]);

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
      { name: "PostgreSQL", resumeName: "PostgreSQL/SQL", href: "https://www.postgresql.org/", group: "Languages & Frameworks", keywords: ["postgres", "sql", "database", "db"] },
      { name: "Prisma", href: "https://www.prisma.io/", group: "Languages & Frameworks", keywords: ["orm", "database", "sql"] },
      { name: "Sequelize", href: "https://sequelize.org/", group: "Languages & Frameworks", keywords: ["orm", "database", "sql"] },
      { name: "Playwright", href: "https://playwright.dev/", group: "Languages & Frameworks", keywords: ["e2e", "testing", "tests", "qa"] },
      { name: "Cypress", href: "https://www.cypress.io/", group: "Languages & Frameworks", keywords: ["e2e", "testing", "tests"] },
      { name: "Nx", href: "https://nx.dev/", group: "Languages & Frameworks", keywords: ["monorepo", "tooling", "build"] },
      { name: "pnpm", href: "https://pnpm.io/", group: "Languages & Frameworks", keywords: ["package manager", "monorepo", "tooling"] },
      { name: "React Native", href: "https://reactnative.dev/", group: "Languages & Frameworks", keywords: ["mobile", "ios", "android"] },
      { name: "Expo", href: "https://expo.dev/", group: "Languages & Frameworks" },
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
      { name: "Sanity", href: "https://www.sanity.io/", group: "Cloud & Platforms" },
      { name: "Storyblok", href: "https://www.storyblok.com/", group: "Cloud & Platforms" },
    ],
  },
];

export const allSkills: SkillMeta[] = skillGroups.flatMap((g) => g.skills);

export const focusAreas: FocusArea[] = [
  {
    id: "consumer-web",
    title: "Frontend & UI",
    description:
      "I like building fast, clean React and Next.js apps with reusable components that are actually nice to work with.",
    tools: ["TypeScript", "React", "Next.js", "Tailwind CSS"],
  },
  {
    id: "full-stack",
    title: "Full-Stack Features",
    description:
      "I enjoy taking a feature all the way through, from figuring out what we're building to setting up the database, APIs, auth, and shipping it.",
    tools: ["Node.js", "PostgreSQL", "Prisma", "Supabase"],
  },
  {
    id: "reliability",
    title: "Testing & Tooling",
    description:
      "I lean on Playwright tests, shared monorepo setups, and quick CI checks so I can ship changes without worrying about breaking things.",
    tools: ["Nx", "pnpm", "Playwright", "Vercel"],
  },
  {
    id: "ai-native",
    title: "AI Workflows",
    description:
      "I use AI coding tools every day to move faster, and I'm having fun figuring out how to build sites and apps that work well for both people and agents.",
    tools: ["AI SDK", "LLMs", "Agent Workflows"],
  },
];

export function generateLlmsTxt(): string {
  const experienceLines = resumeExperiences
    .map((job) => [
      `- **${job.company}** — ${job.role} (${job.period})`,
      ...job.highlights.map((highlight) => `  - ${highlight}`),
      ...(job.tooling ? [`  - ${job.tooling}`] : []),
    ].join("\n"))
    .join("\n");

  const educationLines = resumeEducation
    .map(
      (edu) =>
        `- **${edu.company}** — ${edu.role} (${edu.period})${
          edu.highlights[0] ? `\n  - ${edu.highlights[0]}` : ""
        }`
    )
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
        `- **${p.name}** (${p.date}) — ${p.description}${p.contribution ? ` ${p.contribution}` : ""}\n  Stack: ${p.techStack.join(", ")}\n  Link: ${p.href}`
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
    "## Education",
    "",
    educationLines,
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
    `- [Portfolio (Human View)](${profile.url})`,
    `- [Portfolio (Agent Markdown View)](${profile.url}/?view=agent)`,
    `- [Résumé](${profile.url}/resume)`,
    `- [Plain-text Agent Profile](${profile.url}/llms.txt)`,
    "",
  ].join("\n");
}

export function estimateTokenCount(text: string): number {
  return Math.ceil(text.length / 4);
}
