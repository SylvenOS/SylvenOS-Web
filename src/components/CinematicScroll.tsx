"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useReducedMotion } from "motion/react";
import { effects, introEffects, type EffectName, type IntroName } from "@/lib/cinematicEffects";

/**
 * Runs the site's choreography. A component picks its look in its own markup:
 *
 *   <section data-fx="flip">          entrance for its heading and items, linked to scroll
 *   <section data-hero="curtain">     intro that plays when a page opens
 *
 * Built for smoothness: one scroll listener for the whole page, positions measured
 * only when the layout changes, writes batched into a single animation frame, and
 * only elements whose value changed are touched.
 */
const CARD = [
  ".surface-card",
  '[class*="rounded-[var(--radius-md)]"]',
  '[class*="rounded-[var(--radius-lg)]"]',
  '[class*="rounded-[var(--radius-sm)]"]',
  '[class*="rounded-xl"]',
  '[class*="rounded-2xl"]',
].join(",");
// Pinned and swipe layouts run their own motion.
const OWN_MOTION = ".sticky, [aria-roledescription='slide']";
const MAX_ITEMS = 40;

interface Track {
  el: HTMLElement;
  /** Scroll position where the movement starts, and how far it lasts. */
  from: number;
  length: number;
  last: number;
  measure: () => void;
  apply: (progress: number) => void;
}

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const ease = (n: number) => n * n * (3 - 2 * n);

/** Distance from the top of the document, ignoring transforms. */
function layoutTop(el: HTMLElement) {
  let top = 0;
  for (let node: HTMLElement | null = el; node; node = node.offsetParent as HTMLElement | null) {
    top += node.offsetTop;
  }
  return top;
}

const outermost = (list: HTMLElement[]) =>
  list.filter((el) => !list.some((other) => other !== el && other.contains(el)));

/** The repeated things in a section: cards, else list items, else the biggest group of siblings. */
function findItems(root: HTMLElement) {
  const usable = (el: HTMLElement) =>
    !el.closest(OWN_MOTION) &&
    !el.matches("h1, h2, svg, script, br, [data-scenes], button, input, select") &&
    // Controls stay still: a tab strip or row of step dots must not move under the pointer.
    !el.closest("[role='group']") &&
    !el.querySelector("h1, h2, [data-scenes]") &&
    el.offsetHeight > 12 &&
    el.offsetHeight < 760 &&
    getComputedStyle(el).position !== "absolute";
  const query = (selector: string) =>
    outermost(Array.from(root.querySelectorAll<HTMLElement>(selector)).filter(usable));

  let items = query(CARD);
  if (items.length < 2) items = outermost([...new Set([...items, ...query("li, .grid > *, dl > div")])]);
  if (items.length < 2) {
    const groups = Array.from(root.querySelectorAll<HTMLElement>("div, ul, ol, nav"))
      .map((el) => (Array.from(el.children) as HTMLElement[]).filter(usable))
      .filter((children) => children.length >= 3)
      .sort((a, b) => b.length - a.length);
    items = outermost([...new Set([...items, ...(groups[0] ?? [])])]);
  }
  // Plain reading pages: animate the paragraphs themselves.
  if (!items.length) items = query("p, ul, h3");
  return items.slice(0, MAX_ITEMS);
}

/**
 * Pages with a loading state hydrate after the layout does. Styling an element
 * before React has claimed it causes a hydration mismatch, so wait for the mark
 * React leaves on it. A block is claimed only after everything inside it.
 */
const isHydrated = (el: Element) => Object.keys(el).some((key) => key.startsWith("__reactProps$"));

function clear(el: HTMLElement) {
  el.style.translate = el.style.scale = el.style.rotate = "";
  el.classList.remove("cine-moving");
}

/**
 * An entrance that runs while the element travels from the bottom of the screen up
 * to `endAt`. Content near the end of a page finishes earlier, so it can never be
 * left half-animated.
 */
function entrance(el: HTMLElement, endAt: number, delay: number, move: (rest: number) => void): Track {
  const track: Track = {
    el,
    from: 0,
    length: 1,
    last: -1,
    measure() {
      const view = window.innerHeight;
      const maxScroll = document.documentElement.scrollHeight - view;
      track.from = layoutTop(el) - view;
      track.length = Math.max(1, Math.min(view * (1 - endAt), maxScroll - track.from));
      track.last = -1;
    },
    apply(progress) {
      if (progress >= 1) return clear(el);
      el.classList.toggle("cine-moving", progress > 0);
      move(1 - ease(clamp((progress - delay) / (1 - delay))));
    },
  };
  return track;
}

/** Headline and copy drift apart as the hero leaves the screen. */
function parallax(el: HTMLElement, hero: HTMLElement, distance: number): Track {
  const track: Track = {
    el,
    from: 0,
    length: 1,
    last: -1,
    measure() {
      track.from = layoutTop(hero);
      track.length = Math.max(1, Math.min(hero.offsetHeight, window.innerHeight));
      track.last = -1;
    },
    apply(progress) {
      el.style.translate = progress > 0 ? `0 ${(progress * distance).toFixed(1)}px` : "";
    },
  };
  return track;
}

function sectionTracks(root: HTMLElement, known: Map<HTMLElement, Track>) {
  const effect = effects[root.dataset.fx as EffectName] ?? effects.rise;
  const narrow = window.innerWidth < 768;
  const add = (track: Track) => {
    track.measure();
    known.set(track.el, track);
  };

  root.querySelectorAll<HTMLElement>("h2").forEach((title) => {
    if (known.has(title) || title.closest(OWN_MOTION)) return;
    add(entrance(title, 0.6, 0, (rest) => effect.title(title.style, rest, narrow)));
  });

  findItems(root).forEach((item) => {
    if (known.has(item)) return;
    const index = Math.max(0, Array.from(item.parentElement?.children ?? []).indexOf(item));
    if ("depth" in effect && item.parentElement) item.parentElement.style.perspective = "1200px";
    // Items side by side enter one after another.
    add(entrance(item, 0.55, (index % 3) * 0.16, (rest) => effect.item(item.style, rest, index, narrow)));
  });
}

/** Opening shot for the top of a page: headline, copy, then the rest. */
function playIntro(hero: HTMLElement) {
  const frames: Keyframe[] = introEffects[hero.dataset.hero as IntroName] ?? introEffects.focus;
  const title = hero.querySelector<HTMLElement>("h1");
  if (!title) return [];
  const parts = [title, ...Array.from(hero.querySelectorAll<HTMLElement>("h1 ~ p, h1 ~ div"))].slice(0, 5);
  // Reading pages: the first block is already on screen, so it joins the opening.
  const firstBlock = hero.tagName === "MAIN" ? hero.querySelector<HTMLElement>("section") : null;
  if (firstBlock && !parts.includes(firstBlock)) parts.push(firstBlock);

  return parts.map((el, i) =>
    el.animate(frames, { duration: 1100, delay: i * 120, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" })
  );
}

export default function CinematicScroll() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const tracks = new Map<HTMLElement, Track>();
    const introduced = new WeakSet<HTMLElement>();
    const intros: Animation[] = [];
    let drawFrame = 0;
    let bindFrame = 0;
    let retry = 0;

    const draw = () => {
      drawFrame = 0;
      const y = window.scrollY;
      tracks.forEach((track) => {
        const progress = clamp((y - track.from) / track.length);
        if (Math.abs(progress - track.last) < 0.001) return;
        track.last = progress;
        track.apply(progress);
      });
    };
    const requestDraw = () => {
      drawFrame ||= requestAnimationFrame(draw);
    };

    const remeasure = () => {
      tracks.forEach((track) => track.measure());
      requestDraw();
    };

    const bind = () => {
      // Hydration changes no markup, so nothing else would tell us to look again.
      let waiting = false;
      const ready = (el: HTMLElement) => isHydrated(el) || !(waiting = true);

      tracks.forEach((_track, el) => {
        if (!el.isConnected) tracks.delete(el);
      });
      document.querySelectorAll<HTMLElement>("[data-hero]").forEach((hero) => {
        if (!ready(hero)) return;
        if (!introduced.has(hero) && hero.querySelector("h1")) {
          introduced.add(hero);
          intros.push(...playIntro(hero));
        }
        // A whole <main> can open a page, but only a hero section gets parallax.
        if (hero.tagName !== "SECTION") return;
        const layers: [string, number][] = [
          ["h1", -90],
          ["h1 ~ p", -45],
        ];
        layers.forEach(([selector, distance]) => {
          const el = hero.querySelector<HTMLElement>(selector);
          if (!el || tracks.has(el)) return;
          const track = parallax(el, hero, distance);
          track.measure();
          tracks.set(el, track);
        });
      });
      document.querySelectorAll<HTMLElement>("[data-fx]").forEach((root) => {
        if (ready(root)) sectionTracks(root, tracks);
      });
      requestDraw();

      window.clearTimeout(retry);
      if (waiting) retry = window.setTimeout(bind, 150);
    };

    // Content streams in and changes with filters, so rebind when the DOM does.
    const mutations = new MutationObserver(() => {
      cancelAnimationFrame(bindFrame);
      bindFrame = requestAnimationFrame(bind);
    });
    mutations.observe(document.body, { childList: true, subtree: true });
    // Images, fonts and pinned blocks change the page height: positions need updating.
    const resizes = new ResizeObserver(remeasure);
    resizes.observe(document.body);
    window.addEventListener("scroll", requestDraw, { passive: true });
    window.addEventListener("resize", remeasure);
    bind();

    return () => {
      mutations.disconnect();
      resizes.disconnect();
      window.removeEventListener("scroll", requestDraw);
      window.removeEventListener("resize", remeasure);
      cancelAnimationFrame(drawFrame);
      cancelAnimationFrame(bindFrame);
      window.clearTimeout(retry);
      intros.forEach((animation) => animation.cancel());
      tracks.forEach((_track, el) => clear(el));
    };
  }, [pathname, reduceMotion]);

  return null;
}
