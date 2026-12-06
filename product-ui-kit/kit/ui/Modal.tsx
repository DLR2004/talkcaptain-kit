"use client";
import { type ReactNode, useEffect, useId, useRef } from "react";
import { X } from "@phosphor-icons/react/dist/ssr";
import { cn } from "../lib/cn";

/**
 * A dialog on the native <dialog>, so focus, Escape and the page behind are handled by the
 * browser. A white card with 24 px corners and the floating shadow; a bottom sheet on phones.
 * One question per modal, and its buttons say what happens ("Start the test call", not "OK").
 */
export function Modal({
  open,
  onClose,
  title,
  description,
  footer,
  children,
  className,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: ReactNode;
  /** The actions, right-aligned: a ghost "Cancel" and the one main button */
  footer?: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={`${id}-title`}
      aria-describedby={description ? `${id}-desc` : undefined}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      className={cn(
        "m-0 mt-auto w-full max-w-none rounded-t-card bg-surface p-0 text-ink shadow-float backdrop:animate-fade open:animate-pop",
        "tablet:m-auto tablet:w-[min(480px,calc(100vw-48px))] tablet:rounded-card",
        className,
      )}
    >
      <div className="flex flex-col gap-5 p-6">
        <div className="flex items-start gap-3">
          <div className="min-w-0 flex-1">
            <h2 id={`${id}-title`} className="t-card text-ink">
              {title}
            </h2>
            {description && (
              <p id={`${id}-desc`} className="mt-1.5 t-ui text-ink-soft">
                {description}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="-mt-1.5 -mr-2 flex size-10 shrink-0 items-center justify-center rounded-full text-ink-soft transition-colors hover:bg-surface-muted hover:text-ink"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>
        {children}
        {footer && <div className="flex flex-wrap justify-end gap-3 pt-1">{footer}</div>}
      </div>
    </dialog>
  );
}
