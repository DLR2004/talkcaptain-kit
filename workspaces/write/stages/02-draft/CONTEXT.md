# Stage 02: Draft

Write the text from the brief, in the channel's shape and our voice.

## Inputs

| Source | File/Location | Section/Scope | Why |
|---|---|---|---|
| Previous stage | `../01-brief/output/` | The most recent brief (full) | What to write |
| Voice | `design-system/brand/voice-and-copy.md` | Full file | How we sound |
| No slop | `writing/no-slop.md` | Full file | What to avoid, and what to write instead |
| Channel | `writing/channels/[channel].md` | Full file | Shape, length and template |

## Process

1. Write the first line (or subject, or headline) first: the whole point on its own.
2. Write the rest in the channel's shape, using only the facts in the brief.
3. Where a fact is missing, leave a visible gap: `[NEEDED: …]`. Never fill it.
4. Cut every sentence the text works without.
5. Read it aloud and fix every pattern in `writing/no-slop.md`.
6. Where the channel allows options (subject lines, first lines), write two and mark your pick.
7. Run `node writing/lint.mjs` on the draft, then save.

## Checkpoints

| After step | Agent presents | Person decides |
|---|---|---|
| 1 | The first line, and one alternative | Which direction to write |

## Audit

| Check | Pass condition |
|---|---|
| First line | Carries the point alone |
| Facts | Only facts from the brief; gaps marked, not filled |
| Shape | Follows the channel guide's shape and length |
| Slop | The linter passes; nothing from `writing/no-slop.md` |
| One ask | One call to action, as in the brief |

## Outputs

| Artifact | Location | Format |
|---|---|---|
| Draft | `output/[slug]-draft.md` | The text ready to paste, then a line `---`, then open gaps and alternatives |
