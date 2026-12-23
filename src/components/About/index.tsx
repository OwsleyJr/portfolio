import Link from "next/link";
import { ChevronRightIcon } from "../Icons";

export default function About() {
  return (
    <div className="mx-auto max-w-4xl px-5 pt-16 pb-16 sm:pt-28 sm:pb-20">
      <section>
        <p className="font-mono text-xs tracking-widest uppercase text-sky-400/90">
          South Florida · Software Engineer
        </p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-white cursor-default sm:text-6xl leading-[1.08]">
          Hi, I&apos;m{" "}
          <span className="bg-gradient-to-r from-cyan-400 to-sky-400 bg-clip-text text-transparent">
            Brandon
          </span>
          .
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-slate-200 cursor-default sm:text-2xl sm:leading-snug max-w-2xl">
          I am a Software Engineer based out of South Florida{" "}
          <span aria-hidden="true">🌴</span>
        </p>
        <p className="mt-3 text-base leading-relaxed text-slate-400 cursor-default sm:text-lg max-w-2xl">
          I work on an open-source project called{" "}
          <a
            href="https://github.com/sct/overseerr"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-100 underline decoration-sky-500/60 underline-offset-4 hover:decoration-sky-400 hover:text-sky-300"
          >
            Overseerr
          </a>{" "}
          in my free time.
        </p>
        <div className="flex flex-wrap items-center gap-3 mt-8">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-slate-950 bg-sky-400 hover:bg-sky-300 hover:text-slate-950 rounded-md transition-colors shadow-lg shadow-sky-950/50"
          >
            Contact me
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 text-sm font-medium text-slate-200 bg-slate-900/70 hover:bg-slate-800/80 hover:text-white border border-slate-800 hover:border-slate-700 rounded-md transition-colors"
          >
            All projects
            <ChevronRightIcon className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
