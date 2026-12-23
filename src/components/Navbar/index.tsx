"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  ContactIcon,
  HomeIcon,
  ProjectsIcon,
  SkillsIcon,
} from "../Icons";

type NavLink = {
  name: string;
  to: string;
  id: number;
  icon: React.ReactNode;
};

const links: NavLink[] = [
  { name: "Home", to: "/", id: 1, icon: <HomeIcon /> },
  { name: "Projects", to: "/projects", id: 2, icon: <ProjectsIcon /> },
  { name: "Skills", to: "/skills", id: 3, icon: <SkillsIcon /> },
  { name: "Contact", to: "/contact", id: 4, icon: <ContactIcon /> },
];

const Navbar = () => {
  const pathname = usePathname();

  return (
    <>
      <header className="print:hidden sticky top-0 z-40 bg-slate-950/80 backdrop-blur-md border-b border-slate-800/60">
        <nav
          aria-label="Primary navigation"
          className="flex flex-row items-center justify-between h-14 px-5 max-w-7xl mx-auto"
        >
          <Link
            href="/"
            scroll={false}
            className="text-2xl font-semibold tracking-tight leading-6 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent hover:no-underline"
          >
            z3hn
          </Link>
          <div className="items-center hidden space-x-6 sm:flex sm:justify-end">
            {links.map(({ name, to, id }) => {
              const isActive = pathname === to;
              return (
                <Link
                  key={id}
                  href={to}
                  scroll={false}
                  aria-current={isActive ? "page" : undefined}
                  className={`text-xl font-bold leading-6 transition-colors hover:no-underline ${
                    isActive
                      ? "text-sky-400"
                      : "text-white hover:text-sky-400"
                  }`}
                >
                  {name}
                </Link>
              );
            })}
          </div>
        </nav>
      </header>

      <nav
        id="MobileNavigation"
        aria-label="Mobile navigation"
        className="print:hidden fixed inset-x-4 bottom-4 z-50 sm:hidden pointer-events-none"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <div className="pointer-events-auto mx-auto max-w-sm grid grid-cols-4 items-center p-1.5 rounded-full bg-slate-900/85 backdrop-blur-xl border border-slate-800/90 shadow-2xl shadow-black/70">
          {links.map(({ name, to, id, icon }) => {
            const isActive = pathname === to;
            return (
              <Link
                key={id}
                href={to}
                scroll={false}
                aria-current={isActive ? "page" : undefined}
                className={`relative flex flex-col items-center justify-center gap-0.5 py-2 rounded-full transition-colors hover:no-underline ${
                  isActive
                    ? "text-sky-400"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="mobile-nav-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-sky-500/15 border border-sky-400/30"
                  />
                )}
                <span className="relative z-10">{icon}</span>
                <span className="relative z-10 text-[11px] font-semibold leading-none">
                  {name}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
};

export default Navbar;
