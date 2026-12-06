"use client";
import { type FormEvent, type ReactNode, useEffect, useRef, useState } from "react";
import { CaretDown, Check, Headset, PaperPlaneRight, Waveform as WaveIcon } from "@phosphor-icons/react/dist/ssr";
import { cn } from "../lib/cn";

export type ChatMessage =
  | { id: string; from: "agent" | "visitor"; text: string; via?: "voice" }
  | { id: string; kind: "action"; title: string; detail?: string }
  | { id: string; kind: "note"; text: string };

/*
 * The website chat, as talkcaptain.com's guide: a white panel (380 px from 810 px, the screen
 * minus 24 px on phones) with the character perched on its top-left corner, a header with the
 * agent's name and status, the conversation on canvas, suggested replies, and a message box whose
 * round button talks (coral, while the box is empty) or sends (ink).
 *
 * Honest by default: the AI disclosure line sits under the header, always in view, and a person
 * is one tap away (the headset button) when `onPerson` is set.
 */
export function ChatPanel({
  agentName,
  status,
  perch,
  messages,
  typing = false,
  suggestions = [],
  onSuggest,
  onSend,
  onTalk,
  onPerson,
  onClose,
  disclosure,
  className,
}: {
  agentName: string;
  /** Under the name: "AI assistant", "Live · 0:42" */
  status: ReactNode;
  /** The character on the corner, 100 px wide: <Character who=… /> or a Captain still */
  perch?: ReactNode;
  messages: readonly ChatMessage[];
  /** The agent is replying: three dots */
  typing?: boolean;
  /** One-tap replies after the agent's turn: two to four, short */
  suggestions?: readonly string[];
  onSuggest?: (text: string) => void;
  onSend?: (text: string) => void;
  /** Start a voice conversation (the coral button while the box is empty) */
  onTalk?: () => void;
  /** Hand over to a person */
  onPerson?: () => void;
  onClose?: () => void;
  /** The AI disclosure, under the header: "Amy is an AI assistant. Ask for a person at any point." */
  disclosure: ReactNode;
  className?: string;
}) {
  const [input, setInput] = useState("");
  const list = useRef<HTMLDivElement>(null);
  const last = messages.at(-1);

  // Follow the conversation as it grows: open on the latest line, then glide to each new one
  const seen = useRef(false);
  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight, behavior: seen.current ? "smooth" : "auto" });
    seen.current = true;
  }, [messages.length, typing, last]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;
    setInput("");
    onSend?.(text);
  };

  return (
    <div role="dialog" aria-label={`Chat with ${agentName}`} className={cn("relative", perch && "mt-[52px]", className)}>
      {perch && <div className="pointer-events-none absolute -top-[52px] left-3 z-10 w-[100px]">{perch}</div>}
      <div className="flex h-full w-full flex-col overflow-hidden rounded-card border border-line bg-surface shadow-float">
        <div className={cn("flex min-h-[72px] items-center gap-2 border-b border-line py-3 pr-3", perch ? "pl-[122px]" : "pl-5")}>
          <div className="min-w-0 flex-1">
            <p className="text-[15px] leading-[1.3] font-medium text-ink">{agentName}</p>
            <p className="truncate text-[12px] leading-[1.4] text-ink-soft" aria-live="polite">
              {status}
            </p>
          </div>
          {onPerson && (
            <RoundButton label="Talk to a person" onClick={onPerson}>
              <Headset size={18} aria-hidden="true" />
            </RoundButton>
          )}
          {onClose && (
            <RoundButton label="Minimise" onClick={onClose}>
              <CaretDown size={18} aria-hidden="true" />
            </RoundButton>
          )}
        </div>

        {/* The AI disclosure stays in view, whatever the scroll */}
        <p className="border-b border-line bg-surface px-4 py-2 text-center text-[12px] leading-[1.4] text-ink-soft">{disclosure}</p>
        <div ref={list} className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto overscroll-contain bg-canvas px-3.5 py-4">
          {messages.map((m) => {
            if ("kind" in m && m.kind === "action") {
              return (
                <div
                  key={m.id}
                  className="flex max-w-[86%] animate-rise items-start gap-2 self-start rounded-xl border border-dashed border-line-strong bg-surface px-[11px] py-[7px] text-[13px] leading-[1.4]"
                >
                  <Check size={14} className="mt-[2px] shrink-0 text-success" aria-hidden="true" />
                  <span>
                    <span className="font-medium text-ink">{m.title}</span>
                    {m.detail && <span className="block text-ink-soft">{m.detail}</span>}
                  </span>
                </div>
              );
            }
            if ("kind" in m && m.kind === "note") {
              return (
                <p key={m.id} className="self-center px-2 py-0.5 text-center text-[12px] text-ink-soft">
                  {m.text}
                </p>
              );
            }
            if (!("from" in m)) return null;
            const mine = m.from === "visitor";
            return (
              <div
                key={m.id}
                className={cn(
                  "max-w-[86%] animate-rise rounded-2xl px-[13px] py-[9px] text-[14px] leading-[1.5]",
                  mine ? "self-end rounded-br-[4px] bg-ink text-white" : "self-start rounded-bl-[4px] border border-line bg-surface text-ink",
                )}
              >
                <span className="sr-only">{mine ? "You: " : `${agentName}: `}</span>
                {m.text}
                {m.via === "voice" && <span className="mt-[3px] block text-[10px] opacity-60">voice</span>}
              </div>
            );
          })}
          {typing && (
            <div className="flex gap-1 self-start rounded-2xl rounded-bl-[4px] border border-line bg-surface px-3.5 py-3" role="status" aria-label={`${agentName} is typing`}>
              {[0, 1, 2].map((i) => (
                <span key={i} className="size-1.5 animate-typing rounded-full bg-ink-faint" style={{ animationDelay: `${i * 0.15}s` }} />
              ))}
            </div>
          )}
          {suggestions.length > 0 && !typing && (
            <div className="flex flex-wrap gap-1.5 pt-1" aria-label="Suggested replies">
              {suggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => onSuggest?.(s)}
                  className="min-h-9 rounded-pill border border-line bg-surface px-3 py-[7px] text-left text-[13px] font-medium text-ink transition-[background-color,scale] duration-200 hover:bg-surface-muted active:scale-[0.97]"
                >
                  {s}
                </button>
              ))}
            </div>
          )}
        </div>

        <form onSubmit={submit} className="flex gap-2 border-t border-line p-3">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a message"
            aria-label="Message"
            className="h-11 min-w-0 flex-1 rounded-pill border border-line bg-canvas px-4 text-base text-ink outline-none placeholder:text-ink-faint focus-visible:border-ink-soft"
          />
          {onTalk && !input.trim() ? (
            <button
              type="button"
              onClick={onTalk}
              aria-label={`Talk to ${agentName}`}
              title={`Talk to ${agentName}`}
              className="flex size-11 shrink-0 items-center justify-center rounded-full bg-accent text-white transition-[background-color,scale] duration-200 hover:bg-accent-hover active:scale-95"
            >
              <WaveIcon size={20} aria-hidden="true" />
            </button>
          ) : (
            <button
              type="submit"
              aria-label="Send"
              className="flex size-11 shrink-0 items-center justify-center rounded-full bg-ink text-white transition-[background-color,scale] duration-200 hover:bg-ink-hover active:scale-95"
            >
              <PaperPlaneRight size={18} aria-hidden="true" />
            </button>
          )}
        </form>
      </div>
    </div>
  );
}

/** A 36 px round button inside a 44 px target: the same look, an easier tap. */
function RoundButton({ label, onClick, children }: { label: string; onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" onClick={onClick} aria-label={label} title={label} className="group flex size-11 shrink-0 items-center justify-center">
      <span className="flex size-9 items-center justify-center rounded-full bg-surface-muted text-ink transition-[background-color,scale] duration-200 group-hover:bg-line group-active:scale-95">
        {children}
      </span>
    </button>
  );
}

/**
 * The launcher in the page's bottom-right corner: the character itself is the button (no circle
 * around it), with a speech bubble pointing at it. The bubble's top line can rotate through short
 * lines about the visitor's problem; the button's name stays the label ("Talk to Amy").
 */
export function ChatLauncher({
  character,
  label,
  line,
  onClick,
  expanded = false,
  className,
}: {
  character: ReactNode;
  label: string;
  /** A short line above the label, decorative */
  line?: string;
  onClick: () => void;
  expanded?: boolean;
  className?: string;
}) {
  return (
    <button type="button" onClick={onClick} aria-expanded={expanded} aria-label={label} className={cn("group flex items-end", className)}>
      <span
        className={cn(
          "relative mb-[34%] flex flex-col items-start border border-line bg-surface px-4 text-left whitespace-nowrap text-ink shadow-bubble transition-[translate] duration-200 group-hover:-translate-y-0.5",
          line ? "rounded-[18px] py-2.5" : "rounded-pill py-2",
        )}
      >
        {line && (
          <span aria-hidden="true" className="text-[13px] leading-[1.35] text-ink-soft">
            {line}
          </span>
        )}
        <span className="text-[15px] leading-[1.3] font-medium">{label}</span>
        <span aria-hidden="true" className="absolute top-1/2 -right-[5px] size-2.5 -translate-y-1/2 rotate-45 border-t border-r border-line bg-surface" />
      </span>
      <span className="w-[76px] shrink-0 tablet:w-[92px]">{character}</span>
    </button>
  );
}
