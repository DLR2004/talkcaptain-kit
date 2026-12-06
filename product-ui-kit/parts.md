# Parts: props and use

Everything imports from `kit/index.ts` (`import { Button } from "@/kit"`) or its own file; the docs pages from `docs/index.ts`. Parts marked *client* use state or effects and carry `"use client"`. Every part takes `className` for layout (margins, widths), not to restyle it.

## Interface (`kit/ui/`)

### Button, ButtonLink, buttonClass
`variant: "primary" | "secondary" | "accent" | "ghost" | "danger"`, `size: "md" | "sm"` (46 / 40 px), `icon?`, `trailing?`, `full?`, `iconOnly?` with `label` (the accessible name and tooltip). `ButtonLink` is a plain `<a>` with `href`; wrap it in your router's link if you need one. `buttonClass({…})` gives the classes for anything else. One `accent` per view.

### IconChip
`tone: "muted" | "accent" | "surface"`, `size: "md" | "sm"` (44 px with a 22 px icon, 36 px with 18). Decorative. Accent only for the one active item.

### Card
`as?`, `tone: "surface" | "tile"`, `title?`, `sub?`, `right?` (a badge or small button), `padded?` (false for a list or table edge to edge), `raised?` (the one soft shadow), `level?: 2 | 3`.

### Badge, StatusDot
- `Badge { tone: "neutral" | "outline" | "accent" | "ink", status?: StatusKind, icon? }`: a 24 px pill, 12 px medium.
- `StatusDot { kind: "live" | "done" | "error" | "connecting" | "idle", live? }`: an 8 px dot and the words. `live` and `connecting` pulse; `live` (the prop) announces changes.

### `Input`, `Select`, `SearchInput`, `Toggle` *client*
- `Input { label, hint?, error?, optional?, …input props }`: label above, hint or error below, wired with `aria-describedby`.
- `Select { label, options: { value, label }[], hint?, error? }`: native, with a caret.
- `SearchInput { label, …input props }`: a pill for top bars and lists.
- `Toggle { label, hint?, checked?, defaultChecked?, onChange? }`: `role="switch"`; on is ink.

### Tabs, tabPanelProps *client*
`Tabs { value, options: { value, label, count? }[], onChange, label, idBase?, full? }`. Give the panel `{...tabPanelProps(idBase, value)}`. Arrow keys, Home and End move between tabs; the track scrolls sideways on phones.

### Table
`{ rows, columns, rowKey, caption, onRowClick?, rowLabel?, bare?, empty? }`. Column: `{ key, header, cell(row), align?: "left" | "right", width?, desktopOnly?, phone?: "primary" | "secondary" | "aside" | "hidden" }`. A table from 810 px; below that each row is a line (primary leads, secondary under it, aside on the right). `bare` inside a card.

### AppShell, TopBar *client*
`AppShell { logoSrc, markSrc, homeHref?, nav: { label?, items: { id, label, icon, href?, count? }[] }[], current, onNavigate?, sidebarFooter?, banner?, topBar?, children }`. Sidebar with the full logo from 1200 px, a rail with the mark and tooltips from 810 px, a top bar and drawer on phones. `TopBar { left?, right? }` (where you are; help and account). `banner` takes the `DemoModeBar`.

### PageHeader
`{ eyebrow?, title, badge?, line?, actions?, back?, flush?, titleAs?: "h1" | "h2" }`. The coral eyebrow, the page title (22 px), one line, and at most one coral button among the actions.

### StatCard
`{ label, value, note?, icon?, badge? }`. Two to a row on phones. A made-up figure gets `badge={<SampleBadge />}`, a real one `<TheirData />`.

### EmptyState
`{ captainSrc?, title, line?, action?, compact? }`. What would be here, and the one action that fills it. Captain expressions: smile (nothing yet), thinking (loading), sorry (an error), got-it (done), sleepy (paused).

### Toaster, ToastView, toast() *client*
`<Toaster />` once. `toast(text, { tone?: "done" | "info" | "error", demo?: boolean, ms? })`. A simulated action passes `demo: true` and shows Demo mode.

### Modal *client*
`{ open, onClose, title, description?, footer?, children? }`. Native `<dialog>`: centred from 810 px, a bottom sheet on phones. Buttons say what happens.

### Tooltip
`{ label, side?: "top" | "bottom" | "right", children }`. Shows on hover and keyboard focus; repeats the trigger's accessible name.

## Conversation (`kit/conversation/`)

### AgentCard
`{ name, role, line, character, featured?, status?: { kind, label }, note?, actions?, badge? }`. Centred from 810 px, the character beside the words on phones. `character` is `<Character who="amy" | "captain" | "zoe" className="w-full" />` from the web kit, or a still. Card order Amy, Jack, Zoe; Jack is `featured`.

### CallRow
`{ direction: "inbound" | "outbound", title, meta, duration, time, status: { label, kind }, href?, onOpen?, selected?, extra? }`. Put rows in a `<ul>` in a `Card padded={false}`. It lays itself out by its own width (a container query).

### CallDetail *client*
`{ id, title, context, badge?, avatar?, agentName, callerName?, duration, lines, actions?, summary?, noSummary?, disclosure?, src?, transcriptHeight? }`.
- `lines: { speaker: "agent" | "caller", t, text }[]`, `actions: { t, title, detail? }[]`.
- `summary: { text, details?: { label, value }[], outcome? }` only when a review step ran; otherwise `noSummary` says why.
- Without `src` the player runs on a clock: label the screen Demo mode. `disclosure` is the sample call's line from the facts file.

### TranscriptLine
`{ speaker, name, t, text, active?, upcoming?, onSelect? }`. Inside an `<ol>`. The agent's label in coral, the caller's in ink soft.

### PlayButton, Waveform *client*
`PlayButton { playing, onClick, label, size? }`. `Waveform { seed, bars?, progress, playing, time, duration, onSeek, onToggle, label, muted? }`: a slider. `usePlayback(duration, src?)` drives both.

### LiveCallPanel
`{ agentName, state: "connecting" | "listening" | "talking" | "thinking" | "ended", elapsed, character, wave?, caption?: { speaker: "agent" | "you", text }, muted?, onMute?, onEnd?, onRestart?, note?, badge? }`. `wave` is `<VoiceWave />` from the web kit (the panel gives it a wide, clipped box). Drive the character from the same state (`stateDrive`, or `liveDrive` with real audio). Shows no record during the call.

### ChatPanel, ChatLauncher *client*
- `ChatPanel { agentName, status, perch?, messages, typing?, suggestions?, onSuggest?, onSend?, onTalk?, onPerson?, onClose?, disclosure }`. Messages: `{ id, from: "agent" | "visitor", text, via? }`, `{ id, kind: "action", title, detail? }`, `{ id, kind: "note", text }`. Size it with `className` (380 px wide from 810 px, the screen minus 24 px on phones).
- `ChatLauncher { character, label, line?, onClick, expanded? }`: the character is the button, with a speech bubble.

### KnowledgeBaseList
`{ documents: { name, type: "PDF" | "DOCX" | "TXT" | "MD" | "CSV" | "HTML" | "JSON", bytes, loaded, note? }[], bare?, caption? }`. No upload action. Over 5 MB shows in red.

### TestRunTable
`{ runs: { id, check: "Names" | "Interruptions" | "Real speech" | "Handovers" | "Endings", persona, seconds, review: "passed" | "changes" | "waiting", date }[], onListen?, bare? }`.

### CampaignTable
`{ campaigns: { id, name, purpose, hours, total, called, reached, booked, voicemail, retrying, state: "running" | "scheduled" | "done" | "paused", when? }[], onOpen?, bare? }`.

### IntegrationsGrid
`{ connected?: IntegrationName[], only?: IntegrationName[], columns?: "default" | "narrow" }`. The 14 tools in `INTEGRATIONS`; never add one that isn't on talkcaptain.com/integrations.

## Honest demo (`kit/demo/`)

`SampleBadge { children? }` ("Sample"), `DemoModeTag { tone?: "ink" | "light" }`, `TheirData { source, date }`, `DemoModeBar { children, onReset? }` (Reset for our own people only).

## Docs pages (`docs/`)

- `HelpCentre { logoSrc, homeHref?, nav: { label, links: { id, label, href }[] }[], current, toc?: { id, label }[], contact?, banner?, children }`.
- `ArticleHeader { crumbs, title, lede?, updated?, badge? }`; `Prose` styles the article's own HTML.
- `Callout { tone: "note" | "tip" | "limit" | "warning", title?, children }`.
- `CodeBlock { code, filename?, language?, badge? }` *client*, with Copy.
- `Feedback { onAnswer?, demo? }` *client*: "Was this helpful?".
