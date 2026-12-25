import {
  openSourceProjects,
  profile,
  resumeEducation,
  resumeExperiences,
} from "../../data/portfolio";

export default function Resume() {
  return (
    <div className="mx-auto max-w-4xl px-5 pt-12 pb-16 sm:pt-16">
      <header className="pb-8 border-b border-stone-200 dark:border-slate-800/80 flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div className="flex flex-col space-y-3">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-5xl">
            {profile.name}
          </h1>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-zinc-600 dark:text-slate-400">
            <span>{profile.city}</span>
            <span aria-hidden="true" className="text-stone-300 dark:text-slate-700">
              /
            </span>
            <a
              href={`mailto:${profile.email}`}
              className="text-zinc-900 dark:text-slate-200 underline decoration-accent-600/50 dark:decoration-accent-400/50 underline-offset-4 hover:decoration-accent-600 dark:hover:decoration-accent-400 hover:text-accent-700 dark:hover:text-accent-300"
            >
              {profile.email}
            </a>
          </div>
        </div>
        <a
          href="/Brandon_Cohen_Resume.pdf"
          download="Brandon_Cohen_Resume.pdf"
          className="print:hidden inline-flex items-center gap-2 px-3.5 py-2 font-mono text-xs font-medium rounded-md bg-stone-100 hover:bg-stone-200 text-zinc-800 border border-stone-300 hover:border-accent-600/40 dark:bg-slate-900 dark:hover:bg-slate-800 dark:text-slate-200 dark:border-slate-700 dark:hover:border-accent-400/40 transition-colors cursor-pointer w-fit"
        >
          <svg
            className="w-4 h-4 text-accent-600 dark:text-accent-400"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          Download PDF
        </a>
      </header>

      <section className="mt-10">
        <h2 className="font-mono text-xs tracking-widest uppercase text-accent-600 dark:text-accent-400/80">
          01 / Skills
        </h2>
        <div className="mt-4 space-y-4 info-block">
          <div>
            <h3>Languages &amp; Frameworks</h3>
            <p className="!my-1.5 text-sm sm:text-base leading-relaxed">
              TypeScript, JavaScript, React, Next.js, Redux, Node.js, Tailwind
              CSS, Express, PostgreSQL/SQL, Prisma, Sequelize, Playwright,
              Cypress, Nx, pnpm, React Native, Expo
            </p>
          </div>
          <div>
            <h3>Cloud &amp; Platforms</h3>
            <p className="!my-1.5 text-sm sm:text-base leading-relaxed">
              Vercel, AWS, Supabase, Firebase, Clerk, Netlify, Heroku, Sanity,
              Storyblok
            </p>
          </div>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="font-mono text-xs tracking-widest uppercase text-accent-600 dark:text-accent-400/80">
          02 / Experience
        </h2>
        <div className="mt-4 space-y-8">
          {resumeExperiences.map((exp) => (
            <div key={exp.company} className="info-block">
              <div className="flex flex-col space-y-1">
                <span className="font-mono text-xs text-zinc-500 dark:text-slate-400">
                  {exp.period}
                </span>
                <span className="flex flex-wrap items-center gap-2.5 text-xl sm:text-2xl font-semibold text-zinc-900 dark:text-white">
                  <span>{exp.company}</span>
                  <span className="cyan-badge">{exp.role}</span>
                </span>
              </div>
              {exp.highlights.length > 0 && (
                <div className="mt-3 ml-4 prose prose-sm sm:prose-base max-w-none">
                  <ul className="text-zinc-700 dark:text-slate-300">
                    {exp.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="font-mono text-xs tracking-widest uppercase text-accent-600 dark:text-accent-400/80">
          03 / Open-Source &amp; Non-Profit
        </h2>
        <div className="mt-4 prose prose-sm sm:prose-base max-w-none">
          <ul className="ml-4 text-zinc-700 dark:text-slate-300">
            {openSourceProjects.map((project) => (
              <li key={project.name}>
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-900 dark:text-slate-100 underline decoration-accent-600/50 dark:decoration-accent-400/50 underline-offset-4 hover:decoration-accent-600 dark:hover:decoration-accent-400 hover:text-accent-700 dark:hover:text-accent-300"
                >
                  {project.name}
                </a>{" "}
                — {project.description}
              </li>
            ))}
          </ul>
          <p className="text-zinc-600 dark:text-slate-400">
            You can view my other open-source projects and contributions on my{" "}
            <a
              href={profile.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-900 dark:text-slate-100 underline decoration-accent-600/50 dark:decoration-accent-400/50 underline-offset-4 hover:decoration-accent-600 dark:hover:decoration-accent-400 hover:text-accent-700 dark:hover:text-accent-300"
            >
              GitHub profile
            </a>
            .
          </p>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="font-mono text-xs tracking-widest uppercase text-accent-600 dark:text-accent-400/80">
          04 / Education
        </h2>
        <div className="mt-4 space-y-6">
          {resumeEducation.map((edu) => (
            <div key={edu.company} className="info-block">
              <div className="flex flex-col space-y-1">
                <span className="font-mono text-xs text-zinc-500 dark:text-slate-400">
                  {edu.period}
                </span>
                <span className="flex flex-wrap items-center gap-2.5 text-xl sm:text-2xl font-semibold text-zinc-900 dark:text-white">
                  <span>{edu.company}</span>
                  <span className="cyan-badge">{edu.role}</span>
                </span>
              </div>
              {edu.highlights.length > 0 && (
                <div className="mt-3 ml-4 prose prose-sm sm:prose-base max-w-none">
                  <ul className="text-zinc-700 dark:text-slate-300">
                    {edu.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
