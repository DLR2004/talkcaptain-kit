import type { ReactNode } from "react";
import { cn } from "../lib/cn";

const TONES = {
  /** Surface muted, ink soft: labels such as Sample, Example call, a count */
  neutral: "bg-surface-muted text-ink-soft",
  /** White with a 1 px line: a label on a muted surface */
  outline: "bg-surface text-ink-soft inset-ring inset-ring-line",
  /** Coral soft with ink text: the one thing that's new or highlighted */
  accent: "bg-accent-soft text-ink",
  /** Ink: Demo mode, and labels on a busy surface */
  ink: "bg-ink text-white",
} as const;

export type BadgeTone = keyof typeof TONES;

/**
 * A small pill label: 12 px medium. Status always carries words; add `status` for a dot in the
 * status colour (live and done green, error red), so colour is never the only signal.
 */
export function Badge({
  tone = "neutral",
  status,
  icon,
  className,
  children,
}: {
  tone?: BadgeTone;
  status?: StatusKind;
  icon?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex h-6 shrink-0 items-center gap-1.5 rounded-pill px-2.5 text-[12px] leading-none font-medium whitespace-nowrap",
        TONES[tone],
        className,
      )}
    >
      {status && <Dot kind={status} />}
      {icon}
      {children}
    </span>
  );
}

export type StatusKind = "live" | "done" | "error" | "connecting" | "idle";

const DOT: Record<StatusKind, string> = {
  live: "bg-success animate-pulse-dot",
  done: "bg-success",
  error: "bg-danger",
  connecting: "bg-ink-faint animate-pulse-dot",
  idle: "bg-line-strong",
};

function Dot({ kind, size = "size-1.5" }: { kind: StatusKind; size?: string }) {
  return <span aria-hidden="true" className={cn("shrink-0 rounded-full", size, DOT[kind])} />;
}

/**
 * An 8 px dot and the status in words: "Live · 0:42", "Connecting…", "Call ended". Live and
 * connecting pulse; the pulse stops under reduced motion and the words stay.
 */
export function StatusDot({
  kind,
  children,
  className,
  live,
}: {
  kind: StatusKind;
  children: ReactNode;
  className?: string;
  /** Announce changes to screen readers (a call's status) */
  live?: boolean;
}) {
  return (
    <span
      className={cn("inline-flex items-center gap-2 t-ui text-ink-soft tabular-nums", className)}
      aria-live={live ? "polite" : undefined}
    >
      <Dot kind={kind} size="size-2" />
      {children}
    </span>
  );
}
