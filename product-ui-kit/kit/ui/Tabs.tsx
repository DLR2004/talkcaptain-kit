"use client";
import { type KeyboardEvent, useId, useRef } from "react";
import { cn } from "../lib/cn";

export type TabOption = { value: string; label: string; count?: number };

/**
 * Pill tabs on a muted track: the selected tab is white with a line. Arrow keys, Home and End move
 * between tabs. Render the panel yourself with `tabPanelProps(id, value)` so it's labelled.
 */
export function Tabs({
  value,
  options,
  onChange,
  label,
  idBase,
  full,
  className,
}: {
  value: string;
  options: readonly TabOption[];
  onChange: (value: string) => void;
  /** What the tabs switch between, for screen readers */
  label: string;
  /** Pass the same base to tabPanelProps */
  idBase?: string;
  /** Stretch the tabs to the width (phones) */
  full?: boolean;
  className?: string;
}) {
  const auto = useId();
  const base = idBase ?? auto;
  const list = useRef<HTMLDivElement>(null);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const i = options.findIndex((o) => o.value === value);
    const to =
      e.key === "ArrowRight" ? (i + 1) % options.length
      : e.key === "ArrowLeft" ? (i - 1 + options.length) % options.length
      : e.key === "Home" ? 0
      : e.key === "End" ? options.length - 1
      : -1;
    if (to < 0) return;
    e.preventDefault();
    const next = options[to];
    if (!next) return;
    onChange(next.value);
    list.current?.querySelectorAll<HTMLButtonElement>("[role=tab]")[to]?.focus();
  };

  return (
    <div
      ref={list}
      role="tablist"
      aria-label={label}
      onKeyDown={onKeyDown}
      className={cn(
        "flex max-w-full gap-1 overflow-x-auto rounded-pill bg-surface-muted p-1 [scrollbar-width:none]",
        full ? "w-full" : "w-fit",
        className,
      )}
    >
      {options.map((o) => {
        const on = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            role="tab"
            id={`${base}-tab-${o.value}`}
            aria-selected={on}
            aria-controls={`${base}-panel-${o.value}`}
            tabIndex={on ? 0 : -1}
            onClick={() => onChange(o.value)}
            className={cn(
              "flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-pill px-4 t-label whitespace-nowrap transition-[background-color,color,box-shadow] duration-200 ease-spring",
              full && "flex-1",
              on ? "bg-surface text-ink inset-ring inset-ring-line" : "text-ink-soft hover:text-ink",
            )}
          >
            {o.label}
            {o.count !== undefined && (
              <span className={cn("rounded-pill px-1.5 text-[12px] tabular-nums", on ? "bg-surface-muted text-ink-soft" : "text-ink-soft")}>
                {o.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

/** Props for the panel a tab controls. */
export const tabPanelProps = (idBase: string, value: string) => ({
  role: "tabpanel" as const,
  id: `${idBase}-panel-${value}`,
  "aria-labelledby": `${idBase}-tab-${value}`,
  tabIndex: 0,
});
