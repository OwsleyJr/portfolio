import Image from "next/image";
import emailImg from "../../assets/images/email.png";
import linkedinImg from "../../assets/images/linkedin.png";
import githubImg from "../../assets/images/github.png";
import contactImg from "../../assets/images/chat.png";
import CopyEmailButton from "./CopyEmailButton";

const EMAIL = "brandon@z3hn.dev";

const Contact: React.FC = () => {
  return (
    <div className="flex flex-col mx-auto max-w-7xl">
      <div className="z-0 flex-1 px-4 pt-10 pb-12 md:px-6 md:py-16">
        <div className="container mx-auto max-w-2xl md:mx-0">
          <div className="flex flex-row items-center">
            <Image
              src={contactImg}
              alt=""
              aria-hidden="true"
              className="w-14 h-14 sm:w-20 sm:h-20"
              placeholder="blur"
            />
            <h1 className="ml-3 text-5xl font-black tracking-tight text-white cursor-default sm:text-7xl">
              Contact
            </h1>
          </div>
          <p className="mt-3 text-base text-slate-400 sm:text-lg">
            Have an opportunity, project, or question? Reach out through any of
            the channels below.
          </p>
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
            <li>
              <a
                href="https://github.com/OwsleyJr"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 p-4 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-sky-500/50 transition duration-200 hover:-translate-y-0.5 hover:no-underline group"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <span className="flex items-center justify-center w-12 h-12 rounded-lg bg-white p-1.5 shrink-0">
                    <Image
                      src={githubImg}
                      alt=""
                      aria-hidden="true"
                      className="w-9 h-9 object-contain"
                      placeholder="blur"
                    />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xl font-bold text-white group-hover:text-sky-400 transition-colors">
                      GitHub
                    </p>
                    <p className="text-sm text-slate-400 truncate">@OwsleyJr</p>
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
            <li>
              <a
                href="https://www.linkedin.com/in/cohbrandon/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 p-4 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-sky-500/50 transition duration-200 hover:-translate-y-0.5 hover:no-underline group"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <span className="flex items-center justify-center w-12 h-12 rounded-lg bg-slate-800/80 p-1.5 shrink-0">
                    <Image
                      src={linkedinImg}
                      alt=""
                      aria-hidden="true"
                      className="w-9 h-9 object-contain"
                      placeholder="blur"
                    />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xl font-bold text-white group-hover:text-sky-400 transition-colors">
                      LinkedIn
                    </p>
                    <p className="text-sm text-slate-400 truncate">
                      in/cohbrandon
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
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Contact;
