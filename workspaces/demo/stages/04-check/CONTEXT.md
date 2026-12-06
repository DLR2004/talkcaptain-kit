# Stage 04: Check

Check the demo as the viewer will meet it.

## Inputs

| Source | File/Location | Section/Scope | Why |
|---|---|---|---|
| Previous stage | `../03-build/output/` | The build note | How to run it |
| Brief | `../01-brief/output/` | "Honesty plan", "Not shown" | What must and mustn't appear |
| Kit | `product-ui-kit/README.md` | Full file | The kit's own bar |

## Process

1. Open every screen at 390, 768 and 1440 px: no sideways scroll, nothing clipped, no console errors.
2. Do every job with the keyboard only; focus is always visible.
3. Read every screen for honesty: every made-up thing labelled, nothing from "Not shown".
4. Save screenshots at 390 and 1440 px and write the record.

## Audit

| Check | Pass condition |
|---|---|
| Widths | Clean at 390, 768 and 1440 px |
| Keyboard | Every job without a mouse |
| Honesty | All sample data labelled; nothing outside the facts file |

## Outputs

| Artifact | Location | Format |
|---|---|---|
| Check record | `output/[slug]-check.md` | Each check with pass or fail |
| Screenshots | `output/[slug]-[screen]-[width].png` | At 390 and 1440 px |
