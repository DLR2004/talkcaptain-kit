# Articles

Blog posts, guides and explainers on talkcaptain.com, written to answer a buyer's question well enough that search engines and AI answers point to them.

## Byline

- **Vivek Kumar, Co-founder, TalkCaptain** is the author, linked to his profile page.
- **When one of our AI agents wrote with him,** name it as co-author with its label: "Jack", then "AI agent" in small grey type. The same holds for Amy and Zoe. An agent is never presented as a person, in the page or in its structured data.
- **No other names,** no invented authors and no "the TalkCaptain team" standing in for a person.

## Before writing

Open the draft with a short header, and delete it when the article is finished:

- **For:** the one buyer reading it, their business and where they are.
- **They asked:** the search or the question, phrased as they would.
- **Our answer:** two sentences. If they won't come, the thinking isn't done yet.
- **Proof:** where each fact comes from: facts.md, a named primary source, or something we did and can show.

## First-hand evidence

What makes an article worth reading is what only we can say. Use it, and say how we know.

- **What we've built and tested,** as facts.md describes it: "Before go-live we run test calls on the moments that break agents: names, interruptions, the way people really talk, handovers and the end of the call."
- **What a sample call shows:** quote or play one, with its disclosure from facts.md, section 8, word for word.
- **What the product does and doesn't do,** with its limits, from facts.md, section 3.
- **Never invent an anecdote,** a client conversation or a result. If a story would help and we don't have one, leave `[NEEDED: a real example of …]`.

## Sources

- **Our facts** come from facts.md, word for word.
- **Other facts and numbers** come from a primary source (the regulator, the standard, the official statistics), named and linked where they're used, with its date.
- **No second-hand statistics** (`studies show`, a number from a vendor's blog). Find the original or cut it.
- **No competitors by name,** and no claims about what other products do.
- **Laws and rules** (UK GDPR, PECR, the TPS) as the regulator states them, with "This isn't legal advice." when the article explains them.

## Shape

1. **Headline and H1:** the buyer's question, or our answer to it, in their words. Each article serves one search.
2. **Opening paragraph:** answers it outright. Everything after it is support.
3. **Sections** named for what they contain: numbered steps for a process, a table for a comparison, a diagram for parts and flows (`documentation/` has the diagram rules).
4. **What we've seen:** the first-hand part, clearly ours.
5. **Next:** the single step that follows, linked to the solution or product page that goes deeper.

Length is whatever the answer takes. Never stretch an article to reach a word count.

## Rules

- **Cut sections that only look thorough:** definitions the buyer already knows, and FAQs made of questions nobody sent us.
- **Links to our own pages** are labelled by where they lead.
- **Images:** a main image and only the figures that add something, each with alt text. No stock photos (the brand's imagery rules are in `design-system/icons-and-imagery/`).
- **Prices:** none, including other companies' prices.
- **Dates:** a published date, and an updated date when the facts change.

## Template

```
# [The buyer's question, or our answer, in their words]

By Vivek Kumar, Co-founder, TalkCaptain · with [agent name] (AI agent)

[Our answer, stated plainly, in a few sentences.]

## [What the buyer needs first]
## [How it works, step by step, or the options side by side]
## [What we've seen building and testing agents]
## Next
[The single next step, linked.]
```

## Before publishing

- `node writing/lint.mjs <file> --public` shows no errors.
- Each outside number has its source beside it; each of ours matches facts.md.
- Headline, H1 and opening paragraph serve the same question, and the opening paragraph would satisfy a reader who stops there.
- [review.md](../review.md) passes, and Vivek approves it before it goes live.
