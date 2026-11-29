// How each horizontal scene moves. `<SlideScenes mode="name">` picks one.
//
// `d` is how many cards a slide is from centre stage: negative = still to come,
// 0 = on stage, positive = already gone. Only transforms and opacity are used.

/** Space between neighbouring cards in a row, in px. */
export const GAP = 28;

export interface Pose {
  x?: number;
  y?: number;
  scale?: number;
  rotate?: number;
  rotateY?: number;
  opacity?: number;
}

export interface SceneStyle {
  /** Widest the card gets, in px. */
  width: number;
  /** Theme colour used for the glow, dots and scenery. */
  accent: string;
  pose: (d: number, card: number, stage: number, index: number) => Pose;
  /** Stacking order; by default the card nearest the centre is on top. */
  order?: (d: number, index: number, total: number) => number;
  /** Cards sit side by side (never overlapping) instead of taking turns. */
  row?: boolean;
  scenery?: "rail" | "rings";
}

const clamp = (n: number, limit: number) => Math.max(-limit, Math.min(limit, n));
const fade = (n: number) => Math.max(0, Math.min(1, n));
// One card on stage at a time: it clears before the next is strong, so text never mixes.
const solo = (d: number) => fade(1.5 - Math.abs(d) * 2.3);
// Rows: the centre card is solid, its neighbours quieter, anything further hidden.
const side = (d: number) => {
  const a = Math.abs(d);
  return a <= 1 ? 1 - a * 0.5 : fade(0.5 - (a - 1) * 0.8);
};

export const sceneStyles = {
  /** Each card slides in from the right and lands on the pile. */
  deck: {
    width: 620,
    accent: "var(--accent)",
    order: (_d, index) => index,
    pose: (d, _card, stage) =>
      d < 0
        ? { x: -clamp(d, 1) * stage, opacity: fade(1.6 + d * 1.4) }
        : { y: -Math.min(d, 2) * 16, scale: 1 - Math.min(d, 2) * 0.05, opacity: fade(1 - (d - 1) * 0.8) },
  },
  /** A 3D carousel: neighbours turn away from you. */
  coverflow: {
    width: 400,
    accent: "var(--info)",
    row: true,
    pose: (d, card) => ({
      x: -d * (card + GAP) * 0.97,
      rotateY: clamp(d, 1) * 28,
      scale: 1 - Math.min(Math.abs(d), 1) * 0.14,
      opacity: side(d),
    }),
  },
  /** Milestones travel along a rail, alternating above and below it. */
  timeline: {
    width: 380,
    accent: "var(--success)",
    row: true,
    scenery: "rail",
    pose: (d, card, _stage, index) => ({
      x: -d * (card + GAP),
      y: (index % 2 ? 1 : -1) * Math.min(Math.abs(d), 1) * 30,
      scale: 1 - Math.min(Math.abs(d), 1) * 0.08,
      opacity: side(d),
    }),
  },
  /** The card turns over, revealing the next one. */
  flip: {
    width: 580,
    accent: "var(--warning)",
    scenery: "rings",
    pose: (d) => ({
      rotateY: clamp(d, 1) * -180,
      scale: 1 - Math.min(Math.abs(d), 0.5) * 0.24,
      opacity: Math.abs(d) < 0.5 ? 1 : 0,
    }),
  },
  /** Wide panels sweep past each other. */
  parallax: {
    width: 600,
    accent: "var(--logo)",
    pose: (d, _card, stage) => ({
      x: -clamp(d, 1.5) * stage * 0.62,
      opacity: solo(d),
    }),
  },
  /** Cards ride over the top of a large wheel. */
  wheel: {
    width: 370,
    accent: "var(--info)",
    row: true,
    pose: (d, card) => ({
      x: -d * (card + GAP),
      y: Math.min(d * d, 2) * 46,
      rotate: clamp(d, 1.5) * -9,
      scale: 1 - Math.min(Math.abs(d), 1) * 0.12,
      opacity: side(d),
    }),
  },
  /** A rolling wave: the centre card crests while the others dip. */
  wave: {
    width: 370,
    accent: "var(--accent)",
    row: true,
    pose: (d, card) => ({
      x: -d * (card + GAP),
      y: Math.min(Math.abs(d), 1) * 64 - 20,
      scale: 1 - Math.min(Math.abs(d), 1) * 0.1,
      opacity: side(d),
    }),
  },
  /** The top card is tossed aside to uncover the next. */
  toss: {
    width: 560,
    accent: "var(--success)",
    order: (_d, index, total) => total - index,
    pose: (d, card) =>
      d > 0
        ? { x: -d * card * 0.9, y: -d * 40, rotate: -d * 16, opacity: fade(1 - d * 1.15) }
        : { y: -Math.max(d, -2) * 18, scale: 1 + Math.max(d, -2) * 0.05, opacity: fade(1 - (-d - 1) * 0.8) },
  },
  /** Fly through: each card comes up from far away and passes the camera. */
  tunnel: {
    width: 600,
    accent: "var(--warning)",
    scenery: "rings",
    pose: (d) => ({
      scale: d > 0 ? 1 + d * 0.5 : Math.max(0.4, 1 + d * 0.5),
      opacity: solo(d),
    }),
  },
} satisfies Record<string, SceneStyle>;

export type SceneName = keyof typeof sceneStyles;
