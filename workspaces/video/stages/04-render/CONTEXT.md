# Stage 04: Render

Render, check frames and hand over the files.

## Inputs

| Source | File/Location | Section/Scope | Why |
|---|---|---|---|
| Previous stage | `../03-build/output/` | Full | What to render |
| Video system | `video/README.md` | Full file | The render commands |

## Process

1. Render each size with `video/render.mjs`.
2. Extract frames at the start, middle and end of each scene and look at them.
3. Check the length, the file size, and that it works without sound.
4. Write the delivery note.

## Audit

| Check | Pass condition |
|---|---|
| Frames | Nothing chopped, overlapping or unreadable |
| Files | H.264 MP4, under 15 MB per minute |
| Silent | Understandable muted |

## Outputs

| Artifact | Location | Format |
|---|---|---|
| Video | `output/[slug]-[size].mp4` | One per size |
| Delivery note | `output/[slug]-delivery.md` | Files, lengths, sizes, checks |
