# Web kit: the brand's live animations

The animated logo, the live voice-reactive characters (the Captain, Amy and Zoe), and the voice wave, ready to copy into any website or React app. All of it is live on talkcaptain.com: the reveal in the header (reload to replay it), the three characters in the hero cards, Jack in the corner and on the open chat, and E2 in the footer.

Read [colour](../color/color.md), the [logo](../logo/README.md) and [the Captain](../captain/README.md) first; everything here builds on them. The comment at the top of each copied file points to the brand system's own guide: in this kit, this README replaces it.

```
web-kit/
  VERSION.txt   what the kit was made from (3 October 2026)
  logo/         logo-reveal-{color|white}[-still].svg, logo-e2-{color|white}[-still].svg
  character/    Character.tsx, drive.ts, engine.ts, moments.ts, rig.ts, space.ts, lipsync.ts, loop.ts, index.ts, character.css
  characters/   captain/body.webp, captain/cap.webp, amy/body.webp, zoe/body.webp
  wave/         VoiceWave.tsx, voice-wave.css
```

`color` is for light backgrounds (ink letters) and `white` for dark ones (white letters); `-still` is the resting frame, for reduced motion.

## Copy, don't edit

- **Copy the folder into your project as a vendored folder** (for example `src/vendor/talkcaptain/`), keeping its structure.
- **Don't edit the copies:** not the CSS inside the SVGs, not the timings, not the drawings.
- **Need a change?** A new expression, a size, another asset path, a different timing: ask a person on the TalkCaptain team. The brand system changes its source and regenerates the kit, and you copy the folder again. Compare `VERSION.txt` to see whether yours is current.
- **Don't hotlink talkcaptain.com.** Serve your own copies.

## The animated logo

Copy `logo/` into your public folder (for example `public/brand/`). Use a plain `<img>`; in Next.js, not `next/image`, which adds JavaScript and doesn't keep SVG animation. Always wrap it in `<picture>` with the still version for reduced motion: a media query inside an SVG image isn't reliable.

### The reveal

The name builds, the C's voice bars rise and the cap drops on: 1.6 s, plays once, then rests as the logo. No JavaScript. For the website or app header on a full load, the sign-in screen or a splash.

The image is framed like the static logo, plus room above for the falling cap and below for the rising letters. For a logo `W` px wide:
- **The image:** `W` wide and `0.3747 × W` tall.
- **Margins:** pull it up by `0.0833 × W` and down by `0.025 × W`. The letters then sit exactly where the static logo would.

| Logo width | Image height | Margin top | Margin bottom |
|---|---|---|---|
| 120 px (the header minimum) | 45 px | −10 px | −3 px |
| 160 px | 60 px | −13.3 px | −4 px |
| 200 px | 75 px | −16.7 px | −5 px |

```tsx
// On light. On dark surfaces, use logo-reveal-white(-still).svg.
<picture style={{ display: "block", width: 120, height: 45, margin: "-10px 0 -3px" }}>
  <source media="(prefers-reduced-motion: reduce)" srcSet="/brand/logo-reveal-color-still.svg" />
  <img src="/brand/logo-reveal-color.svg" alt="TalkCaptain" width={120} height={45}
    fetchPriority="high" style={{ width: "100%", height: "100%" }} />
</picture>
```

- **It plays once each time the image loads,** so on every full load or refresh. Keep the header mounted when the app changes route, so it doesn't replay each time. Never loop it.
- **Above the fold,** use `fetchPriority="high"` so the logo is never an empty box.
- **Inside a link** that already has an `aria-label`, use `alt=""`.

### E2, the signature animation

The C turns into the Captain inside the name, says hello and turns back. The SVG loops every 9 s. For the brand's big moments: sign-in and sign-up heroes, onboarding, empty states, 404, the about page.

- **Framing:** the image is framed on everything the animation draws, so it's a little taller than the static logo: 571.31 × 166.41, so height = `0.2913 × W`.
- **Show it on its own and large,** 300 px wide and up. Never swap it in for the static logo.
- **At most one per screen,** never in dense working screens (a 9 s loop pulls the eye), and never next to a live Captain. Use `loading="lazy"` below the fold.

```tsx
<picture style={{ display: "block", width: "100%", maxWidth: 560 }}>
  <source media="(prefers-reduced-motion: reduce)" srcSet="/brand/logo-e2-color-still.svg" />
  <img src="/brand/logo-e2-color.svg" alt="" width={1143} height={333} loading="lazy"
    style={{ width: "100%", height: "auto" }} />
</picture>
```

## The live characters

React components whose face, body and cap move every frame: talking (lip-synced to real call audio), listening, thinking, idle life and short reactions.

**Setup:**
1. Copy `character/` into your app (for example `src/vendor/talkcaptain/character/`).
2. Copy `characters/` to your public root, so the images are served at `/characters/…`. If your app can't serve them there, ask: an asset-path option is a quick change.
3. Import `character.css` once, in the root layout or global stylesheet.

**Needs** React 18 or later and TypeScript; no Tailwind, no other dependencies. `Character.tsx` starts with `"use client"` for Next.js. The server renders a resting face (no layout shift); the frame loop loads afterwards as its own small chunk and runs only while the character is on screen in a visible tab. With reduced motion, he stays still.

```tsx
import "@/vendor/talkcaptain/character/character.css"; // once
import { Character, momentNow, stateDrive } from "@/vendor/talkcaptain/character";

<Character who="captain" drive={() => stateDrive("thinking")} className="w-24" />
```

| Prop | What it does |
|---|---|
| `who` | `"captain"` (with the cap), `"amy"` (orange) or `"zoe"` (pink) |
| `drive` | A function called every frame that returns what the character is doing. Leave it out for idle |
| `follow` | The eyes follow the pointer on desktop (default `true`) |
| `seed` | Varies the idle timing when several characters share a screen |
| `className` | Sets the **width**; the height follows the character's proportions (920 × 1060) |

- **Size:** at least 48 px wide; 64 to 200 px works best. Under 40 px, use the still [mark or expression files](../captain/README.md) instead.
- **Who:** the Captain is TalkCaptain's own agent (Jack on the website), and only he wears the cap. Amy and Zoe are the website's demo agents. Giving a customer's agent a character is a product decision for a person on the TalkCaptain team.

### Driving it from app state

`drive` returns a `Drive`: `{ mode, open, viseme, heard, moment? }`. The helpers in `drive.ts` build one for you.

| App moment | Drive |
|---|---|
| Resting | Leave `drive` out, or `stateDrive("idle")` |
| Working, loading, waiting for a reply | `stateDrive("thinking")`: eyes dart up, the cap tilts |
| The user is typing or speaking | `stateDrive("listening")`: nods, eyes a little wider |
| The agent is speaking, with its audio | `liveDrive(…)`: real lip sync, below |
| The agent is speaking, no audio access | `liveDrive({ state: () => ({ speaking: true }) })`: a believable talking rhythm |

### Moments

Short reactions layered over any mode. `momentNow(kind)` starts one now; return it from the drive and it plays once. To play it again, make a new one.

| Moment | Plays | Use when |
|---|---|---|
| `hello` | 1.7 s: tips his cap with happy eyes and a grin, a little hop | Greeting, onboarding, a call connects |
| `gotit` | 1.6 s: happy eyes and a grin, a jump, the cap pops up | Saved, published, booked, a tool call finished |
| `curious` | 1.3 s: one eye wider, looks aside, tilts | Looking something up, a question for the user |
| `sorry` | 1.8 s: sad eyes and a frown, droops, the cap slides down | An error, couldn't connect, "didn't catch that" |
| `nav` | 2.8 s: "this way" (looks ahead, leans in), then "here we are" (happy, a bounce) | Taking the user to another screen |
| `bye` | 2 s: tips his cap, like hello | The session or call ends |
| `question`, `happy`, `apology` | 1.2, 1.3 and 1.5 s: a tilt with one eye wide; happy eyes; sad eyes and a slight droop | The tone of what the agent says. The website detects it from the agent's words (`toneOf` in `src/features/guide/live.ts`) |
| `noticed` | 1.1 s: wide eyes, then a happy little hop | Automatic: the pointer reaches him on desktop |

The drive is read every frame through a ref, so any function works. Keep it stable with `useMemo`:

```tsx
function AssistantAvatar({ status }: { status: "idle" | "working" | "done" | "error" }) {
  const drive = useMemo(() => {
    const moment = status === "done" ? momentNow("gotit") : status === "error" ? momentNow("sorry") : undefined;
    return () => stateDrive(status === "working" ? "thinking" : "idle", moment);
  }, [status]);
  return <Character who="captain" drive={drive} className="w-16" />;
}
```

### Lip sync on a live voice call

When your app holds the call's audio (its own WebRTC connection), the Captain's mouth follows the agent's real voice: it opens with loudness, and its shape comes from where the voice's energy sits in the spectrum. Every threshold adapts to the voice as it talks. The analysis is local: nothing is recorded or sent.

```tsx
import { liveDrive, meterVoice, momentNow, type Moment } from "@/vendor/talkcaptain/character";

// 1. In the click that starts the call (browsers only start audio on a gesture)
const ctx = new AudioContext();
void ctx.resume();
// 2. With the remote stream (pc.ontrack → event.streams[0]) and the microphone
const agent = meterVoice(remoteStream, ctx);               // the agent's voice moves the mouth
const user = meterVoice(micStream, ctx, { remote: false }); // the user's voice makes him nod
// 3. One drive for the whole call; your call state is read every frame
let moment: Moment | undefined = momentNow("hello");       // later "gotit", "curious", "bye"…
let connecting = true;
const drive = liveDrive({ agent: () => agent, user: () => user, state: () => ({ thinking: connecting, moment }) });
// <Character who="captain" drive={drive} className="w-40" />
// 4. When the call ends
agent.stop(); user.stop(); void ctx.close();
```

`state()` can also say `thinking` (the user finished and the reply hasn't started), `listening` (a live transcript arrived before the mic got loud) and `speaking` (from call events, when there's no audio to measure). Several characters can share one drive, because the audio is measured once per frame.

**Accessibility and performance:** the character is decorative (`aria-hidden`), so always show the status in text as well: "Thinking…", captions, errors. Each live character costs a little CPU while on screen; keep it to a few per screen.

## The voice wave

Bars mirrored around a centre line, led by one coral bar, each breathing on its own beat. CSS only.

```tsx
import "@/vendor/talkcaptain/wave/voice-wave.css"; // once
import { VoiceWave } from "@/vendor/talkcaptain/wave/VoiceWave";

<section style={{ position: "relative", overflow: "hidden" }}>
  <div style={{ position: "absolute", left: 0, right: 0, top: "50%", height: "60%", transform: "translateY(-50%)" }}>
    <VoiceWave />
  </div>
  {/* content, above it */}
</section>
```

- **Size:** it fills its parent, so position the parent and give it a height. It's already soft (wave bars at 45%, the coral lead bar at 70%) and breathes slowly.
- **Phones:** under 810 px, every other bar and the coral lead bar hide.
- **Placement:** behind heroes, sign-in and empty states, at most one per screen. Never behind dense text or data.

## Reduced motion

| Piece | What happens |
|---|---|
| The reveal and E2 | `<picture>` serves the `-still` SVG |
| The live characters | They keep their resting face; the frame loop never starts |
| The voice wave | The bars stop breathing |

## Rules

- **One big animation at a time.** Never E2 beside a talking Captain, or the reveal beside a waving one.
- **The reveal plays once per load.** Never loop it or replay it on route changes.
- **Never** recolour, redraw or re-time the animations, add features to the Captain, remove his cap, put him on coral or show him under 40 px.
- Easing, durations and the wider motion rules: [motion](../motion/motion.md).
