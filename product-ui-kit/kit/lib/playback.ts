"use client";
import { useCallback, useEffect, useRef, useState } from "react";

export type Playback = {
  playing: boolean;
  /** Seconds from the start */
  time: number;
  duration: number;
  /** 0 to 1 */
  progress: number;
  toggle: () => void;
  /** Jump to a share of the call, 0 to 1 */
  seek: (fraction: number) => void;
  /** Jump to a second and play */
  playFrom: (seconds: number) => void;
};

/**
 * Playback for a recording. With `src`, it plays the audio file. Without one it runs a clock
 * instead, for a demo with a transcript but no audio: label that screen Demo mode.
 */
export function usePlayback(duration: number, src?: string, startAt = 0): Playback {
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(startAt);
  const audio = useRef<HTMLAudioElement | null>(null);
  const timeRef = useRef(startAt);

  useEffect(() => {
    if (!src) return;
    const el = new Audio(src);
    el.preload = "metadata";
    audio.current = el;
    const tick = () => {
      timeRef.current = el.currentTime;
      setTime(el.currentTime);
    };
    const end = () => setPlaying(false);
    el.addEventListener("timeupdate", tick);
    el.addEventListener("ended", end);
    return () => {
      el.pause();
      el.removeEventListener("timeupdate", tick);
      el.removeEventListener("ended", end);
      audio.current = null;
    };
  }, [src]);

  // The clock, when there's no audio
  useEffect(() => {
    if (src || !playing) return;
    let last = performance.now();
    let raf = 0;
    const step = (now: number) => {
      const t = Math.min(duration, timeRef.current + (now - last) / 1000);
      last = now;
      timeRef.current = t;
      setTime(t);
      if (t >= duration) setPlaying(false);
      else raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [playing, src, duration]);

  const jump = useCallback(
    (seconds: number) => {
      const t = Math.min(duration, Math.max(0, seconds));
      timeRef.current = t;
      setTime(t);
      if (audio.current) audio.current.currentTime = t;
    },
    [duration],
  );

  const playingRef = useRef(false);
  useEffect(() => {
    playingRef.current = playing;
  }, [playing]);

  const toggle = useCallback(() => {
    const nextPlaying = !playingRef.current;
    if (nextPlaying && timeRef.current >= duration) jump(0);
    if (audio.current) void (nextPlaying ? audio.current.play() : audio.current.pause());
    setPlaying(nextPlaying);
  }, [duration, jump]);

  const seek = useCallback((fraction: number) => jump(fraction * duration), [duration, jump]);

  const playFrom = useCallback(
    (seconds: number) => {
      jump(seconds);
      setPlaying(true);
      if (audio.current) void audio.current.play();
    },
    [jump],
  );

  return { playing, time, duration, progress: duration ? time / duration : 0, toggle, seek, playFrom };
}
