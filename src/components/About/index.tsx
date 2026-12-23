import Link from "next/link";
import { ChevronRightIcon } from "../Icons";

export default function About() {
  return (
    <div className="mx-auto max-w-4xl px-5 pt-16 pb-16 sm:pt-28 sm:pb-20">
      <section>
        <h1 className="text-4xl font-bold tracking-tight text-stone-50 cursor-default sm:text-6xl leading-[1.08]">
          Hi, I&apos;m{" "}
          <span className="bg-gradient-to-r from-amber-200 via-amber-300 to-amber-500 bg-clip-text text-transparent">
            Brandon
          </span>
          .
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-stone-200 cursor-default sm:text-2xl sm:leading-snug max-w-2xl">
          I am a Software Engineer based out of South Florida{" "}
          <span aria-hidden="true">🌴</span>
        </p>
        <p className="mt-3 text-base leading-relaxed text-stone-400 cursor-default sm:text-lg max-w-2xl">
          I work on an open-source project called{" "}
          <a
            href="https://github.com/sct/overseerr"
            target="_blank"
            rel="noopener noreferrer"
            className="text-stone-100 underline decoration-amber-400/60 underline-offset-4 hover:decoration-amber-300 hover:text-amber-300"
          >
            Overseerr
          </a>{" "}
          in my free time.
        </p>
        <div className="flex flex-wrap items-center gap-3 mt-8">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-stone-950 bg-amber-400 hover:bg-amber-300 hover:text-stone-950 rounded-md transition-colors shadow-lg shadow-amber-950/40"
          >
            Contact me
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 text-sm font-medium text-stone-200 bg-stone-900/70 hover:bg-stone-800/80 hover:text-stone-50 border border-stone-800 hover:border-stone-700 rounded-md transition-colors"
          >
            All projects
            <ChevronRightIcon className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
