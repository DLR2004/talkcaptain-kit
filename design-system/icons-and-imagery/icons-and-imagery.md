# Icons and imagery

Real things do the visual work: the Captain, the product, calls you can hear and read. Icons are quiet helpers, never decoration for its own sake.

## Icons

**Phosphor, regular weight.** Nothing else: no filled, bold, duotone, 3D or emoji icons, and no mixing icon sets.

- **Get them** from phosphoricons.com (choose Regular and copy the SVG), or the `@phosphor-icons/react` and `@phosphor-icons/web` packages. talkcaptain.com draws them as inline SVG (`src/components/ui/Icon.tsx`, names in `src/lib/iconNames.ts`).
- **Colour:** `currentColor`. Ink on light, white on ink, coral only inside an accent chip or the label pill.
- **Decorative:** `aria-hidden="true"`. The words next to the icon carry the meaning; an icon-only button gets an `aria-label`.
- **One exception:** the site's own waveform icon (`WaveformIcon` in `src/components/ui/icons.tsx`) stands for voice, on "Talk live" buttons and the home label pill.

| Size | Where |
|---|---|
| 22 px | Inside a 44 px [icon chip](../components/components.md#icon-chips) |
| 20 to 22 px | On its own, beside text |
| 18 px | In the outline button on ink |
| 16 px | Inside a button or a label pill |
| 14 px | Ticks on completed actions |

**The chip:** a 44 px square with 12 px corners. Muted (surface muted fill, ink icon) by default; accent (coral soft fill, coral icon) for the one highlighted or active item.

**Icons we use for what** (Phosphor names, as on the site):

| Meaning | Icon |
|---|---|
| Inbound calls | `phone-incoming` |
| Outbound calls and callbacks | `phone-outgoing` |
| Chat, asking the agent | `chat-circle-dots` |
| Bookings | `calendar-check` |
| Integrations, connected systems | `plugs-connected` |
| Looking up data in a system | `database` |
| A trigger fires (a due date, a form, a missed call) | `lightning` |
| Checking or verifying details | `shield-check` |
| The team, the company | `users` |
| Moving on | `arrow-right`; `arrow-up-right` for leaving the site |

## Imagery we use

- **The Captain,** as stills from [`../captain/`](../captain/README.md), clips from [`../motion/`](../motion/README.md) or live from the [web kit](../web-kit/README.md). Amy and Zoe appear only as demo agents.
- **Real product screens** built with [`../../product-ui-kit/`](../../product-ui-kit/README.md), with made-up data labelled Sample.
- **Conversations:** [call players with transcripts, call cards and chat threads](../components/conversation-components.md). A sample call always carries its disclosure from [`facts.md`](../brand/facts.md).
- **Simple diagrams in brand colours:** canvas or white ground, ink text and 1 px line connectors, rounded nodes (20 px tiles or 24 px cards), Phosphor icons in chips, coral for the agent's step or the one thing that matters. How to draw them: [`../../documentation/diagrams.md`](../../documentation/diagrams.md).
- **The voice-bar motif** on banners, end cards and backgrounds: rounded bars in wave `#F2C1B2`, led by one coral bar.
- **The logo animations** to open and close videos.
- **Client logos** aren't in this repo. Point to talkcaptain.com, where they're shown.

## Imagery we never use

- Stock photos of any kind: smiling people in headsets, handshakes, city skylines, laptops on desks.
- Robots, androids, AI brains, circuit boards, glowing networks, floating holograms or anything sci-fi.
- Gradient washes, purple or blue "AI" glows, glossy 3D objects (the Captain's own gloss is the only gloss).
- Aviation or military imagery: aircraft, wings, rank insignia, anchors as rank badges. The Captain's cap is the only nautical touch.
- AI-generated people, faces or "customers", and any picture that looks like a real customer when it isn't.
- Dashboards or charts with invented numbers presented as results.
- Emoji as icons or illustrations.

## Alt text

- **Product screens and diagrams:** say what the picture shows and why it's there ("The call player: the agent books a viewing while the transcript follows along").
- **The Captain** next to status text is decorative: `alt=""` or `aria-hidden`. On his own (a profile picture, a hero), "The TalkCaptain Captain".
- **The logo:** `alt="TalkCaptain"`, or `alt=""` inside a link that already says it.

Share images, banners and slides: [`../templates/`](../templates/README.md).
