"use client";
// The parts gallery: every part in the kit, with its states. One live Captain on this page (in the
// live call panel); everywhere else he appears as a still.
import { type ReactNode, useMemo, useState } from "react";
import {
  ArrowRight,
  CalendarCheck,
  ChatCircleDots,
  Gear,
  Phone,
  PhoneIncoming,
  Play,
  PlugsConnected,
  Trash,
  Waveform,
} from "@phosphor-icons/react/dist/ssr";
import { Character, stateDrive } from "@vendor/web-kit/character";
import { VoiceWave } from "@vendor/web-kit/wave/VoiceWave";
import {
  AgentCard,
  Badge,
  Button,
  Card,
  CallDetail,
  CallRow,
  CampaignTable,
  ChatLauncher,
  ChatPanel,
  DemoModeBar,
  DemoModeTag,
  EmptyState,
  IconChip,
  Input,
  IntegrationsGrid,
  KnowledgeBaseList,
  LiveCallPanel,
  Modal,
  PageHeader,
  SampleBadge,
  SearchInput,
  Select,
  StatCard,
  StatusDot,
  Table,
  Tabs,
  TestRunTable,
  TheirData,
  Toaster,
  ToastView,
  Toggle,
  Tooltip,
  TranscriptLine,
  toast,
  type ChatMessage,
  type Column,
  type LiveState,
} from "@kit/index";
import { Callout } from "@docs/Callout";
import { CodeBlock } from "@docs/CodeBlock";
import { Feedback } from "@docs/Feedback";
import { AGENTS, CALLS, CAMPAIGNS, DOCUMENTS, EXAMPLE_CALL_DISCLOSURE, RECORD, TEST_RUNS, VOICEMAIL } from "@samples/data";

const SECTIONS = [
  ["foundations", "Foundations"],
  ["actions", "Actions"],
  ["labels", "Labels and status"],
  ["forms", "Forms"],
  ["layout", "Layout"],
  ["data", "Data"],
  ["feedback", "Feedback"],
  ["agents", "Agents and calls"],
  ["live", "Live and chat"],
  ["work", "Lists"],
  ["integrations", "Integrations"],
  ["honest", "Honest demo"],
  ["docs", "Docs pages"],
] as const;

function Section({ id, title, line, children }: { id: string; title: string; line: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-6 border-t border-line pt-10 pb-4 tablet:pt-14">
      <h2 id={`${id}-title`} className="t-title text-ink">
        {title}
      </h2>
      <p className="mt-2 mb-7 max-w-[640px] t-ui text-ink-soft">{line}</p>
      {children}
    </section>
  );
}

function Specimen({ name, code, children, className, tone = "surface" }: { name: string; code?: string; children: ReactNode; className?: string; tone?: "surface" | "canvas" }) {
  return (
    <div className={`flex min-w-0 flex-col gap-4 rounded-card p-5 tablet:p-6 ${tone === "surface" ? "bg-surface inset-ring inset-ring-line" : "bg-surface-muted/60"} ${className ?? ""}`}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <p className="t-label text-ink">{name}</p>
        {code && <code className="font-mono text-[12px] text-ink-soft">{code}</code>}
      </div>
      {children}
    </div>
  );
}

const SWATCHES = [
  ["canvas", "#F6F4EF", "bg-canvas"],
  ["surface", "#FFFFFF", "bg-surface"],
  ["surface-muted", "#EFECE5", "bg-surface-muted"],
  ["line", "#E3DFD6", "bg-line"],
  ["line-strong", "#D6D0C4", "bg-line-strong"],
  ["ink", "#121417", "bg-ink"],
  ["ink-soft", "#4A4F57", "bg-ink-soft"],
  ["ink-faint", "#8A8F97", "bg-ink-faint"],
  ["accent (coral)", "#F04E23", "bg-accent"],
  ["accent-soft", "#FCE3D9", "bg-accent-soft"],
  ["accent-line (wave)", "#F2C1B2", "bg-accent-line"],
  ["success", "#1FB36B", "bg-success"],
  ["danger", "#D93A2B", "bg-danger"],
] as const;

const TYPE = [
  ["t-title", "Page title, 22 px", "Viewing booked for the flat on Elm Terrace"],
  ["t-card", "Card title, 17 px", "Sent to the business's tools"],
  ["t-figure", "Figure, 34 px", "1:54"],
  ["t-body", "Running text, 16 px", "When the answer isn't there, it doesn't make one up."],
  ["t-ui", "Interface text, 14 px", "Jack · Juniper Row Lettings · caller: new lead"],
  ["t-label", "Label, 14 px medium", "Calling hours"],
  ["t-note", "Note, 13 px", "Since 8 am"],
  ["t-eyebrow", "Eyebrow, 12 px", "Agent studio"],
] as const;

type Row = { tool: string; job: string; when: string; state: string };
const TABLE_ROWS: Row[] = [
  { tool: "Google Calendar", job: "Books viewings", when: "During the call", state: "Connected" },
  { tool: "HubSpot", job: "Updates the lead", when: "After the call", state: "Connected" },
  { tool: "Slack", job: "Tells the lettings team", when: "After the call", state: "Connected" },
];
const TABLE_COLUMNS: Column<Row>[] = [
  { key: "tool", header: "Tool", phone: "primary", cell: (r) => r.tool },
  { key: "job", header: "What it does", phone: "secondary", cell: (r) => r.job },
  { key: "when", header: "When", cell: (r) => r.when },
  { key: "state", header: "Status", phone: "aside", cell: (r) => <Badge status="done">{r.state}</Badge> },
];

const CHAT: ChatMessage[] = [
  { id: "1", from: "agent", text: "Hi, I'm Jack, TalkCaptain's AI agent. What would you like an agent to handle first?" },
  { id: "2", from: "visitor", text: "Calls that come in after we close." },
  { id: "3", kind: "action", title: "Opened a page", detail: "AI receptionist for UK businesses" },
  { id: "4", from: "agent", text: "Your agent answers whenever you choose: all day, evenings, weekends and bank holidays, or only when nobody else can.", via: "voice" },
  { id: "5", from: "visitor", text: "Can it book into our calendar?" },
];

const LIVE_STATES = [
  { value: "talking", label: "Talking" },
  { value: "listening", label: "Listening" },
  { value: "thinking", label: "Thinking" },
  { value: "ended", label: "Ended" },
] as const;

export function Gallery() {
  const [tab, setTab] = useState("calls");
  const [live, setLive] = useState<LiveState>("talking");
  const [modal, setModal] = useState(false);
  const [muted, setMuted] = useState(false);
  const liveDrive = useMemo(
    () => () =>
      live === "talking"
        ? { ...stateDrive("idle"), mode: "speaking" as const, open: 0.3 + 0.3 * Math.abs(Math.sin(performance.now() / 105)), viseme: "ah" as const }
        : stateDrive(live === "listening" ? "listening" : live === "thinking" ? "thinking" : "idle"),
    [live],
  );

  return (
    <div className="min-h-dvh">
      <header className="border-b border-line">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-5 px-5 pt-8 pb-6 tablet:px-8 desktop:px-10">
          <a href="/" className="w-fit">
            <img src="/brand/talkcaptain-logo-color.svg" alt="TalkCaptain" className="h-auto w-[136px]" />
          </a>
          <PageHeader
            flush
            eyebrow="Product UI kit"
            title="Parts"
            line="Every part in kit/ and docs/, with its states. Copy a part's file into the product; the props are in parts.md. Data here is made up."
          />
          <nav aria-label="Sections" className="flex flex-wrap gap-2">
            {SECTIONS.map(([id, label]) => (
              <a key={id} href={`#${id}`} className="rounded-pill bg-surface px-3 py-1.5 t-note font-medium text-ink-soft inset-ring inset-ring-line transition-colors hover:text-ink">
                {label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-[1200px] px-5 pb-24 tablet:px-8 desktop:px-10">
        <Section id="foundations" title="Foundations" line="Canvas, white and ink carry the screen; coral is the one signal. Satoshi 500 for headings and labels, 400 for text.">
          <div className="grid grid-cols-1 gap-4 desktop:grid-cols-2">
            <Specimen name="Colour" code="kit/tokens.css">
              <ul className="grid grid-cols-2 gap-2.5 min-[480px]:grid-cols-3">
                {SWATCHES.map(([name, hex, cls]) => (
                  <li key={name} className="flex items-center gap-2.5">
                    <span className={`size-9 shrink-0 rounded-xl inset-ring inset-ring-line ${cls}`} aria-hidden="true" />
                    <span className="flex min-w-0 flex-col">
                      <span className="truncate t-note font-medium text-ink">{name}</span>
                      <span className="font-mono text-[12px] text-ink-soft">{hex}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </Specimen>
            <Specimen name="Type" code="t-title … t-eyebrow">
              <ul className="flex flex-col gap-3">
                {TYPE.map(([cls, what, sample]) => (
                  <li key={cls} className="flex flex-col gap-0.5 border-b border-line pb-3 last:border-b-0 last:pb-0">
                    <span className={`${cls} ${cls === "t-eyebrow" ? "text-accent" : "text-ink"}`}>{sample}</span>
                    <span className="font-mono text-[12px] text-ink-soft">
                      {cls} · {what}
                    </span>
                  </li>
                ))}
              </ul>
            </Specimen>
            <Specimen name="Shape and depth" code="rounded-band · card · tile · pill · shadow-lift" className="desktop:col-span-2">
              <div className="flex flex-wrap items-end gap-4">
                {[
                  ["rounded-band", "28 px"],
                  ["rounded-card", "24 px"],
                  ["rounded-tile", "20 px"],
                  ["rounded-xl", "12 px"],
                  ["rounded-mark", "9 px"],
                ].map(([r, v]) => (
                  <div key={r} className="flex flex-col items-center gap-2">
                    <span className={`size-20 bg-canvas inset-ring inset-ring-line ${r}`} />
                    <span className="font-mono text-[12px] text-ink-soft">{v}</span>
                  </div>
                ))}
                <div className="flex flex-col items-center gap-2">
                  <span className="flex h-11 w-28 items-center justify-center rounded-pill bg-canvas inset-ring inset-ring-line t-note text-ink-soft">pill</span>
                  <span className="font-mono text-[12px] text-ink-soft">100 px</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <span className="size-20 rounded-card bg-surface shadow-lift inset-ring inset-ring-line" />
                  <span className="font-mono text-[12px] text-ink-soft">shadow-lift</span>
                </div>
              </div>
            </Specimen>
          </div>
        </Section>

        <Section id="actions" title="Actions" line="Pill buttons. Ink for most actions, white for the second, coral for the one main action in a view, ghost for quiet ones, red to end a call.">
          <div className="grid grid-cols-1 gap-4 desktop:grid-cols-2">
            <Specimen name="Button" code={'<Button variant="…">'}>
              <div className="flex flex-wrap gap-3">
                <Button variant="accent" icon={<Waveform size={18} aria-hidden="true" />}>
                  Make a test call
                </Button>
                <Button>Hear a call</Button>
                <Button variant="secondary">Cancel</Button>
                <Button variant="ghost">Skip</Button>
                <Button variant="danger">End call</Button>
              </div>
            </Specimen>
            <Specimen name="Small, icon-only, disabled" code={'size="sm" · iconOnly · disabled'}>
              <div className="flex flex-wrap items-center gap-3">
                <Button size="sm" icon={<Play size={14} weight="fill" aria-hidden="true" />}>
                  Talk live
                </Button>
                <Button size="sm" variant="secondary">
                  Hear a call
                </Button>
                <Tooltip label="Settings">
                  <Button iconOnly variant="secondary" label="Settings" icon={<Gear size={18} aria-hidden="true" />} />
                </Tooltip>
                <Tooltip label="Delete">
                  <Button iconOnly size="sm" variant="ghost" label="Delete" icon={<Trash size={18} aria-hidden="true" />} />
                </Tooltip>
                <Button disabled>Saving…</Button>
              </div>
            </Specimen>
            <Specimen name="IconChip" code={'<IconChip tone="muted | accent | surface">'}>
              <div className="flex flex-wrap items-center gap-3">
                <IconChip>
                  <PhoneIncoming size={22} />
                </IconChip>
                <IconChip tone="accent">
                  <Waveform size={22} />
                </IconChip>
                <IconChip tone="surface">
                  <CalendarCheck size={22} />
                </IconChip>
                <IconChip size="sm">
                  <Phone size={18} />
                </IconChip>
                <IconChip size="sm" tone="accent">
                  <ChatCircleDots size={18} />
                </IconChip>
              </div>
            </Specimen>
            <Specimen name="Tooltip" code={'<Tooltip label="…">'}>
              <p className="t-ui text-ink-soft">Hover or focus an icon-only button above. Tooltips repeat the button&apos;s name: never put anything a person needs only in one.</p>
            </Specimen>
          </div>
        </Section>

        <Section id="labels" title="Labels and status" line="Status is always in words, with a dot in the status colour. Badges are pills.">
          <div className="grid grid-cols-1 gap-4 desktop:grid-cols-2">
            <Specimen name="Badge" code={'<Badge tone status>'}>
              <div className="flex flex-wrap gap-2">
                <Badge>Example call</Badge>
                <Badge tone="outline">Test call</Badge>
                <Badge tone="accent">New</Badge>
                <Badge tone="ink">Demo mode</Badge>
                <Badge status="done">Booked</Badge>
                <Badge status="live">Calling</Badge>
                <Badge status="error">Reviewed: needs a change</Badge>
                <Badge status="idle">Scheduled</Badge>
              </div>
            </Specimen>
            <Specimen name="StatusDot" code={'<StatusDot kind>'}>
              <div className="flex flex-col gap-2.5">
                <StatusDot kind="connecting">Connecting…</StatusDot>
                <StatusDot kind="live">Live · 0:42</StatusDot>
                <StatusDot kind="done">Booked</StatusDot>
                <StatusDot kind="error">We couldn&apos;t connect the call</StatusDot>
                <StatusDot kind="idle">Call ended · 1:28</StatusDot>
              </div>
            </Specimen>
          </div>
        </Section>

        <Section id="forms" title="Forms" line="A 14 px label over a 46 px control on canvas; the line turns ink on focus. Errors say how to fix it.">
          <div className="grid grid-cols-1 gap-4 desktop:grid-cols-2">
            <Specimen name="Input and Select" code="<Input> <Select>">
              <div className="flex flex-col gap-5">
                <Input label="Business name" placeholder="Hollyhock Dental" hint="As callers know it." />
                <Input label="Phone number for handovers" defaultValue="01632 96" error="That number is too short. Check it and try again." />
                <Select
                  label="When the agent answers"
                  options={[
                    { value: "all", label: "Every call" },
                    { value: "closed", label: "Only when you're closed" },
                    { value: "missed", label: "Only calls your team can't get to" },
                  ]}
                />
              </div>
            </Specimen>
            <Specimen name="Toggle and search" code="<Toggle> <SearchInput>">
              <div className="flex flex-col gap-5">
                <Toggle label="Write a summary after each call" hint="The review step. It skips calls under 15 seconds and voicemail." defaultChecked />
                <Toggle label="Pause outbound calls" />
                <SearchInput label="Search calls" placeholder="Search calls" />
              </div>
            </Specimen>
          </div>
        </Section>

        <Section id="layout" title="Layout" line="The app shell: the full logo from 1200 px, a rail with the mark from 810 px, a top bar and a drawer on phones (open a sample on a phone to see it). The page header carries the one coral action.">
          <div className="grid grid-cols-1 gap-4 desktop:grid-cols-[438px_minmax(0,1fr)]">
            <Specimen name="AppShell as a rail, from 810 px (the call record)" code="<AppShell> <TopBar>" tone="canvas" className="hidden tablet:flex desktop:col-span-2">
              <iframe src="/call" title="The app shell at tablet width" className="h-[560px] w-full rounded-tile bg-canvas inset-ring inset-ring-line" />
            </Specimen>
            <Specimen name="On a phone" code="390 px" tone="canvas" className="hidden desktop:flex">
              <iframe src="/call" title="The app shell on a phone" className="h-[640px] w-[390px] rounded-tile bg-canvas inset-ring inset-ring-line" />
            </Specimen>
            <Specimen name="PageHeader" code="<PageHeader eyebrow title badge line actions>" className="self-start">
              <PageHeader
                flush
                titleAs="h2"
                eyebrow="Agent studio"
                title="Today"
                badge={<SampleBadge />}
                line="Test calls between AI agents, about fictional businesses."
                actions={
                  <>
                    <Button variant="secondary">Hear a call</Button>
                    <Button variant="accent">Make a test call</Button>
                  </>
                }
              />
            </Specimen>
          </div>
        </Section>

        <Section id="data" title="Data" line="Cards, figures, tabs and tables. A made-up figure carries Sample; a real one carries Their data.">
          <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 desktop:grid-cols-4">
            <StatCard label="Test calls" value="24" note="Since 8 am" badge={<SampleBadge />} icon={<IconChip size="sm"><Phone size={18} /></IconChip>} />
            <StatCard label="Bookings made" value="9" note="Viewings and check-ups" badge={<SampleBadge />} />
            <StatCard label="Average call" value="1:54" note="Across 24 calls" badge={<SampleBadge />} />
            <StatCard label="Handed to a person" value="5" note="Transfers and callbacks" badge={<SampleBadge />} />
          </div>
          <div className="mt-4 grid grid-cols-1 gap-4 desktop:grid-cols-2">
            <Card title="Card" sub="White, a 1 px line, 24 px corners" right={<Button size="sm" variant="secondary">Edit</Button>}>
              <p className="t-ui text-ink-soft">The card used everywhere. Its title is 17 px medium; one line under it; a small action on the right.</p>
            </Card>
            <Specimen name="Tabs" code={'<Tabs value options onChange label>'}>
              <Tabs
                value={tab}
                onChange={setTab}
                label="Activity"
                options={[
                  { value: "calls", label: "Calls", count: 6 },
                  { value: "lists", label: "Outbound lists", count: 3 },
                  { value: "docs", label: "Knowledge base", count: 8 },
                ]}
              />
              <p className="t-note text-ink-soft">Arrow keys move between tabs. On a phone the track scrolls sideways inside itself.</p>
            </Specimen>
          </div>
          <div className="mt-4 flex flex-col gap-2.5">
            <Table rows={TABLE_ROWS} columns={TABLE_COLUMNS} rowKey={(r) => r.tool} caption="Tools connected to the agent" />
            <p className="flex items-center gap-2 t-note text-ink-soft">
              <SampleBadge />
              Table: a line between rows, numbers in tabular figures, and a list instead of a table on phones.
            </p>
          </div>
        </Section>

        <Section id="feedback" title="Feedback" line="Empty states with the Captain, toasts, and one question per modal.">
          <div className="grid grid-cols-1 gap-4 desktop:grid-cols-3">
            <Card padded={false}>
              <EmptyState
                captainSrc="/brand/captain/captain-smile.svg"
                title="No calls yet"
                line="Make a test call to hear your agent."
                action={<Button size="sm" icon={<Waveform size={16} aria-hidden="true" />}>Make a test call</Button>}
              />
            </Card>
            <Card padded={false}>
              <EmptyState
                captainSrc="/brand/captain/captain-sorry.svg"
                title="We couldn't reach the calendar"
                line="Try again in a minute."
                action={<Button size="sm" variant="secondary">Try again</Button>}
              />
            </Card>
            <Specimen name="Toast and Modal" code="toast() · <Modal>">
              <div className="flex flex-col items-start gap-3">
                <ToastView item={{ id: 0, text: "Booking sent to the calendar", tone: "done", demo: true }} />
                <ToastView item={{ id: 0, text: "We couldn't save that. Try again.", tone: "error", demo: false }} />
                <div className="flex flex-wrap gap-3 pt-2">
                  <Button size="sm" variant="secondary" onClick={() => toast("Saved", { demo: true })}>
                    Show a toast
                  </Button>
                  <Button size="sm" variant="secondary" onClick={() => setModal(true)}>
                    Open a modal
                  </Button>
                </div>
              </div>
            </Specimen>
          </div>
        </Section>

        <Section id="agents" title="Agents and calls" line="The cast, call rows, transcript lines and the call record. A sample call carries its disclosure, word for word.">
          <div className="grid grid-cols-1 gap-4 tablet:grid-cols-3">
            {AGENTS.map((a) => (
              <AgentCard
                key={a.id}
                name={a.name}
                role={a.role}
                line={a.line}
                featured={a.featured}
                character={
                  a.character === "captain" ? (
                    <img src="/brand/captain/captain-smile.svg" alt="" className="h-auto w-full" />
                  ) : (
                    <Character who={a.character} seed={a.name.charCodeAt(0)} className="w-full" />
                  )
                }
                status={a.id === "zoe" ? { kind: "connecting", label: "Connecting…" } : { kind: "live", label: a.id === "jack" ? "Live · 0:42" : "Live" }}
                actions={
                  <>
                    <Button size="sm" icon={<Waveform size={16} aria-hidden="true" />}>
                      Talk live
                    </Button>
                    <Button size="sm" variant="secondary">
                      Hear a call
                    </Button>
                  </>
                }
              />
            ))}
          </div>
          <div className="mt-4 grid grid-cols-1 gap-4 desktop:grid-cols-2">
            <Card padded={false} title="CallRow" right={<SampleBadge />}>
              <ul className="border-t border-line">
                {CALLS.slice(0, 2).concat(CALLS[4] ?? []).map((c, i) => (
                  <CallRow
                    key={c.id}
                    direction={c.direction}
                    title={c.title}
                    meta={`${c.agent} · ${c.business}`}
                    extra={c.noSummary}
                    duration={c.seconds}
                    time={c.time}
                    status={c.status}
                    selected={i === 0}
                    onOpen={() => toast("Opens the call record", { demo: true, tone: "info" })}
                  />
                ))}
              </ul>
            </Card>
            <Card title="TranscriptLine" sub="The agent in coral, the caller in ink soft; the current line on coral at 7%">
              <ol className="-mx-2.5 flex flex-col gap-1">
                {RECORD.lines.slice(8, 11).map((l, i) => (
                  <TranscriptLine key={i} {...l} name={l.speaker === "agent" ? "Jack" : "Caller"} active={i === 1} upcoming={i === 2} onSelect={() => undefined} />
                ))}
              </ol>
            </Card>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-4 desktop:grid-cols-2">
            <div className="flex flex-col gap-2">
              <p className="t-label text-ink">CallDetail, with no summary</p>
              <CallDetail
                id={VOICEMAIL.id}
                title="Lead callback: voicemail"
                context="Juniper Row Lettings · 9:47 am"
                badge={<Badge>Example call</Badge>}
                avatar={<img src="/brand/captain/captain-sleepy.svg" alt="" className="h-auto w-11" />}
                agentName={VOICEMAIL.agentName}
                duration={VOICEMAIL.duration}
                lines={VOICEMAIL.lines}
                actions={[{ t: 12, title: "Will try again", detail: "Next try at 3 pm" }]}
                noSummary="No summary. A summary is written only for agents with the review step, and never for calls under 15 seconds or voicemail."
                disclosure={EXAMPLE_CALL_DISCLOSURE}
              />
            </div>
            <div className="hidden flex-col gap-2 tablet:flex">
              <p className="t-label text-ink">CallDetail, with the review step&apos;s summary (see the call record sample)</p>
              <CallDetail
                id={RECORD.id}
                title="Lead callback"
                context="Juniper Row Lettings · 10:42 am"
                badge={<Badge>Example call</Badge>}
                avatar={<img src="/brand/captain/captain-got-it.svg" alt="" className="h-auto w-11" />}
                agentName="Jack"
                duration={RECORD.duration}
                lines={RECORD.lines}
                actions={RECORD.actions.slice(0, 2)}
                summary={RECORD.summary}
                disclosure={EXAMPLE_CALL_DISCLOSURE}
                transcriptHeight="max-h-[260px]"
              />
            </div>
          </div>
        </Section>

        <Section id="live" title="Live and chat" line="The live Captain in a call, with the voice wave behind him while he talks; the website chat and its launcher.">
          <div className="grid grid-cols-1 gap-4 desktop:grid-cols-[minmax(0,1fr)_420px]">
            <div className="flex flex-col gap-3">
              <Tabs value={live} onChange={(v) => setLive(v as LiveState)} options={LIVE_STATES} label="Call state" />
              <LiveCallPanel
                agentName="Jack"
                state={live}
                elapsed={42}
                character={<Character who="captain" drive={liveDrive} seed={3} className="w-full" />}
                wave={<VoiceWave />}
                caption={live === "listening" ? { speaker: "you", text: "Early January, with my partner." } : { speaker: "agent", text: "I can offer a viewing on Thursday at 5:30 pm or Saturday at 11 am. Which suits you?" }}
                muted={muted}
                onMute={() => setMuted((m) => !m)}
                onEnd={() => setLive("ended")}
                onRestart={() => setLive("talking")}
                badge={<DemoModeTag />}
                note="You're the caller. Jack is playing the business."
              />
            </div>
            <div className="flex flex-col items-end gap-6 rounded-card bg-canvas p-4 pt-[72px] inset-ring inset-ring-line tablet:p-6 tablet:pt-[76px]">
              <ChatPanel
                className="h-[540px] w-full"
                agentName="Jack"
                status="TalkCaptain's AI agent"
                perch={<img src="/brand/captain/captain-hello.svg" alt="" className="h-auto w-full" />}
                messages={CHAT}
                typing
                onPerson={() => toast("Hands over to a person", { demo: true, tone: "info" })}
                onClose={() => undefined}
                onTalk={() => undefined}
                disclosure="Jack is an AI agent. Ask for a person at any point."
              />
              <ChatLauncher character={<img src="/brand/captain/captain-smile.svg" alt="" className="h-auto w-full" />} label="Talk to Jack" line="Missing calls after hours?" onClick={() => undefined} />
            </div>
          </div>
        </Section>

        <Section id="work" title="Lists" line="What the agent answers from, how it's tested, and the lists it calls. Sample data throughout.">
          <div className="flex flex-col gap-4">
            <Specimen name="KnowledgeBaseList" code="PDF, DOCX, TXT, MD, CSV, HTML, JSON · up to 5 MB each">
              <p className="-mt-2 t-note text-ink-soft">You can&apos;t upload documents yourself yet. We load them for you.</p>
              <KnowledgeBaseList documents={DOCUMENTS.slice(0, 5)} />
            </Specimen>
            <Specimen name="TestRunTable" code="Reviewed by a person, never scored">
              <TestRunTable runs={TEST_RUNS} onListen={() => toast("Playing the test call", { demo: true, tone: "info" })} />
            </Specimen>
            <Specimen name="CampaignTable" code="Calling hours · tries again · voicemail as an outcome">
              <CampaignTable campaigns={CAMPAIGNS} />
            </Specimen>
          </div>
        </Section>

        <Section id="integrations" title="Integrations" line="Only the tools on talkcaptain.com/integrations, by name, with an icon for what each does. Never their logos. Anything with an API or webhook can be connected, including your own internal tools.">
          <Card title="Tools" sub="Connected ones show a dot" right={<SampleBadge />}>
            <IntegrationsGrid connected={["HubSpot", "Google Calendar", "Slack"]} />
          </Card>
        </Section>

        <Section id="honest" title="Honest demo" line="Three labels at the point of use: Sample for made-up data, Demo mode for simulated actions, Their data for a client's real data with its source and date.">
          <div className="flex flex-col gap-4">
            <div className="overflow-hidden rounded-card inset-ring inset-ring-line">
              <DemoModeBar onReset={() => toast("Demo reset", { demo: true })}>Sample workspace: test calls between AI agents, about fictional businesses.</DemoModeBar>
            </div>
            <Specimen name="Labels" code="<SampleBadge> <DemoModeTag> <TheirData>">
              <div className="flex flex-wrap items-center gap-3">
                <SampleBadge />
                <DemoModeTag />
                <TheirData source="Their CRM" date="4 Dec 2026" />
              </div>
            </Specimen>
          </div>
        </Section>

        <Section id="docs" title="Docs pages" line="The help centre's parts, in docs/. The whole page is the help centre sample.">
          <div className="grid grid-cols-1 gap-4 desktop:grid-cols-2">
            <div className="flex flex-col gap-3 [&>aside]:my-0">
              <Callout tone="note" title="Note">
                <p>Something worth knowing, on surface muted.</p>
              </Callout>
              <Callout tone="tip" title="Tip">
                <p>A better way to do it, on coral soft.</p>
              </Callout>
              <Callout tone="limit" title="You can't upload documents yourself yet">
                <p>We load them for you. The ink callout: what the product doesn&apos;t do yet.</p>
              </Callout>
              <Callout tone="warning" title="Warning">
                <p>Something that could go wrong, and what to do about it.</p>
              </Callout>
            </div>
            <div className="flex flex-col">
              <div className="[&>figure]:my-0">
                <CodeBlock filename="opening-hours.csv" language="CSV" badge={<SampleBadge />} code={"day,opens,closes\nMonday,8 am,6 pm\nSaturday,9 am,1 pm"} />
              </div>
              <Feedback demo className="mt-3" />
              <a href="/docs" className="mt-6 inline-flex items-center gap-1.5 t-label text-ink">
                Open the help centre sample
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </Section>

        <p className="mt-10 flex items-center gap-2 t-note text-ink-soft">
          <PlugsConnected size={16} aria-hidden="true" />
          Props for every part: parts.md. How to copy parts into a product: README.md.
        </p>
      </main>

      <Modal
        open={modal}
        onClose={() => setModal(false)}
        title="End the outbound list?"
        description="The agent stops calling. People it hasn't reached yet won't get a call."
        footer={
          <>
            <Button variant="ghost" onClick={() => setModal(false)}>
              Keep calling
            </Button>
            <Button variant="danger" onClick={() => setModal(false)}>
              End the list
            </Button>
          </>
        }
      />
      <Toaster />
    </div>
  );
}
