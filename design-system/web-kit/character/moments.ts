// TalkCaptain web kit: generated from the website (site/components/ui/character/moments.ts at b709f85) by brand/system/source/webkit.mjs.
// Don't edit this copy. Ask for changes (brand/system/ANIMATIONS.md), then copy the kit again.
import { blend, type EyeShape, EYES, type MouthShape, MOUTHS } from "./rig";

/*
 * Moments: short reactions layered over whatever the character is doing. The mouth stays with
 * the voice while the agent talks; a moment plays on the eyes, body and cap.
 */
export type MomentKind =
  | "hello"
  | "gotit"
  | "sorry"
  | "curious"
  | "nav"
  | "noticed"
  | "bye"
  // tone, from the agent's own words while it talks
  | "question"
  | "happy"
  | "apology";

export const MOMENT_SECONDS: Record<MomentKind, number> = {
  hello: 1.7,
  gotit: 1.6,
  sorry: 1.8,
  curious: 1.3,
  nav: 2.8,
  noticed: 1.1,
  bye: 2,
  question: 1.2,
  happy: 1.3,
  apology: 1.5,
};

export type Targets = {
  mouth: MouthShape;
  eyeL: EyeShape;
  eyeR: EyeShape;
  look: [number, number];
  body: { ty: number; r: number; sx: number; sy: number };
  cap: { tx: number; ty: number; r: number };
  mouthHalfLife: number;
};

export const ease = (x: number) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);
/** Rise, hold, fall over a 0–1 progress: for poses that come and go within a moment. */
export const swell = (p: number, rise = 0.15, fall = 0.25) =>
  p < rise ? ease(p / rise) : p > 1 - fall ? ease((1 - p) / fall) : 1;
/** A hop over the first `share` of a moment: up and back down. */
const hopAt = (p: number, share: number) => (p < share ? Math.sin((p / share) * Math.PI) : 0);

function setMouth(tg: Targets, speaking: boolean, m: MouthShape, k = 1) {
  if (!speaking) tg.mouth = blend(tg.mouth, m, k);
}

/** Lift the body for a hop, squash a little as it lands. */
function hop(tg: Targets, height: number, amount: number) {
  tg.body = {
    ...tg.body,
    ty: tg.body.ty - height * amount,
    sy: tg.body.sy * (1 + 0.035 * amount),
    sx: tg.body.sx * (1 - 0.02 * amount),
  };
}

function greet(tg: Targets, p: number, speaking: boolean) {
  tg.eyeL = tg.eyeR = EYES.happy;
  setMouth(tg, speaking, MOUTHS.grin);
  const k = p < 0.15 ? ease(p / 0.15) : p < 0.6 ? 1 : p < 0.78 ? 1 - ease((p - 0.6) / 0.18) : 0;
  tg.cap = { tx: -28 * k, ty: -96 * k, r: -26 * k };
  tg.body = { ...tg.body, r: tg.body.r - 3 * k };
  hop(tg, 10, hopAt(p, 0.2));
}

function toneMoment(tg: Targets, kind: MomentKind, p: number) {
  const sw = swell(p, 0.2, 0.35);
  if (kind === "question") {
    tg.eyeL = blend(tg.eyeL, EYES.wide, sw);
    tg.body = { ...tg.body, r: tg.body.r + 5 * sw };
    tg.cap = { ...tg.cap, r: tg.cap.r + 6 * sw, tx: tg.cap.tx + 4 * sw };
  } else if (kind === "happy") {
    tg.eyeL = tg.eyeR = blend(tg.eyeL, EYES.happy, sw);
  } else {
    tg.eyeL = tg.eyeR = blend(tg.eyeL, EYES.sad, sw * 0.8);
    tg.body = { ...tg.body, sy: tg.body.sy * (1 - 0.025 * sw), r: tg.body.r + 2 * sw };
  }
}

/**
 * Moving between places and pages: "this way!" (looks ahead, leans in, cap forward), then he
 * travels (eyes wide, looking up as the page scrolls), then "here we are" (happy, a bounce).
 */
function travel(tg: Targets, p: number, speaking: boolean) {
  if (p < 0.22) {
    const k = ease(p / 0.22);
    tg.eyeL = tg.eyeR = EYES.wide;
    tg.look = [20 * k, -14 * k];
    setMouth(tg, speaking, MOUTHS.o, k);
    tg.body = { ty: -14 * Math.sin(k * Math.PI), r: -6 * k, sx: 1, sy: 1 + 0.04 * k };
    tg.cap = { tx: 10 * k, ty: -12 * k, r: 16 * k };
  } else if (p < 0.55) {
    tg.eyeL = tg.eyeR = EYES.wide;
    tg.look = [6, -16];
    setMouth(tg, speaking, MOUTHS.o, 0.6);
    tg.body = { ty: -4, r: -2, sx: 0.99, sy: 1.03 };
    tg.cap = { tx: 4, ty: -6, r: 6 };
  } else {
    const q = (p - 0.55) / 0.45;
    tg.eyeL = tg.eyeR = q < 0.85 ? EYES.happy : EYES.open;
    setMouth(tg, speaking, MOUTHS.grin, swell(q, 0.1, 0.3));
    const bounce = hopAt(q, 0.35);
    hop(tg, 14, bounce);
    tg.cap = { tx: 0, ty: -16 * bounce, r: 0 };
  }
}

/** Layer a moment over the base pose. */
export function applyMoment(tg: Targets, kind: MomentKind, p: number, speaking: boolean) {
  const sw = swell(p);
  if (kind === "hello" || kind === "bye") greet(tg, p, speaking);
  else if (kind === "nav") travel(tg, p, speaking);
  else if (kind === "question" || kind === "happy" || kind === "apology") toneMoment(tg, kind, p);
  else if (kind === "gotit") {
    tg.eyeL = tg.eyeR = EYES.happy;
    setMouth(tg, speaking, MOUTHS.grin);
    const up = hopAt(p, 0.3);
    hop(tg, 22, up);
    tg.cap = { tx: 0, ty: -30 * up, r: 0 };
  } else if (kind === "sorry") {
    tg.eyeL = tg.eyeR = blend(EYES.open, EYES.sad, sw);
    setMouth(tg, speaking, MOUTHS.frown, sw);
    tg.body = { ty: 0, r: 3 * sw, sx: 1 + 0.03 * sw, sy: 1 - 0.04 * sw };
    tg.cap = { tx: 0, ty: 24 * sw, r: 6 * sw };
  } else if (kind === "curious") {
    tg.eyeL = EYES.wide;
    tg.look = [12, -2];
    setMouth(tg, speaking, MOUTHS.o, sw);
    tg.body = { ...tg.body, r: 5 * sw };
  } else {
    // noticed: the visitor's pointer reached him
    tg.eyeL = tg.eyeR = p < 0.25 ? EYES.wide : EYES.happy;
    setMouth(tg, speaking, MOUTHS.grin, sw);
    hop(tg, 12, hopAt(p, 0.35));
  }
}
