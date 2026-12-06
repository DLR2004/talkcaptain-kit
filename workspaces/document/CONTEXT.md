# Document

From a request to a finished document: a proposal, a user guide, an agent spec, release notes, a runbook, a handover or a case study, as Markdown or a branded A4 PDF.

## Stages

| Stage | Does | Reads | Writes |
|---|---|---|---|
| `stages/01-outline/` | Picks the document type and template, and outlines it | The request, the document types | `output/[slug]-outline.md` |
| `stages/02-draft/` | Writes the document from the template | The outline, the template, the voice | `output/[slug]-draft.md` |
| `stages/03-layout/` | Sets it in the A4 template and makes the PDF (if needed) | The draft, the A4 templates | `output/[slug].html`, `output/[slug].pdf` |
| `stages/04-check/` | Checks facts, words and every page | The PDF or Markdown | `output/[slug]-check.md` |

## What to load

| Stage | Load | Don't load |
|---|---|---|
| 01 outline | `documentation/doc-types.md`, `documentation/templates/[type].md` | `video/`, `product-ui-kit/` |
| 02 draft | The outline, the template, `design-system/brand/voice-and-copy.md`, `writing/no-slop.md`, `design-system/brand/facts.md` | Other templates |
| 03 layout | The draft, `design-system/documents/README.md` | `writing/` |
| 04 check | The output, `writing/review.md`, `documentation/principles.md` | The outline |

## Short jobs

A short README or a one-paragraph note doesn't need four stages: use the template in `documentation/templates/` directly and run the linter.
