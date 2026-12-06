# Stage 03: Layout

Set the document in the brand's A4 template and make the PDF. Skip this stage for Markdown and web docs.

## Inputs

| Source | File/Location | Section/Scope | Why |
|---|---|---|---|
| Previous stage | `../02-draft/output/` | The most recent draft (full) | The words |
| Documents | `design-system/documents/README.md` | Full file | Which A4 template, and how to make the PDF |
| Template | `design-system/documents/[template].html` | Full file | The layout to fill |

## Process

1. Copy the matching A4 template to `output/[slug].html`.
2. Pour in the draft, section by section, keeping the template's styles; never restyle it.
3. Make the PDF: `sh design-system/documents/pdf.sh output/[slug].html output/[slug].pdf`.
4. Look at every page; fix breaks, widows and orphans, overflowing tables and empty pages.

## Checkpoints

| After step | Agent presents | Person decides |
|---|---|---|
| 4 | The PDF | Whether the layout is right |

## Audit

| Check | Pass condition |
|---|---|
| Brand | Only the template's styles, logo files and colours |
| Pages | No overflow, no orphaned headings, no empty pages |

## Outputs

| Artifact | Location | Format |
|---|---|---|
| Document | `output/[slug].html` | The filled template |
| PDF | `output/[slug].pdf` | A4, fonts embedded |
