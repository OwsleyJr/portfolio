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
    period: "September 2022 to Present",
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
      "Built a ticketing full-stack application from scratch to streamline scanning, creation/ editing, and viewing of tickets.",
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
    <div className="flex flex-col mx-auto max-w-7xl">
      <div className="z-0 flex-1 px-4 pt-10 pb-12 md:px-6 md:py-8">
        <div className="relative z-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div className="flex flex-col space-y-4">
            <h1 className="text-4xl font-extrabold tracking-tight text-left text-gray-100 sm:text-5xl md:text-6xl">
              <span className="block leading-tight xl:inline">
                Brandon Cohen
              </span>
            </h1>
            <p className="flex flex-col text-base text-gray-300 sm:text-lg sm:max-w-xl md:text-xl">
              <span>
                <span className="mr-2" aria-hidden="true">
                  🇺🇸
                </span>
                <span>Boca Raton, Florida</span>
              </span>
              <span>
                <span className="mr-2" aria-hidden="true">
                  📨
                </span>
                <a href="mailto:brandon@z3hn.dev">brandon@z3hn.dev</a>
              </span>
            </p>
          </div>
          <PrintButton />
        </div>

        <section className="mt-12">
          <h2 className="text-3xl font-extrabold">Skills</h2>
          <div className="mt-6 info-block">
            <h3>Languages/Frameworks</h3>
            <p>
              JavaScript/Typescript, React/NextJS, Redux, Node.js, Tailwind CSS,
              Express, Sequelize/SQL, Cypress, Prisma, React Native, Expo
            </p>
            <h3>Cloud Technology</h3>
            <p>
              Heroku, Netlify, Vercel, Firebase, AWS, Supabase, Sanity,
              Storyblok, Clerk
            </p>
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-3xl font-extrabold">Experience</h2>
          {experiences.map((exp) => (
            <div key={exp.company} className="mt-6 info-block">
              <div className="flex flex-col space-y-1">
                <span className="text-sm text-gray-200">{exp.period}</span>
                <span className="flex flex-wrap items-center gap-2 text-2xl font-semibold text-gray-100">
                  <span>{exp.company}</span>
                  <span className="cyan-badge">{exp.role}</span>
                </span>
              </div>
              <div className="ml-4 prose">
                <ul className="text-gray-200">
                  {exp.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </section>

        <section className="mt-12">
          <h2 className="text-3xl font-extrabold">
            Open-source/Non-Profit Work
          </h2>
          <div className="mt-6 prose">
            <ul className="ml-4 text-gray-200">
              {openSourceProjects.map((project) => (
                <li key={project.name}>
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sky-500"
                  >
                    {project.name}
                  </a>{" "}
                  - {project.description}
                </li>
              ))}
            </ul>
            <p className="text-gray-200">
              You can view my other open-source projects and contributions on my{" "}
              <a
                href="https://github.com/OwsleyJr"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sky-500"
              >
                GitHub profile
              </a>
              .
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
