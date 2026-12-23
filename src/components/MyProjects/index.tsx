import PageHeader from "../PageHeader";
import { ExternalLinkIcon, GitHubIcon } from "../Icons";

type Project = {
  name: string;
  href: string;
  linkType: "github" | "live";
  description: string;
  techStack: string[];
  date: string;
};

const projects: Project[] = [
  {
    name: "Overseerr",
    href: "https://github.com/sct/overseerr",
    linkType: "github",
    description:
      "Free and open-source software application for managing requests and media discovery for your Plex library.",
    techStack: ["TypeScript", "Next.js", "Node.js", "Tailwind CSS", "Express"],
    date: "Aug 2020",
  },
  {
    name: "Sheepdog Theatre",
    href: "https://sheepdogtheatre.com/en",
    linkType: "live",
    description:
      "Full-stack ticketing platform built from scratch to streamline ticket creation, editing, viewing, and live scanning.",
    techStack: ["TypeScript", "Next.js", "Tailwind CSS", "Supabase", "Vercel"],
    date: "Non-Profit",
  },
  {
    name: "Sweatdeck",
    href: "https://github.com/Charmander-Cluster/sweatdeck",
    linkType: "github",
    description:
      "Full-stack PWA to log cardio and strength workouts paired directly with your Spotify playlists.",
    techStack: ["JavaScript", "React", "Redux", "Spotify API", "Firebase"],
    date: "Jan 2022",
  },
  {
    name: "JSON Parser",
    href: "https://github.com/OwsleyJr/json-parser-app",
    linkType: "github",
    description:
      "Interactive JSON parsing app that turns custom JSON input into clean, responsive visual cards.",
    techStack: ["JavaScript", "Next.js", "Styled Components", "Framer Motion"],
    date: "May 2022",
  },
  {
    name: "Home-UI",
    href: "https://github.com/OwsleyJr/Home-UI",
    linkType: "github",
    description:
      "Custom-built Home Assistant frontend tailored for fast, personalized smart-home control.",
    techStack: ["TypeScript", "Next.js", "Node.js", "Tailwind CSS"],
    date: "Jan 2022",
  },
  {
    name: "Graceshopper",
    href: "https://github.com/Prime-Directive-Detectives/GraceShopper",
    linkType: "github",
    description:
      "Full-stack e-commerce storefront designed and shipped in a one-week sprint with Stripe checkout.",
    techStack: ["JavaScript", "React", "Tailwind CSS", "Stripe", "Heroku"],
    date: "Jan 2022",
  },
  {
    name: "Portfolio",
    href: "https://github.com/OwsleyJr/portfolio",
    linkType: "github",
    description:
      "Personal portfolio showcasing projects, skills, and experience with a fast, responsive Next.js design.",
    techStack: ["TypeScript", "Next.js", "Tailwind CSS", "Framer Motion"],
    date: "Feb 2022",
  },
];

export default function MyProjects() {
  return (
    <div className="mx-auto max-w-4xl px-5 pt-12 pb-16 sm:pt-16">
      <PageHeader
        index="01 / Projects"
        title="Projects"
        description="Open-source contributions, non-profit work, and full-stack web applications I've built."
      />
      <div className="grid gap-4 mt-8 sm:grid-cols-2">
        {projects.map((project) => (
          <a
            key={project.name}
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between p-5 rounded-xl bg-slate-900/60 border border-slate-800/90 hover:border-orange-400/35 hover:bg-slate-900/90 transition duration-200"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-lg font-semibold tracking-tight text-white group-hover:text-orange-300 transition-colors">
                  {project.name}
                </h2>
                <span
                  aria-label={
                    project.linkType === "github"
                      ? "GitHub repository"
                      : "Live site"
                  }
                  className="flex items-center justify-center w-7 h-7 rounded-md bg-slate-800/80 border border-slate-700/80 text-slate-400 group-hover:text-orange-300 group-hover:border-orange-400/35 shrink-0 transition-colors"
                >
                  {project.linkType === "github" ? (
                    <GitHubIcon className="w-3.5 h-3.5" />
                  ) : (
                    <ExternalLinkIcon className="w-3.5 h-3.5" />
                  )}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {project.description}
              </p>
            </div>
            <div className="mt-5 pt-4 border-t border-slate-800/70 flex items-end justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 font-mono text-[11px] rounded bg-slate-800/80 text-slate-300 border border-slate-700/70"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <span className="font-mono text-[11px] text-slate-500 shrink-0">
                {project.date}
              </span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
