import type { KeyboardEvent, ReactNode } from "react";
import { cn } from "../lib/cn";

export type Column<T> = {
  key: string;
  header: string;
  cell: (row: T) => ReactNode;
  align?: "left" | "right";
  /** A Tailwind width class for the column, e.g. "w-32" */
  width?: string;
  /** Hide on tablets (810 to 1199 px), when the table is tight */
  desktopOnly?: boolean;
  /**
   * Below 810 px each row becomes a line: `primary` leads, `secondary` sits under it, `aside` on
   * the right; `hidden` columns drop out. Columns without a role are hidden on phones.
   */
  phone?: "primary" | "secondary" | "aside" | "hidden";
};

/**
 * A table in a white box with a 1 px line and 20 px corners, as on the site: 13 px medium headers,
 * 14 px cells, a line between rows, no stripes and no vertical rules. Numbers right-aligned in
 * tabular figures. On phones the rows become a list, so nothing scrolls sideways.
 */
export function Table<T>({
  rows,
  columns,
  rowKey,
  caption,
  onRowClick,
  rowLabel,
  bare = false,
  empty,
  className,
}: {
  rows: readonly T[];
  columns: readonly Column<T>[];
  rowKey: (row: T) => string;
  /** What the table holds, for screen readers (visually hidden) */
  caption: string;
  onRowClick?: (row: T) => void;
  /** The accessible name of a clickable row, e.g. "Open the call at 10:42 am" */
  rowLabel?: (row: T) => string;
  /** Inside a card: no box of its own */
  bare?: boolean;
  /** Shown when there are no rows (an EmptyState) */
  empty?: ReactNode;
  className?: string;
}) {
  const box = bare ? "" : "rounded-tile bg-surface inset-ring inset-ring-line overflow-hidden";
  if (!rows.length && empty) return <div className={cn(box, className)}>{empty}</div>;

  const keyOpen = (row: T) => (e: KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onRowClick?.(row);
    }
  };
  const by = (role: Column<T>["phone"]) => columns.filter((c) => c.phone === role);

  return (
    <div className={cn(box, className)}>
      {/* Tablets and up: a real table */}
      <table className="hidden w-full border-collapse text-left tablet:table">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>
            {columns.map((c) => (
              <th
                key={c.key}
                scope="col"
                className={cn(
                  "border-b border-line px-4 py-3 t-note font-medium whitespace-nowrap text-ink-soft first:pl-5 last:pr-5 desktop:first:pl-6 desktop:last:pr-6",
                  c.align === "right" && "text-right",
                  c.desktopOnly && "hidden desktop:table-cell",
                  c.width,
                )}
              >
                {c.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={rowKey(row)}
              onClick={onRowClick ? () => onRowClick(row) : undefined}
              onKeyDown={onRowClick ? keyOpen(row) : undefined}
              tabIndex={onRowClick ? 0 : undefined}
              aria-label={onRowClick && rowLabel ? rowLabel(row) : undefined}
              className={cn(
                "border-b border-line last:border-b-0",
                onRowClick && "cursor-pointer transition-colors duration-150 hover:bg-canvas focus-visible:bg-canvas focus-visible:outline-offset-[-2px]",
              )}
            >
              {columns.map((c, i) => (
                <td
                  key={c.key}
                  className={cn(
                    "px-4 py-3.5 align-middle t-ui first:pl-5 last:pr-5 desktop:first:pl-6 desktop:last:pr-6",
                    i === 0 ? "text-ink" : "text-ink-soft",
                    c.align === "right" && "text-right whitespace-nowrap tabular-nums",
                    c.desktopOnly && "hidden desktop:table-cell",
                  )}
                >
                  {c.cell(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      {/* Phones: each row is a line */}
      <ul className="tablet:hidden" aria-label={caption}>
        {rows.map((row) => {
          const inner = (
            <>
              <span className="flex min-w-0 flex-1 flex-col gap-1">
                {by("primary").map((c) => (
                  <span key={c.key} className="t-label text-ink">
                    {c.cell(row)}
                  </span>
                ))}
                {by("secondary").map((c) => (
                  <span key={c.key} className="t-note text-ink-soft">
                    {c.cell(row)}
                  </span>
                ))}
              </span>
              {by("aside").length > 0 && (
                <span className="flex shrink-0 flex-col items-end gap-1 t-note text-ink-soft tabular-nums">
                  {by("aside").map((c) => (
                    <span key={c.key}>{c.cell(row)}</span>
                  ))}
                </span>
              )}
            </>
          );
          return (
            <li key={rowKey(row)} className="border-b border-line last:border-b-0">
              {onRowClick ? (
                <div
                  role="button"
                  tabIndex={0}
                  aria-label={rowLabel?.(row)}
                  onClick={() => onRowClick(row)}
                  onKeyDown={keyOpen(row)}
                  className="flex min-h-14 w-full items-start gap-3 px-4 py-3.5 text-left transition-colors duration-150 active:bg-canvas"
                >
                  {inner}
                </div>
              ) : (
                <div className="flex min-h-14 items-start gap-3 px-4 py-3.5">{inner}</div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
