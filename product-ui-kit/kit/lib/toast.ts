/*
 * A tiny toast store. Put <Toaster /> once near the root, then call toast() from anywhere:
 *   toast("Booking sent to your calendar")
 *   toast("Thanks for telling us", { demo: true })   a simulated action says so
 * Confirmations are past tense and specific ("Saved", "Booking sent"), never "Success".
 */
export type ToastTone = "done" | "info" | "error";
export type ToastItem = { id: number; text: string; tone: ToastTone; demo: boolean };

type Listener = (items: ToastItem[]) => void;
let items: ToastItem[] = [];
let next = 1;
const listeners = new Set<Listener>();
const emit = () => listeners.forEach((l) => l(items));

export function toast(text: string, opts: { tone?: ToastTone; demo?: boolean; ms?: number } = {}) {
  const item: ToastItem = { id: next++, text, tone: opts.tone ?? "done", demo: Boolean(opts.demo) };
  items = [...items.slice(-2), item];
  emit();
  setTimeout(() => dismissToast(item.id), opts.ms ?? 4200);
  return item.id;
}

export function dismissToast(id: number) {
  items = items.filter((t) => t.id !== id);
  emit();
}

export function subscribeToasts(l: Listener) {
  listeners.add(l);
  l(items);
  return () => {
    listeners.delete(l);
  };
}
