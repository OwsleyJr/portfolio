import { careerHighlights, focusAreas } from "../../data/portfolio";

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="scroll-mt-20 border-t border-stone-200/80 dark:border-slate-800/80 py-14 sm:py-16"
    >
      <div className="space-y-2">
        <p className="font-mono text-xs tracking-widest uppercase text-accent-600 dark:text-accent-400/80">
          02 / Experience &amp; Focus
        </p>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
          Experience &amp; focus
        </h2>
        <p className="text-sm sm:text-base text-zinc-600 dark:text-slate-400">
          Where I&apos;ve been building and the problems I focus on solving.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left column: Career timeline */}
        <div className="lg:col-span-5 space-y-4">
          <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-slate-400">
            Career
          </h3>

          <div className="relative pl-5 border-l border-stone-200 dark:border-slate-800 space-y-6">
            {careerHighlights.map((exp, idx) => (
              <div key={exp.id} className="relative">
                <span
                  aria-hidden="true"
                  className={`absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full ring-4 ring-[#faf9f6] dark:ring-[#0f1117] ${
                    idx === 0
                      ? "bg-accent-600 dark:bg-accent-400"
                      : "bg-stone-300 dark:bg-slate-700"
                  }`}
                />

                <div className="rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-[#151821] p-4 sm:p-5 shadow-sm shadow-stone-900/5 dark:shadow-none">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="text-base font-semibold tracking-tight text-zinc-900 dark:text-white">
                        {exp.company}
                      </h4>
                      <p className="text-xs font-medium text-accent-600 dark:text-accent-400">
                        {exp.role}
                      </p>
                    </div>
                  </div>

                  <p className="mt-1 font-mono text-[11px] text-zinc-500 dark:text-slate-400">
                    {exp.period}
                  </p>

                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-slate-300">
                    {exp.summary}
                  </p>

                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-stone-200 dark:border-slate-800 bg-stone-50 dark:bg-slate-900/70 px-2 py-0.5 font-mono text-[11px] text-zinc-600 dark:text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right column: Focus areas */}
        <div className="lg:col-span-7 space-y-4">
          <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-slate-400">
            Focus Areas
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {focusAreas.map((area) => (
              <div
                key={area.id}
                className="flex flex-col rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-[#151821] p-5 shadow-sm shadow-stone-900/5 dark:shadow-none"
              >
                <h4 className="text-base font-semibold tracking-tight text-zinc-900 dark:text-white">
                  {area.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-slate-300 flex-1">
                  {area.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {area.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-md border border-stone-200 dark:border-slate-800 bg-stone-50 dark:bg-slate-900/70 px-2 py-0.5 font-mono text-[11px] text-zinc-600 dark:text-slate-300"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
