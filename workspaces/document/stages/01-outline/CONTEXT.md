# Stage 01: Outline

Choose the right document for the job and outline it before anyone writes prose.

## Inputs

| Source | File/Location | Section/Scope | Why |
|---|---|---|---|
| Request | The person's message | Full | What the document is for |
| Types | `documentation/doc-types.md` | Full file | Which document fits the job and the reader |
| Template | `documentation/templates/[type].md` | Full file | The sections the document needs |
| Facts | `design-system/brand/facts.md` | Full file | The only claims we may make |

## Process

1. Name the reader and what they must be able to do after reading.
2. Pick the document type and its template.
3. Outline every section with one line on what it says, and the facts it will use (quoted from the facts file).
4. Mark every gap as `[NEEDED: …]`: names, dates, client details, prices (only a person supplies prices).
5. Choose the format: Markdown, web docs or an A4 PDF.

## Checkpoints

| After step | Agent presents | Person decides |
|---|---|---|
| 5 | The outline, the gaps and the format | Whether the shape is right, and who fills each gap |

## Audit

| Check | Pass condition |
|---|---|
| Fit | The type matches the reader and the job |
| Facts | Only facts-file facts; gaps marked |
| Prices | None, unless a person supplied them for this document |

## Outputs

| Artifact | Location | Format |
|---|---|---|
| Outline | `output/[slug]-outline.md` | Reader, type, format, sections with notes, facts, gaps |
