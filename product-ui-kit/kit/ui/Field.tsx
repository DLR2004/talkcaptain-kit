"use client";
import { type ComponentPropsWithoutRef, type ReactNode, useId, useState } from "react";
import { CaretDown, MagnifyingGlass } from "@phosphor-icons/react/dist/ssr";
import { cn } from "../lib/cn";

/*
 * Form controls, as on talkcaptain.com: a 14 px medium label 8 px above a 46 px control with 12 px
 * corners, canvas fill and a 1 px line drawn inside that turns ink on focus (the border is the
 * focus cue). Text is 16 px on phones, so they don't zoom in, and 15 px from tablets.
 * Errors say what happened and how to fix it, in 13 px danger under the control.
 */
const CONTROL =
  "h-11.5 w-full min-w-0 rounded-xl bg-canvas px-3.5 text-[16px] text-ink inset-ring inset-ring-line outline-none transition-shadow duration-200 placeholder:text-ink-faint focus:inset-ring-ink disabled:opacity-50 tablet:text-[15px]";

type FieldProps = { label: string; hint?: ReactNode; error?: ReactNode; optional?: boolean; className?: string };

function Field({
  id,
  label,
  hint,
  error,
  optional,
  className,
  children,
}: FieldProps & { id: string; children: ReactNode }) {
  return (
    <div className={cn("flex min-w-0 flex-col gap-2", className)}>
      <label htmlFor={id} className="t-label text-ink">
        {label}
        {optional && <span className="font-normal text-ink-soft"> (optional)</span>}
      </label>
      {children}
      {error ? (
        <p id={`${id}-msg`} className="t-note text-danger">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-msg`} className="t-note text-ink-soft">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

type InputProps = Omit<ComponentPropsWithoutRef<"input">, "className"> & FieldProps;

/** A labelled text input with an optional hint or error. */
export function Input({ label, hint, error, optional, className, id: given, ...rest }: InputProps) {
  const auto = useId();
  const id = given ?? auto;
  return (
    <Field id={id} label={label} hint={hint} error={error} optional={optional} className={className}>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error || hint ? `${id}-msg` : undefined}
        className={cn(CONTROL, error && "inset-ring-danger focus:inset-ring-danger")}
        {...rest}
      />
    </Field>
  );
}

type SelectProps = Omit<ComponentPropsWithoutRef<"select">, "className"> &
  FieldProps & { options: Array<{ value: string; label: string }> };

/** A labelled native select: the arrow hidden, a 16 px caret 14 px from the right. */
export function Select({ label, hint, error, optional, className, options, id: given, ...rest }: SelectProps) {
  const auto = useId();
  const id = given ?? auto;
  return (
    <Field id={id} label={label} hint={hint} error={error} optional={optional} className={className}>
      <div className="relative">
        <select
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={error || hint ? `${id}-msg` : undefined}
          className={cn(CONTROL, "appearance-none pr-10", error && "inset-ring-danger")}
          {...rest}
        >
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <CaretDown size={16} aria-hidden="true" className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-ink-soft" />
      </div>
    </Field>
  );
}

/** A pill search box for top bars and lists. The placeholder names what it searches. */
export function SearchInput({
  label,
  className,
  ...rest
}: Omit<ComponentPropsWithoutRef<"input">, "className" | "type"> & { label: string; className?: string }) {
  return (
    <div className={cn("relative min-w-0", className)}>
      <MagnifyingGlass size={18} aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-ink-soft" />
      <input
        type="search"
        aria-label={label}
        className="h-10 w-full rounded-pill bg-surface pr-4 pl-10 text-[15px] text-ink inset-ring inset-ring-line outline-none transition-shadow duration-200 placeholder:text-ink-faint focus:inset-ring-ink"
        {...rest}
      />
    </div>
  );
}

/**
 * An on/off switch with its label and an optional hint. On is ink, not coral: coral is kept for
 * the one main action. Controlled (`checked` + `onChange`) or not (`defaultChecked`).
 */
export function Toggle({
  label,
  hint,
  checked,
  defaultChecked = false,
  onChange,
  disabled,
  className,
}: {
  label: string;
  hint?: ReactNode;
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (on: boolean) => void;
  disabled?: boolean;
  className?: string;
}) {
  const id = useId();
  const [own, setOwn] = useState(defaultChecked);
  const on = checked ?? own;
  return (
    <div className={cn("flex items-start justify-between gap-4", className)}>
      <div className="min-w-0">
        <label htmlFor={id} className="t-label text-ink">
          {label}
        </label>
        {hint && (
          <p id={`${id}-hint`} className="mt-1 t-note text-ink-soft">
            {hint}
          </p>
        )}
      </div>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={on}
        aria-describedby={hint ? `${id}-hint` : undefined}
        disabled={disabled}
        onClick={() => {
          setOwn(!on);
          onChange?.(!on);
        }}
        className={cn(
          "relative flex h-7 w-12 shrink-0 items-center rounded-pill p-0.5 transition-colors duration-200 ease-spring disabled:opacity-50",
          on ? "bg-ink" : "bg-line-strong",
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            "size-6 rounded-full bg-white shadow-[0_1px_3px_rgb(18_20_23/0.2)] transition-transform duration-200 ease-spring",
            on && "translate-x-5",
          )}
        />
      </button>
    </div>
  );
}
