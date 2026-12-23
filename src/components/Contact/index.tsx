import Image, { StaticImageData } from "next/image";
import emailImg from "../../assets/images/email.png";
import linkedinImg from "../../assets/images/linkedin.png";
import githubImg from "../../assets/images/github.png";
import contactImg from "../../assets/images/chat.png";
import PageHeader from "../PageHeader";
import CopyEmailButton from "./CopyEmailButton";

const EMAIL = "brandon@z3hn.dev";

type SocialLink = {
  name: string;
  handle: string;
  href: string;
  icon: StaticImageData;
  iconBg: string;
};

const socialLinks: SocialLink[] = [
  {
    name: "GitHub",
    handle: "@OwsleyJr",
    href: "https://github.com/OwsleyJr",
    icon: githubImg,
    iconBg: "bg-white",
  },
  {
    name: "LinkedIn",
    handle: "in/cohbrandon",
    href: "https://www.linkedin.com/in/cohbrandon/",
    icon: linkedinImg,
    iconBg: "bg-slate-800/80",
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
            icon={contactImg}
          />
          <ul className="mt-8 space-y-4">
            <li className="flex items-center justify-between gap-4 p-4 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-sky-500/50 transition duration-200">
              <a
                href={`mailto:${EMAIL}`}
                className="flex items-center gap-4 min-w-0 flex-1 hover:no-underline group"
              >
                <span className="flex items-center justify-center w-12 h-12 rounded-lg bg-slate-800/80 shrink-0">
                  <Image
                    src={emailImg}
                    alt=""
                    aria-hidden="true"
                    className="h-7 w-9 object-contain"
                  />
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
                      className={`flex items-center justify-center w-12 h-12 rounded-lg p-1.5 shrink-0 ${link.iconBg}`}
                    >
                      <Image
                        src={link.icon}
                        alt=""
                        aria-hidden="true"
                        className="w-9 h-9 object-contain"
                        placeholder="blur"
                      />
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
                  <svg
                    className="w-5 h-5 text-slate-500 group-hover:text-sky-400 group-hover:translate-x-0.5 transition-all shrink-0"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
