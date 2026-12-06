# Documentation

How TalkCaptain's documents are chosen, structured and laid out: agent specs, call flows, test plans, go-live checklists, user guides, help articles, release notes, runbooks, handovers, proposals, client stories, meeting notes, decision records and READMEs. Most of them describe an AI voice or chat agent. The words follow `../writing/`; the look comes from `../design-system/`.

## Always load

| File | Section | Why |
|---|---|---|
| `principles.md` | "What good documentation does", "Rules for every page", "Writing about an AI agent" | What makes a document useful and honest |
| `doc-types.md` | "Which document" | The template and format for this job |
| `../design-system/brand/facts.md` | Full file | The only claims a document may make |

## Then load by task

| Making | Load |
|---|---|
| Any document's words | `../writing/CONTEXT.md` (voice, no slop, mechanics) |
| A spec for one agent | `templates/agent-spec.md` |
| One conversation, step by step | `templates/call-flow.md`, then `diagrams.md` |
| Test calls before go-live | `templates/agent-test-plan.md` |
| The checks on the day an agent goes live | `templates/go-live-checklist.md` |
| A guide for a client's team | `templates/user-guide.md` |
| One help-centre page | `templates/help-article.md` |
| What changed in an agent | `templates/release-notes.md` |
| A procedure for the person on duty | `templates/runbook.md` |
| Handing an agent over to the people who run it | `templates/handover.md` |
| A proposal | `templates/proposal.md` |
| A client story | `templates/case-study.md` and `../writing/channels/case-studies.md` |
| Meeting notes | `templates/meeting-notes.md` |
| A decision and why it was made | `templates/decision-record.md` |
| A README | `templates/readme.md` |
| A diagram | `diagrams.md` ("Rules", "Mermaid theme", "SVG style") |

## Then lay it out

| Medium | Load |
|---|---|
| A4 PDF | `../design-system/documents/README.md` |
| Markdown in a repository | `formats.md` ("Markdown in a repository") |
| Web docs or a help centre | `formats.md` ("Web docs and help centres"), then `../product-ui-kit/README.md` |
| Slides | `formats.md` ("Slides"), then `../design-system/templates/README.md` |
| Email | `formats.md` ("Email") |

## For repeatable jobs

The staged pipeline (outline, draft, layout, check) is `../workspaces/document/CONTEXT.md`.

## Files

| File | What |
|---|---|
| `principles.md` | What good documentation does; the four kinds of page; rules; writing about an AI agent; samples and screens; versions; ownership |
| `doc-types.md` | Every document: who reads it, which kind, which format, which template; lengths |
| `formats.md` | The same brand in Markdown, web docs, A4 PDFs, slides and email |
| `diagrams.md` | When to draw; rules; the Mermaid theme; the SVG style; two worked call flows |
| `diagrams/` | `inbound-call-flow.svg` (hand-written SVG) and `lead-callback-flow.mmd` (Mermaid) |
| `templates/` | Fourteen Markdown templates with front matter, comments and `[NEEDED: …]` gaps |

Before anything goes out: `node writing/lint.mjs <file>`, then `writing/review.md`.
