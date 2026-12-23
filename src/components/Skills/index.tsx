import PageHeader from "../PageHeader";
import { SkillsIcon } from "../Icons";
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
      className={`group flex flex-col items-center justify-center gap-3 p-4 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-sky-500/50 hover:bg-slate-900 transition duration-200 hover:-translate-y-0.5 hover:no-underline ${skill.className ?? ""}`}
    >
      <div className="transition-transform duration-200 group-hover:scale-110">
        {skill.icon}
      </div>
      <span className="text-sm font-semibold text-slate-200 group-hover:text-white text-center">
        {skill.name}
      </span>
    </a>
  );
}

export default function Skills() {
  return (
    <div className="flex flex-col mx-auto max-w-7xl">
      <div className="z-0 flex-1 px-4 pt-10 pb-12 md:px-6 md:py-16">
        <div className="container mx-auto">
          <PageHeader
            title="Skills"
            description="Core languages, frameworks, and cloud platforms I use to ship production software."
            icon={<SkillsIcon className="w-6 h-6 sm:w-8 sm:h-8" />}
          />
          {skillSections.map((section, idx) => (
            <section key={section.title} className={idx === 0 ? "mt-8" : "mt-10"}>
              <h2 className="text-2xl font-extrabold text-sky-400 cursor-default sm:text-3xl">
                {section.title}
              </h2>
              <div className="grid grid-cols-2 gap-4 mt-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                {section.items.map((skill) => (
                  <SkillCard key={skill.name} skill={skill} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
