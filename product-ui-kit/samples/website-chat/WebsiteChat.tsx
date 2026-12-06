"use client";
// Sample: the website chat on a fictional dental practice's site. Amy, the receptionist demo agent,
// plays the practice. The page behind is a plain stand-in for a client's own website (a real one
// keeps its own brand). Replies are scripted: Demo mode.
import { useEffect, useRef, useState } from "react";
import { CalendarCheck, Clock, FirstAid, MapPin, Phone } from "@phosphor-icons/react/dist/ssr";
import { Character, momentNow, stateDrive, type Drive } from "@vendor/web-kit/character";
import { ChatLauncher, ChatPanel, type ChatMessage } from "@kit/conversation/ChatPanel";
import { DemoModeBar } from "@kit/demo/Honesty";
import { Toaster } from "@kit/ui/Toast";
import { toast } from "@kit/lib/toast";
import { BUSINESSES } from "../data";

const START: ChatMessage[] = [
  { id: "a1", from: "agent", text: "Hi, I'm Amy, Hollyhock Dental's AI assistant. Ask me anything, or I can book you in." },
  { id: "v1", from: "visitor", text: "Do you see emergency patients on Saturdays?" },
  { id: "x1", kind: "action", title: "Checked opening hours and emergencies", detail: "From the practice's documents" },
  { id: "a2", from: "agent", text: "Yes. On Saturdays the practice is open 9 am to 1 pm, with emergency slots. Would you like one?" },
  { id: "v2", from: "visitor", text: "Yes please, as early as possible." },
  { id: "x2", kind: "action", title: "Found a slot", detail: "Saturday, 9:40 am" },
  { id: "a3", from: "agent", text: "The earliest is 9:40 am this Saturday. Shall I book it for you?" },
];

const REPLIES: Record<string, ChatMessage[]> = {
  "Book 9:40 am": [
    { id: "x3", kind: "action", title: "Booked", detail: "Saturday, 9:40 am, emergency appointment" },
    { id: "a4", from: "agent", text: "Done: Saturday at 9:40 am. The practice will see you then." },
  ],
  "Something later": [{ id: "a5", from: "agent", text: "There's also 11:20 am on Saturday. Would that be better?" }],
  "Talk to a person": [
    { id: "a6", from: "agent", text: "Of course. I'll pass you to the practice team now. If nobody's free, I'll book a callback and send them your details." },
  ],
};

const SUGGESTIONS = Object.keys(REPLIES);

export default function WebsiteChat() {
  const [open, setOpen] = useState(true);
  const [messages, setMessages] = useState<ChatMessage[]>(START);
  const [typing, setTyping] = useState(false);
  const [asked, setAsked] = useState<string[]>([]);
  const mood = useRef<Drive>(stateDrive("idle"));

  useEffect(() => {
    mood.current = typing ? stateDrive("thinking") : stateDrive("idle");
  }, [typing]);

  const ask = (text: string) => {
    setAsked((a) => [...a, text]);
    setMessages((m) => [...m, { id: `v-${m.length}`, from: "visitor", text }]);
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      const reply = REPLIES[text] ?? [{ id: "fallback", from: "agent", text: "In this sample I can only answer the suggested replies." } as ChatMessage];
      // The same reply can come twice (the chip and the headset both ask for a person): keep ids unique
      setMessages((m) => [...m, ...reply.map((r) => ({ ...r, id: `${r.id}-${m.length}` }))]);
      mood.current = stateDrive("idle", momentNow("gotit"));
    }, 1500);
  };

  const amy = (size: string) => <Character who="amy" drive={() => mood.current} seed={41} className={size} />;

  return (
    <div className="min-h-dvh bg-white">
      <DemoModeBar>Sample website for a fictional dental practice. Amy, our receptionist demo agent, is playing the practice.</DemoModeBar>

      {/* A stand-in for the client's own website */}
      <header className="border-b border-[#ECEAE4]">
        <div className="mx-auto flex h-[72px] max-w-[1120px] items-center justify-between gap-4 px-5 tablet:px-8">
          <p className="text-[19px] font-medium tracking-[-0.01em] text-ink">{BUSINESSES.dental}</p>
          <nav aria-label="Practice" className="hidden items-center gap-7 t-label text-ink-soft tablet:flex">
            <a href="#treatments">Treatments</a>
            <a href="#new-patients">New patients</a>
            <a href="#find-us">Find us</a>
          </nav>
          <a href="#call" className="inline-flex h-10 items-center gap-2 rounded-pill border border-[#D9D6CF] px-4 t-label text-ink">
            <Phone size={16} aria-hidden="true" />
            <span className="hidden min-[420px]:inline">01632 960 418</span>
            <span className="min-[420px]:hidden">Call</span>
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-[1120px] px-5 pt-12 pb-[820px] tablet:px-8 tablet:pt-20 tablet:pb-48">
        <div className="max-w-[560px]">
          <p className="t-note font-medium text-ink-soft">Family dentistry</p>
          <h1 className="mt-3 text-[36px] leading-[1.08] font-medium tracking-[-0.03em] text-ink tablet:text-[48px]">Gentle dental care for the whole family.</h1>
          <p className="mt-4 t-body text-ink-soft">Check-ups, cleaning and emergency appointments, six days a week. New patients welcome.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#book" className="inline-flex h-11 items-center rounded-pill bg-ink px-5 t-label text-white">
              Book a check-up
            </a>
            <a href="#treatments" className="inline-flex h-11 items-center rounded-pill border border-[#D9D6CF] px-5 t-label text-ink">
              Our treatments
            </a>
          </div>
        </div>

        <ul className="mt-14 grid grid-cols-1 gap-4 tablet:mt-20 tablet:max-w-[700px] tablet:grid-cols-2 desktop:max-w-[720px]">
          {[
            { icon: <Clock size={20} />, title: "Opening hours", text: "Mon to Fri, 8 am to 6 pm. Sat, 9 am to 1 pm." },
            { icon: <FirstAid size={20} />, title: "Emergencies", text: "Same-day slots every weekday morning and on Saturdays." },
            { icon: <CalendarCheck size={20} />, title: "New patients", text: "Adults and children. Your first visit is a full check-up." },
            { icon: <MapPin size={20} />, title: "Find us", text: "14 Orchard Lane, next to the library. Free parking behind." },
          ].map((c) => (
            <li key={c.title} className="flex gap-4 rounded-2xl border border-[#ECEAE4] p-5">
              <span className="text-ink-soft" aria-hidden="true">
                {c.icon}
              </span>
              <span className="flex flex-col gap-1">
                <span className="t-label text-ink">{c.title}</span>
                <span className="t-ui text-ink-soft">{c.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </main>

      {/* The chat widget */}
      <div className="fixed right-3 bottom-3 z-40 flex flex-col items-end tablet:right-6 tablet:bottom-6">
        {open ? (
          <ChatPanel
            className="h-[min(720px,calc(100dvh-110px))] w-[calc(100vw-24px)] tablet:w-[380px]"
            agentName="Amy"
            status="AI receptionist"
            perch={amy("w-full")}
            messages={messages}
            typing={typing}
            suggestions={SUGGESTIONS.filter((s) => !asked.includes(s))}
            onSuggest={ask}
            onSend={ask}
            onTalk={() => toast("Voice starts here in the product", { demo: true, tone: "info" })}
            onPerson={() => ask("Talk to a person")}
            onClose={() => setOpen(false)}
            disclosure="Amy is an AI assistant. Ask for a person at any point."
          />
        ) : (
          <ChatLauncher character={amy("w-full")} label="Talk to Amy" line="Need an appointment?" onClick={() => setOpen(true)} />
        )}
      </div>
      <Toaster />
    </div>
  );
}
