# Layout, spacing and shape

Lots of room, soft corners, one column of attention at a time. Every value here is from the live site (`src/app/globals.css`, `src/components/ui/Section.tsx`, `Container.tsx`, `Card.tsx`); talkcaptain.com is the reference.

## Breakpoints

| Name | From | Tailwind |
|---|---|---|
| Phone | 0 (the base) | no prefix |
| Tablet | 810 px | `tablet:` |
| Desktop | 1200 px | `desktop:` |

Mobile first: write the phone layout, then change it at `tablet:` and `desktop:`. Tailwind's default breakpoints (`sm`, `md`, `lg`) are switched off in [`tailwind.css`](../tokens/README.md), so only these two exist.

## Widths

| Token | Width | Use |
|---|---|---|
| `max-w-content` | 1120 px | Section content: grids, cards, the CTA band |
| `max-w-bar` | 1200 px | The nav bar (1120 plus 40 px padding each side) |
| `max-w-hero` | 920 px | The home hero's copy column |
| `max-w-headline` | 900 px | An index page's title when nothing sits beside it |
| `max-w-lede` | 680 px | The intro under a hero title; text blocks with a body large intro |
| `max-w-title` | 640 px | Section title blocks (eyebrow and H2) |

Side padding on every band: **20 px on phones, 32 px on tablets, 40 px on desktop** (`px-5 tablet:px-8 desktop:px-10`).

## Spacing

An **8 px grid**, with 4 px steps inside tight UI (chips, badges, list rows). Tailwind's spacing unit is 4 px, so `p-6` is 24 px and `pt-30` is 120 px.

**Section rhythm** (top and bottom padding, phone / tablet / desktop):

| Step | Phone | Tablet | Desktop | Where |
|---|---|---|---|---|
| Home sections | 72 | 96 | 120 | Every section of the home page |
| Inner page sections | 64 | 88 | 104 | Sections on every other page |
| Home hero | 48 top, 16 bottom | 72, 24 | 88, 40 | The home hero |
| Index page hero | 44, 40 | 64, 56 | 80, 72 | Index pages (industries, integrations, how it works) |
| Under a hero | 8 | 16 | 24 | The first block under an index hero |
| Before the CTA band | 24 | 32 | 40 | The closing band after content |

The brand's short form is **120 / 96 / 72** vertical and **40 / 32 / 20** sides; the home page uses exactly that, and inner pages are a step tighter.

**Inside sections:**

| Between | Value |
|---|---|
| Eyebrow and title | 16 px (12 px in tight blocks) |
| Hero parts (eyebrow, title, intro, buttons) | 22 px |
| A section header and its content | 48 px |
| Cards in a grid | 12 px on phones, 16 px on tablets, 20 px on desktop |
| Buttons side by side | 12 px |
| Inside a card | 24 to 32 px (`p-6` to `p-8`); 28 px by default |

Grids collapse: three or four columns on desktop, two on tablets, one on phones.

## Radius

Everything is rounded. No sharp corners.

| Token | Value | Use |
|---|---|---|
| `rounded-pill` | 100 px | Buttons, label pills, badges, the chat input, the call card's player bar |
| `rounded-band` | 28 px | Large bands: the CTA band, ink story cards, the hero agent cards, menu panels |
| `rounded-card` | 24 px | Cards, the call player, the chat panel |
| `rounded-tile` | 20 px | Canvas tiles on a white band, tables |
| `rounded-mark` | 9 px | Small square chips (32 px tool chips) |

In-between radii from Tailwind's own scale, as the site uses them: 12 px (`rounded-xl`) for icon chips, inputs and action chips; 14 px for transcript rows; 16 px (`rounded-2xl`) for chat bubbles, with a 4 px corner on the side of the speaker; 18 px for the ink callout.

## Elevation

- **Borders first.** Surfaces separate with a 1 px line (`#E3DFD6`), drawn inside the box so it never adds height: `inset-ring inset-ring-line` on cards, `line-t` and `line-b` for rules on bands.
- **One soft shadow** for raised things: `shadow-lift`, `0 24px 60px 0 rgb(18 20 23 / 0.06)`. The booking form, the call player, a featured story on hover.
- **Floating layers** (they sit over the page, so the site gives them a deeper shadow): the chat panel `0 30px 80px -20px rgba(18, 20, 23, 0.28)`, menu panels `0 32px 80px -28px rgba(18, 20, 23, 0.32)`, the launcher's speech bubble `0 14px 34px -14px rgba(18, 20, 23, 0.32)`.
- **Never** hard shadows, coloured glows or stacked shadows on cards.

## Page patterns

1. **Nav:** sticky, 64 px tall on phones and 72 px from tablets, canvas at 86% over a 14 px blur, with a 1 px line along the bottom. In-page anchors land 72 px below the top so the nav never covers them.
2. **Hero:** on the home page, centred: a white label pill, the display headline, a body large intro (680 px), the accent button and a secondary button, then the live agent cards. On index pages, left-aligned: eyebrow, display title, intro and buttons, 22 px apart, with a visual beside them from 1200 px (40 px gap).
3. **Sections:** on canvas, or on a white band with 1 px line rules drawn inside its edges. A section opens with eyebrow and H2 on the left and a short intro on the right, aligned to the bottom (stacked on phones).
4. **Every section shows something:** a call player, an agent card, a product screen, a flow diagram. Text-only sections are the exception, not the rule.
5. **The close:** most pages end with the ink CTA band: 1120 px wide, 28 px corners, H2 and intro in white, the accent button "Book a free call".
6. **Footer:** canvas with a 1 px line on top and the voice wave behind it.
7. **The guide:** the Captain (as Jack) stands in the bottom-right corner as the chat launcher on every page.

On phones, content stacks in one column and buttons wrap; nothing scrolls sideways except wide tables, which scroll inside their own rounded box.

## Site-only effects

The live site still carries these effects from its earlier design. They aren't kit tokens, they break the no-glow rule, and new work doesn't copy them:
- **A coral soft fade** at the top of each hero (`glow-home`, `glow-page`, `glow-book` in `globals.css`). New heroes sit on flat canvas.
- **The coral orb,** a shaded sphere (`orb-coral`, `orb-agent`) that stands in for the agent in the call player's header, with its breathing and pulsing animations. New work uses the Captain or the [mark](../logo/README.md) instead.
- **The featured agent card's tint:** a gradient border and a shadow in the agent's own colour (`src/features/guide/showcase/AgentCard.tsx`). New work uses the plain agent card.
- **The playing call card's coral shadow,** `0 24px 50px -24px rgba(240, 78, 35, 0.35)` (`src/features/calls/IndustryCallCard.tsx`). New work marks the playing card with its wave border alone.

See also: [components](../components/components.md), [tokens](../tokens/README.md), [typography](../typography/typography.md).
