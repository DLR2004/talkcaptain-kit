# Stage 03: Build

Build the chosen direction at every size it needs.

## Inputs

| Source | File/Location | Section/Scope | Why |
|---|---|---|---|
| Previous stage | `../02-concepts/output/` | The chosen concept | What to build |
| Logo | `design-system/logo/README.md` | Full file | Clear space and minimum sizes |

## Process

1. Build the chosen direction as HTML from the template, one file per size.
2. Render each with `sh tools/still.sh` at 2x.
3. Check the logo's clear space and minimum size at every size.

## Audit

| Check | Pass condition |
|---|---|
| Sizes | Every size the brief names |
| Logo | Clear space and minimum size respected |

## Outputs

| Artifact | Location | Format |
|---|---|---|
| Files | `output/[slug]/` | HTML sources and PNGs per size |
