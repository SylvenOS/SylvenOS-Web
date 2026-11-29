"use client";

import { Children, isValidElement, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import {
  m,
  MotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { GAP, sceneStyles, type SceneName, type SceneStyle, type Pose } from "@/lib/sceneStyles";

/**
 * Horizontal "scenes": the block pins to the screen and ordinary scrolling moves
 * through its cards, one taking the other's place. Each `mode` is a different
 * choreography, defined in `lib/sceneStyles.ts`.
 *
 * On phones, short windows and with reduced motion it is just the normal grid
 * (`className`), so nothing is hidden and nothing hijacks the scroll.
 */
interface SlideScenesProps {
  mode: SceneName;
  label: string;
  className: string;
  children: ReactNode;
}

const QUERY = "(min-width: 768px) and (min-height: 620px)";
const two = (n: number) => String(n).padStart(2, "0");

const subscribe = (onChange: () => void) => {
  const media = window.matchMedia(QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
};

const useRoomToPin = () =>
  useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches, () => false);

function Slide({
  style,
  index,
  total,
  progress,
  width,
  stageWidth,
  isActive,
  children,
}: {
  style: SceneStyle;
  index: number;
  total: number;
  progress: MotionValue<number>;
  width: number;
  stageWidth: number;
  isActive: boolean;
  children: ReactNode;
}) {
  const offset = useTransform(progress, (p) => p * (total - 1) - index);
  const pose = useTransform(offset, (d): Pose => style.pose(d, width, stageWidth, index));

  const x = useTransform(pose, (v) => v.x ?? 0);
  const y = useTransform(pose, (v) => v.y ?? 0);
  const scale = useTransform(pose, (v) => v.scale ?? 1);
  const rotate = useTransform(pose, (v) => v.rotate ?? 0);
  const rotateY = useTransform(pose, (v) => v.rotateY ?? 0);
  // A neighbour that would be cut off by the edge of the stage is not shown at all.
  const opacity = useTransform(pose, (v) => {
    if (!style.row) return v.opacity ?? 1;
    const overflow = Math.abs(v.x ?? 0) + (width * (v.scale ?? 1)) / 2 - stageWidth / 2;
    return (v.opacity ?? 1) * Math.max(0, 1 - Math.max(0, overflow - 8) / 60);
  });
  const zIndex = useTransform(offset, (d) =>
    style.order ? style.order(d, index, total) : Math.round(100 - Math.abs(d) * 10)
  );

  return (
    <m.div
      role="group"
      aria-roledescription="slide"
      aria-label={`${index + 1} of ${total}`}
      style={{
        x,
        y,
        scale,
        rotate,
        rotateY,
        opacity,
        zIndex,
        width,
        backfaceVisibility: "hidden",
        pointerEvents: isActive ? "auto" : "none",
        // read by the card watermark in globals.css
        ...({ "--scene-number": `"${two(index + 1)}"` } as Record<string, string>),
      }}
      className="scene-slide [grid-area:1/1]"
      data-active={isActive || undefined}
    >
      {children}
    </m.div>
  );
}

/** Background pieces that give a style its own sense of place. */
function Scenery({
  kind,
  progress,
  total,
}: {
  kind: SceneStyle["scenery"];
  progress: MotionValue<number>;
  total: number;
}) {
  const turn = useTransform(progress, [0, 1], [0, 220]);
  const fill = useTransform(progress, [0, 1], [1 / total, 1]);

  if (kind === "rail") {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -bottom-2 h-px bg-[var(--card-border)]">
        <m.div className="h-full origin-left bg-[var(--scene-accent)]" style={{ scaleX: fill }} />
      </div>
    );
  }
  if (kind === "rings") {
    return (
      <m.div
        aria-hidden="true"
        style={{ rotate: turn }}
        className="pointer-events-none absolute inset-0 grid place-items-center opacity-25"
      >
        <span className="[grid-area:1/1] h-[min(46vh,80vw)] w-[min(46vh,80vw)] rounded-full border border-dashed border-[var(--scene-accent)]" />
        <span className="[grid-area:1/1] h-[min(58vh,96vw)] w-[min(58vh,96vw)] rounded-full border border-[var(--card-border)] border-t-[var(--scene-accent)]" />
      </m.div>
    );
  }
  return null;
}

function Pinned({ mode, label, slides }: { mode: SceneName; label: string; slides: ReactNode[] }) {
  const style: SceneStyle = sceneStyles[mode];
  const wrapper = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [stageWidth, setStageWidth] = useState(1100);
  const [active, setActive] = useState(0);
  const total = slides.length;

  const { scrollYProgress } = useScroll({ target: wrapper, offset: ["start start", "end end"] });
  // A stiff spring takes the edge off wheel steps without feeling laggy.
  const progress = useSpring(scrollYProgress, { stiffness: 220, damping: 42, mass: 0.5, restDelta: 0.0005 });
  useMotionValueEvent(progress, "change", (p) =>
    setActive(Math.max(0, Math.min(total - 1, Math.round(p * (total - 1)))))
  );

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const observer = new ResizeObserver(() => setStageWidth(el.clientWidth));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Rows size their cards so that three fit side by side whenever there is room.
  const threeUp = (stageWidth - GAP * 2) / 2.86;
  const width = style.row
    ? Math.min(style.width, threeUp >= 300 ? threeUp : stageWidth * 0.8)
    : Math.min(style.width, stageWidth * 0.86);

  const goTo = (index: number) => {
    const el = wrapper.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top: top + (index / (total - 1)) * (el.offsetHeight - window.innerHeight),
      behavior: "smooth",
    });
  };

  return (
    <div
      ref={wrapper}
      data-scenes={mode}
      style={{ height: `${(total - 1) * 55 + 100}vh`, "--scene-accent": style.accent } as React.CSSProperties}
    >
      <div ref={stage} className="sticky top-0 flex h-svh flex-col justify-center gap-6 pt-20">
        <div className="relative z-[200] flex items-baseline justify-center gap-4 [text-shadow:0_2px_12px_var(--bg)]">
          <p className="text-xl font-bold tracking-tight text-[var(--heading)] lg:text-2xl">{label}</p>
          <p className="font-mono text-sm tabular-nums text-[var(--disabled)]">
            <span className="text-[var(--scene-accent)]">{two(active + 1)}</span> / {two(total)}
          </p>
        </div>

        <div className="relative grid min-h-[min(400px,54svh)] place-items-center [perspective:1400px]">
          <Scenery kind={style.scenery} progress={progress} total={total} />
          {slides.map((child, index) => (
            <Slide
              key={isValidElement(child) && child.key != null ? child.key : index}
              style={style}
              index={index}
              total={total}
              progress={progress}
              width={width}
              stageWidth={stageWidth}
              isActive={index === active}
            >
              {child}
            </Slide>
          ))}
        </div>

        <div className="relative z-[200] flex justify-center" role="group" aria-label={`${label}: choose a card`}>
          {slides.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => goTo(index)}
              aria-label={`Show card ${index + 1} of ${total}`}
              aria-current={index === active ? "step" : undefined}
              className="flex h-10 w-8 items-center justify-center"
            >
              <span
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  index === active ? "w-7 bg-[var(--scene-accent)]" : "w-1.5 bg-[var(--disabled)]"
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function SlideScenes({ mode, label, className, children }: SlideScenesProps) {
  const roomToPin = useRoomToPin();
  const reduceMotion = useReducedMotion();
  // Decorative absolutely-positioned extras (connector lines) are not slides.
  const slides = Children.toArray(children).filter(
    (child) => !(isValidElement<{ className?: string }>(child) && child.props.className?.startsWith("absolute"))
  );

  if (roomToPin && !reduceMotion && slides.length > 1) {
    return <Pinned mode={mode} label={label} slides={slides} />;
  }
  return <div className={className}>{children}</div>;
}
