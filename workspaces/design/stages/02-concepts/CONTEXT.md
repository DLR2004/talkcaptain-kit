# Stage 02: Concepts

Make two or three directions as stills, so the person can choose.

## Inputs

| Source | File/Location | Section/Scope | Why |
|---|---|---|---|
| Previous stage | `../01-brief/output/` | Full | The job |
| Templates | `design-system/templates/` | The chosen template | The layout |
| Components | `design-system/components/components.md` | As needed | UI pieces in the visual |
| Captain | `design-system/captain/README.md` | Full file | How the Captain may appear |

## Process

1. Make two or three directions from the template, each a real choice (layout, image, emphasis), not three colours of one idea.
2. Render each with `sh tools/still.sh` at the brief's size.
3. Write one line on what each direction does.

## Checkpoints

| After step | Agent presents | Person decides |
|---|---|---|
| 3 | The concepts side by side | Which direction to build |

## Audit

| Check | Pass condition |
|---|---|
| Brand | Canvas, white, ink, one coral accent; Satoshi; rounded; no stock or glows |
| Files | Logo and Captain from the files, never redrawn |

## Outputs

| Artifact | Location | Format |
|---|---|---|
| Concepts | `output/[slug]-concept-[n].png` | One PNG per direction, plus `[slug]-concepts.md` |
