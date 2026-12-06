# Write

From a request to text that is ready to send or publish: a web page, an article, a LinkedIn or X post, an email, a case study, product copy or a video script.

## Stages

| Stage | Does | Reads | Writes |
|---|---|---|---|
| `stages/01-brief/` | Pins down the reader, the job, the channel, the facts and the one ask | The request | `output/[slug]-brief.md` |
| `stages/02-draft/` | Writes the text in the channel's shape | The brief, the voice, the channel guide | `output/[slug]-draft.md` |
| `stages/03-review/` | Lints and audits, fixes, and gives the final text | The draft, the review checklist | `output/[slug]-final.md` |

## What to load

| Stage | Load | Don't load |
|---|---|---|
| 01 brief | `writing/channels/[channel].md`, `design-system/brand/facts.md` | Other channels, `writing/examples.md` |
| 02 draft | The brief, `design-system/brand/voice-and-copy.md`, `writing/no-slop.md`, `writing/channels/[channel].md` | `documentation/`, `product-ui-kit/`, `video/` |
| 03 review | The draft, `writing/review.md`, `writing/mechanics.md` (as needed) | The brief's background, other channels |

## Short jobs

A button label or a two-line reply doesn't need three stages: write it with `writing/CONTEXT.md` and run the linter. Use this workspace when the text matters: anything public, anything to a client, anything over about 100 words.
