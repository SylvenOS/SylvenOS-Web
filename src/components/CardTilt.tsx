"use client";

import { useEffect } from "react";
import { useReducedMotion } from "motion/react";

const CARDS = '#main-content :is(.surface-card, [class*="rounded-[var(--radius-md)]"])';
const MAX_TILT_DEG = 6;

/**
 * Cards tilt toward the mouse. Uses the standalone `rotate` property so it never
 * overwrites the `transform` that Motion or hover styles set on the same card.
 */
export default function CardTilt() {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let active: HTMLElement | null = null;
    let frame = 0;

    const release = () => {
      cancelAnimationFrame(frame);
      if (!active) return;
      const card = active;
      active = null;
      const from = card.style.rotate;
      card.style.rotate = "";
      if (from) card.animate([{ rotate: from }, { rotate: "0deg" }], { duration: 250, easing: "ease-out" });
    };

    const onMove = (event: PointerEvent) => {
      const card = (event.target as Element).closest?.<HTMLElement>(CARDS) ?? null;
      if (card !== active) release();
      if (!card || !card.parentElement || card.classList.contains("cine-moving")) return;
      cancelAnimationFrame(frame);
      // One read and write per frame, however fast the mouse reports.
      frame = requestAnimationFrame(() => {
        const box = card.getBoundingClientRect();
        // Large panels look wrong tilting; keep it to card-sized elements.
        if (box.width > 640 || box.height > 640) return;
        active = card;
        const x = (event.clientX - box.left) / box.width - 0.5;
        const y = (event.clientY - box.top) / box.height - 0.5;
        const amount = Math.min(1, Math.hypot(x, y) * 2) * MAX_TILT_DEG;
        card.parentElement!.style.perspective = "900px";
        card.style.rotate = `${-y} ${x} 0 ${amount}deg`;
      });
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", release);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", release);
      release();
    };
  }, [reduceMotion]);

  return null;
}
