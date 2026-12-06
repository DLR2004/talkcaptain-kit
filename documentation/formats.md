# Formats

How a TalkCaptain document looks in each place it lives. It's one brand everywhere: canvas, white and ink, coral as the one signal, Satoshi, soft corners and plenty of room. Values: `../design-system/tokens/`. Words: `../writing/`.

## Markdown in a repository

For specs, call flows, test plans, runbooks, decision records, handovers and READMEs: anything that changes with the agent.

- **GitHub-flavoured Markdown,** one H1 per file (the document's title), headings in order.
- **Front matter** on every template (`title`, `type`, `owner`, `status`, `last_checked` and the fields the template adds), so tools and agents can sort and check documents. Quote any value that holds a `[NEEDED: …]` gap.
- **Instructions in HTML comments** (`<!-- … -->`): they guide the writer and never render. Delete them when the document is final, or leave them; they stay out of the reader's way either way.
- **Gaps** as `[NEEDED: what's missing]`. Before a document goes out, search it for `NEEDED`: none may remain.
- **Callouts** with GitHub's alert syntax, so they render on GitHub:

```markdown
> [!NOTE]
> The agent books into the calendar the practice manager chose.

> [!WARNING]
> Changing the forwarding sends live calls to the agent. Agree the time with the client first.
```

- **Tables** for reference data, **numbered lists** for steps, **task lists** (`- [ ]`) for checklists, fenced code blocks with a language for code and config.
- **Diagrams** as Mermaid code blocks with the brand theme from `diagrams.md`, so they stay editable; a hand-drawn SVG beside them when it goes into a PDF.
- **Relative links** between files, so they work in any clone. Link only to files that exist.
- **Quoted wording** (a greeting, a disclosure, a line from `facts.md`) in a blockquote, word for word.

## Web docs and help centres

For help articles and guides that people look up while they work. Built with the docs parts of the product UI kit (`../product-ui-kit/docs/`: the help centre layout, callouts, code blocks and the "Was this helpful?" control); see `../product-ui-kit/README.md`, "Docs pages".

- **Layout:** navigation on the left, the page in a reading column of about 65 characters, "On this page" on the right. On a phone the navigation folds into a menu.
- **Type:** Satoshi, body 16 px on 1.55, headings at 500, tabular figures in tables. Sentence case everywhere.
- **Colour:** canvas page, white content surfaces with 1 px `#E3DFD6` lines, ink text. Coral marks only the current page in the navigation and the one main action. Links are ink with an underline, never coral.
- **Callouts:** Note and Limit, each with its word. One or two a page.
- **Figures:** a product screen in a white frame with 24 px corners, a caption, numbered markers and a **Sample** badge when the data is made up.
- **The Captain** may appear on an empty state or a "nothing found" page, from `../design-system/captain/`. Never beside every article.
- **Each article** ends with its last-checked date and a way to ask a person.

## A4 documents (PDF)

For anything sent, signed, printed or kept: proposals, letters, one-pagers, client stories, agent specs, user guides, release notes. The templates, the stylesheet and the PDF script are in `../design-system/documents/` (start with its `README.md`).

- **Page:** A4, 26 mm top, 24 mm bottom and 20 mm side margins. A running header with the mark (12 mm) and the document's label; a footer with the company line and the page number. Letters and proposals add the postal address to the footer.
- **Type:** Satoshi, 500 for headings and figures, 400 for text, 10 pt body on 1.55. Never 700, never italics.
- **Colour:** ink headings, ink soft text, canvas covers and tiles, hairline `#E3DFD6` rules and borders. Coral for eyebrows, the one highlighted path in a diagram and the one main action. Ink for the one closing band.
- **Make the PDF:** `sh design-system/documents/pdf.sh <in.html> <out.pdf>`. Chrome embeds Satoshi in the PDF; the font files never enter the repo.

## Slides

16:9, from `../design-system/templates/slides.html` (see `../design-system/templates/README.md`, "Slides"). Canvas or white slides, ink for one dark slide, one idea a slide, a client story only from `facts.md`, and a sample call only with its disclosure. A diagram on a slide is the same SVG as in the document, at a size readable from the back of the room.

## Email

Release notes, meeting notes and short updates go out as email: the summary in the body, the document attached as a PDF or linked. Use the email template in `../design-system/templates/email.html`. A person reviews and sends it.

## Word and Google Docs

Only when a client asks to edit a document themselves.

- **Font:** Satoshi if it's installed, otherwise the system sans-serif at the same sizes. Headings at Medium (500), never Bold.
- **Colours:** headings `#121417`, text `#4A4F57`, small print `#8A8F97`, rules `#E3DFD6`, table heads and panels `#F6F4EF`, coral `#F04E23` for eyebrows only.
- **Logo:** `../design-system/logo/full-logo/talkcaptain-logo-color-1200w.png`. Never type the name to stand in for the logo.
- **Gaps:** keep `[NEEDED: …]` visible, highlighted, until a person fills them.
