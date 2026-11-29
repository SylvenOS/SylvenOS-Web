"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useReducedMotion } from "motion/react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/** Smooth wheel scrolling. Not started for people who ask for reduced motion. */
export default function SmoothScroll() {
  const reduceMotion = useReducedMotion();
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (reduceMotion) return;
    const lenis = new Lenis({
      autoRaf: true,
      anchors: { offset: -90 }, // clear the fixed navbar
      allowNestedScroll: true, // menus, code blocks and carousels keep scrolling
    });
    lenisRef.current = lenis;
    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reduceMotion]);

  // Drop any leftover momentum so a new page doesn't keep gliding.
  useEffect(() => {
    lenisRef.current?.scrollTo(window.scrollY, { immediate: true, force: true });
  }, [pathname]);

  return null;
}
