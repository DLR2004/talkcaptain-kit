"use client";
import { type CSSProperties, type KeyboardEvent, type MouseEvent, useMemo } from "react";
import { Pause, Play } from "@phosphor-icons/react/dist/ssr";
import { barHeights, formatTime } from "../lib/format";
import { cn } from "../lib/cn";

/** The round play button: ink, 48 px (44 px small). Its name says what plays. */
export function PlayButton({
  playing,
  onClick,
  label,
  size = "lg",
}: {
  playing: boolean;
  onClick: () => void;
  /** What plays, e.g. "the call at 10:42 am" */
  label: string;
  size?: "md" | "lg";
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`${playing ? "Pause" : "Play"} ${label}`}
      aria-pressed={playing}
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full bg-ink text-white transition-[background-color,scale] duration-250 ease-spring hover:bg-ink-hover active:duration-100 motion-safe:hover:scale-105 motion-safe:active:scale-95",
        size === "lg" ? "size-12" : "size-11",
      )}
    >
      {playing ? <Pause size={size === "lg" ? 18 : 16} weight="fill" aria-hidden="true" /> : <Play size={size === "lg" ? 18 : 16} weight="fill" className="translate-x-px" aria-hidden="true" />}
    </button>
  );
}

/**
 * The recording's waveform, which is also its seek bar: played bars coral, the rest line (or line
 * strong on a muted fill). A slider for keyboards and screen readers: arrows seek 5%, Home goes
 * to the start, Space plays, and it reads "0:12 of 1:28". The bars are decorative and stable per call.
 */
export function Waveform({
  seed,
  bars = 64,
  progress,
  playing,
  time,
  duration,
  onSeek,
  onToggle,
  label,
  muted = false,
  className,
}: {
  /** A stable key for the bar pattern, such as the call's id */
  seed: string;
  bars?: number;
  progress: number;
  playing: boolean;
  time: number;
  duration: number;
  onSeek: (fraction: number) => void;
  onToggle: () => void;
  label: string;
  /** On a surface-muted fill: unplayed bars in line strong */
  muted?: boolean;
  className?: string;
}) {
  const heights = useMemo(() => barHeights(seed, bars), [seed, bars]);
  const onClick = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    onSeek(Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)));
  };
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") onSeek(Math.min(1, progress + 0.05));
    else if (e.key === "ArrowLeft") onSeek(Math.max(0, progress - 0.05));
    else if (e.key === "Home") onSeek(0);
    else if (e.key === " " || e.key === "Enter") onToggle();
    else return;
    e.preventDefault();
  };
  return (
    <div
      role="slider"
      tabIndex={0}
      aria-label={`Seek ${label}`}
      aria-valuemin={0}
      aria-valuemax={Math.round(duration)}
      aria-valuenow={Math.round(time)}
      aria-valuetext={`${formatTime(time)} of ${formatTime(duration)}`}
      onClick={onClick}
      onKeyDown={onKeyDown}
      className={cn("flex h-11 min-w-0 flex-1 cursor-pointer items-center rounded-lg", className)}
    >
      {heights.map((h, i) => {
        const played = i / bars < progress;
        const head = playing && Math.abs(i / bars - progress) < 0.03;
        return (
          <span key={i} className="flex h-full min-w-0 flex-1 items-center justify-center">
            <span
              className={cn(
                "block h-(--h) w-[62%] min-w-px rounded-[2px] transition-[background-color,transform] duration-200",
                played ? "bg-accent" : muted ? "bg-line-strong" : "bg-line",
                head ? "scale-y-125" : "scale-y-100",
              )}
              style={{ "--h": `${Math.round(h * 100)}%` } as CSSProperties}
            />
          </span>
        );
      })}
    </div>
  );
}
