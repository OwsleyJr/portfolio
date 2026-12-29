import { profile } from "../../data/portfolio";
import CopyEmailButton from "../Contact/CopyEmailButton";
import {
  ArrowUpRightIcon,
  ContactIcon,
  GitHubIcon,
  LinkedInIcon,
} from "../Icons";

export default function ContactSection() {
  return (
    <section
      id="contact"
      tabIndex={-1}
      className="scroll-mt-20 border-t border-stone-200/80 dark:border-slate-800/80 pt-14 pb-20 sm:pt-16 sm:pb-24"
    >
      <div className="space-y-2">
        <p className="font-mono text-xs tracking-widest uppercase text-accent-600 dark:text-accent-400/80">
          03 / Contact
        </p>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
          Get in touch
        </h2>
        <p className="text-sm sm:text-base text-zinc-600 dark:text-slate-400">
          Reach out about engineering roles, open-source, or interesting builds.
        </p>
      </div>

      <div className="mt-8 space-y-3">
        {/* Email full-width card */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-[#151821] p-5 shadow-sm shadow-stone-900/5 dark:shadow-none">
          <a
            href={`mailto:${profile.email}`}
            className="group flex items-center gap-3.5 min-w-0"
          >
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-stone-200 dark:border-slate-800 bg-stone-50 dark:bg-slate-900/70 text-zinc-700 dark:text-slate-200 group-hover:border-accent-600/30 group-hover:text-accent-600 dark:group-hover:border-accent-400/30 dark:group-hover:text-accent-400 transition-colors shrink-0">
              <ContactIcon className="w-5 h-5" />
            </span>
            <div className="min-w-0">
              <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-slate-400">
                Email
              </p>
              <p className="text-sm sm:text-base font-medium font-mono text-zinc-900 dark:text-white group-hover:text-accent-600 dark:group-hover:text-accent-400 transition-colors truncate">
                {profile.email}
              </p>
            </div>
          </a>
          <CopyEmailButton email={profile.email} />
        </div>

        {/* Social cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <a
            href={profile.github.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-3 rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-[#151821] hover:border-accent-600/40 dark:hover:border-accent-400/40 p-5 shadow-sm shadow-stone-900/5 dark:shadow-none transition-colors"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-stone-200 dark:border-slate-800 bg-stone-50 dark:bg-slate-900/70 text-zinc-700 dark:text-slate-200 group-hover:border-accent-600/30 group-hover:text-accent-600 dark:group-hover:border-accent-400/30 dark:group-hover:text-accent-400 transition-colors shrink-0">
                <GitHubIcon className="w-5 h-5" />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-slate-400">
                  GitHub
                </p>
                <p className="text-sm font-medium text-zinc-900 dark:text-white group-hover:text-accent-600 dark:group-hover:text-accent-400 transition-colors truncate">
                  {profile.github.handle}
                </p>
              </div>
            </div>
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-stone-200 dark:border-slate-800 bg-stone-50 dark:bg-slate-900/70 text-zinc-500 group-hover:text-accent-600 group-hover:border-accent-600/30 group-hover:bg-accent-600/10 dark:text-slate-400 dark:group-hover:text-accent-400 dark:group-hover:border-accent-400/30 dark:group-hover:bg-accent-400/10 transition-colors shrink-0">
              <ArrowUpRightIcon className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </a>

          <a
            href={profile.linkedin.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-3 rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-[#151821] hover:border-accent-600/40 dark:hover:border-accent-400/40 p-5 shadow-sm shadow-stone-900/5 dark:shadow-none transition-colors"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-stone-200 dark:border-slate-800 bg-stone-50 dark:bg-slate-900/70 text-zinc-700 dark:text-slate-200 group-hover:border-accent-600/30 group-hover:text-accent-600 dark:group-hover:border-accent-400/30 dark:group-hover:text-accent-400 transition-colors shrink-0">
                <LinkedInIcon className="w-5 h-5" />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-slate-400">
                  LinkedIn
                </p>
                <p className="text-sm font-medium text-zinc-900 dark:text-white group-hover:text-accent-600 dark:group-hover:text-accent-400 transition-colors truncate">
                  {profile.linkedin.handle}
                </p>
              </div>
            </div>
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-stone-200 dark:border-slate-800 bg-stone-50 dark:bg-slate-900/70 text-zinc-500 group-hover:text-accent-600 group-hover:border-accent-600/30 group-hover:bg-accent-600/10 dark:text-slate-400 dark:group-hover:text-accent-400 dark:group-hover:border-accent-400/30 dark:group-hover:bg-accent-400/10 transition-colors shrink-0">
              <ArrowUpRightIcon className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
