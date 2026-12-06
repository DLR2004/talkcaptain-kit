# Document types

Every document we make, who reads it and where to start. Markdown templates are in `templates/`. A4 templates (HTML to PDF) are in `../design-system/documents/`.

## Which document

| Document | Reader | Kind | Usual format | Start from |
|---|---|---|---|---|
| Agent spec | The client and our build team, agreeing what one agent does | Reference | Repo Markdown, A4 PDF | `templates/agent-spec.md`, then `agent-spec.html` |
| Call flow | Whoever builds, tests or reviews one conversation | Reference with a diagram | Repo Markdown | `templates/call-flow.md`, then `diagrams.md` |
| Agent test plan | The person running test calls, and the client listening | Reference | Repo Markdown, a sheet | `templates/agent-test-plan.md` |
| Go-live checklist | Whoever switches the agent on | How-to | Repo Markdown, A4 PDF | `templates/go-live-checklist.md` |
| User guide | The client's team, working alongside the agent | Tutorial and how-to | A4 PDF, web docs | `templates/user-guide.md`, then `user-guide.html` |
| Help article | Someone with one question or one task | How-to | Web docs | `templates/help-article.md` |
| Release notes | The client's team, after a review or an update | Record | Email, A4 PDF | `templates/release-notes.md`, then `release-notes.html` |
| Runbook | The person on duty when something goes wrong | How-to under pressure | Repo Markdown, A4 PDF | `templates/runbook.md` |
| Handover pack | The people who run the agent from day one | Reference and how-to | Repo Markdown, A4 PDF | `templates/handover.md` |
| Proposal | A buyer deciding | Persuasion with facts | A4 PDF | `templates/proposal.md`, then `proposal.html` |
| Letter | A client or a buyer | Record | A4 PDF | `letter.html` |
| One-pager | A buyer meeting us for the first time | Explanation | A4 PDF | `one-pager.html` |
| Client story | A buyer comparing | Story with facts | Web page, A4 PDF, decks | `templates/case-study.md`, then `case-study.html` |
| Meeting notes | Everyone who was there, and who wasn't | Record | Repo Markdown, email | `templates/meeting-notes.md` |
| Decision record | Whoever wonders later why it's like this | Explanation | Repo Markdown | `templates/decision-record.md` |
| README | Anyone opening a repository or a folder | Tutorial and reference | Repo Markdown | `templates/readme.md` |

The A4 files are in `../design-system/documents/`. How they fit together:

- **Before the build:** one-pager, letter, proposal, client story.
- **While we build:** agent spec, call flows, test plan, decision records, meeting notes.
- **At go-live:** go-live checklist, handover pack, user guide.
- **After go-live:** release notes after each weekly review, runbooks, help articles.

## Choosing a format

- **Markdown in a repository** for anything that changes with the agent: specs, call flows, test plans, runbooks, decision records. It's versioned, reviewable and easy for an AI agent to read.
- **A4 PDF** for anything sent, signed, printed or kept as a record: proposals, letters, guides, release notes for a client.
- **Web docs** for anything people look up while they work: help articles and guides.
- **Email** for release notes and meeting notes: the summary in the email, the full document attached or linked.
- **Word or Google Docs** only when the client asks to edit it themselves: `formats.md`, "Word and Google Docs".

## Length guide

| Document | Usual length |
|---|---|
| Agent spec | 3 to 6 A4 pages; one agent per spec |
| Call flow | One conversation per file; one diagram, up to about 12 boxes |
| Agent test plan | 15 to 40 scenarios; one row each |
| Go-live checklist | One page |
| User guide | 4 to 10 A4 pages |
| Help article | 150 to 500 words |
| Release notes | One line per change; up to three highlights; one page |
| Runbook | One procedure; 1 to 3 pages |
| Proposal | 5 to 10 A4 pages |
| Client story | One page |
| Meeting notes | Half a page: decisions and actions first |
| Decision record | One page |
