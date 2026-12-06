# Typography

Satoshi, set tight and plain. One family does everything: headings, text, labels and the interface. It's also the wordmark's typeface (outlined in the logo files), so the logo and the page speak the same language.

| Role | Weight |
|---|---|
| Headings, labels, buttons, emphasis | **Medium 500** |
| Body text and everything else | **Regular 400** |
| The wordmark | Bold 700, outlined inside the logo files only. Never set text in 700 |

## Loading Satoshi

Satoshi is licensed from Fontshare. **The font files are never committed to this repository and never sent to anyone.** Web pages and HTML templates load it from the Fontshare API:

```html
<link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700&display=swap">
```

Or in CSS, as the first line of the stylesheet:

```css
@import url("https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700&display=swap");

body {
  font-family: "Satoshi", ui-sans-serif, system-ui, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
```

- **Fallback:** `ui-sans-serif, system-ui, sans-serif`. The layout must still hold with the fallback; never substitute another display font.
- **PDFs may embed Satoshi** (Chrome does this when it prints a page that loaded it). Sending a PDF is fine; sending the font files is not.
- **Documents and decks on your own machine:** install Satoshi from fontshare.com. If a tool can't use it, keep the sizes and weights and let it fall back to the system sans-serif.
- **In a Tailwind project,** [`../tokens/tailwind.css`](../tokens/README.md) sets `--font-sans` to the same stack. Put the `@import url(…)` line above `@import "tailwindcss"`, or the `<link>` in the page's head: an `@import` anywhere but the top of a stylesheet is ignored.

## The scale

Size / line height, with tracking. Phone is the base; tablet from 810 px; desktop from 1200 px. Values are the live site's (`globals.css`), which match the brand tokens except where noted.

| Style | Desktop | Tablet | Phone | Weight | Tailwind | Use |
|---|---|---|---|---|---|---|
| **Display** | 76/1.02, `-0.04em` | 56/1.04, `-0.035em` | 42/1.06, `-0.03em` | 500 | `t-display` | The page title (h1) in heroes. Marketing only |
| **Heading 2** | 52/1.06, `-0.035em` | 42/1.08, `-0.03em` | 34/1.1, `-0.025em` | 500 | `t-h2` | Section titles, the CTA band. Marketing only |
| **Heading 3** | 22/1.25, `-0.015em` | 21/1.25, `-0.015em` | 20/1.3, `-0.01em` | 500 | `t-h3` | Card titles, article subheads; page titles inside the product |
| **Body large** | 19/1.5, `-0.005em` | 18/1.5, `-0.005em` | 17/1.5, `0` | 400 | `t-body-lg` | Intros under titles, article text, empty states |
| **Body** | 16/1.55 | 16/1.55 | 15/1.55 | 400 | `t-body` | Default text and interface text |
| **Small** | 14/1.45 | 14/1.45 | 13/1.45 | 400 | `t-small` | Dense tables, metadata, card notes |
| **Eyebrow** | 13/1.2, `+0.08em` | 13/1.2, `+0.08em` | 12/1.2, `+0.08em` | 500 | `t-eyebrow` | Uppercase section labels, in coral |

- **Where the sources differ:** the site tracks body large at `-0.005em` from tablet up; the brand tokens say `0`. Follow the site.
- **Balanced headings:** display and H2 use `text-wrap: balance`, and so does body large (the site balances every intro paragraph).

### Interface sizes (one size on every screen)

| Style | Size / line height | Weight | Tailwind | Use |
|---|---|---|---|---|
| Button label | 15/18 px, `-0.005em` | 500 | (in the button) | Every button |
| Label | 14/1.2 | 500 | `t-label` | Form labels, breadcrumbs, footer column titles |
| Subhead | 16/1.2 | 400 | `t-subhead` | One-line subtitles; H3 inside articles |
| Note | 13/1.2 | 400 | `t-note` | Small print under a button, field errors |
| Inputs | 16 px on phones, 15 px from tablet | 400 | (in the field) | 16 px stops phones zooming into a field when it's tapped |

## Rules

- **Satoshi only.** Medium 500 for headings, labels and emphasis; Regular 400 for text. Never 700 outside the logo, never italics.
- **Sentence case** everywhere. Uppercase only for eyebrows and short labels (such as the speaker names in a transcript).
- **Tight headings, open text.** Headings get negative tracking and tight line height; body text gets 1.5 to 1.55 and normal tracking.
- **Keep lines readable.** Intros stop at 680 px wide, title blocks at 640 px.
- **Emphasis** is weight 500 in ink, not italics, underlines or colour. Links are the only underlined text.
- **Colour carries hierarchy:** ink headings, ink soft text, ink faint only for small print that repeats something said elsewhere.
- **Numbers** that change or line up (timers, durations, prices in a proposal, table columns) use tabular figures: `font-variant-numeric: tabular-nums`.
- **No all-caps headlines.**

See also: [colour](../color/color.md), [layout](../layout/layout.md), [components](../components/components.md).
