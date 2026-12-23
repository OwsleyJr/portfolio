"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import HamburgerSVG from "../../assets/svgs/hamburger.svg";
import XSVG from "../../assets/svgs/x.svg";
import Image from "next/image";

const links = [
  { name: "Home", to: "/", id: 1 },
  { name: "Projects", to: "/projects", id: 2 },
  { name: "Skills", to: "/skills", id: 3 },
  { name: "Contact", to: "/contact", id: 4 },
];

const itemVariants = {
  closed: { opacity: 0, y: -6 },
  open: { opacity: 1, y: 0 },
};

const sideVariants = {
  closed: {
    transition: {
      staggerChildren: 0.05,
      staggerDirection: -1,
    },
  },
  open: {
    transition: {
      staggerChildren: 0.06,
      staggerDirection: 1,
    },
  },
};

const Navbar = () => {
  const [show, setShow] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setShow(false);
  }, [pathname]);

  useEffect(() => {
    if (!show) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShow(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [show]);

  return (
    <header className="relative z-40 bg-slate-950">
      <nav
        aria-label="Primary navigation"
        className="flex flex-row items-center justify-between h-14 px-5"
      >
        <Link
          href="/"
          scroll={false}
          className="text-2xl font-normal leading-6 bg-gradient-to-r from-cyan-500 to-blue-400 bg-clip-text text-transparent hover:no-underline"
        >
          z3hn
        </Link>
        <div className="items-center hidden space-x-5 sm:flex sm:justify-end">
          {links.map(({ name, to, id }) => {
            const isActive = pathname === to;
            return (
              <Link
                key={id}
                href={to}
                scroll={false}
                aria-current={isActive ? "page" : undefined}
                className={`text-2xl font-bold leading-6 transition-colors hover:no-underline ${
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
        <button
          id="bgIcon"
          type="button"
          onClick={() => setShow((prev) => !prev)}
          aria-expanded={show}
          aria-controls="MobileNavigation"
          aria-label={show ? "Close navigation menu" : "Open navigation menu"}
          className="p-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 focus-visible:ring-sky-500 sm:hidden cursor-pointer rounded-md"
        >
          {!show ? (
            <Image src={HamburgerSVG} alt="" aria-hidden="true" />
          ) : (
            <Image src={XSVG} alt="" aria-hidden="true" />
          )}
        </button>
      </nav>
      <AnimatePresence>
        {show && (
          <motion.nav
            id="MobileNavigation"
            aria-label="Mobile navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="sm:hidden overflow-hidden"
          >
            <motion.div
              className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 py-3 px-4"
              initial="closed"
              animate="open"
              exit="closed"
              variants={sideVariants}
            >
              {links.map(({ name, to, id }) => {
                const isActive = pathname === to;
                return (
                  <motion.div
                    key={id}
                    variants={itemVariants}
                    whileHover={{ scale: 1.05 }}
                  >
                    <Link
                      href={to}
                      scroll={false}
                      onClick={() => setShow(false)}
                      aria-current={isActive ? "page" : undefined}
                      className={`text-xl font-bold leading-6 transition-colors hover:no-underline ${
                        isActive
                          ? "text-sky-400"
                          : "text-white hover:text-sky-400"
                      }`}
                    >
                      {name}
                    </Link>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
