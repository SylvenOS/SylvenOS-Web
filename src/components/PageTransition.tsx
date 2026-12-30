"use client";

import { useState } from "react";
import { m } from "motion/react";
import { usePathname } from "next/navigation";

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [entryPath] = useState(pathname);

  return (
    <m.div
      id="main-content"
      tabIndex={-1}
      className="outline-none"
      key={pathname}
      initial={pathname === entryPath ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: "easeInOut" }}
    >
      {children}
    </m.div>
  );
}
