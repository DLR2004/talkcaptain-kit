# Logo

Three parts, one character: **the name** (the full logo), **the mark** (the C with its cap) and **the face** (the Captain, in [`../captain/`](../captain/README.md)). The logo and the mark are locked. Use the files here; never redraw, retype or re-export them.

## How it's built

- **The wordmark** is Satoshi Bold, outlined. Never retype it.
- **The C** is seven rounded voice bars, the first one coral, set at 1.2 times the capital height. There are 9 units of space after the k and 8 before the a.
- **The cap** sits tipped back on the C, so the bars stay readable.
- **The C is a voice and the cap is the Captain.** When the logo animates, the C becomes the Captain.

## Which file

| Use | File |
|---|---|
| Website header, documents, decks, banners, on white or canvas | `full-logo/talkcaptain-logo-color.svg` |
| The same on ink or a dark photo with a calm area | `full-logo/talkcaptain-logo-white.svg` |
| Where SVG isn't accepted (slides, Word, some email tools) | `full-logo/talkcaptain-logo-color-600w.png` (600 × 160), `-1200w.png` (1200 × 320), `-2400w.png` (2400 × 639); the same three in `-white-` |
| The mark: the collapsed sidebar, the company's avatar in a product, document corners, merchandise, anywhere the name is already nearby | `single-logo/talkcaptain-mark-color.svg`, `single-logo/talkcaptain-mark-white.svg` |
| The mark where SVG isn't accepted | `single-logo/talkcaptain-mark-color-256.png`, `-512.png`, `-1024.png`; the same three in `-white-` |
| App icons and installed web apps (1024 × 1024, the mark on a square) | `single-logo/app-icon-white-1024.png`, `app-icon-canvas-1024.png`, `app-icon-ink-1024.png` |
| Browser tab icon | `favicon/small-mark.svg` (what talkcaptain.com serves as its tab icon) |
| Tab icons where SVG isn't accepted | `favicon/favicon-16.png`, `favicon-32.png` (both the small mark) |
| Larger icons: shortcuts, Apple touch icon, web app manifest | `favicon/favicon-48.png`, `favicon-180.png` (Apple touch icon), `favicon-192.png`, `favicon-512.png` (manifest) |
| The full mark as an icon at 48 px and up | `favicon/favicon.svg` |

- **`color`** goes on light backgrounds (ink bars and letters, the coral first bar). **`white`** goes on dark ones (white bars and letters, the coral first bar).
- **The small mark** is five bold bars with no cap, made for 16 and 32 px, where the cap and seven bars would blur together. From 48 px up, always use the full mark.
- **The SVGs** use gradients and a soft blur for the cap's 3D look. They render perfectly in browsers. If a tool flattens SVGs, use the PNGs.

A web page's head, as on talkcaptain.com:

```html
<link rel="icon" href="/small-mark.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/favicon-180.png">
```

## Clear space and size

- **The full logo:** keep at least x clear on every side, where x is the height of the lowercase "a".
- **The mark:** keep a quarter of the mark's height clear on every side.

| Asset | Smallest on screen | Smallest in print |
|---|---|---|
| Full logo | 120 px wide | 30 mm wide |
| The mark | 48 px | 12 mm |
| Small mark (no cap) | 16 to 32 px | under 12 mm |
| The Captain | 40 px | 10 mm |

## Backgrounds

- **White, canvas or ink.** On ink, use the white version.
- **Never on coral:** the coral first bar disappears.
- **Never on busy images or gradients.** On a dark photo, only where it has a calm area.
- **On dark backgrounds the cap's ink band blends into the background.** That's expected.

## Don't

- Stretch, squash, rotate or recolour the logo.
- Swap the C for a plain letter, or redraw it.
- Retype the name in Satoshi or any other font.
- Add shadows or any other effect.
- Put the logo on coral, on a busy image or inside a badge (the app icons are the only squares).
- Put the Captain in front of the logo.
- Add the mark next to the name: the C is already in it.

## In products

- **App header and sign-in:** the full logo, at least 120 px wide.
- **Collapsed sidebar and small spaces:** the mark, at least 48 px.
- **Favicon and app icon:** the files in `favicon/` and `single-logo/app-icon-*`.

## In motion

The logo has two web animations and a set of videos. All of them end on (or rest on) the official logo, and all of them have a still version for people who ask for reduced motion.

| Animation | What happens | Use it for | Files |
|---|---|---|---|
| **The reveal** | The name builds, the C's voice bars rise and the cap drops on. 1.6 s, plays once, then rests as the logo. | The website or app header on a full load, sign-in, a splash | [`../web-kit/logo/`](../web-kit/README.md) `logo-reveal-*.svg` |
| **E2, the signature animation** | The C turns into the Captain inside the name, says hello and turns back. The SVG loops every 9 s. | Big moments on their own: sign-in and sign-up heroes, onboarding, empty states, 404, the about page | [`../web-kit/logo/`](../web-kit/README.md) `logo-e2-*.svg` |
| **Videos and GIFs** | E2 (6.5 s), logo to Captain (9 s, for social), the intro and the states | Video end cards, presentations, social intros and outros, email (GIF) | [`../motion/logo/`](../motion/README.md) |

How to place, size and frame the animated SVGs: [web kit](../web-kit/README.md). Timing and easing: [motion](../motion/motion.md).
