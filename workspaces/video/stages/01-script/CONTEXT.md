# Stage 01: Script

Write what the video says and shows, before any motion.

## Inputs

| Source | File/Location | Section/Scope | Why |
|---|---|---|---|
| Request | The person's message | Full | What the video is for |
| Scripts | `writing/channels/video-scripts.md` | Full file | How we write for video |
| Facts | `design-system/brand/facts.md` | Full file | The only claims we may make |
| Voice | `design-system/brand/voice-and-copy.md` | Full file | How we sound |

## Process

1. Name the viewer, the platform, the length and the one thing they should do after watching.
2. Write the script as a table: time, what's on screen, the words on screen, the voice-over (if any).
3. Use only facts-file facts. Sample calls carry their disclosure word for word.
4. Keep on-screen words short: one idea per card, readable without sound.
5. Run `node writing/lint.mjs` on the script.

## Checkpoints

| After step | Agent presents | Person decides |
|---|---|---|
| 5 | The script | Whether to build it |

## Audit

| Check | Pass condition |
|---|---|
| Facts | Only facts-file facts |
| Disclosure | Sample calls labelled word for word |
| Silent | Works without sound |
| Lint | No errors |

## Outputs

| Artifact | Location | Format |
|---|---|---|
| Script | `output/[slug]-script.md` | The script table, then open gaps |
