# Client stories

The stories of our work for clients, for the work pages on talkcaptain.com, proposals and decks. Never for social posts (AGENTS.md rule 4).

## Which clients

- **Stories:** only the clients with a story in facts.md, section 7: TalkDrill, Reliance General Insurance, PenLeap, Chelmsford 11 Plus, Insofy, Radiant Finance, Oasis Homes and Applied View.
- **Logos only:** Avanza, ChipMakersHub, ASN IT and Jan Mitra Sewa Sanstha appear in the logo strip and nowhere else. No story, no figure, no description.
- **Anyone else:** not named, not even as "a client we can't name".

## Voice

- **Confident, and ours.** "We built", "our team built", never "we helped" or "we were proud to". facts.md: "An AI English tutor, a gamified learning platform and the CRM behind Reliance General Insurance’s farmer helpline, all built by our team."
- **Every story is our work for a client.** TalkDrill is a client and a technology partner: write it as facts.md does, "TalkDrill: an AI English tutor you talk to, powered by TalkCaptain". Never "our own product".
- **Say what each one is,** as its title says. Reliance General Insurance's story is a CRM we built, not a voice agent. Don't make any story sound like an AI agent it isn't.
- **The buyer isn't technical.** No tech statistics: no lines of code, commits, APIs, endpoints, models, stack, uptime, response times or team size. Say what the client's people can now do.

## Figures

- **Exactly as facts.md writes them, with their labels:** "2.5M+" "farmer records handled", not "over 2.5 million records".
- **They describe the client's business,** not our results, ratings or reviews. "4.7/5" is TalkDrill's "learners’ rating of its human tutors", and it never stands for a rating of TalkCaptain.
- **Only where facts.md shows them:** a figure marked "on cards" goes on the work-page cards.
- **No new numbers.** If a story needs one facts.md doesn't have, leave `[NEEDED: …]` and ask.

## Parts every story has

- **The title,** from facts.md, word for word.
- **The tag:** sector and place, as facts.md writes them ("Insurance · India").
- **The figures,** each a figure and its label.
- **The badge:** "Powered by TalkCaptain".
- **"Where an AI agent fits":** our view of where an agent could help this kind of business. Label it as our view; it is never the client's result.
- **The action:** **Book a free call**.

## The story itself

1. **The situation:** the client's business and the problem they brought us, described the way they'd put it.
2. **What we built:** in plain words, with a screen if the client allows it.
3. **What their people do with it now.**
4. **Where an AI agent fits,** labelled as our view.

facts.md holds the titles, tags and figures, not the story text. Anything beyond them needs a person on the TalkCaptain team to confirm it first; until then it's `[NEEDED: …]`. There are no client quotes in facts.md, so a story has no quote.

## Template

```
# [Title, word for word from facts.md]

[Sector] · [Place]                                   Powered by TalkCaptain

[Figure]  [Label]     [Figure]  [Label]     [Figure]  [Label]

## The situation
[NEEDED: confirmed by a person]

## What we built
[NEEDED: confirmed by a person]   [Screen: caption, if allowed]

## Where an AI agent fits
Our view: [where an agent could take the first conversation for a business like this]

Book a free call
```

## Example: the parts from facts.md

> **Radiant Finance: loan leads captured in the field, even offline**
>
> Lending · Faridabad, India
>
> ₹5 crore+ in loans disbursed · 3 apps and an admin panel, on one platform · 0 bars of signal needed to log a lead

## Before publishing

- `node writing/lint.mjs <file> --public` shows no errors.
- Every title, tag and figure matches facts.md character for character.
- [review.md](../review.md) passes, and a person approves it.
