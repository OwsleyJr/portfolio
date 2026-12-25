import { skillGroups } from "../../data/portfolio";
import { skillIcons } from "../Skills/skillsData";

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="scroll-mt-20 border-t border-stone-200/80 dark:border-slate-800/80 py-14 sm:py-16"
    >
      <div className="space-y-2">
        <p className="font-mono text-xs tracking-widest uppercase text-accent-600 dark:text-accent-400/80">
          02 / Skills
        </p>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
          Tools &amp; stack
        </h2>
        <p className="text-sm sm:text-base text-zinc-600 dark:text-slate-400">
          Technologies I reach for when building web applications and shipping
          to production.
        </p>
      </div>

      <div className="mt-8 space-y-10">
        {skillGroups.map((group) => (
          <div key={group.title} className="space-y-4">
            <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-slate-400">
              {group.title}
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {group.skills.map((skill) => (
                <a
                  key={skill.name}
                  href={skill.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-[#151821] hover:border-accent-600/40 dark:hover:border-accent-400/40 px-3.5 py-3 shadow-sm shadow-stone-900/5 dark:shadow-none transition-colors"
                >
                  <span className="shrink-0 flex items-center justify-center w-8 h-8 [&>svg]:w-7 [&>svg]:h-7">
                    {skillIcons[skill.name] ?? null}
                  </span>
                  <span className="text-sm font-medium text-zinc-800 dark:text-slate-200 group-hover:text-accent-600 dark:group-hover:text-accent-400 transition-colors truncate">
                    {skill.name}
                  </span>
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
