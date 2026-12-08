# TalkCaptain documents (A4 and PDF)

Everything printed or sent as a file under the TalkCaptain name: letters, proposals, one-pagers, client stories, agent specs, user guides and release notes. The website's look, set for A4 paper, turned into PDFs by Google Chrome.

Which document a job needs, and the Markdown templates to write it in first: `../../documentation/doc-types.md`.

## The templates

| Template | For | Pages | Sample |
|---|---|---|---|
| `letter.html` | A letter on letterhead, or a short confirmation after a call. Company line and address in the footer | 1 | `samples/letter.pdf` |
| `proposal.html` | A proposal after the free 30-minute call: cover, the short version and contents, the problem, what we'll build, how it works (with the call-flow diagram), timeline, what we need from you, next steps. No prices: an Investment section waits, commented out, for a person to supply them. Address in the footer | 7 | `samples/proposal.pdf` |
| `one-pager.html` | What TalkCaptain does, on one page: the headline, the three agents, the tools, how we work and the main action. Every sentence is from `facts.md` | 1 | `samples/one-pager.pdf` |
| `case-study.html` | A client story on one page, shown with Reliance General Insurance and only its four listed figures. The story's words stay gaps until the client approves them | 1 | `samples/case-study.pdf` |
| `agent-spec.html` | One AI agent: at a glance, purpose, greeting and AI disclosure, jobs, handover and callback (with the diagram), tools, knowledge, records, what it never does, data, tests, sign-off | 5 | `samples/agent-spec.pdf` |
| `user-guide.html` | For a client's team: what the agent does, when it hands a caller to them, what reaches them after every call, keeping its answers right, callers' data, limits and contacts. A cover with the Captain | 5 | `samples/user-guide.pdf` |
| `release-notes.html` | What changed in an agent after a weekly review or an update: highlights, then Added, Changed, Knowledge, Fixed and Known issue, and what the team needs to do | 1 | `samples/release-notes.pdf` |

Each sample PDF is the template as it ships, gaps and all, with a PNG of its first page beside it (`samples/<name>.png`). Gaps show as `[NEEDED: …]` on a light fill, so they're easy to find and impossible to miss.

## Make a PDF

1. **Copy a template in this folder** under a new name: `cp proposal.html proposal-client.html`. It reads `print.css`, the logo and the Captain by relative path (`../logo/`, `../captain/`), so it works from here. To keep the copy somewhere else (a workspace's `output/` folder, say), add one line after `<meta charset="utf-8">` that points back at this folder by a relative path, such as `<base href="../../../../../design-system/documents/">`.
2. **Edit between `<!-- CONTENT STARTS -->` and `<!-- CONTENT ENDS -->`,** plus the running-header label in the `<style>` block at the top (`@page { @top-right { content: "…" } }`) and, in a proposal or guide, the cover.
   - Fill every `[NEEDED: …]` gap, or delete the line. Never invent a figure, a client, a quote or a date.
   - Facts about TalkCaptain come from `../brand/facts.md`, word for word. Prices only when a person gives them to you for this document.
3. **Make the PDF** from the kit's root (you need to be online, so Chrome can fetch Satoshi):

```sh
sh design-system/documents/pdf.sh design-system/documents/proposal-client.html out/proposal-client.pdf
```

   It prints the PDF's path and page count. On a slow connection, give Chrome longer: `TC_PDF_WAIT=15000 sh design-system/documents/pdf.sh …`. Chrome isn't in the usual place? Set `CHROME=/path/to/chrome`.
4. **Check it before it goes out:**
   - Open the PDF and look at every page: nothing cut off, no heading alone at the foot of a page, the one-pager and the client story on one page.
   - Search it for `NEEDED`: none may remain.
   - Read every figure and claim against `../brand/facts.md`.
   - `pdffonts out/proposal-client.pdf` should list only the embedded webfont (Chrome names it `false`). `pdf.sh` warns if a fallback font got in.
   - A person reviews and sends it. Agents prepare drafts; they don't send.

To re-render every sample after changing `print.css`: `sh design-system/documents/samples.sh` (or name one: `… samples.sh proposal`).

## Page and type

| | |
|---|---|
| Paper | A4, 210 × 297 mm |
| Margins | 26 mm top, 24 mm bottom, 20 mm sides. Covers are full bleed; the letter and the one-pager have no running header |
| Running header | The mark (`../logo/single-logo/talkcaptain-mark-color.svg`) at 12 mm, its smallest print size, top left; the document's label top right |
| Footer | "TalkCaptain is run by Softechinfra Limited, registered in England and Wales, company number 17624263." bottom left, page and page count bottom right. Letters and proposals add the registered office from `facts.md` under it, as UK law asks of business letters. |
| Font | Satoshi from the Fontshare API: 500 for headings, labels and figures, 400 for text. Never 700 (the logo's only), never italics |
| Sizes | Cover title 38 pt, H1 27 pt, H2 17 pt, H3 11.5 pt, lead 12.5 pt, body 10 pt on 1.55, small 8.5 pt, eyebrows 7.5 pt uppercase at `+0.08em` |
| Colour | Ink `#121417` headings, ink soft `#4A4F57` text, ink faint `#8A8F97` page furniture, canvas `#F6F4EF` covers and tiles, `#E3DFD6` hairlines. Coral `#F04E23` only for eyebrows, the one highlighted item and the one main action; ink for the one closing band |
| Shape | The web's radii at paper scale: cards 5 mm, tiles 4 mm, bands 6 mm, pills and badges round. 1 px (0.75 pt) borders. No shadows on paper |

## Building blocks (classes in `print.css`)

| Class | Use |
|---|---|
| `.cover` with `.top`, `.titles`, `.wave` or `.captain`, `.meta` | A full-bleed canvas cover: the full logo, an eyebrow, the title, the subtitle, the still voice wave (or the Captain, never both) and a row of facts at the foot |
| `.with-address` | On the element after a cover, so a proposal's pages carry the address in the footer |
| `.doc-head`, `.meta-row` | The opening block of a document without a cover: eyebrow, H1, lead and a row of facts (version, date, owner) |
| `.eyebrow` (with `.n` for a number), `.eyebrow.quiet` | The coral label above a section's heading, or a grey one for a label column |
| `.section-head`, `section.page`, `.keep` | A section opening that stays with what follows; a section that starts a new page; a block that never splits |
| `.lead`, `.label`, `.small`, `.faint` | Text roles |
| `.needed` | A `[NEEDED: …]` gap. In headings and big figures it's set in ink faint without the fill |
| `.grid` (with `--cols`), `.split` | Two to four columns; a label column beside a text column |
| `.card`, `.card.featured`, `.tile` | A white card with a hairline; the one card to look at (ink border); a canvas tile |
| `.chip`, `.chip.accent` | A Phosphor icon (regular, pasted as inline SVG) on a muted square; the accent chip for the one highlighted item |
| `.badge`, `.badge.outline` | Sample, Demo mode, Powered by TalkCaptain, a status |
| `.stats` (with `--cols`), `.stat` | Key figures: only from `facts.md` with their labels word for word, or the client's own |
| `ol.steps` (with `.result`), `ul.checklist`, `ul.ticks`, `ul.nevers` | Numbered steps; boxes to tick on paper; facts with a tick; a "never" list |
| `.table` (wrapper) with `table` | A white table with soft corners, a canvas head, hairline rows and no stripes; `td.num` for figures |
| `.callout`, `.callout.limit`, `.callout.key` | A quiet note; what the agent can't do yet; the one thing not to miss (coral soft, once a document) |
| `.quote` | Wording quoted word for word: a greeting, a disclosure, a line from `facts.md` |
| `figure` with `.frame` and `figcaption` | A diagram or screen in a white frame, with a numbered caption |
| `.band`, `.pill-button` | The ink closing band with the one main action, once a document |
| `ol.toc` | Contents: number, title and one line on what it covers (no page numbers, so they can't go wrong) |
| `.letterhead`, `.lh-top`, `.letter-meta`, `.subject`, `.letter-body`, `.signoff` | Letters |
| `.sheet`, `.hero`, `.portrait`, `.tools`, `.principles` | The one-pager |
| `ul.changes` with `.kind` | Release notes: one change a row, its kind in the left column |

**Diagrams** are pasted into the template as inline SVG, not linked with `<img>`: an SVG loaded as an image can't fetch Satoshi and would print in a fallback font. The proposal and the agent spec carry `../../documentation/diagrams/inbound-call-flow.svg` this way; the style is in `../../documentation/diagrams.md`.

**Icons** are Phosphor, regular weight, pasted as inline SVG inside `.chip` with `fill: currentColor`. Get them from phosphoricons.com.

**The Captain** appears once at most, on a cover or beside the one-pager's headline, on canvas or coral soft, from `../captain/expressions/`. Never on coral, never cropped, never in front of the logo.

## Satoshi: the licence

Satoshi is licensed from Fontshare. **The font files are never committed to this repository and never sent to anyone.** `print.css` loads it from the Fontshare API with its first line:

```css
@import url("https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700&display=swap");
```

When Chrome prints, it embeds the glyphs it used in the PDF. Sending that PDF is fine; sending the font files is not. Offline, Chrome falls back to the system sans-serif and `pdf.sh` says so: connect and print again.

## Word, Google Docs and slides

Only when a client needs to edit the file themselves: colours, fonts and the logo file to use are in `../../documentation/formats.md`, "Word and Google Docs". Slides: `../templates/slides.html`.
