"use client";
// Sample: a live test call with Jack (the live Captain), playing a fictional letting agent. There's
// no microphone or audio in this sample: a script moves the call through talking, listening and
// thinking, so the screen is in Demo mode. In a product, drive the same panel from the call's
// events and audio with liveDrive() from the web kit.
import { useEffect, useMemo, useRef, useState } from "react";
import { Check } from "@phosphor-icons/react/dist/ssr";
import { Character, liveDrive, momentNow, type CallState } from "@vendor/web-kit/character";
import { VoiceWave } from "@vendor/web-kit/wave/VoiceWave";
import { PageHeader } from "@kit/ui/PageHeader";
import { Card } from "@kit/ui/Card";
import { Badge } from "@kit/ui/Badge";
import { toast } from "@kit/lib/toast";
import { LiveCallPanel, type LiveState } from "@kit/conversation/LiveCallPanel";
import { TestRunTable } from "@kit/conversation/TestRunTable";
import { DemoModeTag, SampleBadge } from "@kit/demo/Honesty";
import { StudioShell } from "../StudioShell";
import { BUSINESSES, TEST_RUNS } from "../data";

type Step = { state: Exclude<LiveState, "ended" | "connecting">; ms: number; caption?: { speaker: "agent" | "you"; text: string } };

const SCRIPT: Step[] = [
  { state: "talking", ms: 6200, caption: { speaker: "agent", text: "Hi, it's Jack, the AI assistant for Juniper Row Lettings. This call is recorded. How can I help?" } },
  { state: "listening", ms: 4600, caption: { speaker: "you", text: "I saw the two-bedroom flat on Elm Terrace. Is it still free?" } },
  { state: "thinking", ms: 1500 },
  { state: "talking", ms: 5200, caption: { speaker: "agent", text: "It is. When are you hoping to move, and is it just you?" } },
  { state: "listening", ms: 3800, caption: { speaker: "you", text: "Early January, with my partner." } },
  { state: "thinking", ms: 1300 },
  { state: "talking", ms: 6400, caption: { speaker: "agent", text: "Thanks. I can offer a viewing on Thursday at 5:30 pm or Saturday at 11 am. Which suits you?" } },
];

const TRY = [
  { check: "Names", text: "Say the street name your own way" },
  { check: "Interruptions", text: "Cut in while he's talking" },
  { check: "The way people really talk", text: "Talk as you normally would, half sentences and all" },
  { check: "Handovers", text: "Ask for a person" },
  { check: "The end of the call", text: "Say goodbye before he's finished" },
];

export default function LiveTestCall() {
  const [step, setStep] = useState(0);
  const [phase, setPhase] = useState<"live" | "connecting" | "ended">("live");
  const [elapsed, setElapsed] = useState(42);
  const [muted, setMuted] = useState(false);
  const [caption, setCaption] = useState(SCRIPT[0]?.caption);

  const current = SCRIPT[step] ?? SCRIPT[0]!;
  const state: LiveState = phase === "live" ? current.state : phase;

  // The character reads this every frame
  const callState = useRef<CallState>({ speaking: true, moment: momentNow("hello") });
  useEffect(() => {
    callState.current = {
      speaking: state === "talking",
      listening: state === "listening",
      thinking: state === "thinking" || state === "connecting",
      moment: callState.current.moment,
    };
  }, [state]);
  const drive = useMemo(() => liveDrive({ state: () => callState.current }), []);

  // The script
  useEffect(() => {
    if (phase !== "live") return;
    const id = setTimeout(() => {
      const next = (step + 1) % SCRIPT.length;
      setStep(next);
      const c = SCRIPT[next]?.caption;
      if (c) setCaption(c);
    }, current.ms);
    return () => clearTimeout(id);
  }, [step, phase, current.ms]);

  // The clock
  useEffect(() => {
    if (phase !== "live") return;
    const id = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(id);
  }, [phase]);

  // Calling again: connect, then start from the greeting
  useEffect(() => {
    if (phase !== "connecting") return;
    const id = setTimeout(() => {
      setStep(0);
      setCaption(SCRIPT[0]?.caption);
      setElapsed(0);
      callState.current = { ...callState.current, moment: momentNow("hello") };
      setPhase("live");
    }, 1800);
    return () => clearTimeout(id);
  }, [phase]);

  return (
    <StudioShell current="tests" crumb="Test calls">
      <PageHeader
        eyebrow="Test call"
        title={`Jack for ${BUSINESSES.lettings}`}
        badge={<DemoModeTag />}
        line="You're the caller. Jack is playing the business, a fictional letting agent. This sample runs on a script: no microphone, no audio."
      />

      <div className="grid grid-cols-1 gap-5 desktop:grid-cols-[minmax(0,1fr)_380px] desktop:gap-6">
        <LiveCallPanel
          agentName="Jack"
          state={state}
          elapsed={elapsed}
          character={<Character who="captain" drive={drive} seed={7} className="w-full" />}
          wave={<VoiceWave />}
          caption={caption}
          muted={muted}
          onMute={() => {
            setMuted((m) => !m);
            toast(muted ? "Microphone on" : "Microphone muted", { demo: true, tone: "info" });
          }}
          onEnd={() => setPhase("ended")}
          onRestart={() => setPhase("connecting")}
          badge={<Badge tone="outline">Test call</Badge>}
          note="Jack says he's an AI at the start of the call. You can ask for a person at any point."
        />

        <div className="flex flex-col gap-5">
          <Card title="Things to try" sub="The moments that break agents">
            <ul className="flex flex-col">
              {TRY.map((t) => (
                <li key={t.check} className="flex items-start gap-3 border-b border-line py-3 first:pt-0 last:border-b-0 last:pb-0">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-surface-muted" aria-hidden="true">
                    <Check size={12} className="text-ink-soft" />
                  </span>
                  <span className="flex min-w-0 flex-col gap-0.5">
                    <span className="t-label text-ink">{t.text}</span>
                    <span className="t-note text-ink-soft">{t.check}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Card>

          <Card title="When the call ends">
            <ul className="flex flex-col gap-2.5">
              {["A recording of the call", "A written transcript of what both sides said", "A summary, if the agent has the review step"].map((k) => (
                <li key={k} className="flex items-start gap-2.5 t-ui text-ink">
                  <Check size={16} className="mt-[3px] shrink-0 text-success" aria-hidden="true" />
                  {k}
                </li>
              ))}
            </ul>
            <p className="mt-4 border-t border-line pt-4 t-note text-ink-soft">A person reviews every test call, and you can listen too.</p>
          </Card>
        </div>
      </div>

      <section aria-labelledby="earlier-title" className="mt-10 tablet:mt-12">
        <div className="mb-4 flex items-center gap-2">
          <h2 id="earlier-title" className="t-card text-ink">
            Earlier test calls for Jack
          </h2>
          <SampleBadge />
        </div>
        <TestRunTable runs={TEST_RUNS} onListen={() => toast("Playing the test call", { demo: true, tone: "info" })} />
      </section>
    </StudioShell>
  );
}
