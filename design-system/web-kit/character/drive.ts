// TalkCaptain web kit (brand/system/source/webkit/drive.ts, copied by webkit.mjs).
// Don't edit this copy. Ask for changes (brand/system/ANIMATIONS.md), then copy the kit again.
import type { Drive, Moment, MomentKind } from "./engine";
import { bandRatios, type Bands, createLipSync, rmsDb } from "./lipsync";
import type { Viseme } from "./rig";

/*
 * Driving the live character from your app. <Character drive={…}> calls the drive every frame
 * and reads what the character should be doing:
 *   stateDrive()  a fixed state: idle, thinking (waiting, loading), listening
 *   liveDrive()   a live voice call: the agent's own voice moves the mouth (lip-sync), the
 *                 user's voice makes the character listen and nod
 *   momentNow()   a short reaction to layer on top: hello, gotit, sorry, curious…
 * meterVoice() measures a MediaStream for liveDrive(). Local analysis only: nothing is recorded
 * or sent anywhere.
 */
type Mode = Drive["mode"];

/** A reaction starting now, e.g. stateDrive("idle", momentNow("gotit")) after a save. */
export const momentNow = (kind: MomentKind): Moment => ({ kind, at: performance.now() / 1000 });

/** A fixed state, with an optional moment. */
export const stateDrive = (mode: Mode, moment?: Moment): Drive => ({
  mode,
  open: 0,
  viseme: "m",
  heard: mode === "listening" ? 0.4 : 0,
  moment,
});

export type VoiceMeter = {
  /** Loudness (dBFS) and where the energy sits: what the lip-sync reads */
  read(): { db: number; bands: Bands };
  /** 0–1 loudness: how much a listener nods */
  level(): number;
  /** Stop measuring (when the call ends) */
  stop(): void;
};

/**
 * Measure a voice. Pass the stream the agent's audio plays from (a WebRTC call's remote stream)
 * or, with `remote: false`, the user's microphone stream. Create the AudioContext (and call
 * `ctx.resume()`) inside the click that starts the call: browsers only start audio on a gesture.
 */
export function meterVoice(
  stream: MediaStream,
  ctx: AudioContext,
  { remote = true, fftSize = remote ? 1024 : 512 }: { remote?: boolean; fftSize?: number } = {},
): VoiceMeter {
  const source = ctx.createMediaStreamSource(stream);
  const analyser = ctx.createAnalyser();
  analyser.fftSize = fftSize;
  analyser.smoothingTimeConstant = 0.3;
  source.connect(analyser);
  const time = new Float32Array(fftSize);
  const freq = new Float32Array(analyser.frequencyBinCount);
  // Chrome only feeds a remote WebRTC stream to Web Audio while a media element plays it
  let sink: HTMLAudioElement | null = null;
  if (remote) {
    sink = new Audio();
    sink.muted = true;
    sink.srcObject = stream;
    void sink.play().catch(() => {});
  }
  return {
    read() {
      analyser.getFloatTimeDomainData(time);
      analyser.getFloatFrequencyData(freq);
      return { db: rmsDb(time), bands: bandRatios(freq, ctx.sampleRate, fftSize) };
    },
    level() {
      analyser.getFloatTimeDomainData(time);
      return Math.min(1, Math.max(0, (rmsDb(time) + 55) / 30));
    },
    stop() {
      source.disconnect();
      if (sink) sink.srcObject = null;
    },
  };
}

const SYLLABLES: readonly Viseme[] = ["ah", "ee", "m", "oh", "ah", "f", "ee", "ah", "m", "oo"];

/**
 * A stand-in talking rhythm, for when you know the agent is speaking but can't reach its audio
 * (a recording, speech you don't control). Pass the time in seconds.
 */
export function talkingMouth(seconds: number): { open: number; viseme: Viseme } {
  const s = seconds;
  return {
    open: 0.3 + 0.35 * Math.abs(Math.sin(s * 9.5)) * (0.6 + 0.4 * Math.sin(s * 2.3)),
    viseme: SYLLABLES[Math.floor(s * 6.5) % SYLLABLES.length] ?? "ah",
  };
}

/** What your app knows about the call, read every frame. All optional. */
export type CallState = {
  /** Connecting, or the user has finished and the agent hasn't answered yet */
  thinking?: boolean;
  /** The agent is speaking (from your call events). Used when there's no audio to measure. */
  speaking?: boolean;
  /** The user is speaking (e.g. a live transcript just arrived), even before the mic is loud */
  listening?: boolean;
  /** The latest reaction: momentNow("hello") on connect, "gotit" after a tool call… */
  moment?: Moment;
};

/**
 * A drive for a character in a live voice call: the website's own rules. The agent's measured
 * voice moves the mouth (or the stand-in rhythm while `speaking`, without audio); the user's
 * voice makes the character listen; otherwise it thinks or idles. Several characters can share
 * one drive: the audio is measured once per frame.
 */
export function liveDrive(opts: {
  agent?: () => VoiceMeter | null;
  user?: () => VoiceMeter | null;
  state: () => CallState;
}): () => Drive {
  const lip = createLipSync();
  let last = -1;
  let cached: Drive = stateDrive("idle");
  return () => {
    const now = performance.now();
    if (now - last < 8) return cached;
    const dt = last < 0 ? 1 / 60 : Math.min(0.1, (now - last) / 1000);
    last = now;
    const s = opts.state();
    const agent = opts.agent?.() ?? null;
    const heard = opts.user?.()?.level() ?? 0;
    const voice = agent?.read();
    const mouth = voice
      ? lip(voice.db, voice.bands, dt)
      : s.speaking
        ? talkingMouth(now / 1000)
        : { open: 0, viseme: "m" as const };
    const voiced = voice ? mouth.open > 0.1 : Boolean(s.speaking);
    if (s.speaking || voiced) cached = { mode: "speaking", ...mouth, heard, moment: s.moment };
    else if (s.listening || heard > 0.3)
      cached = { ...stateDrive("listening", s.moment), heard: Math.max(heard, 0.3) };
    else cached = stateDrive(s.thinking ? "thinking" : "idle", s.moment);
    return cached;
  };
}
