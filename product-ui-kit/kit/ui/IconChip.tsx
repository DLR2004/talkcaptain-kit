import type { ReactNode } from "react";
import { cn } from "../lib/cn";

const TONES = {
  /** Surface muted with an ink icon: the default */
  muted: "bg-surface-muted text-ink",
  /** Coral soft with a coral icon: the one highlighted or active item, never every card */
  accent: "bg-accent-soft text-accent",
  /** White with a line: on a canvas tile or a muted row */
  surface: "bg-surface text-ink inset-ring inset-ring-line",
} as const;

const SIZES = { md: "size-11 rounded-xl", sm: "size-9 rounded-[10px]" } as const;

/**
 * A 44 px square with 12 px corners holding a 22 px Phosphor icon (regular weight), or 36 px with
 * an 18 px icon in dense rows. Decorative: the words beside it carry the meaning.
 */
export function IconChip({
  children,
  tone = "muted",
  size = "md",
  className,
}: {
  children: ReactNode;
  tone?: keyof typeof TONES;
  size?: keyof typeof SIZES;
  className?: string;
}) {
  return (
    <span aria-hidden="true" className={cn("flex shrink-0 items-center justify-center", SIZES[size], TONES[tone], className)}>
      {children}
    </span>
  );
}
