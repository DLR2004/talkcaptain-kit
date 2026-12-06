# Stage 03: Review

Check the draft the way a careful reader would, fix it, and hand over the final text.

## Inputs

| Source | File/Location | Section/Scope | Why |
|---|---|---|---|
| Previous stage | `../02-draft/output/` | The most recent draft (full) | The text to check |
| Review | `writing/review.md` | Full file | The checklist |
| Mechanics | `writing/mechanics.md` | As needed | Spelling, numbers, dates, capitals |
| Facts | `design-system/brand/facts.md` | Full file | The only claims we may make |

## Process

1. Run `node writing/lint.mjs <draft> --public` and fix every error.
2. Check every fact and figure against the facts file, word for word.
3. Work through `writing/review.md` line by line.
4. Make the fixes in the text itself. Keep the person's edits.
5. List anything still open (gaps, choices) at the end.

## Checkpoints

| After step | Agent presents | Person decides |
|---|---|---|
| 4 | The final text and what changed | Whether it's ready for a person to send or publish |

## Audit

| Check | Pass condition |
|---|---|
| Lint | `--public` lint passes with no errors |
| Facts | Every claim matches the facts file exactly |
| Checklist | Every item in `writing/review.md` passes or is noted |

## Outputs

| Artifact | Location | Format |
|---|---|---|
| Final text | `output/[slug]-final.md` | The text, then `---`, then the checks run and anything open |
