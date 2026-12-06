"use client";
import { type ReactNode, useEffect, useRef } from "react";
import { Check } from "@phosphor-icons/react/dist/ssr";
import { usePlayback } from "../lib/playback";
import { formatTime } from "../lib/format";
import { cn } from "../lib/cn";
import { PlayButton, Waveform } from "./Player";
import { TranscriptLine, type TranscriptLineData } from "./TranscriptLine";

export type CallAction = { t: number; title: string; detail?: string };
export type CallSummary = {
  text: string;
  /** The details you asked the review step for: "Move-in", "Budget" … */
  details?: ReadonlyArray<{ label: string; value: string }>;
  outcome?: string;
};

/*
 * A call record: the recording with its waveform, what the agent did, the summary (only when a
 * review step ran), and the transcript, which follows the recording and jumps it when a line is
 * clicked. Every call keeps a recording and a transcript. A summary is written only for agents
 * with the review step, and never for calls under 15 seconds or voicemail: leave `summary` out
 * and say why in `noSummary`.
 */
export function CallDetail({
  id,
  title,
  context,
  badge,
  avatar,
  agentName,
  callerName = "Caller",
  duration,
  lines,
  actions = [],
  summary,
  noSummary,
  disclosure,
  src,
  transcriptHeight,
  className,
}: {
  /** Stable id: seeds the waveform */
  id: string;
  title: string;
  /** One line: who, which business, when */
  context: ReactNode;
  /** A Badge: "Example call" for a sample, never "Real AI call" unless it is one */
  badge?: ReactNode;
  /** 44 px: a Captain still, or the agent's character */
  avatar?: ReactNode;
  agentName: string;
  callerName?: string;
  duration: number;
  lines: readonly TranscriptLineData[];
  actions?: readonly CallAction[];
  summary?: CallSummary;
  /** Shown instead of the summary when there's none, e.g. "No summary: this call was voicemail." */
  noSummary?: ReactNode;
  /** The sample call's disclosure from facts.md, word for word, or nothing for a real call */
  disclosure?: string;
  /** The recording. Without it, playback runs on a clock: label the screen Demo mode */
  src?: string;
  /** Give the transcript its own scroll, e.g. "max-h-[420px]"; it keeps the spoken line in view */
  transcriptHeight?: string;
  className?: string;
}) {
  const play = usePlayback(duration, src);
  const { time, playing } = play;
  const started = time > 0;
  const active = lines.reduce((acc, l, i) => (l.t <= time && started ? i : acc), -1);
  const list = useRef<HTMLOListElement>(null);
  const label = `the call: ${title}`;

  useEffect(() => {
    const box = list.current;
    if (!box || !transcriptHeight || active < 0) return;
    const el = box.children[active] as HTMLElement | undefined;
    if (!el) return;
    box.scrollTo({ top: el.offsetTop - box.clientHeight / 2 + el.clientHeight / 2, behavior: "smooth" });
  }, [active, transcriptHeight]);

  return (
    <figure className={cn("flex min-w-0 flex-col overflow-hidden rounded-card bg-surface text-ink shadow-lift inset-ring inset-ring-line", className)}>
      <figcaption className="flex items-center gap-3.5 px-5 pt-5 tablet:px-6">
        {avatar && <span className="flex size-11 shrink-0 items-center justify-center">{avatar}</span>}
        <span className="min-w-0 flex-1">
          <span className="block t-card text-ink">{title}</span>
          <span className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="t-note text-ink-soft">{context}</span>
            {badge}
          </span>
        </span>
      </figcaption>

      <div className="flex items-center gap-3.5 px-5 py-4 tablet:px-6">
        <PlayButton playing={playing} onClick={play.toggle} label={label} />
        <Waveform
          seed={id}
          progress={play.progress}
          playing={playing}
          time={time}
          duration={duration}
          onSeek={play.seek}
          onToggle={play.toggle}
          label={label}
        />
        <span className="hidden w-[84px] shrink-0 text-right t-note text-ink-soft tabular-nums tablet:block">
          {formatTime(time)} / {formatTime(duration)}
        </span>
      </div>
      <p className="-mt-2 px-5 pb-3 text-right t-note text-ink-soft tabular-nums tablet:hidden">
        {formatTime(time)} / {formatTime(duration)}
      </p>

      {actions.length > 0 && (
        <ul aria-label="What the agent did" className="flex flex-wrap gap-2 px-5 pb-4 tablet:px-6">
          {actions.map((a) => (
            <li
              key={a.t + a.title}
              className={cn(
                "flex max-w-full items-start gap-2 rounded-xl border border-line bg-canvas px-[11px] py-[7px] text-[13px] leading-[1.35] transition-opacity duration-300",
                started && a.t > time && "opacity-45",
              )}
            >
              <Check size={14} className="mt-[2px] shrink-0 text-success" aria-hidden="true" />
              <span className="min-w-0">
                <span className="font-medium text-ink">{a.title}</span>
                {a.detail && <span className="text-ink-soft"> · {a.detail}</span>}
              </span>
            </li>
          ))}
        </ul>
      )}

      {summary ? (
        <section aria-label="Summary" className="mx-5 mb-5 rounded-tile bg-canvas p-5 tablet:mx-6">
          <div className="mb-2.5 flex flex-wrap items-center gap-2">
            <h3 className="t-label text-ink">Summary</h3>
            <span className="rounded-pill bg-surface px-2 py-[3px] text-[12px] font-medium text-ink-soft inset-ring inset-ring-line">
              Written by the review step
            </span>
          </div>
          <p className="t-ui text-ink">{summary.text}</p>
          {(summary.details?.length || summary.outcome) && (
            <dl className="mt-4 grid grid-cols-1 gap-x-6 gap-y-3 border-t border-line pt-4 tablet:grid-cols-2">
              {summary.outcome && (
                <div className="flex flex-col gap-0.5">
                  <dt className="t-note text-ink-soft">Outcome</dt>
                  <dd className="t-label text-ink">{summary.outcome}</dd>
                </div>
              )}
              {summary.details?.map((d) => (
                <div key={d.label} className="flex flex-col gap-0.5">
                  <dt className="t-note text-ink-soft">{d.label}</dt>
                  <dd className="t-label text-ink">{d.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </section>
      ) : (
        noSummary && <p className="mx-5 mb-5 rounded-tile bg-canvas px-5 py-4 t-note text-ink-soft tablet:mx-6">{noSummary}</p>
      )}

      <div className="border-t border-line">
        <div className="flex items-baseline justify-between gap-3 px-5 pt-4 tablet:px-6">
          <h3 className="t-label text-ink">Transcript</h3>
          <p className="hidden t-note text-ink-soft tablet:block">Select a line to play from there</p>
        </div>
        <ol
          ref={list}
          aria-label="Transcript"
          className={cn("relative flex flex-col gap-1 px-3 pt-2 pb-4 tablet:px-3.5", transcriptHeight && cn("overflow-y-auto", transcriptHeight))}
        >
          {lines.map((l, i) => (
            <TranscriptLine
              key={i}
              {...l}
              name={l.speaker === "agent" ? agentName : callerName}
              active={i === active}
              upcoming={active >= 0 && i > active}
              onSelect={() => play.playFrom(l.t)}
            />
          ))}
        </ol>
      </div>

      {disclosure && (
        <p className="border-t border-line px-5 pt-3 pb-4 text-[12px] leading-[1.45] text-ink-soft tablet:px-6">{disclosure}</p>
      )}
    </figure>
  );
}
