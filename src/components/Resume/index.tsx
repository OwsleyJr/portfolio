import PrintButton from "./PrintButton";

type Experience = {
  period: string;
  company: string;
  role: string;
  highlights: string[];
};

type OpenSourceWork = {
  name: string;
  href: string;
  description: string;
};

const experiences: Experience[] = [
  {
    period: "October 2025 to Present",
    company: "Strike",
    role: "Software Engineer",
    highlights: [],
  },
  {
    period: "September 2022 to October 2025",
    company: "New York Life",
    role: "Senior Software Engineer",
    highlights: [
      "Frontend-oriented full-stack software engineer that specialized in crafting efficient and reusable frontend code using React, Redux, and MaterialUI.",
      "Led the successful delivery of a multi-phase project, overseeing all aspects of development from initial requirements gathering to deployment.",
      "Regularly identified and resolved critical production bugs that were impacting existing services.",
      "Responsible for building core platform features such as the Client Switch, enabling agents to seamlessly switch clients on-demand.",
    ],
  },
  {
    period: "November 2021 to February 2022",
    company: "Fullstack Academy",
    role: "Software Engineer",
    highlights: [
      "Fullstack Academy’s Full-Time Software Engineering Immersive is a 17-week preparation course for software engineer roles at top-tier technology companies.",
      "Through an advanced curriculum and project-based structure, students learn today’s cutting edge development technologies. The JavaScript-driven curriculum provides immersion in the latest web technologies.",
      "Front-End Skills: Javascript, React, Redux, HTML, CSS",
      "Back-End Skills: Node.js, Express, PostgreSQL, Sequelize",
    ],
  },
  {
    period: "June 2015 to January 2022",
    company: "Arlene Segal Designs",
    role: "IT Technician",
    highlights: [
      "Complete proper software installation on all employee computers, while safeguarding all security, backup, and network solutions.",
      "Troubleshoot hardware and software issues, making sure performance was at 100%.",
      "Set up an entirely new user workspace, providing secure passwords and profiles in the company software systems.",
      "Implement, manage, and monitor devices across the network, backing up all essential data daily.",
    ],
  },
  {
    period: "March 2012 to May 2015",
    company: "Technic",
    role: "Support Manager",
    highlights: [
      "Developed and managed project schedules, including performing production tasks directly or with a team member.",
      "Identified and provided technical support for the use of any new website and modpack features.",
      "Frequently collaborated with team members to find solutions for improving the user experience.",
      "Effectively managed and maintained a quality discussion board by clearly communicating between users and team members.",
    ],
  },
];

const openSourceProjects: OpenSourceWork[] = [
  {
    name: "Overseerr",
    href: "https://github.com/sct/overseerr",
    description:
      "Request management and media discovery tool for the Plex ecosystem.",
  },
  {
    name: "Sheepdog Theatre",
    href: "https://sheepdogtheatre.com/en",
    description:
      "Built a ticketing full-stack application from scratch to streamline scanning, creation/editing, and viewing of tickets.",
  },
  {
    name: "Sweatdeck",
    href: "https://github.com/Charmander-Cluster/sweatdeck",
    description:
      "Sweatdeck is a full stack RESTful web application to log your cardio and strength workouts along with one of your Spotify playlists.",
  },
];

export default function Resume() {
  return (
    <div className="mx-auto max-w-4xl px-5 pt-12 pb-16 sm:pt-16">
      <header className="pb-8 border-b border-slate-800/80 flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div className="flex flex-col space-y-3">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Brandon Cohen
          </h1>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-slate-400">
            <span>Boca Raton, Florida</span>
            <span aria-hidden="true" className="text-slate-700">
              /
            </span>
            <a
              href="mailto:brandon@z3hn.dev"
              className="text-slate-200 underline decoration-accent-400/50 underline-offset-4 hover:decoration-accent-400 hover:text-accent-300"
            >
              brandon@z3hn.dev
            </a>
          </div>
        </div>
        <PrintButton />
      </header>

      <section className="mt-10">
        <h2 className="font-mono text-xs tracking-widest uppercase text-accent-400/80">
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
        <h2 className="font-mono text-xs tracking-widest uppercase text-accent-400/80">
          02 / Experience
        </h2>
        <div className="mt-4 space-y-8">
          {experiences.map((exp) => (
            <div key={exp.company} className="info-block">
              <div className="flex flex-col space-y-1">
                <span className="font-mono text-xs text-slate-400">
                  {exp.period}
                </span>
                <span className="flex flex-wrap items-center gap-2.5 text-xl sm:text-2xl font-semibold text-white">
                  <span>{exp.company}</span>
                  <span className="cyan-badge">{exp.role}</span>
                </span>
              </div>
              {exp.highlights.length > 0 && (
                <div className="mt-3 ml-4 prose prose-sm sm:prose-base max-w-none">
                  <ul className="text-slate-300">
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
        <h2 className="font-mono text-xs tracking-widest uppercase text-accent-400/80">
          03 / Open-Source &amp; Non-Profit
        </h2>
        <div className="mt-4 prose prose-sm sm:prose-base max-w-none">
          <ul className="ml-4 text-slate-300">
            {openSourceProjects.map((project) => (
              <li key={project.name}>
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-100 underline decoration-accent-400/50 underline-offset-4 hover:decoration-accent-400 hover:text-accent-300"
                >
                  {project.name}
                </a>{" "}
                — {project.description}
              </li>
            ))}
          </ul>
          <p className="text-slate-400">
            You can view my other open-source projects and contributions on my{" "}
            <a
              href="https://github.com/OwsleyJr"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-100 underline decoration-accent-400/50 underline-offset-4 hover:decoration-accent-400 hover:text-accent-300"
            >
              GitHub profile
            </a>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
