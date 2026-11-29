// The looks used by <CinematicScroll/>. Each section picks one with data-fx="name".
//
// Only `translate`, `scale` and `rotate` are used: the browser can move these on
// the GPU without repainting, which is what keeps scrolling smooth.
//
// `rest` runs from 1 (not arrived) to 0 (in place). `narrow` is true on phones,
// where sideways movement and enlargement are avoided so nothing leaves the screen.

type Style = CSSStyleDeclaration;

interface Effect {
  /** Needs a 3D perspective on the parent. */
  depth?: boolean;
  title: (style: Style, rest: number, narrow: boolean) => void;
  item: (style: Style, rest: number, index: number, narrow: boolean) => void;
}

const px = (n: number) => `${n.toFixed(1)}px`;
const deg = (n: number) => `${n.toFixed(2)}deg`;

// ---- heading moves ----
const zoomDown: Effect["title"] = (s, r, narrow) => {
  s.translate = `0 ${px(r * 70)}`;
  s.scale = (1 + r * (narrow ? 0 : 0.18)).toFixed(3);
};
const rise: Effect["title"] = (s, r) => {
  s.translate = `0 ${px(r * 90)}`;
};
const drop: Effect["title"] = (s, r) => {
  s.translate = `0 ${px(r * -60)}`;
  s.scale = (1 - r * 0.12).toFixed(3);
};
const sweep: Effect["title"] = (s, r, narrow) => {
  s.translate = narrow ? `0 ${px(r * 60)}` : `${px(r * -60)} 0`;
};

export const effects = {
  /** Cards lift into place. */
  rise: {
    title: zoomDown,
    item: (s, r) => {
      s.translate = `0 ${px(r * 120)}`;
      s.scale = (1 - r * 0.14).toFixed(3);
    },
  },
  /** Cards flip up from lying flat. */
  flip: {
    depth: true,
    title: rise,
    item: (s, r) => {
      s.rotate = `x ${deg(r * -70)}`;
      s.translate = `0 ${px(r * 60)}`;
    },
  },
  /** Cards turn like opening doors. */
  turn: {
    depth: true,
    title: zoomDown,
    item: (s, r, i, narrow) => {
      s.rotate = `y ${deg(r * (i % 2 ? -1 : 1) * (narrow ? 28 : 60))}`;
      s.scale = (1 - r * 0.12).toFixed(3);
    },
  },
  /** Items arrive alternately from the left and right. */
  split: {
    title: drop,
    item: (s, r, i, narrow) => {
      s.translate = narrow ? `0 ${px(r * 80)}` : `${px(r * (i % 2 ? 1 : -1) * 70)} 0`;
    },
  },
  /** Items come forward from far away. */
  zoom: {
    title: zoomDown,
    item: (s, r) => {
      s.scale = (1 - r * 0.4).toFixed(3);
      s.translate = `0 ${px(r * 40)}`;
    },
  },
  /** Cards swing in like pinned photographs. */
  swing: {
    title: sweep,
    item: (s, r, i, narrow) => {
      s.rotate = deg(r * (i % 2 ? 1 : -1) * (narrow ? 4 : 11));
      s.translate = `0 ${px(r * 100)}`;
    },
  },
  /** A hand of cards fanning out, column by column. */
  fan: {
    title: drop,
    item: (s, r, i, narrow) => {
      const side = (i % 3) - 1;
      s.translate = narrow ? `0 ${px(r * 90)}` : `${px(r * side * -50)} ${px(r * 100)}`;
      s.rotate = deg(r * side * (narrow ? 3 : 13));
    },
  },
  /** Panels swell up from below. */
  curtain: {
    title: rise,
    item: (s, r) => {
      s.translate = `0 ${px(r * 170)}`;
      s.scale = (1 - r * 0.06).toFixed(3);
    },
  },
  /** Rows slide in one after another, like a timeline being written. */
  cascade: {
    title: sweep,
    item: (s, r, _i, narrow) => {
      s.translate = narrow ? `0 ${px(r * 60)}` : `${px(r * -60)} 0`;
    },
  },
  /** A gentle spin into focus. */
  iris: {
    title: rise,
    item: (s, r, i) => {
      s.scale = (1 - r * 0.3).toFixed(3);
      s.rotate = deg(r * (i % 2 ? 1 : -1) * 7);
    },
  },
  /** Quiet movement for long reading pages. */
  read: {
    title: sweep,
    item: (s, r) => {
      s.translate = `0 ${px(r * 32)}`;
    },
  },
} satisfies Record<string, Effect>;

export type EffectName = keyof typeof effects;

// Page openings. No opacity, so the headline is never hidden from visitors or crawlers.
export const introEffects = {
  focus: [{ scale: "1.1", translate: "0 24px" }, { scale: "1", translate: "0 0" }],
  curtain: [{ translate: "-40px 0" }, { translate: "0 0" }],
  rise: [{ translate: "0 80px" }, { translate: "0 0" }],
  depth: [{ scale: "0.8", translate: "0 40px" }, { scale: "1", translate: "0 0" }],
} satisfies Record<string, Keyframe[]>;

export type IntroName = keyof typeof introEffects;
