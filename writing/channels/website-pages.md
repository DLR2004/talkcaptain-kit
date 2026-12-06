# Website pages

Pages on talkcaptain.com: home, solutions, product, industry and market pages, about, pricing, security, work and calls. The words come from here and [voice and copy](../../design-system/brand/voice-and-copy.md); the look comes from `design-system/components/` and `design-system/layout/`.

## Before you write

Open the draft with four lines, and delete them only when the page is finished:

- **Who lands here:** one buyer, with their business and their situation ("a lettings agency that misses calls on viewing days").
- **What they live with:** the problem, in their words.
- **What changes:** the outcome, from facts.md.
- **The one action:** almost always **Book a free call**.

If you can't fill them in from facts.md, the page isn't ready. Leave `[NEEDED: …]` and ask.

## Headlines

- **The outcome, in the buyer's words.** One idea, sentence case, short enough to read in a glance.
- **Use the lines that exist,** word for word: the home, UK and India headlines in facts.md, section 2. Don't write a near-copy of one.
- **A statement can end with a full stop,** as the home headline does. Section titles don't.
- **A short question works** only when it's the buyer's own question ("Missing calls?"). Never a teaser.
- **The subline** says how, in one sentence, from facts.md: "New leads get a call within a minute. The agent qualifies them, follows up and books the meeting before interest fades."

## Page shape

1. **Hero:** headline, subline, **Book a free call** as the one coral action, and at most one quiet second action (**Talk to an agent**, **Hear a call**). Button text comes from the "Calls to action" table in voice and copy.
2. **The problem:** what the buyer loses today, said plainly. Two or three sentences, no statistics unless facts.md has them.
3. **What the agent does:** the steps in order, the outcome first. Show it working: a sample call with its disclosure, a transcript, or a product screen labelled Sample.
4. **How it fits:** the phone system, the tools (from facts.md's integrations list), the handover to a person, the hours.
5. **The limits:** where buyers decide, say what it can't do yet, as facts.md says it (no client sign-in to browse calls yet, documents loaded for you, the call-transfer limits).
6. **Proof:** only what facts.md holds: client stories, the reach line, sample calls. There are no testimonials, ratings or awards to show.
7. **Questions:** the ones buyers ask on calls, answered from facts.md.
8. **Closing band:** "Talk to an AI automation expert." with **Book a free call**.

## Proof and trust

- **Client logos:** only the logo strip in facts.md, section 7. The logo files live on the live site, not in this repo.
- **Client figures** stay on their own story, with their label, and describe the client's business, never our results.
- **Sample calls** carry their badge and their disclosure from facts.md, section 8, word for word.
- **Data and law:** only facts.md, sections 3 and 5. Pages that explain UK data or calling rules carry "This isn't legal advice."
- **Prices:** none. Point to the pricing page, which explains why (facts.md, section 4).
- **The company line** goes on the about page and in the footer, exactly as AGENTS.md writes it.

## Market pages

- **Switcher order:** "UK", "India", "Global".
- **UK pages:** the AI receptionist, the industries facts.md lists for the UK, and the data wording in section 5. No language claim: `[NEEDED: the UK pages make no language claim]`.
- **India pages:** the AI calling agent, the industries facts.md lists for India, and the languages line in section 3.
- **Both** are written in British English, in the same voice. Write to that market's buyer; don't translate one page into the other.

## Search and sharing

- **Page title:** what the page answers, then " · TalkCaptain". Front-load the words a buyer would search.
- **Meta description:** one or two sentences: the outcome and the action. Write it for a person, not a crawler.
- **One H1,** and headings named for their content.
- **Alt text** on every meaningful image (see [mechanics](../mechanics.md), "Accessible text").
- **URLs** in lower case with hyphens, short, and never changed once live.

## Before publishing

- `node writing/lint.mjs <file> --public` shows no errors, and every warning is read.
- Every claim, number and client matches facts.md word for word.
- [review.md](../review.md) passes, and a person approves the page before it goes live.
