import type { ReactNode } from "react";
import { cn } from "../lib/cn";

/**
 * The top of a page: a coral eyebrow, the title (the page's h1), a badge such as Sample, one line
 * about the page, and its actions on the right (on phones, under the line). At most one coral
 * button among the actions.
 */
export function PageHeader({
  eyebrow,
  title,
  badge,
  line,
  actions,
  back,
  flush = false,
  titleAs: Title = "h1",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  badge?: ReactNode;
  line?: ReactNode;
  actions?: ReactNode;
  /** A breadcrumb or back link above the eyebrow */
  back?: ReactNode;
  /** No space below: when something else sets the rhythm */
  flush?: boolean;
  /** h1 by default: the page's title. h2 when it previews a header inside another page */
  titleAs?: "h1" | "h2";
  className?: string;
}) {
  return (
    <header className={cn("flex flex-col gap-4 tablet:flex-row tablet:items-end tablet:justify-between tablet:gap-8", !flush && "pb-6 tablet:pb-8", className)}>
      <div className="min-w-0">
        {back && <div className="mb-3">{back}</div>}
        {eyebrow && <p className="mb-2.5 t-eyebrow text-accent">{eyebrow}</p>}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <Title className="t-title text-ink">{title}</Title>
          {badge}
        </div>
        {line && <p className="mt-2 max-w-[640px] t-ui text-ink-soft">{line}</p>}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap items-center gap-3">{actions}</div>}
    </header>
  );
}
