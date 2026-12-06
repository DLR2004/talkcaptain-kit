# Tokens

The values every design and every build uses. Three files, two vocabularies: the brand's own names (`coral`, `--tc-*`) and the live site's Tailwind names (`accent`). The table below maps one to the other.

| File | For | What's in it |
|---|---|---|
| `tokens.json` | Design tools, token pipelines, anyone who wants the notes | Colours with what each is for, Satoshi and the type scale, radius, shadow, layout, motion timing, and the locked logo values. Brand tokens v1.0, 3 October 2026 |
| `tokens.css` | Plain CSS and HTML templates | The same values as CSS variables, `--tc-*` |
| `tailwind.css` | Tailwind 4 projects | The site's `@theme` (colours, breakpoints, radius, shadow, eases, widths) and its text styles, as in talkcaptain.com's `src/app/globals.css` |

`tokens.json` and `tokens.css` are copies from the brand system, identical to the pair in [`../color/`](../color/color.md). Never edit them here. `tailwind.css` is written for this kit from the site's code.

## Using them

**Plain CSS:**

```html
<link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700&display=swap">
<link rel="stylesheet" href="tokens.css">
<style>
  body { background: var(--tc-color-canvas); color: var(--tc-color-ink); font-family: var(--tc-font-sans); }
  .card { background: var(--tc-color-surface); border: 1px solid var(--tc-color-line); border-radius: var(--tc-radius-card); }
</style>
```

**Tailwind 4** (the font import must be the first line, or it's ignored):

```css
@import url("https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700&display=swap");
@import "tailwindcss";
@import "./tailwind.css";
```

Then write the site's classes: `bg-canvas text-ink`, `bg-accent hover:bg-accent-hover`, `rounded-card inset-ring inset-ring-line`, `t-h2`, `tablet:px-8`. Like the site, `tailwind.css` clears Tailwind's default colours and breakpoints, so `bg-red-500` and `md:` don't exist; only brand values do. Tailwind's spacing (4 px a step) and its in-between radii (`rounded-xl` 12 px, `rounded-2xl` 16 px) stay as they are, because the site uses them.

## The two vocabularies

| Brand token | `tokens.css` | Tailwind theme variable | Class, for example |
|---|---|---|---|
| coral | `--tc-color-coral` | `--color-accent` | `bg-accent`, `text-accent` |
| coral-hover | `--tc-color-coral-hover` | `--color-accent-hover` | `hover:bg-accent-hover` |
| coral-soft | `--tc-color-coral-soft` | `--color-accent-soft` | `bg-accent-soft` |
| wave | `--tc-color-wave` | `--color-accent-line` | `border-accent-line` |
| ink | `--tc-color-ink` | `--color-ink` | `bg-ink`, `text-ink` |
| ink-soft | `--tc-color-ink-soft` | `--color-ink-soft` | `text-ink-soft` |
| ink-faint | `--tc-color-ink-faint` | `--color-ink-faint` | `placeholder:text-ink-faint` |
| canvas | `--tc-color-canvas` | `--color-canvas` | `bg-canvas` |
| surface | `--tc-color-surface` | `--color-surface` | `bg-surface` |
| surface-muted | `--tc-color-surface-muted` | `--color-surface-muted` | `bg-surface-muted` |
| line | `--tc-color-line` | `--color-line` | `inset-ring-line`, `border-line` |
| success | `--tc-color-success` | `--color-success` | `bg-success` |
| danger | `--tc-color-danger` | `--color-danger` | `text-danger` |
| radius mark, tile, card, band, pill | `--tc-radius-*` | `--radius-*` | `rounded-card`, `rounded-pill` |
| shadow lift | `--tc-shadow-lift` | `--shadow-lift` | `shadow-lift` |
| ease-standard | `--tc-ease-standard` | `--ease-standard` | `ease-standard` |
| ease-bounce | `--tc-ease-bounce` | `--ease-bounce` | `ease-bounce` |
| font | `--tc-font-sans` | `--font-sans` | `font-sans` (the default) |

## What `tokens.json` doesn't have

The live site uses these, so `tailwind.css` has them. In plain CSS, use the values directly.

| Token | Value | Use |
|---|---|---|
| `--color-ink-hover` | `#2B2F36` | Hover on ink buttons |
| `--color-line-strong` | `#D6D0C4` | Unplayed waveform bars on muted fills, link underlines |
| `--color-nav-glass` | `rgb(246 244 239 / 0.86)` | The sticky nav, over a 14 px blur |
| `--breakpoint-tablet`, `--breakpoint-desktop` | 810 px, 1200 px | The two breakpoints |
| `--container-content`, `-bar`, `-hero`, `-headline`, `-lede`, `-title` | 1120, 1200, 920, 900, 680, 640 px | Widths (see [layout](../layout/layout.md#widths)) |
| `--ease-spring` | `cubic-bezier(0.22, 1, 0.36, 1)` | Button hovers and presses, scroll reveals |
| `--ease-framer` | `cubic-bezier(0.44, 0, 0.56, 1)` | Link and colour transitions |
| `t-note`, `t-label`, `t-subhead` | 13/1.2, 14/1.2 medium, 16/1.2 | Interface text styles (see [typography](../typography/typography.md#interface-sizes-one-size-on-every-screen)) |

## What `tailwind.css` leaves out

- **`ease-out` and `ease-in`** from `tokens.json` (`cubic-bezier(0.45, 0, 0.2, 1)` and `cubic-bezier(0.6, 0, 0.8, 0.4)`): in Tailwind those names would replace the defaults the site still uses. They're the curves inside the logo animations; use `--tc-ease-out` and `--tc-ease-in` from `tokens.css` if you need them.
- **The Captain's colours** (`--tc-color-captain-*`): character colours, never UI colours.
- **The logo geometry and Captain timing** in `tokens.json` (`logo`, `motion.pose`, `motion.idle-sway`, `motion.blink`): they describe the locked files and the web kit; you never set them yourself. See [motion](../motion/motion.md).
- **The site's hero fade and coral orb,** with the orb's breathing and pulsing animations: site-only, not kit tokens (see [layout](../layout/layout.md#site-only-effects)). Also the 60 s drift of the client logo strip, since client logos aren't in this repo.

## Where the sources differ

The live site wins for UI values. Today the only difference in shared values is body large's tracking (the site uses `-0.005em` from tablet up; `tokens.json` says `0`), and `tailwind.css` follows the site. What each value is for is in the guides: [colour](../color/color.md), [typography](../typography/typography.md), [layout](../layout/layout.md), [motion](../motion/motion.md).
