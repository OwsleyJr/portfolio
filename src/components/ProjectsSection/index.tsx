"use client";

import { useWorkspace } from "../WorkspaceProvider";
import { useState } from "react";
import { ProjectFilter, projectFilters, projects } from "../../data/portfolio";
import { ArrowUpRightIcon, GitHubIcon } from "../Icons";

export default function ProjectsSection() {
  const { mounted } = useWorkspace();
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("All");

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.categories.includes(activeFilter));

  const getCount = (filter: ProjectFilter) =>
    filter === "All"
      ? projects.length
      : projects.filter((p) => p.categories.includes(filter)).length;

  return (
    <section
      id="projects"
      tabIndex={-1}
      className="scroll-mt-20 border-t border-stone-200/80 dark:border-slate-800/80 py-14 sm:py-16"
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <p className="font-mono text-xs tracking-widest uppercase text-accent-600 dark:text-accent-400/80">
            01 / Projects
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Selected work
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-slate-400">
            Open-source contributions and full-stack applications.
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter projects"
          className="flex flex-wrap gap-1.5"
        >
          {projectFilters.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                disabled={!mounted}
                onClick={() => setActiveFilter(filter)}
                aria-pressed={isActive}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs font-medium transition-colors cursor-pointer ${
                  isActive
                    ? "bg-accent-600/10 text-accent-700 border-accent-600/30 dark:bg-accent-400/10 dark:text-accent-300 dark:border-accent-400/30"
                    : "bg-white/80 dark:bg-[#151821] text-zinc-600 dark:text-slate-400 border-stone-200 dark:border-slate-800 hover:border-stone-300 dark:hover:border-slate-700 hover:text-zinc-900 dark:hover:text-slate-100"
                }`}
              >
                <span>{filter}</span>
                <span
                  className={`text-[10px] ${
                    isActive
                      ? "text-accent-600 dark:text-accent-400"
                      : "text-zinc-400 dark:text-slate-500"
                  }`}
                >
                  {getCount(filter)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredProjects.map((project) => (
          <a
            key={project.id}
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col h-full rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-[#151821] hover:border-accent-600/40 dark:hover:border-accent-400/40 p-5 sm:p-6 shadow-sm shadow-stone-900/5 dark:shadow-none transition-colors"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-white group-hover:text-accent-600 dark:group-hover:text-accent-400 transition-colors">
                  {project.name}
                </h3>
                <p className="mt-0.5 font-mono text-[11px] text-zinc-500 dark:text-slate-400">
                  {project.date}
                </p>
              </div>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-stone-200 dark:border-slate-800 bg-stone-50 dark:bg-slate-900/70 text-zinc-500 group-hover:text-accent-600 group-hover:border-accent-600/30 group-hover:bg-accent-600/10 dark:text-slate-400 dark:group-hover:text-accent-400 dark:group-hover:border-accent-400/30 dark:group-hover:bg-accent-400/10 transition-colors shrink-0">
                {project.linkType === "github" ? (
                  <GitHubIcon className="w-4 h-4" />
                ) : (
                  <ArrowUpRightIcon className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                )}
              </span>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-slate-300 flex-1">
              {project.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-stone-200 dark:border-slate-800 bg-stone-50 dark:bg-slate-900/70 px-2 py-0.5 font-mono text-[11px] text-zinc-600 dark:text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
