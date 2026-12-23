import PageHeader from "../PageHeader";
import {
  ChevronRightIcon,
  ContactIcon,
  GitHubIcon,
  LinkedInIcon,
} from "../Icons";
import CopyEmailButton from "./CopyEmailButton";

const EMAIL = "brandon@z3hn.dev";

type SocialLink = {
  name: string;
  handle: string;
  href: string;
  icon: React.ReactNode;
  iconColor: string;
};

const socialLinks: SocialLink[] = [
  {
    name: "GitHub",
    handle: "@OwsleyJr",
    href: "https://github.com/OwsleyJr",
    icon: <GitHubIcon className="w-6 h-6" />,
    iconColor: "text-white",
  },
  {
    name: "LinkedIn",
    handle: "in/cohbrandon",
    href: "https://www.linkedin.com/in/cohbrandon/",
    icon: <LinkedInIcon className="w-6 h-6" />,
    iconColor: "text-sky-400",
  },
];

export default function Contact() {
  return (
    <div className="flex flex-col mx-auto max-w-7xl">
      <div className="z-0 flex-1 px-4 pt-10 pb-12 md:px-6 md:py-16">
        <div className="container mx-auto max-w-2xl md:mx-0">
          <PageHeader
            title="Contact"
            description="Have an opportunity, project, or question? Reach out through any of the channels below."
            icon={<ContactIcon className="w-6 h-6 sm:w-8 sm:h-8" />}
          />
          <ul className="mt-8 space-y-4">
            <li className="flex items-center justify-between gap-4 p-4 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-sky-500/50 transition duration-200">
              <a
                href={`mailto:${EMAIL}`}
                className="flex items-center gap-4 min-w-0 flex-1 hover:no-underline group"
              >
                <span className="flex items-center justify-center w-12 h-12 rounded-xl bg-slate-800/80 border border-slate-700/60 text-sky-400 shrink-0">
                  <ContactIcon className="w-6 h-6" />
                </span>
                <div className="min-w-0">
                  <p className="text-xl font-bold text-white group-hover:text-sky-400 transition-colors">
                    Email
                  </p>
                  <p className="text-sm text-slate-400 truncate">{EMAIL}</p>
                </div>
              </a>
              <CopyEmailButton email={EMAIL} />
            </li>
            {socialLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-4 p-4 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-sky-500/50 transition duration-200 hover:-translate-y-0.5 hover:no-underline group"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span
                      className={`flex items-center justify-center w-12 h-12 rounded-xl bg-slate-800/80 border border-slate-700/60 shrink-0 ${link.iconColor}`}
                    >
                      {link.icon}
                    </span>
                    <div className="min-w-0">
                      <p className="text-xl font-bold text-white group-hover:text-sky-400 transition-colors">
                        {link.name}
                      </p>
                      <p className="text-sm text-slate-400 truncate">
                        {link.handle}
                      </p>
                    </div>
                  </div>
                  <ChevronRightIcon className="w-5 h-5 text-slate-500 group-hover:text-sky-400 group-hover:translate-x-0.5 transition-all shrink-0" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
