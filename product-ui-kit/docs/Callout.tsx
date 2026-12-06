import type { ReactNode } from "react";
import { Info, Lightbulb, Prohibit, Warning } from "@phosphor-icons/react/dist/ssr";
import { cn } from "../kit/lib/cn";

const TONES = {
  /** Something worth knowing: surface muted */
  note: { box: "bg-surface-muted text-ink", icon: <Info size={20} aria-hidden="true" />, iconCls: "text-ink" },
  /** A way to do it better: coral soft */
  tip: { box: "bg-accent-soft text-ink", icon: <Lightbulb size={20} aria-hidden="true" />, iconCls: "text-accent" },
  /** What the product doesn't do yet: the brand's ink callout. Honest about limits */
  limit: { box: "bg-ink text-white", icon: <Prohibit size={20} aria-hidden="true" />, iconCls: "text-white" },
  /** Something that could go wrong: white with a danger icon */
  warning: { box: "bg-surface text-ink inset-ring inset-ring-line", icon: <Warning size={20} aria-hidden="true" />, iconCls: "text-danger" },
} as const;

export type CalloutTone = keyof typeof TONES;

/** A short box beside the text: a note, a tip, a limit (what it doesn't do yet) or a warning. */
export function Callout({
  tone = "note",
  title,
  children,
  className,
}: {
  tone?: CalloutTone;
  title?: string;
  children: ReactNode;
  className?: string;
}) {
  const t = TONES[tone];
  return (
    <aside className={cn("my-6 flex max-w-[680px] gap-3.5 rounded-[18px] px-5 py-[18px]", t.box, className)}>
      <span className={cn("mt-px shrink-0", t.iconCls)}>{t.icon}</span>
      <div className="min-w-0 flex-1">
        {title && <p className="mb-1 text-[16px] leading-[1.3] font-medium">{title}</p>}
        <div className={cn("text-[14px] leading-[1.5] [&_p]:my-0", tone === "limit" ? "text-white/75" : "text-ink-soft")}>{children}</div>
      </div>
    </aside>
  );
}
