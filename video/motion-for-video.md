# Motion for video

How TalkCaptain moves on video: films, social clips, title cards, overlays and sample-call clips. It takes the brand's motion rules (calm, short, one easing) to frames that play once, at 1080p, mostly on a phone with the sound off. The brand's own animations (the logo reveal, E2, the Captain's clips) are played exactly as they were made.

## Principles

1. **One idea per scene.** A headline and one thing that proves it. Two ideas make two scenes.
2. **It reads on mute.** No sound by default, so the words carry the film: big type, short lines, real sentences from `facts.md`.
3. **Calm and short.** Things rise a little and settle. Nothing bounces, spins, zooms or flashes. The logo and the Captain move only as their own files move.
4. **The real thing.** The real logo files, the Captain's own clips and expressions, real sample calls with their disclosure. No stock footage, glows or invented screens.
5. **Honest on screen.** A sample call carries its badge and disclosure the whole time it's on screen. A client figure carries its client and label.

## Timing

| What | Time |
|---|---|
| A scene | 4 to 7 s; a sample call as long as its turns take to read |
| Reading time | about 0.26 s a word on screen, plus 0.5 s (a turn: 1.6 to 8 s) |
| An entrance (rise or fade) | 500 to 600 ms; a screen or card settles over 800 ms |
| A stagger | 80 to 120 ms between items; supporting text 100 to 260 ms after its headline |
| A scene leaving | a 400 ms fade to canvas; the next scene starts as it ends |
| An overlay leaving (lower third) | a 400 ms fade, ending on the last frame |
| The first frame | 0.2 to 0.4 s of empty canvas before anything enters |
| The last frame | at least 1.5 s of hold |

## Easing

Everything eases with `cubic-bezier(0.4, 0, 0.25, 1)` (`--tc-ease-standard`, `--ease` in `compositions/brand.css`): entrances, exits, the thread scrolling, a figure lifting into place. Never `linear` except a progress bar, never `ease-in` on an entrance, never an elastic or bouncing curve. The tokens' bounce curve belongs to small interface moments, not to video.

The logo files and the Captain's clips carry their own timing. Never stretch, speed up, reverse or re-ease them.

## Distance and scale

- **Rises:** 16 px at 1080p. Cards and screens settle from 24 px with a scale of 0.985.
- **Never:** zoom punches, camera shakes, pans across a still, parallax, 3D tilts, flips or blur transitions.
- **A thread scrolls** only to keep the newest turn in view, over 500 ms.

## The brand's own animations

| Animation | On video | Never |
|---|---|---|
| **Logo reveal** (`web-kit/logo/logo-reveal-*.svg`) | The name builds and the cap drops on in 1.6 s, once. Openings and end cards | Looping it, replaying it in the same film, scaling its time |
| **Logo E2** (`web-kit/logo/logo-e2-*.svg`) | The C becomes the Captain, says hello and turns back; at rest again 4.5 s into its 9 s loop. On its own, large | On ink (the dark sting is the reveal only); beside a live Captain, a clip or an expression; more than once a film |
| **Reveal, then E2** | `logo-sting` and the kit film hand over on the frame they share, so it plays as one move | A fade or a transform on the logo while it moves |
| **The Captain's clips** (`motion/captain/`) | 1080 × 1080, 25 fps, on near-white, so always on a white tile or a white frame. They loop cleanly | On canvas without a tile, on ink or coral, cropped through his cap |
| **Expressions** (`captain/expressions/`) | Stills for a state: talking while the agent speaks, listening while the caller does | Redrawn, recoloured, given arms or a new face |
| **The cast at rest** (`web-kit/characters/`) | Amy, Jack and Zoe as the live character paints its first frame (kit.js `cast()`) | A new pose or face; a cap on Amy or Zoe |
| **Voice wave** (`web-kit/wave/`) | Soft, behind the lower part of a light title card | Behind dense text or data; more than one a frame |

One Captain per frame. He never stands in front of the logo or beside E2, and never on ink or coral: the dark end card has the white logo and words only.

## Type at 1080p

Satoshi from the Fontshare API: 500 for headings, labels and captions, 400 for text, never 700 (the logo's only). Sentence case; uppercase only for eyebrows and transcript speaker labels.

| Style | 16:9 | 9:16 | 1:1 |
|---|---|---|---|
| Display (title cards) | 104 px | 96 px | 84 px |
| Headline | 76 px | 72 px | 64 px |
| Title (scene titles) | 56 px | 54 px | 48 px |
| Lead (one supporting line) | 40 px | 40 px | 36 px |
| Body (bubbles, cards) | 34 px | 34 px | 32 px |
| Label | 30 px | 30 px | 28 px |
| Small, eyebrow, disclosure | 24 to 26 px | 28 px | 24 to 26 px |
| Captions | 46 px | 48 px | 42 px |

Nothing smaller than 22 px (transcript speaker labels); words people must read, like a disclosure, are 24 px or more in ink soft. A headline is 12 words at most.

## Safe areas

Every word, logo and label stays inside these margins (`brand.css` sets them per size).

| Size | Sides | Top | Bottom | Why |
|---|---|---|---|---|
| 16:9 (1920 × 1080) | 120 px | 96 px | 96 px | Player controls, rounded corners, TV overscan |
| 9:16 (1080 × 1920) | 80 px | 220 px | 400 px | Reels, Shorts and TikTok put the account name, caption and buttons over the bottom and right |
| 1:1 (1080 × 1080) | 88 px | 88 px | 96 px | Feed crops and the play button |

## Colour

- **Canvas, white and ink carry the frame;** coral is the one signal, about a tenth of it: the C's first bar, the agent's speaker label, the lead bar of a voice wave, an eyebrow, a short rule under a figure. Never a coral background.
- **White behind the logo and the Captain's clips** (as the brand's motion files are), canvas everywhere else.
- **Ink** for one scene at most, usually the end card: the white logo, white headline, white at 70% for the address.
- **No** gradients, glows, light leaks, grain, particles or colour washes.
- **Encoding keeps the colours true:** the renderer draws in sRGB and converts to BT.709 with matching tags, so coral stays `#F04E23` in every player.

## Shape at video scale

Type on video is about twice its web size, so the brand's shapes scale with it: 1 px lines become 2 px, cards 36 px radius (24 on the web), tiles 30, bands 42, chat bubbles 30 with an 8 px tail corner, badges and buttons stay pills. One soft shadow at most.

## Transitions

| Allowed | Not allowed |
|---|---|
| A cut | Wipes, slides, pushes and swooshes |
| A scene fading out to canvas, the next rising in | Zooms, spins, flips, cubes, glitches, film burns |
| The ink end card fading in over the last scene | Text typed letter by letter, words flying in one at a time |
| A figure lifting out of its own line (`stat-reveal`) | A number counting up to a figure |

## Captions

- **Burned in** for social (most people watch muted), or as an `.srt` beside the file for YouTube.
- **Two lines at most, about 42 characters a line,** on screen for 1.5 s or more. Break where the phrase breaks (`\n` in the cue).
- **White Satoshi 500 on ink at 90%,** in a tile with 30 px corners, centred in the bottom safe area. 500 holds up to video compression and small screens better than 400.
- **The words exactly as spoken.** If the speech is a sample call, its disclosure is on screen too.

## Sample calls and client figures

- **A sample call** shows its badge ("Example call" or "Real AI call") and its disclosure from `facts.md` for the whole time it's on screen, in ink soft at 24 px or more. `parts/transcript.js` reads the disclosure from `facts.md` itself, so it can't drift.
- **Its lines** are copied word for word from a call published on talkcaptain.com/calls, with the source in the params. Callers are "Caller", never a name; agents keep their names.
- **A client figure** is exactly as `facts.md` writes it, next to its label and its client, with the "Powered by TalkCaptain" badge. It describes the client's business, never TalkCaptain's result. No count-up: every number on the way would be one we can't state.

## On a web page: reduced motion

A render embedded on a page plays muted and inline, and respects reduced motion: no autoplay, the poster instead.

```html
<video class="tc-film" src="kit-film-16x9.mp4" poster="kit-film-16x9-poster.png"
  muted playsinline loop preload="metadata" width="1920" height="1080"
  aria-label="The TalkCaptain kit, a 39-second film with no sound"></video>
<script>
  const film = document.querySelector('.tc-film')
  if (matchMedia('(prefers-reduced-motion: no-preference)').matches) film.play()
  else film.controls = true
</script>
```

- **A GIF** can't be paused, so under reduced motion show the poster instead: wrap it in `<picture>` with `<source media="(prefers-reduced-motion: reduce)" srcset="…-poster.png">`.
- **Compositions opened as pages** (`?t=` or a live preview) shorten their entrances to nothing under reduced motion; renders are never affected.

## Sound

The kit's videos have no sound. Music only with a licence on record; a voice only from a real person who agreed, never a cloned voice; every spoken word captioned.

## Accessibility

- No more than three flashes a second, anywhere.
- Text against its background is 4.5:1 or more; coral text only for large type and short uppercase labels.
- Every film reads with the sound off; give it a text description where it's posted.

## Before you export

- [ ] Every scene says one thing and reads on mute.
- [ ] `node tools/check-copy.mjs`: every sentence is from `facts.md`; transcripts name their source.
- [ ] `node tools/contact-sheet.mjs <render>`: nothing outside the safe area, nothing chopped, nothing under 22 px.
- [ ] A sample call shows its badge and disclosure throughout; no caller is named.
- [ ] The logo and the Captain come from their files, untouched, one Captain per frame, never on ink or coral.
- [ ] `ffprobe`: H.264, yuv420p, fast start, under 15 MB; a GIF under 4 MB.
