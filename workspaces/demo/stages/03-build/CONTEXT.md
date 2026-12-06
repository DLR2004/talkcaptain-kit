# Stage 03: Build

Build the screens from the kit parts.

## Inputs

| Source | File/Location | Section/Scope | Why |
|---|---|---|---|
| Previous stage | `../02-screens/output/` | Full | What to build |
| Kit parts | `product-ui-kit/kit/` | The parts named | The components |
| Tokens | `design-system/tokens/` | As needed | Values |

## Process

1. Copy the kit parts into the demo project (or build in the playground), never restyling them.
2. Build each screen in story order with the sample data.
3. Add the Sample badges and the Demo mode bar.
4. Write a build note: where it is and how to run it.

## Audit

| Check | Pass condition |
|---|---|
| Kit | Only kit parts and tokens |
| Labels | Sample and Demo mode labels present |

## Outputs

| Artifact | Location | Format |
|---|---|---|
| Build | `output/[slug]/` | The demo or a link to its repo, plus `build-note.md` |
