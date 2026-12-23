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
    <header className="print:hidden sticky top-0 z-40 bg-zinc-950/85 backdrop-blur-md border-b border-zinc-800/80">
      <nav
        aria-label="Primary navigation"
        className="mx-auto max-w-4xl px-5 py-3 flex flex-col gap-3 sm:h-14 sm:py-0 sm:flex-row sm:items-center sm:justify-between"
      >
        <Link
          href="/"
          scroll={false}
          className="font-mono text-sm font-semibold tracking-tight text-white hover:text-zinc-300 w-fit"
        >
          z3hn<span className="text-zinc-500">.dev</span>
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
                    ? "bg-zinc-900 text-white border border-zinc-800"
                    : "text-zinc-500 hover:text-zinc-200 border border-transparent"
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
