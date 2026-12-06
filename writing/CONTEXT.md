# Writing

TalkCaptain's writing system. Find the job below and load only the files, and the sections, it names.

## Load for every job

| File | Section | Why |
|---|---|---|
| `../design-system/brand/voice-and-copy.md` | "The rules", "Words", "Calls to action" | The voice: the one home for its rules |
| `../design-system/brand/facts.md` | The sections your piece uses | The only claims, numbers and clients we may use |
| `no-slop.md` | Full file | What makes text read as machine-made or salesy |

## Add the guide for the job

| You're writing | Load |
|---|---|
| A page on talkcaptain.com | `channels/website-pages.md` |
| A blog post, guide or explainer | `channels/articles.md` |
| A LinkedIn post, or a draft for Vivek's profile | `channels/linkedin.md` |
| A post or reply on X | `channels/x.md` |
| A sales reply, follow-up or newsletter | `channels/email.md` |
| A client story | `channels/case-studies.md` |
| Buttons, errors, empty states, status, forms | `channels/product-copy.md`, with "Interface microcopy" in voice and copy |
| A video script, captions or on-screen text | `channels/video-scripts.md` |
| What an agent says on a call or in a chat, or its instructions | `channels/agent-conversations.md` |
| A question of spelling, capitals, numbers, dates, money, links or accessible text | `mechanics.md`, only the part you need |
| A proposal, guide, release notes or other document | `../documentation/CONTEXT.md` |

## Tune your ear

`examples.md`: eighteen rewrites across channels, all from facts.md. Learn the pattern; don't reuse the lines.

## Before it leaves your hands

1. Lint it: `node writing/lint.mjs <file>`, with `--public` when it will be seen outside TalkCaptain. No errors allowed.
2. Go down `review.md` until every row passes.
3. A person reviews it and sends, posts or publishes it.

## The linter

- **Command:** `node writing/lint.mjs` followed by files or folders; flags `--public` and `--json`. Needs Node 18 or later, no packages. Errors make it exit with 1.
- **Each finding** prints as `file:line:column  level  rule  message`, and the message names the fix.
- **Where the rules live:** word lists in the `lint:list` tables of `no-slop.md` and `mechanics.md`; claim, place and vendor patterns in `lint.mjs`; numbers come from facts.md.
- **Not checked:** code blocks, inline code, front matter keys, URLs, file paths, HTML tags, and sentences quoted from facts.md word for word. Show a wrong example in inline code; pause checks between `<!-- lint:off -->` and `<!-- lint:on -->`; allow one rule across a file with `<!-- lint:allow vendor -->`.
- **Self-test:** `node writing/lint.test.mjs`.

## Files

| File | Holds |
|---|---|
| `no-slop.md` | Banned words, openers, claims, metaphors and shapes, each with its fix |
| `mechanics.md` | House style: spelling, capitals, numbers, dates, money, punctuation, lists, links, accessible text |
| `channels/` | A guide per channel, agent conversations included |
| `examples.md` | Eighteen rewrites, built from facts.md |
| `review.md` | The hand-over checklist |
| `lint.mjs`, `lint.test.mjs` | The linter and its self-test |

To run a writing job in stages with checkpoints, use `../workspaces/write/CONTEXT.md`.
