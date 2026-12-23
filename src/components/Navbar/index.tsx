"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { name: "Home", to: "/" },
  { name: "Projects", to: "/projects" },
  { name: "Skills", to: "/skills" },
  { name: "Contact", to: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="print:hidden sticky top-0 z-40 bg-[#0f1117]/80 backdrop-blur-md border-b border-slate-800/80">
      <nav
        aria-label="Primary navigation"
        className="mx-auto max-w-4xl px-5 py-3 flex flex-col gap-3 sm:h-14 sm:py-0 sm:flex-row sm:items-center sm:justify-between"
      >
        <Link
          href="/"
          scroll={false}
          className="font-mono text-sm font-semibold tracking-tight text-white hover:text-accent-300 w-fit"
        >
          z3hn<span className="text-accent-400">.dev</span>
        </Link>

        <div className="flex items-center gap-1 sm:gap-1.5 overflow-x-auto">
          {links.map(({ name, to }) => {
            const isActive = pathname === to;
            return (
              <Link
                key={to}
                href={to}
                scroll={false}
                aria-current={isActive ? "page" : undefined}
                className={`px-2.5 py-1 rounded-md font-mono text-xs transition-colors whitespace-nowrap ${
                  isActive
                    ? "bg-accent-400/10 text-accent-300 border border-accent-400/25"
                    : "text-slate-400 hover:text-slate-100 border border-transparent"
                }`}
              >
                {name}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
