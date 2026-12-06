import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "../lib/cn";

/*
 * Pill buttons, as on talkcaptain.com: 46 px tall (40 px small), 22 px sides, a 15 px medium label.
 *   primary    ink: most actions
 *   secondary  white with a 1 px line: the second action beside a primary or accent one
 *   accent     coral: the ONE main action in a view, never two
 *   ghost      no fill: quiet actions in bars, rows and menus
 *   danger     red: ending a call, deleting
 * Hover lifts 1 px, a press settles at 0.98. Disabled is 50%. Focus is the global coral ring.
 */
export const BUTTON_VARIANTS = {
  primary: "bg-ink text-white hover:bg-ink-hover",
  secondary: "bg-surface text-ink inset-ring inset-ring-line hover:bg-surface-muted",
  accent: "bg-accent text-white hover:bg-accent-hover",
  ghost: "bg-transparent text-ink hover:bg-surface-muted",
  danger: "bg-danger text-white hover:brightness-110",
} as const;

const SIZES = {
  sm: "h-10 px-4 gap-1.5 text-[14px]",
  md: "h-11.5 px-5.5 gap-2 text-[15px] tracking-[-0.005em]",
} as const;

const ICON_ONLY = { sm: "size-10", md: "size-11.5" } as const;

export type ButtonVariant = keyof typeof BUTTON_VARIANTS;
export type ButtonSize = keyof typeof SIZES;

type StyleProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Stretch to the container's width */
  full?: boolean;
  /** An icon-only round button: pass `label` for its accessible name */
  iconOnly?: boolean;
  className?: string;
};

/** The classes, for a link or anything else that should look like a button. */
export function buttonClass({ variant = "primary", size = "md", full, iconOnly, className }: StyleProps = {}) {
  return cn(
    "inline-flex shrink-0 items-center justify-center rounded-pill font-medium leading-[18px] whitespace-nowrap",
    "transition-[color,background-color,translate,scale,filter] duration-300 ease-spring",
    "active:duration-100 motion-safe:hover:-translate-y-px motion-safe:active:translate-y-0 motion-safe:active:scale-[0.98]",
    "disabled:pointer-events-none disabled:opacity-50",
    iconOnly ? ICON_ONLY[size] : SIZES[size],
    BUTTON_VARIANTS[variant],
    full && "w-full",
    className,
  );
}

type ButtonProps = Omit<ComponentPropsWithoutRef<"button">, "children"> &
  StyleProps & {
    icon?: ReactNode;
    /** An icon after the label, e.g. an arrow */
    trailing?: ReactNode;
    /** Required for icon-only buttons: the accessible name and the tooltip */
    label?: string;
    children?: ReactNode;
  };

export function Button({
  variant,
  size,
  full,
  iconOnly,
  className,
  icon,
  trailing,
  label,
  children,
  type = "button",
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      aria-label={iconOnly ? label : undefined}
      title={iconOnly ? label : undefined}
      className={buttonClass({ variant, size, full, iconOnly, className })}
      {...rest}
    >
      {icon}
      {!iconOnly && children}
      {trailing}
    </button>
  );
}

type ButtonLinkProps = Omit<ComponentPropsWithoutRef<"a">, "children"> &
  StyleProps & { icon?: ReactNode; trailing?: ReactNode; children: ReactNode };

/** A link that looks like a button. Plain <a>: wrap it in your router's link if you need one. */
export function ButtonLink({ variant, size, full, className, icon, trailing, children, ...rest }: ButtonLinkProps) {
  return (
    <a className={buttonClass({ variant, size, full, className })} {...rest}>
      {icon}
      {children}
      {trailing}
    </a>
  );
}
