import type { ReactNode } from "react";
import { CaretRight, PhoneIncoming, PhoneOutgoing } from "@phosphor-icons/react/dist/ssr";
import { formatTime } from "../lib/format";
import { cn } from "../lib/cn";
import { Badge, type StatusKind } from "../ui/Badge";
import { IconChip } from "../ui/IconChip";

/**
 * One call in a list: the direction as an icon, the outcome as the title, who and what under it,
 * then the status in words, the length and the time. Opens the call record. Put rows in a <ul>
 * inside a Card with `padded={false}`; they draw their own dividers. The row lays itself out by
 * its own width (a container query), so it works in a full-width list and in a narrow card.
 */
export function CallRow({
  direction,
  title,
  meta,
  duration,
  time,
  status,
  href,
  onOpen,
  selected = false,
  extra,
}: {
  direction: "inbound" | "outbound";
  /** What happened, in plain words: "Viewing booked", "Handed to the practice" */
  title: string;
  /** Who and what: "Jack · Juniper Row Lettings · new lead" */
  meta: ReactNode;
  /** Seconds */
  duration: number;
  /** "10:42 am" */
  time: string;
  status: { label: string; kind: StatusKind };
  href?: string;
  onOpen?: () => void;
  selected?: boolean;
  /** A small note under the meta line, e.g. "No summary: voicemail" */
  extra?: ReactNode;
}) {
  const Icon = direction === "inbound" ? PhoneIncoming : PhoneOutgoing;
  const opens = Boolean(href || onOpen);
  const inner = (
    <>
      <IconChip size="sm" tone={selected ? "accent" : "muted"}>
        <Icon size={18} />
      </IconChip>
      <span className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="t-label text-ink">
          {title}
          <span className="sr-only">{direction === "inbound" ? ", inbound call" : ", outbound call"}</span>
        </span>
        <span className="t-note text-ink-soft">{meta}</span>
        {extra && <span className="t-note text-ink-soft">{extra}</span>}
        <span className="mt-1 @min-[640px]:hidden">
          <Badge status={status.kind}>{status.label}</Badge>
        </span>
      </span>
      <span className="hidden w-[148px] shrink-0 @min-[640px]:flex">
        <Badge status={status.kind}>{status.label}</Badge>
      </span>
      <span className="flex shrink-0 flex-col items-end gap-1 t-note text-ink-soft tabular-nums @min-[640px]:w-[128px] @min-[640px]:flex-row @min-[640px]:items-center @min-[640px]:justify-end @min-[640px]:gap-4">
        <span>{formatTime(duration)}</span>
        <span className="text-ink @min-[640px]:w-[64px] @min-[640px]:text-right">{time}</span>
      </span>
      {opens && <CaretRight size={16} className="hidden shrink-0 text-ink-soft @min-[640px]:block" aria-hidden="true" />}
    </>
  );
  const cls = cn(
    "flex w-full items-start gap-3.5 px-5 py-4 text-left @min-[640px]:items-center @min-[640px]:px-6",
    opens && "transition-colors duration-150 hover:bg-canvas",
    selected && "bg-accent/5",
  );
  return (
    <li className="@container border-b border-line last:border-b-0">
      {href ? (
        <a href={href} className={cls} aria-current={selected ? "true" : undefined}>
          {inner}
        </a>
      ) : onOpen ? (
        <button type="button" onClick={onOpen} className={cls} aria-current={selected ? "true" : undefined}>
          {inner}
        </button>
      ) : (
        <div className={cls}>{inner}</div>
      )}
    </li>
  );
}
