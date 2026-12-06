# Conversation components

The pieces that show an agent at work: agent cards, call cards, the call player and its transcript, chat bubbles and the chat launcher. They're live on talkcaptain.com; each names its source file in the website's code. Snippets use [`../tokens/tailwind.css`](../tokens/README.md). The core pieces (buttons, cards, chips, inputs) are in [components](components.md).

**Three rules for all of them:**
- **Status is always in words** ("Connecting…", "Live · 0:42", "Jack is thinking…"). Characters, orbs and waveforms are decorative and `aria-hidden`.
- **Every sample call carries its disclosure** from [`facts.md`](../brand/facts.md), word for word, in the player or right under it. A sample is never presented as a customer's call.
- **Demo data is labelled** Sample, and simulated actions Demo mode, with the [badge](components.md#badges-and-pills).

## Agent cards

`src/features/guide/showcase/AgentCard.tsx`. The home hero's three live demo agents: Amy, Jack and Zoe.

- **Card:** white, 28 px radius, 1 px line border; 24 px padding (30 px on top); content centred, 18 px apart. From 900 px wide the three sit in one row (the middle card a little wider, 20 px apart); below that they become a swipeable carousel of cards up to 340 px wide, with dots.
- **Top:** the live character from the [web kit](../web-kit/README.md), 140 to 148 px wide (the featured middle card 150 to 180 px), then the name (21 px medium, `-0.02em`; 24 px on the featured card) and the role (12 px uppercase, `+0.08em`, medium, ink faint).
- **Middle:** at rest, one line about what the agent does (15/1.5 ink soft, 280 px wide at most).
- **Buttons:** two 44 px pills, 15 px medium: "Talk live" (filled, with a waveform icon) and "Hear a call" (white with a 1 px line border).
- **States:** connecting ("Connecting…" with an ink faint dot); live (a pulsing success dot, "Live · 0:42", voice bars, the latest line as a caption, ticks for actions done); hearing a sample (a 3 px progress bar and the current line with its speaker); then "End call" or "Stop listening" on a surface muted pill. When a demo ends: "Talk to Jack" and "Try again".
- **Site-only:** the featured card's tinted border and shadow in the agent's own colour. New work uses the plain card.

```html
<article class="flex h-full flex-col items-center gap-4.5 rounded-band border border-line bg-surface px-6 pt-[30px] pb-6 text-ink">
  <div class="w-[140px]"><!-- <Character who="amy" /> from the web kit --></div>
  <div class="text-center"><h3 class="text-[21px] font-medium tracking-[-0.02em]">Amy</h3>
    <p class="text-[12px] font-medium tracking-[0.08em] text-ink-faint uppercase">Receptionist</p></div>
  <div class="flex w-full gap-2">
    <button class="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-pill bg-ink px-3.5 text-[15px] font-medium whitespace-nowrap text-white">Talk live</button>
    <button class="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-pill border border-line bg-surface px-3.5 text-[15px] font-medium whitespace-nowrap text-ink hover:bg-surface-muted">Hear a call</button>
  </div>
</article>
```

## Call cards

`src/features/calls/IndustryCallCard.tsx`, with `PlayButton.tsx` and `Waveform.tsx`. One sample call per industry, with live captions.

- **Card:** white, 24 px radius, 1 px line border, 24 px padding, 18 px between parts. While it plays, the border turns wave `#F2C1B2` and the icon chip turns accent.
- **Header:** a 44 px icon chip, the title (19/1.25 medium, `-0.015em`) and a subtitle (13 px ink faint).
- **Line:** at rest, one line about the call (15/1.5 ink soft). Playing, the current line, with the speaker's name in medium: the agent in coral, the caller in ink faint. Lines fade in 6 px over 220 ms.
- **Player bar:** a surface muted pill holding the play button (an ink circle, 44 px on phones and 38 px from tablets, coral while playing), a 40-bar waveform (played bars coral, the rest line strong) and the time (12 px ink faint, tabular figures).
- **Footer:** a card-footer link under a 1 px line ("Explore" and the industry).
- **The waveform is a slider:** arrow keys seek 5%, space plays, and it reads out "0:12 of 1:05".

```html
<article class="flex flex-col gap-4.5 rounded-card border border-line bg-surface p-6 text-ink">
  <header class="flex items-center gap-3">
    <span class="flex size-11 shrink-0 items-center justify-center rounded-xl bg-surface-muted text-ink" aria-hidden="true"><!-- 22 px Phosphor icon --></span>
    <div class="min-w-0 flex-1"><h3 class="text-[19px] leading-[1.25] font-medium tracking-[-0.015em]">Dental</h3>
      <span class="mt-0.5 block text-[13px] text-ink-faint">Example call · The call's title</span></div>
  </header>
  <p class="text-[15px] leading-[1.5] text-ink-soft">One line about what happens on the call.</p>
  <div class="flex items-center gap-3 rounded-pill bg-surface-muted py-2 pr-3 pl-2">
    <button class="flex size-11 shrink-0 items-center justify-center rounded-full bg-ink hover:bg-ink-hover tablet:size-[38px]" aria-label="Play dental call">
      <svg width="13" height="13" viewBox="0 0 16 16" fill="#fff" aria-hidden="true"><path d="M4 2.5v11a.8.8 0 0 0 1.2.7l9-5.5a.8.8 0 0 0 0-1.4l-9-5.5A.8.8 0 0 0 4 2.5z"/></svg></button>
    <div class="flex h-7 min-w-0 flex-1 items-center gap-0.5">
      <span class="h-[45%] flex-1 rounded-[2px] bg-accent"></span><span class="h-[80%] flex-1 rounded-[2px] bg-line-strong"></span>
      <!-- 40 bars in all: played bars bg-accent, the rest bg-line-strong -->
    </div>
    <span class="w-[30px] text-right text-[12px] text-ink-faint tabular-nums">1:05</span>
  </div>
  <a href="#" class="group flex min-h-12 items-center justify-between border-t border-line pt-3.5 text-[15px] font-medium text-ink">Explore dental
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" class="transition-transform duration-200 group-hover:translate-x-1"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
</article>
```

## The call player and transcript

`src/features/calls/CallPlayer.tsx`. A full recorded call: a waveform, the agent's actions as they happen, and a transcript that follows along.

- **Frame:** white, 24 px radius, 1 px line border, `shadow-lift`.
- **Header:** the agent's avatar (42 px), the call's title (17/1.3 medium), its context (14 px ink faint) and a [badge](components.md#badges-and-pills): "Real AI call" or "Example call", whichever `facts.md` gives for that kind of call. The site's avatar is a coral orb; new work uses the [Captain](../captain/README.md) instead.
- **Play row:** a 48 px ink play button, a 64-bar waveform (played coral, the rest line) and "0:12 / 1:05" in 13 px ink faint.
- **Actions:** chips for what the agent did (12 px radius, 1 px line, canvas fill, 13/1.3, a green tick, the action in medium and its detail in ink faint), the last three, springing in. Before any: "3 actions happen during this call" in ink faint.
- **Transcript:** a list under a 1 px line. Each line is a button (14 px radius, 10 px padding, 44 px tall at least) that jumps the audio there: the speaker in a 64 px column (12 px medium uppercase, `+0.04em`; agent coral, caller ink faint), the words in 15/1.5. The current line is ink on coral at 7%; lines not yet spoken are at 50%. The list scrolls to keep the current line centred.
- **Footer:** the disclosure from `facts.md`, 12/1.4 ink faint, under a 1 px line.

```html
<li><button class="flex min-h-11 w-full gap-3 rounded-[14px] bg-accent/7 p-2.5 text-left" aria-current="true">
  <span class="w-16 shrink-0 pt-[3px] text-[12px] font-medium tracking-[0.04em] text-accent uppercase">Agent</span>
  <span class="flex-1 text-[15px] leading-[1.5] text-ink">I can book you in for nine tomorrow. Does that work?</span>
</button></li>
<li><button class="flex min-h-11 w-full gap-3 rounded-[14px] p-2.5 text-left opacity-50 hover:bg-surface-muted">
  <span class="w-16 shrink-0 pt-[3px] text-[12px] font-medium tracking-[0.04em] text-ink-faint uppercase">Caller</span>
  <span class="flex-1 text-[15px] leading-[1.5] text-ink-soft">Yes, nine is fine.</span>
</button></li>
```

## Chat

`src/features/guide/ui/GuidePanel.tsx` and `Thread.tsx`. The site guide's conversation, in text or voice.

- **Panel:** white, 24 px radius, 1 px line border, the floating shadow from [layout](../layout/layout.md#elevation); 380 px wide from 640 px, the screen's width minus 24 px below that. The Captain perches on its top-left corner, 100 px wide.
- **Header:** 72 px tall with a 1 px line under it, the agent's name in 15 px medium and the status under it.
- **Thread:** on canvas, 14 × 16 px padding, 8 px between bubbles.
- **Bubbles:** 86% wide at most, 16 px radius, 13 × 9 px padding, 14/1.5. The agent's are white with a 1 px line, on the left, with a 4 px bottom-left corner. The visitor's are ink with white text, on the right, with a 4 px bottom-right corner. A turn spoken aloud carries a small "voice" tag (10 px at 50%).
- **Actions** in the thread: a dashed 1 px line border, white, 12 px radius, 13/1.4, a green tick, the action in medium and its detail in ink faint. **Notes:** 12 px ink faint, centred. **Typing:** three 6 px ink faint dots in an agent bubble, labelled "Jack is typing".
- **Composer:** a 1 px line on top, 12 px padding; a 44 px pill input (canvas fill, 1 px line border, 16 px text) and a 44 px round button: coral with a waveform icon to talk while the box is empty, ink to send once there's text.

```html
<div class="flex flex-col gap-2 bg-canvas px-3.5 py-4">
  <div class="max-w-[86%] self-start rounded-2xl rounded-bl-[4px] border border-line bg-surface px-[13px] py-[9px] text-[14px] leading-[1.5] text-ink">Hi, I'm Jack, TalkCaptain's AI agent. What would you like an agent to handle first?</div>
  <div class="max-w-[86%] self-end rounded-2xl rounded-br-[4px] bg-ink px-[13px] py-[9px] text-[14px] leading-[1.5] text-white">Calls that come in after we close.</div>
</div>
```

## The chat launcher

`src/features/guide/ui/JackDock.tsx`. The Captain himself is the button that opens the chat: no circle around him, 76 px wide on phones and 92 px from tablets, in the bottom-right corner.

- **His speech bubble** points at him: white, 1 px line border, 18 px radius (a pill when it holds one line), the launcher shadow. A 13 px ink soft line about the visitor's problem rotates every few seconds above a fixed "Talk to Jack" in 15 px medium.
- **On a call** the bubble turns ink, with the timer or "Jack is thinking…".
- **Accessibility:** the button's name stays "Talk to Jack"; the rotating lines are `aria-hidden`. With reduced motion, the lines swap without moving.
- **Ask Jack cards** (`src/features/guide/AskJack.tsx`) put a question in the page: a full-width card with a muted icon chip, "Ask Jack, our AI agent" in small ink soft, the question in medium, and a 44 px round arrow that turns ink on hover. No coral: the page's coral stays on the booking.

```html
<button class="group flex items-end" aria-label="Talk to Jack">
  <span class="relative mb-[34%] flex flex-col items-start rounded-[18px] border border-line bg-surface px-4 py-2.5 whitespace-nowrap text-ink shadow-[0_14px_34px_-14px_rgba(18,20,23,0.32)] transition-[translate] duration-200 group-hover:-translate-y-0.5">
    <span class="text-[13px] leading-[1.35] text-ink-soft" aria-hidden="true">A short line about their problem</span>
    <span class="text-[15px] leading-[1.3] font-medium">Talk to Jack</span>
    <span class="absolute top-1/2 -right-[5px] size-2.5 -translate-y-1/2 rotate-45 border-t border-r border-line bg-surface"></span>
  </span>
  <span class="block w-[76px] tablet:w-[92px]"><!-- <Character who="captain" /> from the web kit --></span>
</button>
```

## Voice bars

`src/components/ui/VoiceBars.tsx`. A calm, still arc of 28 rounded bars (5 px wide, 5 px apart) with one coral bar, meaning "live" or "working". Line strong bars on light surfaces, white at 30% on ink. Decorative. The moving version is the [voice wave](../web-kit/README.md#the-voice-wave).
