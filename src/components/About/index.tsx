/* eslint-disable react/no-unescaped-entities */
import Link from "next/link";

const About: React.FC = () => {
  return (
    <div className="relative flex flex-col mx-auto max-w-7xl">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-72 w-[36rem] max-w-full rounded-full bg-sky-500/10 blur-3xl"
      />
      <div className="relative z-10 flex-1 px-5 pt-12 pb-10 md:px-20 md:py-24">
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 px-3 py-1 mb-5 text-xs font-semibold tracking-wide uppercase rounded-full bg-sky-500/10 text-sky-400 border border-sky-500/20">
            Senior Software Engineer • South Florida
          </p>
          <h1 className="text-5xl font-black tracking-tight text-white cursor-default sm:text-7xl md:text-8xl leading-[1.05]">
            Hi, I'm{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-sky-500 bg-clip-text text-transparent">
              Brandon
            </span>
            !
          </h1>
          <p className="mt-5 text-2xl font-bold leading-snug text-slate-200 cursor-default sm:text-4xl">
            I build fast, thoughtful web applications out of South Florida{" "}
            <span aria-hidden="true">🌴</span>
          </p>
          <p className="mt-4 text-lg leading-relaxed text-slate-400 cursor-default sm:text-xl">
            In my free time, I contribute to the open-source media request
            manager{" "}
            <a
              href="https://github.com/sct/overseerr"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white underline decoration-sky-500/60 underline-offset-4 hover:text-sky-300"
            >
              Overseerr
            </a>
            .
          </p>
          <div className="flex flex-wrap items-center gap-4 mt-8 sm:mt-10">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-6 py-3.5 text-lg font-bold transition duration-200 hover:-translate-y-0.5 text-white hover:text-white hover:no-underline bg-sky-600 hover:bg-sky-500 rounded-lg shadow-lg shadow-sky-950/60 sm:px-7 sm:py-4 sm:text-xl"
            >
              Contact me
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center justify-center px-6 py-3.5 text-lg font-bold transition duration-200 hover:-translate-y-0.5 text-slate-200 hover:text-white hover:no-underline bg-slate-900/80 hover:bg-slate-800 border border-slate-700/80 rounded-lg sm:px-7 sm:py-4 sm:text-xl"
            >
              View projects →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
