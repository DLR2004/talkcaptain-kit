# Stage 04: Check

Check the finished files before a person uses them.

## Inputs

| Source | File/Location | Section/Scope | Why |
|---|---|---|---|
| Previous stage | `../03-build/output/` | Full | What to check |
| Design system | `design-system/README.md` | Full file | The brand's essentials |

## Process

1. Look at each PNG at full size and at the size it will be seen (a feed thumbnail, a phone).
2. Check the words against the brief and the facts file, and run the linter on them.
3. Check contrast: coral only for large text or short labels on light backgrounds.
4. Write the record.

## Audit

| Check | Pass condition |
|---|---|
| Legible | Readable at the size it will be seen |
| Contrast | Text passes 4.5:1, or 3:1 for large text |
| Words | Match the brief and the facts file |

## Outputs

| Artifact | Location | Format |
|---|---|---|
| Check record | `output/[slug]-check.md` | Each check with pass or fail |
