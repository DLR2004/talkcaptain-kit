# Review

Run this before any text leaves your hands, whether you're a person or an agent. Workspace audits use the same list. One failed row means fix the text and start again from the top.

## Automatic

```
node writing/lint.mjs <file>             # anything we write
node writing/lint.mjs <file> --public    # the website, articles, posts, videos, public agent replies
node tools/check.mjs                     # the whole repo, before any commit
```

No errors allowed. Read each warning: change the text, or keep it and say why in your hand-over note.

## By reading

| Check | Passes when |
|---|---|
| Purpose | The reader's takeaway fits in one sentence: what they now know, or what they'll do |
| Opening | Someone who reads only the headline, subject line or first sentence still gets it |
| Facts | Every claim, number and client is in facts.md, word for word; figures keep their labels; gaps say `[NEEDED: …]` |
| Nothing invented | No client, quote, review, rating, award, feature or result that facts.md lacks, not even as a placeholder |
| Honest limits | The agent handles the first conversation and people close; handovers and limits read as facts.md words them |
| Samples and demos | Sample calls carry their disclosure word for word; made-up data says Sample; simulated actions say Demo mode |
| AI is AI | Every agent opens by saying it's an AI; nothing suggests an agent is a person |
| Data and law | Only facts.md's data wording; "We follow UK GDPR"; no "GDPR compliant" or certificate claims; "This isn't legal advice." beside UK rules |
| Prices | None in anything public; a proposal shows prices only when a person gave them |
| Names | TalkCaptain spelled right; only Vivek Kumar named; clients only as facts.md lists them |
| Vendors | No AI model, AI provider or cloud vendor named |
| Location | Only the company line and the data sentences in facts.md |
| The company | The company line exactly as AGENTS.md writes it, and no other legal detail |
| Shapes | Read aloud, it has none of the shapes listed in [no slop](no-slop.md) |
| Next step | A single action, named once, in words that say what happens when they take it |
| Format | It follows its channel guide (see [CONTEXT.md](CONTEXT.md)): length, parts, dos and don'ts |
| House style | Spelling, capitals, numbers, dates and links follow [mechanics](mechanics.md) |
| Accessible | Images described, links named for their destination, captions on video, status written out |
| A person sends | An agent prepared it; a person reviews it and sends, posts or publishes it |

## Agent instructions and scripts

Also check these, against [agent conversations](channels/agent-conversations.md):

| Check | Passes when |
|---|---|
| Opening | The AI disclosure and, on calls, the recording notice come first, in the agreed words |
| Turns | One question per turn; turns of one or two sentences |
| Handover | A line for a live transfer, a failed transfer and a callback, as facts.md describes them |
| Never says | Prices unless given, advice, vendor names, being a person, its own reasoning or tools |
| Spoken lines | No Markdown, symbols or links in anything a voice agent reads out |
| Tested | Test calls have run and a person has reviewed every one |

## Editing a draft someone else wrote

- **Correct wrong facts, slop and house-style slips directly.** Check with the author before you change who it's for, what it argues or what it asks.
- **List your changes,** a line each.
- **A missing fact** stays a visible `[NEEDED: …]`. Never fill it with a guess.
