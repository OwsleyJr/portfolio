import Link from "next/link";
import { profile } from "../../data/portfolio";
import { AssistantCard } from "../../lib/assistant";
import CopyEmailButton from "../Contact/CopyEmailButton";
import {
  ContactIcon,
  ArrowUpRightIcon,
  GitHubIcon,
  LinkedInIcon,
} from "../Icons";

export default function AssistantCards({
  cards,
  compact = false,
  onNavigate,
}: {
  cards: AssistantCard[];
  compact?: boolean;
  onNavigate?: () => void;
}) {
  if (cards.length === 0) return null;

  return (
    <div className="space-y-3">
      {cards.map((card, cardIdx) => {
        if (card.type === "experience") {
          return (
            <div
              key={`exp-${cardIdx}`}
              className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
            >
              {card.items.map((exp) => (
                <div
                  key={exp.id}
                  className="rounded-xl border border-stone-200 dark:border-slate-800 bg-stone-50/80 dark:bg-slate-900/60 p-3.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold text-zinc-900 dark:text-slate-100">
                        {exp.company}
                      </p>
                      <p className="text-xs font-medium text-accent-600 dark:text-accent-400">
                        {exp.role}
                      </p>
                    </div>
                  </div>
                  <p className="mt-1 font-mono text-[11px] text-zinc-500 dark:text-slate-400">
                    {exp.period}
                  </p>
                  {!compact && (
                    <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-slate-300">
                      {exp.summary}
                    </p>
                  )}
                  <div className="mt-2.5 flex flex-wrap gap-1">
                    {exp.tags.slice(0, compact ? 4 : 6).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-white dark:bg-slate-800/80 border border-stone-200 dark:border-slate-700/80 px-1.5 py-0.5 font-mono text-[10px] text-zinc-600 dark:text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          );
        }

        if (card.type === "projects") {
          return (
            <div
              key={`proj-${cardIdx}`}
              className={`grid grid-cols-1 ${
                card.items.length > 1 && !compact ? "sm:grid-cols-2" : ""
              } gap-2.5`}
            >
              {card.items.map((project) => (
                <a
                  key={project.id}
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col rounded-xl border border-stone-200 dark:border-slate-800 bg-stone-50/80 dark:bg-slate-900/60 hover:border-accent-600/40 dark:hover:border-accent-400/40 p-3.5 transition-colors"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-sm font-semibold text-zinc-900 dark:text-slate-100 group-hover:text-accent-600 dark:group-hover:text-accent-400 transition-colors">
                      {project.name}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-zinc-500 dark:text-slate-400 shrink-0">
                      {project.linkType === "github" ? (
                        <GitHubIcon className="w-3.5 h-3.5" />
                      ) : (
                        <ArrowUpRightIcon className="w-3.5 h-3.5" />
                      )}
                      {project.date}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-slate-300">
                    {project.description}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1">
                    {project.techStack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-white dark:bg-slate-800/80 border border-stone-200 dark:border-slate-700/80 px-1.5 py-0.5 font-mono text-[10px] text-zinc-600 dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </a>
              ))}
            </div>
          );
        }

        if (card.type === "skills") {
          const highlightedSet = new Set(card.highlighted);
          return (
            <div
              key={`skills-${cardIdx}`}
              className="rounded-xl border border-stone-200 dark:border-slate-800 bg-stone-50/80 dark:bg-slate-900/60 p-3.5"
            >
              <div className="flex flex-wrap gap-1.5">
                {card.items.map((skill) => {
                  const isMatch = highlightedSet.has(skill.name);
                  return (
                    <a
                      key={skill.name}
                      href={skill.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center rounded-md border px-2 py-1 font-mono text-[11px] font-medium transition-colors ${
                        isMatch
                          ? "bg-accent-600/10 text-accent-700 border-accent-600/30 dark:bg-accent-400/10 dark:text-accent-300 dark:border-accent-400/30"
                          : "bg-white dark:bg-slate-800/80 text-zinc-700 dark:text-slate-300 border-stone-200 dark:border-slate-700/80 hover:border-accent-600/40 dark:hover:border-accent-400/40"
                      }`}
                    >
                      {skill.name}
                    </a>
                  );
                })}
              </div>
            </div>
          );
        }

        if (card.type === "contact") {
          return (
            <div
              key={`contact-${cardIdx}`}
              className="space-y-2"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-stone-200 dark:border-slate-800 bg-stone-50/80 dark:bg-slate-900/60 px-3.5 py-2.5">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2.5 min-w-0 text-sm font-medium text-zinc-900 dark:text-slate-100 hover:text-accent-600 dark:hover:text-accent-400 transition-colors"
                >
                  <ContactIcon className="w-4 h-4 shrink-0" />
                  <span className="truncate font-mono text-xs sm:text-sm">
                    {profile.email}
                  </span>
                </a>
                <CopyEmailButton email={profile.email} compact />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={profile.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-xl border border-stone-200 dark:border-slate-800 bg-stone-50/80 dark:bg-slate-900/60 hover:border-accent-600/40 dark:hover:border-accent-400/40 px-3 py-2 text-xs font-medium text-zinc-800 dark:text-slate-200 transition-colors"
                >
                  <GitHubIcon className="w-4 h-4 shrink-0" />
                  <span className="truncate">GitHub</span>
                </a>
                <a
                  href={profile.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-xl border border-stone-200 dark:border-slate-800 bg-stone-50/80 dark:bg-slate-900/60 hover:border-accent-600/40 dark:hover:border-accent-400/40 px-3 py-2 text-xs font-medium text-zinc-800 dark:text-slate-200 transition-colors"
                >
                  <LinkedInIcon className="w-4 h-4 shrink-0" />
                  <span className="truncate">LinkedIn</span>
                </a>
              </div>
            </div>
          );
        }

        if (card.type === "resume") {
          return (
            <Link
              key={`resume-${cardIdx}`}
              href="/resume"
              onNavigate={onNavigate}
              className="group flex items-center justify-between gap-3 rounded-xl border border-accent-600/30 dark:border-accent-400/30 bg-accent-600/5 dark:bg-accent-400/5 hover:border-accent-600/60 dark:hover:border-accent-400/60 px-4 py-3 transition-colors"
            >
              <div className="min-w-0">
                <p className="text-sm font-semibold text-zinc-900 dark:text-slate-100 group-hover:text-accent-600 dark:group-hover:text-accent-400 transition-colors">
                  View &amp; Download Resume
                </p>
                <p className="font-mono text-[11px] text-zinc-500 dark:text-slate-400 truncate">
                  {profile.domain}/resume · Download 1-page PDF
                </p>
              </div>
              <ArrowUpRightIcon className="w-4 h-4 text-accent-600 dark:text-accent-400 shrink-0" />
            </Link>
          );
        }

        return null;
      })}
    </div>
  );
}
