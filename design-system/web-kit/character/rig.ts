// TalkCaptain web kit: generated from the website (site/components/ui/character/rig.ts at b709f85) by brand/system/source/webkit.mjs.
// Don't edit this copy. Ask for changes (brand/system/ANIMATIONS.md), then copy the kit again.
/*
 * The Captain's face, as numbers: eye and mouth shapes, and the paths drawn from them.
 * Ported from the brand system (brand/system/source/lib/captain.mjs), which is the source of
 * truth: keep the tables in step with it. Every eye and mouth is one closed path with the same
 * commands, so any two shapes blend smoothly.
 *
 * Coordinates are the brand's 1000-unit character space (see space.ts for the shared box).
 */

export type EyeShape = { w: number; up: number; lo: number; a: number; yo: number; t: number };
export type MouthShape = {
  w: number;
  y: number;
  up: number;
  lo: number;
  tl: number;
  tr: number;
  dx: number;
};

const eye = (s: Partial<EyeShape> & Pick<EyeShape, "w" | "up" | "lo">): EyeShape => ({
  a: 0,
  yo: 0,
  t: 0,
  ...s,
});
const mouth = (s: Partial<MouthShape> & Pick<MouthShape, "w" | "y" | "up" | "lo">): MouthShape => ({
  tl: 0,
  tr: 0,
  dx: 0,
  ...s,
});

export const EYES = {
  open: eye({ w: 50, up: -56, lo: 56 }),
  wide: eye({ w: 58, up: -68, lo: 66 }),
  squint: eye({ w: 52, up: -24, lo: 24, yo: 8 }),
  half: eye({ w: 52, up: -4, lo: 50, yo: 10 }),
  closed: eye({ w: 54, up: 12, lo: 12, a: 0.18, yo: 8 }),
  happy: eye({ w: 58, up: -36, lo: -36, a: 0.15, yo: 6 }),
  sad: eye({ w: 52, up: -26, lo: 46, yo: 10, t: 12 }),
} satisfies Record<string, EyeShape>;

export const MOUTHS = {
  smile: mouth({ w: 124, y: 668, up: 18, lo: 18 }),
  grin: mouth({ w: 128, y: 662, up: 10, lo: 58 }),
  laugh: mouth({ w: 150, y: 654, up: 6, lo: 96 }),
  o: mouth({ w: 54, y: 664, up: -32, lo: 56 }),
  smirk: mouth({ w: 112, y: 670, up: 12, lo: 12, tl: 10, tr: -16, dx: 10 }),
  hmm: mouth({ w: 62, y: 678, up: 2, lo: 2, tl: 5, tr: -5, dx: 28 }),
  frown: mouth({ w: 92, y: 686, up: -16, lo: -16 }),
  flat: mouth({ w: 84, y: 674, up: 3, lo: 3 }),
  // speech shapes (visemes)
  ah: mouth({ w: 104, y: 656, up: 2, lo: 78 }),
  ee: mouth({ w: 138, y: 664, up: 8, lo: 30 }),
  oh: mouth({ w: 66, y: 646, up: -34, lo: 64 }),
  oo: mouth({ w: 40, y: 658, up: -18, lo: 30 }),
  m: mouth({ w: 96, y: 672, up: 4, lo: 4 }),
  f: mouth({ w: 100, y: 668, up: 2, lo: 24 }),
} satisfies Record<string, MouthShape>;
export type Viseme = "m" | "ah" | "ee" | "oh" | "oo" | "f";

const EYE_AT = { l: [425, 566], r: [575, 566] } as const;
const r1 = (v: number) => Math.round(v * 10) / 10;

/** One eye as a closed path. side −1 = left, +1 = right; t tilts the outer corner (sad). */
export function eyePath(e: EyeShape, side: -1 | 1): string {
  const [cx0, cy0] = side < 0 ? EYE_AT.l : EYE_AT.r;
  const cy = cy0 + e.yo;
  const xl = cx0 - e.w / 2;
  const xr = cx0 + e.w / 2;
  const a = e.a * e.w;
  const yl = cy + (side < 0 ? e.t : -e.t * 0.4);
  const yr = cy + (side < 0 ? -e.t * 0.4 : e.t);
  return `M${r1(xl)} ${r1(yl)}C${r1(xl + a)} ${r1(yl + e.up)} ${r1(xr - a)} ${r1(yr + e.up)} ${r1(xr)} ${r1(yr)}C${r1(xr - a)} ${r1(yr + e.lo)} ${r1(xl + a)} ${r1(yl + e.lo)} ${r1(xl)} ${r1(yl)}Z`;
}

/** The mouth as one closed path (upper and lower lip curves). */
export function mouthPath(m: MouthShape): string {
  const cx = 500 + m.dx;
  const xl = cx - m.w / 2;
  const xr = cx + m.w / 2;
  const a = m.w * 0.2;
  const yl = m.y + m.tl;
  const yr = m.y + m.tr;
  return `M${r1(xl)} ${r1(yl)}C${r1(xl + a)} ${r1(yl + m.up)} ${r1(xr - a)} ${r1(yr + m.up)} ${r1(xr)} ${r1(yr)}C${r1(xr - a)} ${r1(yr + m.lo)} ${r1(xl + a)} ${r1(yl + m.lo)} ${r1(xl)} ${r1(yl)}Z`;
}

/** Blend two shapes of the same kind: k = 0 gives a, k = 1 gives b. */
export function blend<T extends Record<string, number>>(a: T, b: T, k: number): T {
  const out: Record<string, number> = {};
  for (const [key, av] of Object.entries(a)) out[key] = av + ((b[key] ?? av) - av) * k;
  return out as T;
}

/** Move a shape toward a target, frame-rate independent: half the gap closes every `halfLife` s. */
export function approach<T extends Record<string, number>>(
  cur: T,
  target: T,
  dt: number,
  halfLife: number,
): T {
  return blend(cur, target, 1 - Math.pow(0.5, dt / halfLife));
}
