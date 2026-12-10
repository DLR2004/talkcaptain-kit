# TalkCaptain product UI kit

Version 1.0, 6 December 2026. The screens inside TalkCaptain's product and the conversation widgets on a client's site: React 19 and Tailwind 4 parts in the brand, four sample screens, a help centre, and the honest-demo labels.

**Open `index.html`** for the visual guide (it works from disk). For the clickable version, run the playground (below).

## Brand or this kit?

| Making | Use |
|---|---|
| talkcaptain.com, a landing page, a document, deck, email or social image | The brand: [`../design-system/`](../design-system/README.md) |
| A screen inside the product or a demo: call records, outbound lists, the knowledge base, test calls | **This kit** |
| The chat panel and launcher, or a live call panel, on any page | **This kit** (the conversation parts) |
| The product's help centre or a help article | **This kit**: the docs pages in `docs/` |
| A client's own website or product | Neither. It keeps the client's brand; only our widget sits on it |

Same tokens as the site, set for screens: canvas, white cards with a 1 px line, ink pill buttons, coral for the one main action, everything rounded, Satoshi 500 and 400, Phosphor regular icons.

## Copy parts into a product

1. **Copy** `kit/` into the app (e.g. `src/kit/`), and `docs/` beside it if you need help pages. The kit needs React 19, Tailwind 4 and `@phosphor-icons/react` (icons come from its `dist/ssr` entry, so parts work in server and client components). Nothing imports a router, a motion library or a class merger.
2. **Tokens.** In the global stylesheet: `@import "tailwindcss";` then `@import "./kit/tokens.css";`. It clears Tailwind's colours and breakpoints, so only brand values exist and only `tablet:` (810 px) and `desktop:` (1200 px).
3. **Satoshi** loads from Fontshare in the page head, never from files in the repo: `<link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700&display=swap">`. The fallback is `ui-sans-serif, system-ui, sans-serif`.
4. **Brand files.** Copy, never redraw: `talkcaptain-logo-color.svg` and `talkcaptain-mark-color.svg` from `../design-system/logo/`, the Captain's expressions from `../design-system/captain/expressions/`, into the app's public folder, and pass their URLs (`AppShell logoSrc markSrc`, `EmptyState captainSrc`).
5. **The live Captain and the voice wave** come from [`../design-system/web-kit/`](../design-system/README.md): copy `character/` and `wave/` unchanged, import their CSS once, and put `characters/<who>/*.webp` at `/characters/` (where `Character.tsx` loads them). Kit parts take the character and the wave as props, so the kit itself never depends on them.
6. **Toasts.** Put `<Toaster />` once near the root; call `toast("Saved")`.
7. **Build** screens from `AppShell`, `PageHeader`, `Card` and the conversation parts. Start from the nearest sample in `samples/`. Props for every part: [`parts.md`](parts.md).

## What's inside

| Path | What |
|---|---|
| `kit/tokens.css` | The tokens as a Tailwind 4 `@theme`, from `../design-system/tokens/`, plus the floating shadows, text styles (`t-title`, `t-card`, `t-figure`, `t-body`, `t-ui`, `t-label`, `t-note`, `t-eyebrow`) and motion |
| `kit/ui/` | Interface parts: Button, IconChip, Card, Badge and StatusDot, Input, Select, SearchInput, Toggle, Tabs, Table, AppShell and TopBar, PageHeader, StatCard, EmptyState, Toast, Modal, Tooltip |
| `kit/conversation/` | AgentCard, CallRow, CallDetail, TranscriptLine, PlayButton and Waveform, LiveCallPanel, ChatPanel and ChatLauncher, KnowledgeBaseList, TestRunTable, CampaignTable, IntegrationsGrid |
| `kit/demo/` | SampleBadge, DemoModeTag, DemoModeBar, TheirData |
| `kit/lib/` | `cn`, `formatTime`, `formatBytes`, the toast store, `usePlayback` |
| `kit/index.ts` | Imports from one place: `import { Button, CallDetail } from "@/kit"` |
| `docs/` | The docs pages: HelpCentre, ArticleHeader, Prose, Callout, CodeBlock, Feedback, and `sample-article.tsx` |
| `samples/` | Four screens with made-up data: `studio/`, `call-record/`, `live-test/`, `website-chat/`; `data.ts` holds it all |
| `app/`, `package.json` | The playground: a Next.js 16 app that runs the samples, the help centre and the parts gallery |
| `index.html`, `assets/screens/` | The visual guide and its screenshots (1440 and 390 px wide) |
| `scripts/` | `sync-brand.mjs` (copies the brand files the playground needs), `screens.mjs` (the screenshots) |

## Docs pages

A help centre or help article for the product uses the same tokens as its screens, so the docs and the app read as one product. `docs/sample-article.tsx` is a whole page: "What to send for your agent's knowledge base", built from the facts file, with a sidebar, "On this page", callouts, a sample file in a code block and "Was this helpful?".

- **One page, one job:** a how-to, a reference or a limit explained. Write it by hand in JSX inside `<Prose>`, or render Markdown into it; give each h2 an id for "On this page".
- **Say what it doesn't do yet** in a `limit` callout (ink), in the facts file's words.
- **A made-up file or list carries Sample.** Never invent an API, a webhook or a setting for a code block.
- **Feedback is Demo mode** until it's wired to something that stores the answer.
- How to write and structure the pages: [`../documentation/`](../documentation/).

## The honest-demo rules

1. **Show only what the product does.** Every capability on a screen is in [`facts.md`](../design-system/brand/facts.md), in its words.
2. **Three labels, at the point of use:** **Sample** (made-up data), **Demo mode** (a simulated action, such as playback with no audio), **Their data** (a client's real data, with where and when it came from). A figure with no label claims to be real. A demo screen opens with the `DemoModeBar`.
3. **Client dashboards: only what the facts file says.** The facts file says: "Each client gets a dashboard with every call's recording, transcript and summary, under your brand if you're a partner." The samples are still TalkCaptain's own demo workspace, where the demo agents take test calls about fictional businesses. Label them as product and demo screens, never as a named client's live account.
4. **The cast.** Amy (receptionist), Jack (sales qualifier, drawn by the Captain) and Zoe (customer support) are AI demo agents, never people and never a client's own agent. One live Captain per screen; stills elsewhere.
5. **Calls.** Every call keeps a recording and a transcript; a summary appears only when a review step ran, never for calls under 15 seconds or voicemail. A sample call carries "Example call. Both voices are AI. Business details are fictional." word for word, and never the "Real AI call" badge unless it is one. Callers are personas, never named.
6. **Documents.** No upload button: "You can't upload documents yourself yet. We load them for you." Only the seven file types, up to 5 MB each.
7. **Tests** are reviewed by a person, never scored. **Outbound lists** show calling hours, retries and voicemail as an outcome.
8. **Integrations** are the 14 tools on talkcaptain.com/integrations, by name with a Phosphor icon for what each does. Never a third-party logo, including Phosphor's own brand icons.
9. **Disclosure.** A chat panel shows its AI line under the header, always in view, and a person is one tap away.
10. **Fictional businesses** only, with names that read as made up, phone numbers from the range reserved for drama (01632 960xxx), and no real client's name, figure or domain.

## Accessibility

- **Status is always in words** beside a dot, a character or a wave ("Live · 0:42", "Jack is thinking…"). Characters, the wave and waveform bars are decorative and `aria-hidden`.
- **Keyboard:** tabs move with the arrow keys; the waveform is a slider (arrows seek 5%, Space plays); table rows that open something take Enter; the modal is a native `<dialog>`; the phone menu closes on Escape. Focus is a 2 px coral outline, 2 px away.
- **Targets:** buttons 46 px (small ones 40 px), rows at least 44 px, round icon buttons 44 px around a 36 px circle.
- **Contrast:** text is ink or ink soft (8.3:1 on white). Ink faint (about 3:1) is only for placeholders and separators. Two brand choices sit below 4.5:1 at 12 px: the coral eyebrow and the coral agent label in transcripts; the words beside them carry the same meaning.
- **Reduced motion:** every animation stops, the live characters hold their resting face, and the wave stands still.
- **Phones:** tables become lists instead of scrolling sideways; inputs use 16 px text so phones don't zoom.

## Taste rules

- One coral action per view. Ink for everything else that's primary; white for the second action.
- Borders first: 1 px `line`, drawn inside. One soft shadow (`shadow-lift`) for the one raised thing; `shadow-float` only for layers over the page.
- Status colours only for real states: green for live and done, red for errors and ending a call. Never coral for a status.
- No charts with invented trends, no gradient washes, no glows, no sci-fi imagery, no stock photos. The visual comes from the product: calls, transcripts, the Captain.

## The playground

In `product-ui-kit/`:

- `npm install`, then `npm run dev` (port 3320). Production: `npm run build && npm start` (port 3321). Type check: `npm run typecheck`.
- `npm install` (and every dev, build and type check) runs `scripts/sync-brand.mjs`, which copies the web kit to `vendor/web-kit/`, its character images to `public/characters/` and the logo, mark and Captain expressions to `public/brand/`, byte for byte. The copies are git-ignored; edit the brand files, never the copies.
- Routes: `/` (the index), `/studio`, `/call`, `/live`, `/chat`, `/docs`, `/parts`.
- Screenshots for `index.html`: with the production server running, `npm run screens`. It drives Google Chrome over the DevTools protocol at exactly 1440 and 390 px; set `CHROME` if it isn't in the usual place.

## Notes

- **Hollyhock Dental, Juniper Row Lettings and Fernleaf Garden Supplies** are made-up businesses for the samples. Name a real demo for what it is.
- **A client's colours never come into the kit.** The website chat sample's page is a plain stand-in for a client's site.
- To change a value, edit `kit/tokens.css` by hand and keep it in step with `../design-system/tokens/`.
