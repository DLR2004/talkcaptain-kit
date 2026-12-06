import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../lib/cn";

const TONES = {
  /** White, a 1 px line drawn inside, 24 px corners: the card used everywhere */
  surface: "rounded-card bg-surface inset-ring inset-ring-line",
  /** Canvas, no border, 20 px corners: a tile inside a white card */
  tile: "rounded-tile bg-canvas",
} as const;

type CardProps = Omit<HTMLAttributes<HTMLElement>, "title"> & {
  as?: "div" | "section" | "article" | "li" | "aside";
  tone?: keyof typeof TONES;
  /** The card's title, 17 px medium */
  title?: ReactNode;
  /** One line under the title */
  sub?: ReactNode;
  /** Beside the title: a badge, a small button */
  right?: ReactNode;
  /** false for a table or list that runs edge to edge under the header */
  padded?: boolean;
  /** The one raised thing in a view gets the soft shadow */
  raised?: boolean;
  /** Heading level for the title */
  level?: 2 | 3;
};

/** A white card. Title, line and a right-hand slot on top, then whatever it holds. */
export function Card({
  as: Tag = "section",
  tone = "surface",
  title,
  sub,
  right,
  padded = true,
  raised = false,
  level = 2,
  className,
  children,
  ...rest
}: CardProps) {
  const H = level === 2 ? "h2" : "h3";
  const head = (title || right) && (
    <div className={cn("flex items-start gap-3", padded ? "mb-5" : "px-5 pt-5 pb-4 tablet:px-6 tablet:pt-6")}>
      <div className="min-w-0 flex-1">
        {title && <H className="t-card text-ink">{title}</H>}
        {sub && <p className="mt-1 t-note text-ink-soft">{sub}</p>}
      </div>
      {right && <div className="flex shrink-0 items-center gap-2">{right}</div>}
    </div>
  );
  return (
    <Tag className={cn(TONES[tone], padded && "p-5 tablet:p-6", raised && "shadow-lift", "min-w-0", className)} {...rest}>
      {head}
      {children}
    </Tag>
  );
}
