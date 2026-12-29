import { focusAreas } from "../../data/portfolio";

export default function FocusSection() {
  return (
    <section
      id="focus"
      tabIndex={-1}
      className="scroll-mt-20 border-t border-stone-200/80 dark:border-slate-800/80 py-14 sm:py-16"
    >
      <div className="space-y-2">
        <p className="font-mono text-xs tracking-widest uppercase text-accent-600 dark:text-accent-400/80">
          02 / Focus
        </p>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
          What I focus on
        </h2>
        <p className="text-sm sm:text-base text-zinc-600 dark:text-slate-400">
          Where I spend most of my time day to day.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
        {focusAreas.map((area) => (
          <div
            key={area.id}
            className="flex flex-col rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-[#151821] p-5 sm:p-6 shadow-sm shadow-stone-900/5 dark:shadow-none"
          >
            <h3 className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-white">
              {area.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-slate-300 flex-1">
              {area.description}
            </p>
            <div className="mt-5 flex flex-wrap gap-1.5">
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
    </section>
  );
}
