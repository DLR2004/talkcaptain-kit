import type { ReactNode } from "react";
import { cn } from "../lib/cn";

const SIDES = {
  top: "bottom-full left-1/2 mb-2 -translate-x-1/2",
  bottom: "top-full left-1/2 mt-2 -translate-x-1/2",
  right: "left-full top-1/2 ml-3 -translate-y-1/2",
} as const;

/**
 * A short ink label that appears on hover and keyboard focus. It repeats the trigger's own
 * accessible name (an icon button's `aria-label`), so it's hidden from screen readers. One to
 * four words; never put anything a person needs only in a tooltip.
 */
export function Tooltip({
  label,
  side = "top",
  children,
  className,
}: {
  label: string;
  side?: keyof typeof SIDES;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span className={cn("group/tip relative inline-flex", className)}>
      {children}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute z-40 rounded-[10px] bg-ink px-2.5 py-1.5 text-[12px] leading-none font-medium whitespace-nowrap text-white opacity-0 shadow-bubble transition-opacity duration-150",
          "group-hover/tip:opacity-100 group-has-[:focus-visible]/tip:opacity-100",
          SIDES[side],
        )}
      >
        {label}
      </span>
    </span>
  );
}
