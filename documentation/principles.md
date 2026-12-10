# Documentation principles

How TalkCaptain writes the documents around its AI voice and chat agents: the specs and test plans we agree with clients, the guides their teams use, the notes that say what changed, and the proposals and stories that come before all of that. The voice is in `../design-system/brand/voice-and-copy.md`; the claims are in `../design-system/brand/facts.md`. This file covers what makes a document useful.

## What good documentation does

A reader opens a document with a job to do. The document has done its work when the job is done.

1. **It answers the question on the page the reader lands on.** Most readers arrive from a link or a search, not from page one.
2. **It's true for the agent they have:** its version, its phone system, its market. A wrong document is worse than none.
3. **It says what the agent does and what it doesn't.** The limits are part of the answer, not small print.
4. **It has an owner and a date.** Someone checks it, and the reader can see when.

## Four kinds of page

Every page is one kind. Mixing them is the main reason documents feel hard to use.

| Kind | The reader is | The page gives them | Its title |
|---|---|---|---|
| **Tutorial** | New, learning by doing | One guided first success, start to finish | "Your first week with your agent" |
| **How-to** | Working, with one goal | The steps for one task, assuming the basics | A verb: "Change the agent's hours" |
| **Reference** | Working, looking something up | Every field, rule or option, complete and in a steady order | The thing: "Agent spec" |
| **Explanation** | Thinking or deciding | How it works and why, with the trade-offs | "How handover works" |

Specs, test plans, checklists, release notes, runbooks, handovers and proposals have their own shapes: see `doc-types.md`.

## Rules for every page

- **One job per page,** named in the title in the reader's words.
- **The first two sentences say** what the page helps with and who it's for.
- **What you need first:** access, a role, a document, a decision. Before the steps, never inside them.
- **Steps are numbered,** one action each, in the order they happen. Each ends with what the reader should see or hear.
- **A warning comes before the step** it applies to.
- **Headings say what the section tells you:** "When a caller asks for a person", not "Escalation".
- **One home per fact.** Link to `facts.md`, the agent spec or another page instead of repeating it.
- **Gaps stay visible.** When a fact, a figure or a decision is missing, write `[NEEDED: what's missing]` and ask. Never fill a gap with something plausible.
- **Short pages win.** A page that covers two tasks is two pages.

## Writing about an AI agent

Most of our documents describe an agent that talks to people. These rules keep them honest.

- **It says it's an AI.** Any document that shows a greeting shows the disclosure too. The fact to quote: "The agent introduces itself as an AI assistant for your business, and any caller can ask for a person at any point."
- **Every flow names where a person steps in.** A call flow without a handover is unfinished.
<!-- lint:off -->
- **State the limits plainly,** in the words of `facts.md` (live transfer, records after the call, documents loaded by us). Never "fully autonomous", "never misses" or "100%".
<!-- lint:on -->
- **Outcomes, not machinery.** Say what the caller and the team get. Never name the AI models, AI providers or cloud vendors behind the product; the phone systems and tools `facts.md` lists are fine.
- **Data in the words of `facts.md` only:** we process each client's data in their region (the UK and the EU for UK and EU clients), and "We follow UK GDPR". Never claim a certification, UK-only processing or "GDPR compliant", and make no other claim about where people or data are.
- **Names.** The only person a document names is Vivek Kumar, co-founder. Everyone else is a role: "the practice manager", "the on-call engineer". Amy, Jack and Zoe are our own demo agents; a client's agent goes by the name the client chose.
- **Prices** appear only in a proposal, and only when a person gives them to you for it.

## Samples, transcripts and test callers

- **Sample calls** are AI talking to AI about fictional businesses. Wherever one appears, put its disclosure next to it, word for word from `facts.md`, section 8, and never present it as a customer's call.
- **Transcripts** in a document come from a sample call or a test call and are labelled as such. A real caller's words appear only with the client's written permission, with personal details removed.
- **Test callers are personas,** written as descriptions ("a caller in a hurry who gives a partial postcode"), never given a person's name. Label them Persona A, Persona B.
- **Made-up data** in a screen or table carries a **Sample** badge; a simulated action is labelled **Demo mode**.

## Screens and figures

- Product screens come from `../product-ui-kit/` and show only what `facts.md` says the product does. Each client gets a dashboard (facts.md), so a client document may point to it, but its screens come from the kit's product and demo screens, labelled as such.
- Crop a screen to the part the text is about. Mark steps with numbered markers, never hand-drawn arrows or red boxes.
- Every figure has a numbered caption ("Figure 2") that says what it shows, and alt text.
- Diagrams follow `diagrams.md`. Re-draw or re-capture when the thing changes; an outdated figure is a wrong instruction.

## Versions and dates

- Every document shows what it describes (the agent and its version, or the review it follows) and the date it was last checked.
- Release notes are dated. Nothing is "new" without a date.
- When the agent changes, update the documents it touches in the same week, and say what changed in the release notes.

## Accessibility

- Headings in order (H1, H2, H3), never chosen for their size.
- Link text that makes sense on its own.
- Tables for data, never for layout. Code in code blocks, never in pictures.
- Colour is never the only signal: a callout has a word ("Note", "Limit") as well as a colour.
- PDFs keep their text selectable and their reading order right, and their links point at public pages.

## Ownership

Each document names an **owner** (a role) and a **last checked** date, in its front matter or its footer. The owner checks it after every change to the agent it describes, and at least every six months.
