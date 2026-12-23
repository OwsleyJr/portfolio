import PageHeader from "../PageHeader";
import { cloudSkills, languageSkills, SkillItem } from "./skillsData";

const skillSections = [
  { title: "Languages & Frameworks", items: languageSkills },
  { title: "Cloud & Platforms", items: cloudSkills },
];

function SkillCard({ skill }: { skill: SkillItem }) {
  return (
    <a
      href={skill.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group flex flex-col items-center justify-center gap-3 p-4 rounded-xl bg-slate-900/60 border border-slate-800/90 hover:border-accent-400/35 hover:bg-slate-900/90 transition duration-200 ${skill.className ?? ""}`}
    >
      <div className="transition-transform duration-200 group-hover:scale-105">
        {skill.icon}
      </div>
      <span className="font-mono text-xs text-slate-300 group-hover:text-accent-300 text-center transition-colors">
        {skill.name}
      </span>
    </a>
  );
}

export default function Skills() {
  return (
    <div className="mx-auto max-w-4xl px-5 pt-12 pb-16 sm:pt-16">
      <PageHeader
        index="02 / Skills"
        title="Skills"
        description="Core languages, frameworks, and cloud platforms I use to ship production software."
      />
      {skillSections.map((section, idx) => (
        <section key={section.title} className={idx === 0 ? "mt-8" : "mt-10"}>
          <h2 className="font-mono text-xs tracking-widest uppercase text-slate-400">
            {section.title}
          </h2>
          <div className="grid grid-cols-2 gap-3 mt-4 sm:grid-cols-3 md:grid-cols-4">
            {section.items.map((skill) => (
              <SkillCard key={skill.name} skill={skill} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
