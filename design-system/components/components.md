# Components

talkcaptain.com is the reference implementation. Every component here is live on it, and each names its source file in the website's code (paths from the site repo's root; that code isn't in this kit). Snippets use the classes from [`../tokens/tailwind.css`](../tokens/README.md); with plain CSS, use the same values from `tokens.css`.

The conversation pieces (agent cards, call cards, the call player and transcripts, chat bubbles, the chat launcher, voice bars) are in [conversation components](conversation-components.md). Screens inside the product use [`../../product-ui-kit/`](../../product-ui-kit/README.md).

## Buttons

`src/components/ui/Button.tsx`. Every button is a pill.

| Variant | Look | Use |
|---|---|---|
| **Primary** (default) | Ink fill, white label; hover `#2B2F36` | Most actions: "Talk live", "Send" |
| **Secondary** | White fill, ink label, 1 px line ring inside; hover surface muted | The second action beside a primary or accent one |
| **Accent** | Coral fill, white label; hover `#D8401A` | **The one main action per view**: usually "Book a free call". On the home hero it's "Talk to an agent", with the booking beside it as secondary (the home hero is `HomeHero.tsx` in `src/sections/`) |
| **Outline on ink** | 1 px border of white at 35%, white label; hover white at 10% | A second action on an ink band (`src/features/guide/AskJack.tsx`) |

- **Size:** 46 px tall (48 px for the button that sends a form), 22 px side padding, label 15/18 px medium with `-0.005em` tracking. An icon sits 8 px from the label.
- **States:** hover lifts the button 1 px; a press settles it and scales it to 0.98 in 100 ms. Colours ease over 300 ms on `ease-spring`. Disabled is 50% opacity. Focus is the global 2 px coral outline, 2 px away.
- **Rules:** never two accent buttons in one view. Labels say what happens, verb first ([voice](../brand/voice-and-copy.md#calls-to-action)). On phones, buttons in a row wrap rather than shrink.

```html
<a href="/book" class="inline-flex h-11.5 items-center justify-center gap-2 rounded-pill bg-accent px-5.5 text-[15px] leading-[18px] font-medium tracking-[-0.005em] text-white transition-[background-color,translate,scale] duration-300 ease-spring hover:bg-accent-hover motion-safe:hover:-translate-y-px motion-safe:active:scale-[0.98]">Book a free call</a>
<!-- Primary: bg-ink text-white hover:bg-ink-hover. Secondary: bg-surface text-ink inset-ring inset-ring-line hover:bg-surface-muted -->
```

## Links

| Link | Look | Source |
|---|---|---|
| **Inline** (in text and articles) | Medium ink text with a 1 px `line-strong` underline, 4 px below; the underline turns ink on hover | `src/mdx-components.tsx` (`A`) |
| **Nav bar** | 15 px medium ink soft; on hover it turns ink and a 1.5 px underline grows from the left (200 ms, `ease-framer`); the current page keeps it | `src/layouts/main/Nav.tsx` |
| **Card footer** | 15 px medium ink, the full width of the card under a 1 px line, with an arrow that moves 4 px right on hover | `src/features/calls/IndustryCallCard.tsx` |

Links to other sites open in a new tab. Never colour a link coral.

```html
<a href="/how-it-works" class="font-medium text-ink underline decoration-line-strong decoration-1 underline-offset-4 transition-colors duration-200 hover:decoration-ink">how it works</a>
```

## Cards and bands

`src/components/ui/Card.tsx`

| Card | Look | Use |
|---|---|---|
| **Card** (default) | White, 1 px line ring drawn inside, 24 px radius, 28 px padding (24 or 32 when needed) | Problem cards, steps, features, forms |
| **Tile** | Canvas fill, no border, 20 px radius | Grouped items on a white band |
| **Raised** | A card plus `shadow-lift` | The booking form; the one raised thing in a view |
| **Ink band** | Ink fill, 28 px radius, white text | The closing CTA band (`src/sections/shared/CtaBand.tsx`), story highlights |
| **Callout** | Ink fill, 18 px radius, 20 × 18 px padding; title 16/1.3 medium white, body 14/1.45 white at 70% | A short dark note beside a form (`src/components/ui/Callout.tsx`) |

The CTA band is 1120 px wide at most, with 24 × 32 px padding on phones and 56 px from tablets, where the copy and the accent button sit side by side. Its H2 is white, its body large text white at 70%, and the note under the button white at 55%.

```html
<article class="flex flex-col gap-4 rounded-card bg-surface p-7 inset-ring inset-ring-line">
  <span class="flex size-11 items-center justify-center rounded-xl bg-surface-muted text-ink" aria-hidden="true"><!-- 22 px Phosphor icon --></span>
  <h3 class="t-h3 text-ink">Inbound calls</h3>
  <p class="t-body text-ink-soft">Day or night, the agent picks up, answers questions, routes what’s urgent and books straight into your calendar.</p>
</article>
```

## Icon chips

`src/components/ui/IconChip.tsx`. A 44 px square with 12 px corners holding a 22 px Phosphor icon (regular weight). Decorative: `aria-hidden`.

- **Muted** (the default): surface muted fill, ink icon.
- **Accent:** coral soft fill, coral icon. For a highlighted or active item, such as a call card while it plays. Not on every card.

```html
<span class="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent" aria-hidden="true"><!-- icon --></span>
```

## Eyebrows

`src/components/ui/Eyebrow.tsx`. A short uppercase label above a section title: 12 px on phones and 13 px from tablets, `+0.08em`, medium, in coral. One to four words, one per section, 16 px above the H2.

```html
<p class="t-eyebrow text-accent">What we do</p>
<h2 class="mt-4 t-h2 text-ink">One team of AI agents for every first conversation.</h2>
```

## Badges and pills

| Piece | Look | Source |
|---|---|---|
| **Label pill** | White, 1 px line ring, pill; 14/1.2 medium ink; 7 px top and bottom, 10 px left, 14 px right; an optional 16 px coral icon | `src/components/ui/Pill.tsx` (above the home headline) |
| **Badge** | Surface muted pill, 12 px medium ink soft, 8 × 3 px padding | `src/features/calls/CallPlayer.tsx` ("Example call") |
| **Status** | An 8 px dot (success when live, ink faint while connecting) that pulses, then the status in 14 px ink soft: "Live · 0:42" | `src/features/guide/showcase/AgentCard.tsx` |

Use the badge for the **Sample** and **Demo mode** labels an honest demo needs. The brand tokens give badges a 9 px radius, but the site sets them as pills; follow the site. The 9 px radius (`rounded-mark`) is for small square chips.

```html
<span class="rounded-pill bg-surface-muted px-2 py-[3px] text-[12px] font-medium whitespace-nowrap text-ink-soft">Sample</span>
```

## Inputs

`src/components/ui/Field.tsx`, `src/components/ui/Checkbox.tsx`

- **Label:** 14/1.2 medium ink, 8 px above the control.
- **Control:** 46 px tall, 12 px radius, canvas fill, a 1 px line ring inside that turns ink on focus (the border is the focus cue; no outline). Text 16 px on phones (so phones don't zoom in) and 15 px from tablets, padding 12 × 14 px, placeholder in ink faint.
- **Textarea:** at least 104 px tall, grows with its text up to 240 px, no resize handle. **Select:** the native arrow hidden, a 16 px chevron 14 px from the right.
- **Error:** the ring turns danger and a 13 px danger message sits under the control, linked with `aria-describedby`.
- **Checkbox:** 18 px, ink when ticked; the whole label (14 px ink soft) toggles it.

```html
<div class="flex flex-col gap-2">
  <label for="email" class="t-label text-ink">Work email</label>
  <input id="email" type="email" class="h-11.5 w-full rounded-xl bg-canvas px-3.5 text-base text-ink inset-ring inset-ring-line outline-none placeholder:text-ink-faint focus:inset-ring-ink tablet:text-[15px]">
</div>
```

## Tables

`src/mdx-components.tsx`, `src/components/ui/Markdown.tsx`. A white box with a 1 px line ring and 20 px corners; on a narrow screen the table scrolls sideways inside it (and the box can take keyboard focus).

- **Header cells:** small medium ink, with a 1 px line under them, 20 × 14 px padding (16 × 12 in compact tables).
- **Cells:** ink soft, aligned to the top, a 1 px line between rows and none under the last.
- No zebra stripes, no vertical rules. Numbers in columns use tabular figures.

```html
<div class="overflow-x-auto rounded-tile bg-surface inset-ring inset-ring-line" tabindex="0" role="region" aria-label="Table">
  <table class="w-full border-collapse text-left t-body">
    <tr><th class="border-b border-line px-5 py-3.5 t-small font-medium text-ink">Step</th></tr>
    <tr><td class="px-5 py-3.5 align-top text-ink-soft">The agent answers</td></tr>
  </table>
</div>
```
