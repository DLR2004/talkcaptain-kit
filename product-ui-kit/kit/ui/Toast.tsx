"use client";
import { useEffect, useState } from "react";
import { Check, Info, WarningCircle, X } from "@phosphor-icons/react/dist/ssr";
import { dismissToast, subscribeToasts, type ToastItem } from "../lib/toast";
import { cn } from "../lib/cn";

const ICON = {
  done: <Check size={16} weight="regular" className="text-success" aria-hidden="true" />,
  info: <Info size={16} className="text-white/70" aria-hidden="true" />,
  error: <WarningCircle size={16} className="text-white" aria-hidden="true" />,
};

/** One toast: an ink pill at the bottom of the screen, with a Demo mode tag on simulated actions. */
export function ToastView({ item, onClose }: { item: ToastItem; onClose?: () => void }) {
  return (
    <div
      role="status"
      className={cn(
        "pointer-events-auto flex min-h-12 max-w-[calc(100vw-32px)] animate-pop items-center gap-3 rounded-2xl py-2 pr-2 pl-4 text-[14px] leading-[1.4] text-white shadow-bubble",
        item.tone === "error" ? "bg-danger" : "bg-ink",
      )}
    >
      {ICON[item.tone]}
      <span className="min-w-0 flex-1">{item.text}</span>
      {item.demo && (
        <span className="shrink-0 rounded-pill bg-white/14 px-2 py-[3px] text-[12px] font-medium whitespace-nowrap">Demo mode</span>
      )}
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Dismiss"
          className="flex size-8 shrink-0 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white"
        >
          <X size={14} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

/** Put once near the root. Toasts stack at the bottom centre and leave after about four seconds. */
export function Toaster() {
  const [items, setItems] = useState<ToastItem[]>([]);
  useEffect(() => subscribeToasts(setItems), []);
  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-5 z-[60] flex flex-col items-center gap-2 px-4">
      {items.map((t) => (
        <ToastView key={t.id} item={t} onClose={() => dismissToast(t.id)} />
      ))}
    </div>
  );
}
