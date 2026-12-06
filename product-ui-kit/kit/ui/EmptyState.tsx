import type { ReactNode } from "react";
import { cn } from "../lib/cn";

/**
 * What would be here, why it's empty, and the one thing that fills it: "No calls yet. Make a test
 * call to hear your agent." The Captain shows the moment, as a still expression from
 * design-system/captain/expressions (copied into the app's public folder):
 *   smile (nothing yet), thinking (loading), sorry (an error), got-it (all done), sleepy (paused).
 * He's decorative here (the words carry it) and never smaller than 40 px.
 */
export function EmptyState({
  captainSrc,
  title,
  line,
  action,
  compact = false,
  className,
}: {
  /** URL of a Captain expression, e.g. "/brand/captain/captain-smile.svg" */
  captainSrc?: string;
  title: string;
  line?: ReactNode;
  action?: ReactNode;
  compact?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col items-center text-center", compact ? "gap-3 px-5 py-8" : "gap-4 px-6 py-12 tablet:py-14", className)}>
      {captainSrc && (
        <img src={captainSrc} alt="" aria-hidden="true" className={compact ? "h-auto w-16" : "h-auto w-24"} />
      )}
      <div className="flex max-w-[360px] flex-col gap-1.5">
        <p className="t-card text-ink">{title}</p>
        {line && <p className="t-ui text-ink-soft">{line}</p>}
      </div>
      {action && <div className="mt-1 flex flex-wrap justify-center gap-3">{action}</div>}
    </div>
  );
}
