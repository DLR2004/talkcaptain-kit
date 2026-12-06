import type { ReactNode } from "react";
import { cn } from "../lib/cn";

/**
 * One figure and what it counts. The label names the figure; the note names the period or the
 * comparison ("Since 8 am"). A made-up figure always carries a <SampleBadge /> in `badge`; a real
 * one carries <TheirData />. No currency, no percentages you can't source, no "24/7".
 * Two to a row on phones, four from 1200 px.
 */
export function StatCard({
  label,
  value,
  note,
  icon,
  badge,
  className,
}: {
  label: string;
  value: ReactNode;
  note?: ReactNode;
  /** An <IconChip size="sm">, shown from 810 px */
  icon?: ReactNode;
  badge?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex min-w-0 flex-col gap-3 rounded-card bg-surface p-4 inset-ring inset-ring-line tablet:gap-4 tablet:p-6", className)}>
      <div className="flex items-start justify-between gap-2">
        <p className="t-label text-ink-soft">{label}</p>
        {icon && <span className="hidden tablet:block">{icon}</span>}
      </div>
      <div className="mt-auto flex flex-col gap-1.5">
        <p className="t-figure text-ink">{value}</p>
        {(note || badge) && (
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5">
            {note && <p className="t-note text-ink-soft">{note}</p>}
            {badge}
          </div>
        )}
      </div>
    </div>
  );
}
