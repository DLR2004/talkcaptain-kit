# TalkCaptain design system

Version 1.0, 6 December 2026. The brand, logo, Captain, colour, type, tokens, layout, components and motion of TalkCaptain, as live on talkcaptain.com.

Read [`brand/facts.md`](brand/facts.md) before you write a word: it holds every claim we may make. Read [`../AGENTS.md`](../AGENTS.md) for the rules that always apply.

## What's inside

| Folder | What | Start with |
|---|---|---|
| `brand/` | Facts, who we are, positioning, personality, the cast; how we write; the 16-page guidelines PDF (`brand/pdf/`) | `facts.md`, `brand-guidelines.md`, `voice-and-copy.md` |
| `logo/` | The full logo, the mark, favicons and app icons, with which file for which job | `README.md` |
| `captain/` | The Captain: master files, 12 expressions, profile pictures, and which expression for which moment | `README.md` |
| `color/` | Roles, hex values, CSS variables, the 60/30/10 balance, contrast, dark surfaces; the palette image and token copies | `color.md` |
| `typography/` | Satoshi, the type scale for desktop, tablet and phone, loading the font, the licence | `typography.md` |
| `tokens/` | Every value for code and design tools: `tokens.json`, `tokens.css` (`--tc-*`), `tailwind.css` (Tailwind 4, the site's names) | `README.md` |
| `layout/` | Content widths, breakpoints, section rhythm, the 8 px grid, radius, elevation, page patterns | `layout.md` |
| `components/` | Buttons, links, cards, icon chips, eyebrows, badges, inputs, tables; agent cards, call cards, transcripts, the chat launcher | `components.md` |
| `icons-and-imagery/` | Phosphor icons, sizes and chips; the imagery we use and never use | `icons-and-imagery.md` |
| `motion/` | Principles, easing, durations, reduced motion; the logo and Captain videos and GIFs | `motion.md`, `README.md` |
| `web-kit/` | The brand's live animations, ready to copy: the logo reveal and E2, the live Captain, Amy and Zoe (React), the voice wave | `README.md` |
| `social/` | Ready-made profile pictures, banners and video end cards per platform | `README.md` |
| `templates/` | Share images, banners, slides, email and end-card templates | `README.md` |
| `documents/` | A4 documents and PDFs in the brand | `README.md` |

**Screens inside the product** (the agent studio, call records, the chat and call widgets) use the product UI kit in [`../product-ui-kit/`](../product-ui-kit/README.md): the same tokens, set more compactly. This system dresses everything that goes out under the TalkCaptain name.

## In one minute

- **Positioning:** TalkCaptain takes ownership of the conversation and moves it to an outcome. Confident, fast, intelligent, human. Never military, never aviation.
- **Logo:** the name with our C: seven voice bars, the first one coral, wearing the Captain's cap. Use the files; never retype the name.
- **The Captain:** a glossy coral pebble in a white cap, with plain black eyes and one small mouth. He's the face of the agent, and the only character who wears the cap.
- **Colour:** canvas `#F6F4EF`, white and ink `#121417` carry the page. Coral `#F04E23` is the one signal colour: about 10%, one main action per view, never a large background.
- **Type:** Satoshi. Medium 500 for headings and labels, Regular 400 for text. Bold 700 is the logo's only.
- **Shape:** everything rounded: pill buttons, 24 px cards, 20 px tiles, 28 px bands. 1 px `#E3DFD6` borders and at most one soft shadow.
- **Motion:** calm and short, eased `cubic-bezier(0.4, 0, 0.25, 1)`. Loops stay under 10 s, and reduced motion always gets the still.
- **Words:** plain, outcome first, honest about limits: the agent handles the first conversation and people close. Facts only from `facts.md`.

## Where the values come from

- **The live site wins for UI values.** talkcaptain.com is the reference implementation. Where the brand tokens and the site differ, the guides say so and follow the site.
- **The brand files are copies.** Everything in `logo/`, `captain/`, `motion/`, `social/`, `color/`, `web-kit/`, `brand/pdf/`, `tokens/tokens.json` and `tokens/tokens.css` is copied byte for byte from the brand system. Never edit, redraw or re-export them here. For a new size, format or expression, ask a person on the TalkCaptain team.
- **Satoshi is not in this repo.** It's licensed from Fontshare and loaded from the Fontshare API; see [typography](typography/typography.md).

## For developers

- **Plain CSS:** link `tokens/tokens.css`, then use `var(--tc-color-coral)`, `var(--tc-radius-card)`, `var(--tc-ease-standard)`.
- **Tailwind 4:** the Satoshi import first, then `@import "tailwindcss";` and `@import "./tokens/tailwind.css";` (the exact lines are in [the tokens guide](tokens/README.md)). You get the site's own classes: `bg-ink`, `text-accent`, `rounded-card`, `t-h2`, `tablet:`.
- **Components** name the file each comes from in the website's code (`src/components/ui/Button.tsx` and so on). That code isn't in this repo; the guides give the values and a markup snippet for each.
- **Animations:** copy `web-kit/` into your app as a vendored folder and follow [its guide](web-kit/README.md). Don't rebuild the logo animation or the Captain.
