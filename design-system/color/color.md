# Colour

Mostly calm, one signal colour. Canvas, white and ink carry every page; **coral** `#F04E23` marks the one thing that matters most in a view (the main action, or what's live) and the brand itself (the C's first bar, the Captain).

Values come from the brand tokens and the live site's `globals.css`. Where the site has a colour the tokens don't, it's marked "site".

## Roles

| Role | Hex | CSS variable (`tokens.css`) | Tailwind (`tailwind.css`) | Use |
|---|---|---|---|---|
| **Coral** | `#F04E23` | `--tc-color-coral` | `accent` | The one signal colour: the main action (one per view), live and active states, eyebrows, the focus ring, the C's first bar, the Captain. Never a large background |
| Coral hover | `#D8401A` | `--tc-color-coral-hover` | `accent-hover` | Hover and press on coral fills |
| Coral soft | `#FCE3D9` | `--tc-color-coral-soft` | `accent-soft` | Soft fills: selected items, accent icon chips, text selection, behind the Captain |
| **Ink** | `#121417` | `--tc-color-ink` | `ink` | Headings, strong text, primary buttons, the wordmark; the dark surface |
| Ink hover | `#2B2F36` | site | `ink-hover` | Hover on ink buttons |
| Ink soft | `#4A4F57` | `--tc-color-ink-soft` | `ink-soft` | Body and secondary text |
| Ink faint | `#8A8F97` | `--tc-color-ink-faint` | `ink-faint` | Placeholders, disabled states, decoration and small print that repeats something said elsewhere. About 3:1: never for text people need to read |
| **Canvas** | `#F6F4EF` | `--tc-color-canvas` | `canvas` | The page background (warm off-white); input fills; tiles on a white band |
| **White** (surface) | `#FFFFFF` | `--tc-color-surface` | `surface`, `white` | Cards, panels, menus, modals, white bands, logo backgrounds |
| Surface muted | `#EFECE5` | `--tc-color-surface-muted` | `surface-muted` | Hover fills, muted icon chips, badges, the call card's player bar, quiet sections |
| Line | `#E3DFD6` | `--tc-color-line` | `line` | Every border and divider, 1 px |
| Line strong | `#D6D0C4` | site | `line-strong` | Unplayed waveform bars on muted fills, link underlines, still voice bars on light |
| Wave | `#F2C1B2` | `--tc-color-wave` | `accent-line` | The voice-bar motif's bars on canvas or white; the border of a call card that's playing |
| Success | `#1FB36B` | `--tc-color-success` | `success` | Live, connected and done: dots and ticks only, never text |
| Danger | `#D93A2B` | `--tc-color-danger` | `danger` | Errors, invalid fields, destructive actions, ending a call |
| Nav glass | canvas at 86% | site | `nav-glass` | The sticky nav bar, over a 14 px backdrop blur |

## Balance

About **60% canvas or white, 30% ink, 10% coral**. Coral is a signal: one main action per view.

![The TalkCaptain palette](talkcaptain-palette.png)

## Contrast (WCAG 2.1)

| Pair | Ratio | Use it for |
|---|---|---|
| Ink on canvas | 16.8 : 1 | Any text |
| Ink on white | 18.5 : 1 | Any text |
| Ink soft on canvas | 7.5 : 1 | Body text |
| Ink soft on white | 8.2 : 1 | Body text |
| Ink on coral soft | 15.1 : 1 | Text on soft coral fills |
| Ink on surface muted | 15.6 : 1 | Text in badges and chips |
| White on ink | 18.5 : 1 | Primary buttons, dark bands |
| White at 70% on ink | 9.3 : 1 | Body text on dark bands |
| Coral on ink | 5.1 : 1 | Coral text and accents on dark surfaces |
| Danger on white | 4.6 : 1 | Error messages (13 px and up) |
| Coral on white | 3.6 : 1 | Large text (24 px and up) and short uppercase labels only |
| White on coral | 3.6 : 1 | The accent button's 15 px medium label (see below) |
| Coral on canvas | 3.3 : 1 | Large text and eyebrows only |
| Ink faint on white | 3.3 : 1 | Placeholders and decoration |
| Ink faint on canvas | 3.0 : 1 | Placeholders and decoration |
| Coral on coral soft | 2.9 : 1 | Decorative icons in accent chips only |
| Success on white | 2.7 : 1 | Dots and ticks next to text that says the same |

## Contrast rules

- **Reading text** is ink or ink soft, on canvas, white, coral soft or surface muted.
- **Coral text** on light is for large text (24 px and up) and short uppercase labels such as eyebrows. Never for sentences or links.
- **The accent button** (white on coral, 3.6 : 1) is how the live site sets its one main action, with a 15 px medium label. That passes for large or bold text only, so keep accent buttons to short labels and never use coral for small text buttons. The default button is ink with white text. A darker coral for text isn't part of the brand; don't introduce one.
- **Ink faint** is about 3:1: placeholders, disabled states, decoration, and small metadata that isn't the only place the information appears.
- **Success green** never carries text on its own.
- **Focus** is a 2 px coral outline, 2 px away from the element.

## On dark (ink bands, the CTA band, dark end cards)

| Role | Value |
|---|---|
| Background | Ink `#121417` |
| Headings | White |
| Body text | White at 70% |
| Small notes | White at 55% |
| Outline buttons | A 1 px border of white at 35%, white text; white at 10% on hover |
| The main action | The accent button (coral) |
| The logo | The white version |
| Coral accents | Fine on ink (5.1 : 1) |

Ink is for contrast bands: the closing CTA band, dark story cards, dark video end cards and the visitor's own bubbles in a chat. Behind the Captain, use white, canvas or coral soft; the dark logo videos are the only place he appears on ink.

## The voice-bar motif

Rounded bars like the C's, always led by one coral bar.
- **The voice wave** (animated, [web kit](../web-kit/README.md#the-voice-wave)): wave bars `#F2C1B2` at 45%, the coral lead bar at 70%.
- **Still voice bars** on the site: line strong `#D6D0C4` bars on light surfaces, white at 30% on ink, with one coral bar.
- **On banners and end cards:** wave bars in `#F2C1B2` with a coral first bar, as in [`../social/`](../social/README.md).

The wave colour is for the motif and the playing card's border only. It isn't a fill or text colour.

## Character colours (not UI colours)

| The Captain | Hex | Variable |
|---|---|---|
| Body | `#F04E23` | `--tc-color-captain-body` |
| Highlight | `#FF9A7C` | `--tc-color-captain-body-light` |
| Shade | `#A52C0B` | `--tc-color-captain-body-dark` |
| Cap crown | `#F4F1EC` | `--tc-color-captain-cap-crown` |
| Cap band | `#1A1C21` | `--tc-color-captain-cap-band` |

These exist so the Captain's files and the web kit agree. Never use them in an interface. Amy (orange) and Zoe (pink) carry their colours in their own image files; their colours aren't brand or UI colours either.

## Rules

- **One signal colour.** Success and danger are states, never decoration.
- **No gradient washes,** purple or blue "AI" glows, neon or pastel fields. The Captain's own gloss is the only gradient in the kit. (The live site still carries a few effects the kit doesn't, listed in [layout](../layout/layout.md#site-only-effects); don't copy them.)
- **Never coral as a large background,** and never put the logo or the Captain on coral.

## Files in this folder

`talkcaptain-palette.png` (1600 × 900, the eight core colours with their uses), and copies of `tokens.json` and `tokens.css`, identical to the ones in [`../tokens/`](../tokens/README.md). Don't edit them.
