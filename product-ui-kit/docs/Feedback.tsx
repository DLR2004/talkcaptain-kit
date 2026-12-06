"use client";
import { useState } from "react";
import { ThumbsDown, ThumbsUp } from "@phosphor-icons/react/dist/ssr";
import { cn } from "../kit/lib/cn";

/**
 * "Was this helpful?" at the end of an article. Until it's wired to something that stores the
 * answer, it's a demo: pass `demo` and the thanks says Demo mode.
 */
export function Feedback({
  onAnswer,
  demo = false,
  className,
}: {
  onAnswer?: (helpful: boolean) => void;
  demo?: boolean;
  className?: string;
}) {
  const [answer, setAnswer] = useState<boolean | null>(null);
  const pick = (helpful: boolean) => {
    setAnswer(helpful);
    onAnswer?.(helpful);
  };
  const btn =
    "inline-flex h-10 items-center gap-2 rounded-pill bg-surface px-4 text-[14px] font-medium text-ink inset-ring inset-ring-line transition-colors hover:bg-surface-muted";
  return (
    <section
      aria-label="Feedback"
      className={cn("flex max-w-[680px] flex-col gap-4 rounded-card bg-surface p-5 inset-ring inset-ring-line tablet:flex-row tablet:items-center tablet:justify-between tablet:p-6", className)}
    >
      {answer === null ? (
        <>
          <p className="t-card text-ink">Was this helpful?</p>
          <div className="flex gap-2">
            <button type="button" className={btn} onClick={() => pick(true)}>
              <ThumbsUp size={16} aria-hidden="true" />
              Yes
            </button>
            <button type="button" className={btn} onClick={() => pick(false)}>
              <ThumbsDown size={16} aria-hidden="true" />
              No
            </button>
          </div>
        </>
      ) : (
        <p className="flex flex-wrap items-center gap-2 t-ui text-ink" role="status">
          {answer ? "Thanks for telling us." : "Thanks. Tell us what was missing at contact@talkcaptain.com."}
          {demo && <span className="rounded-pill bg-ink px-2.5 py-1 text-[12px] leading-none font-medium text-white">Demo mode</span>}
        </p>
      )}
    </section>
  );
}
