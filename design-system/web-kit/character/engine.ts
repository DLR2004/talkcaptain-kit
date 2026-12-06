// TalkCaptain web kit: generated from the website (site/components/ui/character/engine.ts at b709f85) by brand/system/source/webkit.mjs.
// Don't edit this copy. Ask for changes (brand/system/ANIMATIONS.md), then copy the kit again.
import { applyMoment, ease, MOMENT_SECONDS, type MomentKind, swell, type Targets } from "./moments";
import {
  approach,
  blend,
  type EyeShape,
  EYES,
  eyePath,
  type MouthShape,
  MOUTHS,
  mouthPath,
  type Viseme,
} from "./rig";

/*
 * The expression engine: given what's happening (the drive) and where the visitor's pointer is,
 * move the face, body and cap a little closer to the right pose each frame. Pure and
 * frame-rate independent, so it's unit-tested and runs the same at 30 or 120 fps.
 *
 *   speaking   the voice sets the mouth; stressed syllables nod, loud ones squint, and in the
 *              pauses he tilts his head and looks at the visitor
 *   listening  nods along with the visitor's voice, eyes a little wider, the odd "mm-hm"
 *   thinking   eyes dart up left and right, the cap tilts, "hmm"
 *   idle       he sways like he's on deck and now and then looks around, fixes his cap, hops
 */
export type { MomentKind } from "./moments";
type Mode = "idle" | "listening" | "thinking" | "speaking";
export type Moment = { kind: MomentKind; at: number };

export type Drive = {
  mode: Mode;
  /** 0–1: how open the mouth is while speaking (from the voice level) */
  open: number;
  viseme: Viseme;
  /** 0–1: the visitor's voice level, for listening nods */
  heard: number;
  moment?: Moment;
};

/** Pointer direction from the character, each axis −1…1; null when there's no pointer to follow. */
export type Gaze = { x: number; y: number } | null;

export type Pose = {
  mouth: string;
  eyeL: string;
  eyeR: string;
  look: [number, number];
  body: Targets["body"];
  cap: Targets["cap"];
};

type Ambient = "look" | "cap" | "hop" | "content";
const AMBIENT_SECONDS: Record<Ambient, number> = { look: 1.8, cap: 1, hop: 0.7, content: 1.4 };

export type EngineState = {
  t: number;
  seed: number;
  mouth: MouthShape;
  eyeL: EyeShape;
  eyeR: EyeShape;
  look: [number, number];
  body: Targets["body"];
  cap: Targets["cap"];
  env: number;
  blinkAt: number;
  glance: [number, number];
  glanceAt: number;
  beatAt: number;
  side: 1 | -1;
  quiet: number;
  heardLevel: number;
  nodAt: number;
  dartAt: number;
  ambient: Ambient | null;
  ambientAt: number;
};

const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
const near = (cur: number, target: number, dt: number, halfLife: number) =>
  cur + (target - cur) * (1 - Math.pow(0.5, dt / halfLife));
const pulse = (since: number, length: number) =>
  since >= 0 && since < length ? Math.sin((since / length) * Math.PI) : 0;

function rnd(s: EngineState) {
  s.seed = (s.seed * 9301 + 49297) % 233280;
  return s.seed / 233280;
}

export function createEngine(seed = 7): EngineState {
  return {
    t: 0,
    seed,
    mouth: { ...MOUTHS.smile },
    eyeL: { ...EYES.open },
    eyeR: { ...EYES.open },
    look: [0, 0],
    body: { ty: 0, r: 0, sx: 1, sy: 1 },
    cap: { tx: 0, ty: 0, r: 0 },
    env: 0,
    blinkAt: 1.2 + (seed % 7) * 0.3,
    glance: [0, 0],
    glanceAt: 1,
    beatAt: -9,
    side: 1,
    quiet: 0,
    heardLevel: 0,
    nodAt: -9,
    dartAt: 0,
    ambient: null,
    ambientAt: 6 + (seed % 5),
  };
}

function base(s: EngineState, gaze: Gaze): Targets {
  return {
    mouth: MOUTHS.smile,
    eyeL: EYES.open,
    eyeR: EYES.open,
    look: gaze ? [gaze.x * 16, gaze.y * 12] : s.glance,
    body: { ty: 0, r: 0, sx: 1, sy: 1 },
    cap: { tx: 0, ty: 0, r: 0 },
    mouthHalfLife: 0.09,
  };
}

function speaking(s: EngineState, d: Drive, gaze: Gaze, dt: number, tg: Targets) {
  const open = clamp(d.open * 1.1);
  // a syllable that jumps above the running level gets a small nod, alternating sides
  if (d.open > s.env + 0.22 && s.t - s.beatAt > 0.28) {
    s.beatAt = s.t;
    s.side = s.side === 1 ? -1 : 1;
  }
  const beat = pulse(s.t - s.beatAt, 0.3);
  // a pause inside a turn: tilt the head and look at the visitor
  s.quiet = d.open < 0.08 ? s.quiet + dt : 0;
  const pause = clamp((s.quiet - 0.3) / 0.3);
  tg.mouth = blend(MOUTHS.m, MOUTHS[d.viseme], open);
  tg.mouthHalfLife = open > 0.2 ? 0.025 : 0.04;
  tg.eyeL = tg.eyeR = blend(EYES.open, EYES.squint, open > 0.85 ? 0.3 : 0);
  tg.body = {
    ty: -14 * s.env + 6 * beat,
    r: 1.4 * Math.sin((s.t * 2 * Math.PI) / 1.9) + 1.6 * beat * s.side + 2.5 * pause * s.side,
    sx: 1 - 0.012 * s.env,
    sy: 1 + 0.022 * s.env,
  };
  const glance = s.glance;
  tg.look = gaze
    ? [gaze.x * 16 * (0.5 + 0.5 * pause) + glance[0] * 0.5 * (1 - pause), gaze.y * 10]
    : glance;
}

function listening(s: EngineState, d: Drive, gaze: Gaze, dt: number, tg: Targets) {
  // nod when the visitor's voice rises
  if (d.heard > s.heardLevel + 0.2 && s.t - s.nodAt > 0.6) s.nodAt = s.t;
  s.heardLevel = near(s.heardLevel, d.heard, dt, 0.15);
  const nod = pulse(s.t - s.nodAt, 0.4);
  const mmHm = s.t % 3.6 > 3.25;
  tg.mouth = mmHm ? MOUTHS.m : blend(MOUTHS.smile, MOUTHS.flat, 0.35);
  tg.eyeL = tg.eyeR = blend(EYES.open, EYES.wide, 0.3);
  tg.body = {
    ty: 6 * nod + (mmHm ? 2 : 0),
    r: gaze ? clamp(gaze.x, -1, 1) * 4.5 : 4.2,
    sx: 1,
    sy: 1,
  };
  if (!gaze) tg.look = [14, -6];
}

function thinking(s: EngineState, tg: Targets) {
  if (s.t >= s.dartAt) {
    s.side = s.side === 1 ? -1 : 1;
    s.dartAt = s.t + 0.7 + rnd(s) * 0.6;
  }
  tg.mouth = { ...MOUTHS.hmm, dx: MOUTHS.hmm.dx * s.side };
  tg.look = [16 * s.side, -16];
  tg.body = { ty: 0, r: 2.5 * s.side + 1.2 * Math.sin(s.t * 2.2), sx: 1, sy: 1 };
  tg.cap = { tx: -8, ty: 6, r: -9 };
}

/** Idle life: a slow deck sway, and every 7–13 s a small action of his own. */
function idle(s: EngineState, gaze: Gaze, tg: Targets) {
  const t = s.t;
  tg.body = {
    ty: -4 * (0.5 - 0.5 * Math.cos((t * 2 * Math.PI) / 2)),
    r: 2 * Math.sin((t * 2 * Math.PI) / 4) + (gaze ? gaze.x * 2.5 : 0),
    sx: 1,
    sy: 1,
  };
  if (!s.ambient && t >= s.ambientAt) {
    const kinds: Ambient[] = gaze ? ["cap", "hop", "content"] : ["look", "cap", "hop", "content"];
    s.ambient = kinds[Math.floor(rnd(s) * kinds.length)] ?? "content";
    s.ambientAt = t;
  }
  if (!s.ambient) return;
  const p = (t - s.ambientAt) / AMBIENT_SECONDS[s.ambient];
  if (p >= 1) {
    s.ambient = null;
    s.ambientAt = t + 7 + rnd(s) * 6;
    return;
  }
  const sw = swell(p, 0.2, 0.3);
  if (s.ambient === "look") tg.look = [-18 + 36 * ease(p), -4];
  else if (s.ambient === "cap") {
    tg.cap = { tx: 0, ty: -14 * sw, r: 8 * Math.sin(p * Math.PI * 2) * sw };
    tg.look = [0, -14 * sw];
  } else if (s.ambient === "hop") {
    const up = pulse(p, 0.6);
    tg.body = { ...tg.body, ty: tg.body.ty - 12 * up, sy: 1 + 0.03 * up, sx: 1 - 0.02 * up };
  } else {
    tg.eyeL = tg.eyeR = blend(EYES.open, EYES.happy, sw);
    tg.mouth = blend(MOUTHS.smile, MOUTHS.grin, sw * 0.6);
  }
}

function blinkAmount(s: EngineState, happy: boolean) {
  const since = s.t - s.blinkAt;
  if (since < 0 || happy) return 0;
  if (since > 0.16) {
    // now and then a double blink
    s.blinkAt = s.t + (rnd(s) < 0.2 ? 0.12 : 2.6 + rnd(s) * 2);
    return 0;
  }
  return since < 0.05 ? since / 0.05 : clamp(1 - (since - 0.05) / 0.11);
}

/** The moment playing at time t, with its 0–1 progress, if any. */
function activeMoment(m: Moment | undefined, t: number) {
  if (!m) return null;
  const p = (t - m.at) / MOMENT_SECONDS[m.kind];
  return p >= 0 && p < 1 ? { kind: m.kind, p } : null;
}

/**
 * Advance the engine by dt seconds (to time `at`, in the same clock as the moments, when given)
 * and return it. Mutates and returns `s`.
 */
export function step(s: EngineState, d: Drive, gaze: Gaze, dt: number, at?: number): EngineState {
  s.t = at ?? s.t + dt;
  if (s.t >= s.glanceAt) {
    s.glance = [(rnd(s) - 0.5) * 20, (rnd(s) - 0.5) * 10];
    s.glanceAt = s.t + 1.2 + rnd(s) * 2.2;
  }
  const talking = d.mode === "speaking";
  s.env = near(s.env, talking ? d.open : 0, dt, d.open > s.env ? 0.03 : 0.12);
  const tg = base(s, gaze);
  if (talking) speaking(s, d, gaze, dt, tg);
  else if (d.mode === "listening") listening(s, d, gaze, dt, tg);
  else if (d.mode === "thinking") thinking(s, tg);
  else idle(s, gaze, tg);
  if (d.mode !== "idle") s.ambient = null;
  const m = activeMoment(d.moment, s.t);
  if (m) applyMoment(tg, m.kind, m.p, talking);
  const happy = tg.eyeL === EYES.happy && tg.eyeR === EYES.happy;
  const bk = blinkAmount(s, happy);
  const eyeHalfLife = bk > 0 ? 0.012 : 0.05;
  s.mouth = approach(s.mouth, tg.mouth, dt, tg.mouthHalfLife);
  s.eyeL = approach(s.eyeL, blend(tg.eyeL, EYES.closed, bk), dt, eyeHalfLife);
  s.eyeR = approach(s.eyeR, blend(tg.eyeR, EYES.closed, bk), dt, eyeHalfLife);
  s.look = [near(s.look[0], tg.look[0], dt, 0.1), near(s.look[1], tg.look[1], dt, 0.1)];
  s.body = {
    ty: near(s.body.ty, tg.body.ty, dt, 0.05),
    r: near(s.body.r, tg.body.r, dt, 0.12),
    sx: near(s.body.sx, tg.body.sx, dt, 0.05),
    sy: near(s.body.sy, tg.body.sy, dt, 0.05),
  };
  s.cap = {
    tx: near(s.cap.tx, tg.cap.tx, dt, 0.07),
    ty: near(s.cap.ty, tg.cap.ty, dt, 0.05),
    r: near(s.cap.r, tg.cap.r, dt, 0.07),
  };
  return s;
}

export function pose(s: EngineState): Pose {
  return {
    mouth: mouthPath(s.mouth),
    eyeL: eyePath(s.eyeL, -1),
    eyeR: eyePath(s.eyeR, 1),
    look: s.look,
    body: s.body,
    cap: s.cap,
  };
}
