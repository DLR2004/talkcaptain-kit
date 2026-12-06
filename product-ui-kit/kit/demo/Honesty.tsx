import type { ReactNode } from "react";
import { ArrowCounterClockwise, Database } from "@phosphor-icons/react/dist/ssr";
import { cn } from "../lib/cn";

/*
 * The honest-demo labels. A screen with made-up data says so at the point of use:
 *   Sample      made-up data: a figure, a record, a call, a business
 *   Demo mode   a simulated action: a playback with no audio, a booking that books nothing
 *   Their data  a client's real data, with where it came from and when
 * A figure with no label claims to be real.
 */

/** "Sample", beside any made-up figure, record or list. */
export function SampleBadge({ className, children = "Sample" }: { className?: string; children?: ReactNode }) {
  return (
    <span
      title="Made-up data for this demo"
      className={cn(
        "inline-flex h-6 shrink-0 items-center rounded-pill bg-surface-muted px-2.5 text-[12px] leading-none font-medium whitespace-nowrap text-ink-soft",
        className,
      )}
    >
      {children}
    </span>
  );
}

/** "Demo mode", on a simulated action or inside its confirmation. */
export function DemoModeTag({ className, tone = "ink" }: { className?: string; tone?: "ink" | "light" }) {
  return (
    <span
      className={cn(
        "inline-flex h-6 shrink-0 items-center rounded-pill px-2.5 text-[12px] leading-none font-medium whitespace-nowrap",
        tone === "ink" ? "bg-ink text-white" : "bg-white/14 text-white",
        className,
      )}
    >
      Demo mode
    </span>
  );
}

/**
 * "Their data": real client data, named with its source and date, e.g.
 * <TheirData source="Their CRM" date="4 Dec 2026" />. Use it only with the client's permission.
 */
export function TheirData({ source, date, className }: { source: string; date: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex h-6 shrink-0 items-center gap-1.5 rounded-pill bg-surface px-2.5 text-[12px] leading-none font-medium whitespace-nowrap text-ink-soft inset-ring inset-ring-line",
        className,
      )}
    >
      <Database size={13} aria-hidden="true" />
      Their data · {source}, {date}
    </span>
  );
}

/**
 * The bar on top of every demo screen: what it is, in one line. Ink, the one dark band on the
 * screen, so nobody mistakes the demo for the product holding real calls.
 */
export function DemoModeBar({
  children,
  onReset,
  className,
}: {
  /** One line: "Sample workspace. Every call is between AI agents, about fictional businesses." */
  children: ReactNode;
  /** Clears whatever the demo changed. Our own people only; a client exploring alone gets the label. */
  onReset?: () => void;
  className?: string;
}) {
  return (
    <div
      role="note"
      aria-label="Demo mode"
      className={cn("flex min-h-10 items-center gap-3 bg-ink px-5 py-2 text-white tablet:px-8 desktop:px-10", className)}
    >
      <span className="inline-flex h-6 shrink-0 items-center rounded-pill bg-white/14 px-2.5 text-[12px] leading-none font-medium">
        Demo mode
      </span>
      <p className="min-w-0 flex-1 text-[13px] leading-[1.35] text-white/80">{children}</p>
      {onReset && (
        <button
          type="button"
          onClick={onReset}
          className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-pill px-3 text-[13px] font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-white"
        >
          <ArrowCounterClockwise size={14} aria-hidden="true" />
          Reset
        </button>
      )}
    </div>
  );
}
