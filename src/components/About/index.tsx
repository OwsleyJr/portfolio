import Link from "next/link";
import { ChevronRightIcon, ExternalLinkIcon, GitHubIcon } from "../Icons";

const selectedWork = [
  {
    name: "Overseerr",
    description: "Open-source request management and media discovery for Plex.",
    meta: "TypeScript · Next.js",
    year: "2020",
    href: "https://github.com/sct/overseerr",
    type: "github" as const,
  },
  {
    name: "Sheepdog Theatre",
    description:
      "Full-stack ticketing platform for creation, editing, and live scanning.",
    meta: "Next.js · Supabase",
    year: "Non-Profit",
    href: "https://sheepdogtheatre.com/en",
    type: "live" as const,
  },
  {
    name: "Sweatdeck",
    description:
      "Workout tracker PWA paired directly with your Spotify playlists.",
    meta: "React · Firebase",
    year: "2022",
    href: "https://github.com/Charmander-Cluster/sweatdeck",
    type: "github" as const,
  },
  {
    name: "Home-UI",
    description:
      "Custom Home Assistant frontend tailored for smart-home control.",
    meta: "TypeScript · Next.js",
    year: "2022",
    href: "https://github.com/OwsleyJr/Home-UI",
    type: "github" as const,
  },
];

export default function About() {
  return (
    <div className="mx-auto max-w-4xl px-5 pt-14 pb-16 sm:pt-24 sm:pb-20">
      <section>
        <p className="font-mono text-xs tracking-widest uppercase text-zinc-500">
          South Florida · Software Engineer
        </p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-white cursor-default sm:text-6xl leading-[1.08]">
          Hi, I&apos;m Brandon.
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-zinc-300 cursor-default sm:text-2xl sm:leading-snug max-w-2xl">
          I am a Software Engineer based out of South Florida{" "}
          <span aria-hidden="true">🌴</span>
        </p>
        <p className="mt-3 text-base leading-relaxed text-zinc-400 cursor-default sm:text-lg max-w-2xl">
          I work on an open-source project called{" "}
          <a
            href="https://github.com/sct/overseerr"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-100 underline decoration-zinc-600 underline-offset-4 hover:decoration-white hover:text-white"
          >
            Overseerr
          </a>{" "}
          in my free time.
        </p>
        <div className="flex flex-wrap items-center gap-3 mt-8">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-zinc-950 bg-white hover:bg-zinc-200 hover:text-zinc-950 rounded-md transition-colors"
          >
            Contact me
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 text-sm font-medium text-zinc-300 bg-zinc-950 hover:bg-zinc-900 hover:text-white border border-zinc-800 hover:border-zinc-700 rounded-md transition-colors"
          >
            All projects
            <ChevronRightIcon className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <section className="mt-16 pt-12 border-t border-zinc-800/80">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-mono text-xs tracking-widest uppercase text-zinc-500">
            Selected Work
          </h2>
          <Link
            href="/projects"
            className="inline-flex items-center gap-1 font-mono text-xs text-zinc-400 hover:text-white"
          >
            View all
            <ChevronRightIcon className="w-3.5 h-3.5" />
          </Link>
        </div>

        <ul className="mt-4 divide-y divide-zinc-800/80 border-y border-zinc-800/80">
          {selectedWork.map((item) => (
            <li key={item.name}>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-4 transition-colors hover:bg-zinc-900/40 -mx-3 px-3 rounded-md"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-base font-semibold text-zinc-100 group-hover:text-white">
                      {item.name}
                    </span>
                    <span className="text-zinc-500 group-hover:text-zinc-300 transition-colors">
                      {item.type === "github" ? (
                        <GitHubIcon className="w-3.5 h-3.5" />
                      ) : (
                        <ExternalLinkIcon className="w-3.5 h-3.5" />
                      )}
                    </span>
                  </div>
                  <p className="mt-0.5 text-sm text-zinc-400">
                    {item.description}
                  </p>
                </div>
                <div className="flex items-center gap-3 shrink-0 font-mono text-xs text-zinc-500">
                  <span>{item.meta}</span>
                  <span aria-hidden="true" className="text-zinc-700">
                    /
                  </span>
                  <span>{item.year}</span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
