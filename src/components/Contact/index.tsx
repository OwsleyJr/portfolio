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
};

const socialLinks: SocialLink[] = [
  {
    name: "GitHub",
    handle: "@OwsleyJr",
    href: "https://github.com/OwsleyJr",
    icon: <GitHubIcon className="w-5 h-5" />,
  },
  {
    name: "LinkedIn",
    handle: "in/cohbrandon",
    href: "https://www.linkedin.com/in/cohbrandon/",
    icon: <LinkedInIcon className="w-5 h-5" />,
  },
];

export default function Contact() {
  return (
    <div className="mx-auto max-w-4xl px-5 pt-12 pb-16 sm:pt-16">
      <PageHeader
        index="03 / Contact"
        title="Contact"
        description="Have an opportunity, project, or question? Reach out through any of the channels below."
      />
      <ul className="mt-8 divide-y divide-slate-800/80 border-y border-slate-800/80">
        <li className="flex items-center justify-between gap-4 py-4">
          <a
            href={`mailto:${EMAIL}`}
            className="flex items-center gap-4 min-w-0 flex-1 group"
          >
            <span className="flex items-center justify-center w-10 h-10 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 group-hover:text-orange-300 group-hover:border-orange-400/35 transition-colors shrink-0">
              <ContactIcon className="w-5 h-5" />
            </span>
            <div className="min-w-0">
              <p className="text-base font-semibold text-slate-100 group-hover:text-orange-300 transition-colors">
                Email
              </p>
              <p className="font-mono text-xs text-slate-400 truncate">
                {EMAIL}
              </p>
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
              className="group flex items-center justify-between gap-4 py-4 transition-colors hover:bg-slate-900/50 -mx-3 px-3 rounded-md"
            >
              <div className="flex items-center gap-4 min-w-0">
                <span className="flex items-center justify-center w-10 h-10 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 group-hover:text-orange-300 group-hover:border-orange-400/35 transition-colors shrink-0">
                  {link.icon}
                </span>
                <div className="min-w-0">
                  <p className="text-base font-semibold text-slate-100 group-hover:text-orange-300 transition-colors">
                    {link.name}
                  </p>
                  <p className="font-mono text-xs text-slate-400 truncate">
                    {link.handle}
                  </p>
                </div>
              </div>
              <ChevronRightIcon className="w-4 h-4 text-slate-500 group-hover:text-orange-300 group-hover:translate-x-0.5 transition-all shrink-0" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
