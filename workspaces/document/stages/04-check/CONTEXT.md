# Stage 04: Check

Read the finished document as the reader will, and record that it's ready.

## Inputs

| Source | File/Location | Section/Scope | Why |
|---|---|---|---|
| Previous stage | `../03-layout/output/` or `../02-draft/output/` | The PDF or the Markdown | What to check |
| Review | `writing/review.md` | Full file | The text checklist |
| Principles | `documentation/principles.md` | Full file | What a good document does |
| Facts | `design-system/brand/facts.md` | Full file | The only claims we may make |

## Process

1. Check every fact and figure against the facts file, word for word.
2. Run `node writing/lint.mjs` on the Markdown source, with `--public` if the document goes outside the company.
3. Walk `writing/review.md` and `documentation/principles.md`.
4. Check the company line and address are exactly as in the facts file, and nothing else legal is printed.
5. Write the check record.

## Audit

| Check | Pass condition |
|---|---|
| Facts | Every claim matches the facts file |
| Lint | No errors |
| Legal | Only the company line and address |

## Outputs

| Artifact | Location | Format |
|---|---|---|
| Check record | `output/[slug]-check.md` | Each check with pass or fail and a note |
