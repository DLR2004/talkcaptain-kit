// TalkCaptain web kit: generated from the website (site/components/ui/character/lipsync.ts at b709f85) by brand/system/source/webkit.mjs.
// Don't edit this copy. Ask for changes (brand/system/ANIMATIONS.md), then copy the kit again.
import type { Viseme } from "./rig";

/*
 * Live lip-sync: one analyser frame of the agent's voice → how open the mouth is and which shape
 * it makes. Loudness opens the mouth; where the energy sits in the spectrum picks the shape:
 * rounded vowels keep it low, open vowels peak around 300–900 Hz, spread vowels push it to
 * 900–2200 Hz, and s/sh/f live above 2.2 kHz. The same rules as the brand lab's offline analysis
 * (brand/lab/r21/analyze.py), but every threshold adapts to this voice and line as it talks.
 */
export type Bands = readonly [mid: number, hmid: number, high: number];

const RANGES = [
  [250, 900],
  [900, 2200],
  [2200, 8000],
] as const;

/** Share of 250–8000 Hz energy in each band, from AnalyserNode.getFloatFrequencyData (dB). */
export function bandRatios(freqDb: Float32Array, sampleRate: number, fftSize: number): Bands {
  const hz = sampleRate / fftSize;
  const [mid, hmid, high] = RANGES.map(([lo, hi]) => {
    let sum = 0;
    for (let i = Math.ceil(lo / hz); i < Math.min(freqDb.length, Math.floor(hi / hz)); i++) {
      const db = freqDb[i] ?? -Infinity;
      if (db > -140) sum += Math.pow(10, db / 10);
    }
    return sum;
  }) as [number, number, number];
  const total = mid + hmid + high || 1;
  return [mid / total, hmid / total, high / total];
}

/** Loudness of one frame of samples (getFloatTimeDomainData), in dBFS. */
export function rmsDb(samples: Float32Array): number {
  let sum = 0;
  for (const v of samples) sum += v * v;
  return 20 * Math.log10(Math.sqrt(sum / Math.max(1, samples.length)) + 1e-9);
}

/** Percentile of a list (0–1), by sorting a copy; the lists here stay a few hundred long. */
export function percentile(values: readonly number[], q: number): number {
  if (!values.length) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  return sorted[Math.min(sorted.length - 1, Math.max(0, Math.round(q * (sorted.length - 1))))] ?? 0;
}

const KEEP = 360; // about 6 s of speech at 60 fps
const SPEECH_DB = -50; // quieter frames are pauses, not speech
const MIN_HOLD_S = 0.06; // hold a shape at least 60 ms so the mouth doesn't flicker

type Thresholds = {
  floor: number;
  top: number;
  mid: number;
  hmLo: number;
  hmHi: number;
  high: number;
};
// Starting points until the voice has spoken for a moment (narrowband call audio, from the lab)
const DEFAULTS: Thresholds = { floor: -46, top: -20, mid: 0.97, hmLo: 0.01, hmHi: 0.1, high: 0.4 };

/** A lip-sync tracker for one voice. Feed it every frame; it returns the mouth to draw. */
export function createLipSync() {
  const dbs: number[] = [];
  const bands: Bands[] = [];
  let th = DEFAULTS;
  let frames = 0;
  let shape: Viseme = "m";
  let held = 0;

  const refresh = () => {
    if (dbs.length < 30) return;
    const top = percentile(dbs, 0.9);
    th = {
      floor: Math.min(percentile(dbs, 0.1), top - 12),
      top,
      mid: percentile(
        bands.map((b) => b[0]),
        0.8,
      ),
      hmLo: percentile(
        bands.map((b) => b[1]),
        0.3,
      ),
      hmHi: percentile(
        bands.map((b) => b[1]),
        0.75,
      ),
      high: percentile(
        bands.map((b) => b[2]),
        0.88,
      ),
    };
  };

  const pick = (b: Bands, open: number): Viseme => {
    if (open < 0.12) return "m";
    if (b[2] >= th.high) return open < 0.5 ? "f" : "ee";
    if (b[1] >= th.hmHi) return "ee";
    if (b[0] >= th.mid && b[1] <= th.hmLo) return open > 0.55 ? "oh" : "oo";
    return "ah";
  };

  return function next(db: number, b: Bands, dt: number): { open: number; viseme: Viseme } {
    if (db > SPEECH_DB) {
      dbs.push(db);
      bands.push(b);
      if (dbs.length > KEEP) {
        dbs.shift();
        bands.shift();
      }
      if (++frames % 20 === 0) refresh();
    }
    const open = Math.pow(Math.min(1, Math.max(0, (db - th.floor) / (th.top - th.floor))), 0.8);
    const want = pick(b, open);
    held += dt;
    if (want !== shape && held >= MIN_HOLD_S) {
      shape = want;
      held = 0;
    }
    return { open, viseme: shape };
  };
}
