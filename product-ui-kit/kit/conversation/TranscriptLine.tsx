import { formatTime } from "../lib/format";
import { cn } from "../lib/cn";

export type Speaker = "agent" | "caller";
export type TranscriptLineData = { speaker: Speaker; text: string; /** seconds from the start */ t: number };

/**
 * One turn of a transcript: who spoke (the agent in coral, the caller in ink soft, 12 px
 * uppercase), when, and what they said in 15 px. As a button it jumps the recording there; the
 * line being spoken sits on coral at 7%, and lines not yet spoken fade to 50%.
 */
export function TranscriptLine({
  speaker,
  name,
  text,
  t,
  active = false,
  upcoming = false,
  onSelect,
}: TranscriptLineData & {
  /** The speaker's label: the agent's name, or "Caller" */
  name: string;
  active?: boolean;
  upcoming?: boolean;
  /** Jump the recording to this line */
  onSelect?: () => void;
}) {
  const agent = speaker === "agent";
  const body = (
    <>
      <span className="flex w-[72px] shrink-0 flex-col gap-0.5 pt-[3px]">
        <span className={cn("text-[12px] leading-[1.3] font-medium tracking-[0.04em] uppercase", agent ? "text-accent" : "text-ink-soft")}>
          {name}
        </span>
        <span className="text-[12px] leading-[1.3] text-ink-soft tabular-nums">{formatTime(t)}</span>
      </span>
      <span className={cn("min-w-0 flex-1 text-[15px] leading-[1.5]", active ? "text-ink" : "text-ink-soft")}>{text}</span>
    </>
  );
  const cls = cn(
    "flex min-h-11 w-full gap-3 rounded-[14px] p-2.5 text-left transition-[background-color,opacity] duration-250",
    active ? "bg-accent/7" : onSelect && "hover:bg-surface-muted",
    upcoming && !active && "opacity-50",
  );
  return (
    <li>
      {onSelect ? (
        <button type="button" onClick={onSelect} aria-current={active ? "true" : undefined} className={cls}>
          {body}
        </button>
      ) : (
        <div className={cls} aria-current={active ? "true" : undefined}>
          {body}
        </div>
      )}
    </li>
  );
}
