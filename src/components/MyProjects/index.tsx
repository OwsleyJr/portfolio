import Image, { StaticImageData } from "next/image";
import projectsImg from "../../assets/images/chest.png";
import osImg from "../../assets/images/OSScreenshot.png";
import sweatdeckImg from "../../assets/images/sweatdeck.png";
import jsonImg from "../../assets/images/jsonimg.png";
import graceshopperImg from "../../assets/images/graceshopper.png";
import homeuiImg from "../../assets/images/homeui.png";
import portfolioImg from "../../assets/images/portfolio.png";
import githubSVG from "../../assets/svgs/github.svg";

type Project = {
  name: string;
  href: string;
  linkType: "github" | "live";
  description: string;
  techStack: string[];
  date: string;
  image?: StaticImageData;
  accentText: string;
  accentBorderHover: string;
};

const projects: Project[] = [
  {
    name: "Overseerr",
    href: "https://github.com/sct/overseerr",
    linkType: "github",
    description:
      "Free and open-source software application for managing requests and media discovery for your Plex library.",
    techStack: ["TypeScript", "Next.js", "Node.js", "Tailwind CSS", "Express"],
    date: "August 2020",
    image: osImg,
    accentText: "text-purple-400",
    accentBorderHover: "hover:border-purple-500/60",
  },
  {
    name: "Sheepdog Theatre",
    href: "https://sheepdogtheatre.com/en",
    linkType: "live",
    description:
      "Full-stack ticketing platform built from scratch to streamline ticket creation, editing, viewing, and live scanning.",
    techStack: ["TypeScript", "Next.js", "Tailwind CSS", "Supabase", "Vercel"],
    date: "Non-Profit",
    accentText: "text-emerald-400",
    accentBorderHover: "hover:border-emerald-500/60",
  },
  {
    name: "Sweatdeck",
    href: "https://github.com/Charmander-Cluster/sweatdeck",
    linkType: "github",
    description:
      "Full-stack PWA to log cardio and strength workouts paired directly with your Spotify playlists.",
    techStack: ["JavaScript", "React", "Redux", "Spotify API", "Firebase"],
    date: "January 2022",
    image: sweatdeckImg,
    accentText: "text-teal-400",
    accentBorderHover: "hover:border-teal-500/60",
  },
  {
    name: "JSON Parser",
    href: "https://github.com/OwsleyJr/json-parser-app",
    linkType: "github",
    description:
      "Interactive JSON parsing app that turns custom JSON input into clean, responsive visual cards.",
    techStack: ["JavaScript", "Next.js", "Styled Components", "Framer Motion"],
    date: "May 2022",
    image: jsonImg,
    accentText: "text-rose-400",
    accentBorderHover: "hover:border-rose-500/60",
  },
  {
    name: "Home-UI",
    href: "https://github.com/OwsleyJr/Home-UI",
    linkType: "github",
    description:
      "Custom-built Home Assistant frontend tailored for fast, personalized smart-home control.",
    techStack: ["TypeScript", "Next.js", "Node.js", "Tailwind CSS"],
    date: "January 2022",
    image: homeuiImg,
    accentText: "text-cyan-400",
    accentBorderHover: "hover:border-cyan-500/60",
  },
  {
    name: "Graceshopper",
    href: "https://github.com/Prime-Directive-Detectives/GraceShopper",
    linkType: "github",
    description:
      "Full-stack e-commerce storefront designed and shipped in a one-week sprint with Stripe checkout.",
    techStack: ["JavaScript", "React", "Tailwind CSS", "Stripe", "Heroku"],
    date: "January 2022",
    image: graceshopperImg,
    accentText: "text-amber-400",
    accentBorderHover: "hover:border-amber-500/60",
  },
  {
    name: "Portfolio",
    href: "https://github.com/OwsleyJr/portfolio",
    linkType: "github",
    description:
      "Personal portfolio showcasing projects, skills, and experience with a fast, responsive Next.js design.",
    techStack: ["TypeScript", "Next.js", "Tailwind CSS", "Framer Motion"],
    date: "February 2022",
    image: portfolioImg,
    accentText: "text-sky-400",
    accentBorderHover: "hover:border-sky-500/60",
  },
];

const MyProjects: React.FC = () => {
  return (
    <div className="flex flex-col mx-auto max-w-7xl">
      <div className="z-0 flex-1 px-4 pt-10 pb-12 md:px-6 md:py-16">
        <div className="container mx-auto">
          <div className="flex flex-row items-center">
            <Image
              src={projectsImg}
              alt=""
              aria-hidden="true"
              placeholder="blur"
              className="w-14 h-14 sm:w-20 sm:h-20"
            />
            <h1 className="ml-3 text-5xl font-black tracking-tight text-white cursor-default sm:text-7xl">
              Projects
            </h1>
          </div>
          <p className="mt-3 text-base text-slate-400 sm:text-lg max-w-2xl">
            Open-source contributions, non-profit work, and full-stack web
            applications I&apos;ve built.
          </p>
          <div className="grid gap-6 mt-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <a
                key={project.name}
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`group flex flex-col overflow-hidden rounded-xl bg-slate-900/70 border border-slate-800 ${project.accentBorderHover} shadow-lg shadow-black/40 transition duration-200 hover:-translate-y-1 hover:no-underline`}
              >
                <div className="relative aspect-video w-full overflow-hidden bg-slate-950 border-b border-slate-800/80">
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={`${project.name} preview`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      placeholder="blur"
                      className="object-cover transition duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-emerald-950/80 via-slate-900 to-slate-950">
                      <svg
                        className="w-12 h-12 text-emerald-400/70 transition-transform duration-300 group-hover:scale-110"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.5}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M2 9a3 3 0 010 6v2a2 2 0 002 2h16a2 2 0 002-2v-2a3 3 0 010-6V7a2 2 0 00-2-2H4a2 2 0 00-2 2v2z" />
                        <path d="M13 5v2" />
                        <path d="M13 17v2" />
                        <path d="M13 11v2" />
                      </svg>
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h2
                        className={`text-2xl font-extrabold tracking-tight ${project.accentText}`}
                      >
                        {project.name}
                      </h2>
                      {project.linkType === "github" ? (
                        <span className="flex items-center justify-center w-8 h-8 bg-slate-100 rounded-full shrink-0 transition-transform group-hover:scale-110">
                          <Image src={githubSVG} alt="GitHub" />
                        </span>
                      ) : (
                        <span
                          aria-label="Live site"
                          className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-800 text-slate-200 shrink-0 transition-transform group-hover:scale-110"
                        >
                          <svg
                            className="w-4 h-4"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={2}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
                            <polyline points="15 3 21 3 21 9" />
                            <line x1="10" y1="14" x2="21" y2="3" />
                          </svg>
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
                      {project.description}
                    </p>
                  </div>
                  <div className="mt-5">
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-0.5 text-xs font-medium rounded-full bg-slate-800/90 text-slate-200 border border-slate-700/70"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <p className="mt-4 text-xs font-medium text-slate-500">
                      {project.date}
                    </p>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyProjects;
