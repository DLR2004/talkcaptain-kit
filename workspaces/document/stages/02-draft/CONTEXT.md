# Stage 02: Draft

Write the document in full from the approved outline.

## Inputs

| Source | File/Location | Section/Scope | Why |
|---|---|---|---|
| Previous stage | `../01-outline/output/` | The most recent outline (full) | What to write |
| Template | `documentation/templates/[type].md` | Full file | Sections and instructions |
| Voice | `design-system/brand/voice-and-copy.md` | Full file | How we sound |
| No slop | `writing/no-slop.md` | Full file | What to avoid, and what to write instead |
| Facts | `design-system/brand/facts.md` | Full file | The only claims we may make |

## Process

1. Write each section in the template's order, plainly, for the reader in the outline.
2. Use only the facts in the outline; keep every gap visible.
3. Use tables, numbered steps and short paragraphs; one idea per paragraph.
4. Add diagrams where they explain better than words, in the style of `documentation/diagrams.md`.
5. Run `node writing/lint.mjs <draft>` and fix what it finds.

## Audit

| Check | Pass condition |
|---|---|
| Complete | Every template section is written or deliberately removed |
| Facts | Only facts from the outline |
| Lint | No errors |

## Outputs

| Artifact | Location | Format |
|---|---|---|
| Draft | `output/[slug]-draft.md` | The document in Markdown, then `---` and open gaps |
