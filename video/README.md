# TalkCaptain video

Video in the brand, made from HTML. Each film or template is a web page; `render.mjs` opens it in Google Chrome, draws every frame at its exact time and encodes the frames with ffmpeg to an MP4 that plays everywhere. The logo, the Captain and the cast come from the brand's own files, the type is Satoshi, and any template can be re-rendered with new words in a minute.

Watch first: `renders/kit-film-16x9.mp4` (the kit in 39 seconds, no sound) and its phone cut, `renders/kit-film-9x16.mp4`.

![The kit film: the logo builds, then the C becomes the Captain and says hello](renders/kit-film-16x9-preview.gif)

## Quick start

You need Node 20 or later, Google Chrome, ffmpeg and ffprobe (`brew install ffmpeg` on a Mac), and a connection: Satoshi loads from the Fontshare API, and nothing renders without it.

```bash
cd video
npm install
node render.mjs title-card --params params/title-card.json            # renders/title-card-16x9.mp4
node render.mjs title-card --params params/title-card.json --size 1080x1920   # the phone cut
node render.mjs kit-film --params params/kit-film.json --gif            # the film and its preview GIF
node render.mjs transcript-reveal --params params/transcript-reveal.json --still 9   # one frame, as PNG
node render.mjs logo-sting --preview                                   # watch it play in a browser
```

Then check what you made: `node tools/check-copy.mjs` (the words) and `node tools/contact-sheet.mjs renders/<file>.mp4` (the frames).

## Options

```
node render.mjs <composition> [options]
  --size 1920x1080 | 1080x1920 | 1080x1080   16:9 (default), 9:16, 1:1
  --params <json | file.json>                 the template's words and settings (see params/)
  --fps 30                                    frames a second; 60 for slow logo moments
  --out <file.mp4>                            default renders/<composition>-<16x9|9x16|1x1>.mp4
  --gif [--gif-from s --gif-len s --gif-width px]   a looping preview GIF under 4 MB, 960 px wide at most
  --poster [s]                                one frame as PNG for a player's poster (default: the middle)
  --still <s>                                 only the frame at s seconds, as PNG
  --frames                                    keep every frame as PNG in .frames/ (ignored by git)
  --alpha                                     transparent background as ProRes 4444 .mov, for overlays in an editor
  --preview                                   serve the kit and print a URL to watch the composition live
  --allow-fallback-font                       render without Satoshi (never for anything that goes out)
```

The output is H.264 in an `.mp4`: yuv420p, BT.709 tagged to match, fast start, no metadata. It plays on LinkedIn, YouTube, Instagram, TikTok, WhatsApp, in slides and in browsers. Frames are drawn in software, in sRGB, so every machine draws them the same way. A 39-second 1080p film renders in about a minute and a half.

## Templates

Each composition reads its params, and each has an example in `params/`. Every sentence in a params file is quoted from `../design-system/brand/facts.md`; `tools/check-copy.mjs` fails on anything else. Every template also takes `duration` in seconds. Paths in params are relative to `compositions/`.

| Composition | What | Params | Length |
|---|---|---|---|
| `title-card` | An eyebrow, a headline and a line, on canvas or ink, over the soft voice wave | `eyebrow`, `title`, `sub`, `theme` (`light`, `dark`), `wave` | 5 s |
| `lower-third` | A name and role in a white or ink card, led by the voice bars | `name`, `role`, `tag` ("AI agent" for an agent), `theme`, `side`, `backdrop` | 6 s; in at 0.4 s, out over the last 0.4 s |
| `end-card` | The logo builds in, then a line and the address; light (white) or dark (ink), like `../design-system/social/video-end-card*.png` | `theme`, `line`, `url`, `motion` (`reveal`, `still`) | 5 s |
| `captions` | Burned-in subtitles in the bottom (or top) safe area | `cues` (`[{ "start", "end", "text" }]`, `\n` breaks a line), `position`, `style` (`dark`, `light`), `backdrop` | the last cue plus 0.6 s |
| `transcript-reveal` | A sample call turn by turn, the voice wave under whoever speaks, the badge and disclosure throughout | `kind` (`example`, `real`), `agent`, `tag`, `context`, `lines`, `source`, `pace` | the turns plus 1.8 s |
| `stat-reveal` | One client figure exactly as written, with its label, client and story line | `client`, `sector`, `figure`, `label`, `story`, `badge` | 6 s |
| `logo-sting` | The logo reveal, then E2 (the C becomes the Captain and says hello), from the brand's SVGs | `play` (`both`, `reveal`, `signature`), `theme` (`dark` takes the reveal only: the Captain never sits on ink), `line` | 8 s for both |
| `captain-moment` | One of the Captain's clips or expressions on a white tile, beside a headline | `clip` (and `loop`) or `expression`, `surface`, `eyebrow`, `headline`, `sub`, `side` | the clip plus a 1.5 s hold |
| `kit-film` | The kit film: logo, colour and type, the Captain, a sample call, the cast, the end card | the film's words (`params/kit-film.json`) | 39.5 s |

**Backdrops** (`lower-third`, `captions`) are for previews: `captain:<clip>` puts one of the Captain's clips behind, a path takes an `.mp4` or an image. For footage in an editor, leave `backdrop` empty and render with `--alpha`.

**Sample calls** come from a call published on talkcaptain.com/calls, word for word, with its page in `source`. The badge and disclosure are read from `facts.md` by `compositions/parts/transcript.js`, so they are always the exact words. Callers are "Caller", never a name.

**Client figures** come from `facts.md` section 7 with their label, never counted up or rounded.

## Renders

| File | What | Size | Length |
|---|---|---|---|
| `kit-film-16x9.mp4` | The kit film | 1920 × 1080, 30 fps | 39.5 s |
| `kit-film-9x16.mp4` | The film for Reels, Shorts, TikTok and Stories | 1080 × 1920, 30 fps | 39.5 s |
| `kit-film-16x9-preview.gif` | The logo moment, looping, for this README | 960 px wide | 6.8 s |
| `kit-film-16x9-poster.png`, `kit-film-9x16-poster.png` | Posters for a player: the logo and the category line, at 2.2 s | | |
| `title-card-16x9.mp4` | `params/title-card.json` | 1920 × 1080 | 5 s |
| `lower-third-16x9.mp4` | `params/lower-third.json`, Jack over the Captain's talk clip | 1920 × 1080 | 6 s |
| `end-card-16x9.mp4`, `end-card-dark-16x9.mp4` | Light with the headline; dark with the address only | 1920 × 1080 | 5 s |
| `captions-9x16.mp4` | `params/captions.json` over the Captain's talk clip | 1080 × 1920 | 7.2 s |
| `transcript-reveal-16x9.mp4` | Five turns of the example call "Am I talking to a robot?" | 1920 × 1080 | 25.1 s |
| `stat-reveal-16x9.mp4` | TalkDrill, 100K+ AI tutor sessions | 1920 × 1080 | 6 s |
| `logo-sting-16x9.mp4` | The reveal, then E2 | 1920 × 1080 | 8 s |
| `captain-moment-16x9.mp4` | The Captain's hello beside the home headline | 1920 × 1080 | 5 s |

Each render has a contact sheet beside it (`<render>-sheet.png`), the frames it was checked on. `node tools/render-examples.mjs` renders all of them again (about seven minutes); `node tools/render-examples.mjs kit-film` only the film.

## How a composition works

A composition is one HTML page in `compositions/`. It links `brand.css` and builds itself with `compose()` from `kit.js`:

```html
<html lang="en-GB" data-duration="5">
<link rel="stylesheet" href="brand.css">
<div class="stage" id="stage"></div>
<script type="module">
  import { compose, esc } from './kit.js'
  compose({ title: 'Every call answered. Every lead called back.' }, async ({ params, root, stage, logo }) => {
    stage.innerHTML = `<h1 class="display rise" style="--at:0.3">${esc(params.title)}</h1>`
    root.dataset.duration = 5
  })
</script>
```

**The contract with the renderer:** the page sets `data-duration` (seconds), `window.__ready` resolves once it's built and Satoshi, images and clips have loaded, and `window.seek(t)` draws the frame at `t` seconds, the same frame every time. `kit.js` provides both. Open a composition with `?t=2.5` to freeze a frame, or with nothing to watch it loop.

**What moves things:**
- **CSS animations,** timed with `--at` (when, in seconds), `--d` (a stagger, in ms) and `--out` (when a scene leaves). The classes are in `brand.css`: `rise`, `fade`, `settle`, `grow`, `leave`, and `scene timed` for a scene.
- **The brand's files,** placed by `kit.js`: `logo(host, { motion: 'reveal' | 'e2' | 'still', on, at })` (each animated SVG in its own shadow root, stepped from its own start), `clip(host, name, { at, loop })` for the Captain's MP4s (seeked frame by frame), `expression(name)`, `cast(host, 'amy' | 'captain' | 'zoe')`, `voiceWave(host)` and `wave(host, { tone })`.
- **`onFrame(fn)`** for anything computed from time, like the transcript's scroll and voice wave.

Never timers, `requestAnimationFrame` loops or a `<video>` left to play: the renderer owns time.

## Making a new composition

1. Copy the nearest template and keep `brand.css` and `compose()`.
2. Lay it out for each size you need with `html[data-size="9x16"]` and `html[data-size="1x1"]` rules, inside the safe areas (`--safe-x`, `--safe-top`, `--safe-bottom`).
3. Put the words in a `params/<name>.json` example, quoted from `facts.md`, and run `node tools/check-copy.mjs`.
4. Render stills first (`--still 2`), then the video. A composition kept elsewhere in the kit (a workspace's `output/` folder, say) links `brand.css` and imports `kit.js` by their relative paths, and renders with `node render.mjs path/to/page.html`. Always preview through `render.mjs`: the pages are ES modules and don't open from `file://`. Then run `node tools/contact-sheet.mjs renders/<file>.mp4 1`, look at every frame, and check it against `motion-for-video.md` ("Before you export").

## Platform sizes

| Where | Size | Notes |
|---|---|---|
| LinkedIn feed | 16:9 or 1:1 | Most people watch muted: burn the captions in |
| Website hero or a page | 16:9 | Muted, inline, a poster frame, and no autoplay under reduced motion (`motion-for-video.md`) |
| Reels, Shorts, TikTok, Stories | 9:16 | Words stay out of the top 220 px and the bottom 400 px |
| YouTube | 16:9 | Upload the `.mp4` as it is; captions as an `.srt` |
| Slides, email | 16:9, or the GIF | Email clients show GIFs, not video |

## Files

| Path | What |
|---|---|
| `render.mjs` | The renderer (Chrome through playwright-core, then ffmpeg) |
| `compositions/` | One page per template and the film; `kit.js` (the runtime), `brand.css` (tokens, type, safe areas, motion), `parts/transcript.*` (the sample call, shared by the template and the film) |
| `params/` | An example per template, the film's words and a person's lower third (`lower-third-person.json`) |
| `renders/` | The finished examples, the film's posters and its GIF, and a contact sheet beside each render (`*-sheet.png`) |
| `tools/` | `contact-sheet.mjs`, `check-copy.mjs`, `render-examples.mjs` |
| `motion-for-video.md` | The rules: timing, easing, holds, the brand's animations, type, safe areas, captions, reduced motion, checks |
