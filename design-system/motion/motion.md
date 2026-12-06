# Motion

Calm, quick and meaningful. Motion shows the agent at work: it listens, thinks, talks and gets things done. Everything else stays still enough to read.

## Principles

1. **Motion means something.** It shows a change of state (connecting, live, thinking, done) or answers a touch. Nothing moves only to decorate.
2. **Fast, never rushed.** Small changes are over in a quarter of a second. Big moves take about half a second, never more than a second.
3. **Content never waits.** Text is readable before, during and without any animation. Without JavaScript or with reduced motion, everything is already in place.
4. **One big animation at a time.** E2, a talking Captain or the voice wave: at most one per screen, and never E2 beside a live Captain.
5. **The voice is the motif.** Bars rise and breathe, one coral bar leads, and the C becomes the Captain when it talks.

## Easing

| Token | Curve | Use |
|---|---|---|
| `--tc-ease-standard` | `cubic-bezier(0.4, 0, 0.25, 1)` | **The brand's ease.** Anything new: moves, fades, panels opening, characters moving |
| `--tc-ease-bounce` | `cubic-bezier(0.3, 1.4, 0.5, 1)` | A small overshoot: the C's bars rising, the cap landing. Playful moments only |
| `--tc-ease-out`, `--tc-ease-in` | `cubic-bezier(0.45, 0, 0.2, 1)`, `cubic-bezier(0.6, 0, 0.8, 0.4)` | Inside the logo animations: things arriving and things leaving |
| `ease-spring` (site) | `cubic-bezier(0.22, 1, 0.36, 1)` | The site's button hovers and presses, and its scroll reveals |
| `ease-framer` (site) | `cubic-bezier(0.44, 0, 0.56, 1)` | The site's link colour and underline transitions |

**Where the sources differ:** the site's interface transitions use `ease-spring` and `ease-framer`; the brand ease is `ease-standard`. When you rebuild a site component, keep its curve so it feels the same. Everything new uses `ease-standard`.

## Durations

| Duration | For |
|---|---|
| 100 ms | Press feedback: a button settling under a finger |
| 120 to 250 ms | Small interface changes: hover colours, a chip appearing, a caption swapping (220 ms), the Captain's mouth moving from shape to shape |
| 300 ms | The site's button hovers |
| 400 to 600 ms | Larger moves: a panel opening, the Captain's body moving |
| 800 ms | Scroll reveals: fade up 24 px once a fifth of the block is in view; cards in a row follow 50 to 80 ms apart |
| 1.6 s | The logo reveal, once per page load |
| Under 10 s | Any loop: E2 loops every 9 s, the Captain's idle sway every 4 s, each voice-wave bar breathes every 2.8 to 4.6 s |

The Captain blinks every 3 to 5 s, a 70 ms close. His idle sway is a 4 s rock of 2.4° each way with a 6 px bob. These timings live in the web kit; you never set them yourself.

## Reduced motion

Always respect `prefers-reduced-motion: reduce`, and show the still state.

| Piece | With reduced motion |
|---|---|
| Logo reveal and E2 | The `-still` SVG, through `<picture>` with a media query ([web kit](../web-kit/README.md#reduced-motion)) |
| The live Captain | Stays on his resting face |
| The voice wave | Still bars |
| Scroll reveals | Content is shown in place, with no fade or movement |
| Captions and rotating lines | Swap without moving |
| A scrolling transcript | Jumps instead of scrolling smoothly |
| Hover lifts and press scales | Off (`motion-safe:` in Tailwind); colour changes stay |

The web kit's pieces already handle reduced motion themselves.

## The brand's animations

| Animation | What it is | Where it lives |
|---|---|---|
| **The logo reveal** | The name builds, the bars rise, the cap drops on: 1.6 s, once | [`../web-kit/logo/`](../web-kit/README.md#the-reveal) |
| **E2** | The C becomes the Captain inside the name, says hello and turns back; loops every 9 s | [`../web-kit/logo/`](../web-kit/README.md#e2-the-signature-animation) |
| **The live Captain, Amy and Zoe** | Talking with lip sync, listening, thinking, idle life and short reactions | [`../web-kit/character/`](../web-kit/README.md#the-live-characters) |
| **The voice wave** | Bars mirrored around a centre line, led by one coral bar, each breathing on its own beat | [`../web-kit/wave/`](../web-kit/README.md#the-voice-wave) |
| **Videos and GIFs** | E2, logo to Captain, the intro, the states, and nine Captain clips | [`README.md`](README.md) in this folder |

## Patterns on the site

- **Buttons:** lift 1 px on hover, settle and scale to 0.98 on press. Round play buttons scale to 1.05 on hover and 0.95 on press.
- **Card links:** the arrow moves 4 px right on hover.
- **Live status:** an 8 px dot fades between full and 30% every 1.2 s.
- **Actions completed:** chips spring in from 8 px below, slightly smaller, and settle.
- **Captions:** the old line leaves 6 px up, the new one arrives 6 px from below.
- **The chat launcher:** the Captain's bubble pops in once he lands and ducks while he moves.

## Don't

- Put the voice wave or any loop behind dense text or data.
- Play two big animations at once.
- Re-time, recolour or redraw the brand animations.
