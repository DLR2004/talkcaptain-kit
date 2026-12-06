# Video

TalkCaptain's video system: HTML compositions rendered frame by frame to MP4, in the brand. Title cards, lower thirds, end cards, captions, sample-call transcripts, client figures, the logo sting, the Captain's moments and the kit film.

## Task routing

| Task | Load | Skip |
|---|---|---|
| Render a template with new words | `README.md` ("Quick start", "Templates"), the template's file in `params/`, `../design-system/brand/facts.md` | `motion-for-video.md`, `compositions/kit-film.html` |
| Plan a film or clip (script, scenes, timings) | `motion-for-video.md`, `../writing/CONTEXT.md` for the words | `render.mjs`, `compositions/` |
| Show a sample call | `README.md` ("Templates"), `params/transcript-reveal.json`, `motion-for-video.md` ("Sample calls and client figures") | `compositions/kit-film.html` |
| Show a client figure | `params/stat-reveal.json`, `facts.md` section 7 | `compositions/parts/` |
| Build a new composition | `README.md` ("How a composition works", "Making a new composition"), `compositions/kit.js`, `compositions/brand.css`, the nearest template | `renders/` |
| Change how frames are rendered or encoded | `render.mjs` | `compositions/` |
| Re-render every example or the film | `tools/render-examples.mjs` | `motion-for-video.md` |
| Check a render before it goes out | `motion-for-video.md` ("Before you export"), `tools/contact-sheet.mjs`, `tools/check-copy.mjs` | `compositions/` |
| Embed a render on a web page | `motion-for-video.md` ("On a web page: reduced motion") | `render.mjs` |
| The logo or Captain as ready-made MP4s | `../design-system/motion/` | everything here |
| The whole pipeline, idea to MP4 | `../workspaces/video/CONTEXT.md` | |

## Files

| File | What |
|---|---|
| `README.md` | Quick start, options, templates and params, renders, the composition contract, platform sizes |
| `motion-for-video.md` | The rules: timing, easing, holds, the brand's animations, type, safe areas, captions, reduced motion, checks |
| `render.mjs` | The renderer: Chrome (playwright-core) steps `seek(t)`, ffmpeg encodes |
| `compositions/` | `title-card`, `lower-third`, `end-card`, `captions`, `transcript-reveal`, `stat-reveal`, `logo-sting`, `captain-moment`, `kit-film`; `kit.js`, `brand.css`, `parts/` |
| `params/` | Example params per template, and the film's words |
| `renders/` | Finished examples, the film in 16:9 and 9:16, posters, the preview GIF |
| `tools/` | `contact-sheet.mjs`, `check-copy.mjs`, `render-examples.mjs` |

## Rules that always apply here

- Brand rules come from `../AGENTS.md` and `../design-system/`; this folder adds only what is specific to video.
- Every sentence on screen is quoted from `facts.md`; sample calls carry their disclosure throughout; callers are never named.
- The logo, the Captain and the cast come from their files, played as made. One Captain per frame, never on ink or coral.
- No music, voice or stock footage without a licence and a person's consent on record.
- Learn from `motion-for-video.md`, not from earlier renders.
