import type { ReactNode } from "react";
import { ArrowClockwise, Microphone, MicrophoneSlash, PhoneDisconnect } from "@phosphor-icons/react/dist/ssr";
import { formatTime } from "../lib/format";
import { cn } from "../lib/cn";
import { StatusDot } from "../ui/Badge";
import { Button } from "../ui/Button";

export type LiveState = "connecting" | "listening" | "talking" | "thinking" | "ended";

/*
 * A live voice call with an agent, such as a test call: the live Captain on a canvas stage with
 * the voice wave behind him, the state in words, the latest line as a caption, and the controls:
 * Mute, and End call in danger red. The record (recording, transcript, summary) comes after the
 * call, never during it, so this panel shows none of it.
 *
 * Drive the character from the same state: with the web kit, <Character who="captain"
 * drive={…} /> and stateDrive("listening" | "thinking") or liveDrive() for real audio. The status
 * is always in words: the character and the wave are decorative.
 */
export function LiveCallPanel({
  agentName,
  state,
  elapsed,
  character,
  wave,
  caption,
  muted = false,
  onMute,
  onEnd,
  onRestart,
  note,
  badge,
  className,
}: {
  agentName: string;
  state: LiveState;
  /** Seconds since the call connected */
  elapsed: number;
  /** <Character who="captain" drive={…} className="w-full" /> */
  character: ReactNode;
  /** <VoiceWave /> from the web kit, behind the character while the call is live */
  wave?: ReactNode;
  /** The latest line, as a caption */
  caption?: { speaker: "agent" | "you"; text: string };
  muted?: boolean;
  onMute?: () => void;
  onEnd?: () => void;
  /** After the call: start another */
  onRestart?: () => void;
  /** Who's who: "You're the caller. Jack is playing the business." */
  note?: ReactNode;
  /** "Test call", "Demo mode" */
  badge?: ReactNode;
  className?: string;
}) {
  const live = state !== "connecting" && state !== "ended";
  const status =
    state === "connecting" ? "Connecting…" : state === "ended" ? `Call ended · ${formatTime(elapsed)}` : `Live · ${formatTime(elapsed)}`;
  const doing =
    state === "talking"
      ? `${agentName} is talking`
      : state === "listening"
        ? "Listening…"
        : state === "thinking"
          ? `${agentName} is thinking…`
          : state === "connecting"
            ? `Calling ${agentName}…`
            : "The call has ended";

  return (
    <section
      aria-label={`Call with ${agentName}`}
      className={cn("flex min-w-0 flex-col overflow-hidden rounded-band border border-line bg-surface", className)}
    >
      <header className="flex items-center justify-between gap-3 px-5 pt-5 tablet:px-6">
        <StatusDot kind={state === "connecting" ? "connecting" : state === "ended" ? "idle" : "live"} live>
          {status}
        </StatusDot>
        {badge}
      </header>

      <div className="relative mx-4 mt-4 flex h-[248px] items-center justify-center overflow-hidden rounded-tile bg-canvas tablet:mx-5 tablet:h-[300px]">
        {wave && (
          <div
            aria-hidden="true"
            className={cn(
              // The wave is laid out for a full-width band (72 bars, wide gaps from 810 px): give it
              // that width, centred, and let the stage clip it
              "absolute inset-x-0 top-[22%] bottom-[22%] transition-opacity duration-500 tablet:inset-x-auto tablet:left-1/2 tablet:w-[1100px] tablet:-translate-x-1/2 desktop:w-[1400px]",
              state === "talking" ? "opacity-100" : state === "listening" ? "opacity-60" : state === "thinking" ? "opacity-35" : "opacity-0",
            )}
          >
            {wave}
          </div>
        )}
        <div className="relative w-[156px] tablet:w-[184px]">{character}</div>
      </div>

      <div className="flex flex-col items-center gap-2 px-6 pt-5 text-center">
        <p className="t-label text-ink" aria-live="polite">
          {doing}
        </p>
        <p className="line-clamp-3 min-h-[4.5em] max-w-[460px] text-[15px] leading-[1.5] text-ink-soft">
          {caption && live && (
            <>
              <span className="font-medium text-ink">
                {caption.speaker === "agent" ? agentName : "You"}:
              </span>{" "}
              {caption.text}
            </>
          )}
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 px-6 pt-2 pb-6">
        {state === "ended" ? (
          onRestart && (
            <Button icon={<ArrowClockwise size={18} aria-hidden="true" />} onClick={onRestart}>
              Call again
            </Button>
          )
        ) : (
          <>
            <Button
              variant="secondary"
              aria-pressed={muted}
              onClick={onMute}
              disabled={!live}
              icon={muted ? <MicrophoneSlash size={18} aria-hidden="true" /> : <Microphone size={18} aria-hidden="true" />}
            >
              {muted ? "Unmute" : "Mute"}
            </Button>
            <Button variant="danger" onClick={onEnd} icon={<PhoneDisconnect size={18} aria-hidden="true" />}>
              End call
            </Button>
          </>
        )}
      </div>

      {note && <p className="border-t border-line px-6 py-3.5 text-center t-note text-ink-soft">{note}</p>}
    </section>
  );
}
