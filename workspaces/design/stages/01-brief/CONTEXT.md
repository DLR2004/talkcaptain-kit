# Stage 01: Brief

Agree the visual's job, size, words and brand files before designing.

## Inputs

| Source | File/Location | Section/Scope | Why |
|---|---|---|---|
| Request | The person's message | Full | What it's for |
| Templates | `design-system/templates/README.md` | Full file | Sizes and starting points |
| Facts | `design-system/brand/facts.md` | Full file | The only claims we may make |

## Process

1. Name the platform, the size and the one thing the viewer should take away.
2. Write the words: a short headline and at most one supporting line, from the facts file.
3. Pick the brand files: the logo or the mark, the Captain and which expression, or a product screen.
4. Pick the template to start from.

## Checkpoints

| After step | Agent presents | Person decides |
|---|---|---|
| 4 | The brief | Whether to make concepts |

## Audit

| Check | Pass condition |
|---|---|
| Words | Short, from the facts file, lint passes |
| Files | Only existing brand files |

## Outputs

| Artifact | Location | Format |
|---|---|---|
| Brief | `output/[slug]-brief.md` | Platform, size, words, files, template |
