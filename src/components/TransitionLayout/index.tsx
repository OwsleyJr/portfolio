"use client";

import { usePathname } from "next/navigation";

const TransitionLayout = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname();

  return (
    <div key={pathname} className="page-enter">
      {children}
    </div>
  );
};

export default TransitionLayout;
