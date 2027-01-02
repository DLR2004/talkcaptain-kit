# Kit rules for the skills in this folder

Read this before using any skill here. Where a skill and the kit disagree, the kit wins.

## Order of authority

1. `AGENTS.md`, `design-system/brand/facts.md` and `design-system/brand/voice-and-copy.md`.
2. `writing/no-slop.md` and the guide for the channel in `writing/channels/`.
3. `social-opus56`, for writing or polishing any social post.
4. `social`, `copywriting`, `copy-editing` and `product-marketing`, for method and ideas.

## What changes here

| A skill says | Do this instead |
|---|---|
| Read or create `.agents/product-marketing.md` | Read the facts and voice files above. Don't create that file here: this repository is public, and the facts file is the one home for claims |
| Ask for, or add, competitors, prices, testimonials, customer counts, guarantees or free trials | Use only what the facts file states. Leave `[NEEDED: …]` for anything missing |
| Use client results in social posts | Client stories belong on the website, in proposals and in decks |
| Post, schedule or publish through a connected tool | Prepare drafts only. A person reviews and posts |
| Post every day or several times a day | Follow the cadence the person has agreed. Don't propose more posts to chase reach |
| Send direct messages, or comment, like or follow as a routine | Never do these for anyone. Draft a reply only when a person asks for one |
| Collect posts at scale, or read LinkedIn or X through a signed-in browser | Don't. Work from posts a person pastes in, or the platform's own analytics |
| Ask readers to comment a keyword, tag a friend or answer `Agree?` | One plain action: a link, or **Book a free call** |
| Use emoji, arrows, exclamation marks, hot takes or "unpopular opinion" hooks | Leave them out. Open with the specific point |
| Tell a first-person story | Only one the named person gave you. Never invent an anecdote |
| Use three to five hashtags on LinkedIn or two on X | LinkedIn: none, or up to three. X: none, or one |

## Before handing anything over

Run `node writing/lint.mjs <file> --public`, fix what it finds, then go down `writing/review.md`.

## Where the skills come from

`social-opus56` is TalkCaptain's own. The other four are copied from https://github.com/coreyhaines31/marketingskills (MIT, commit `47035bb`, 29 December 2026), each with its licence beside it. Three things differ from the original: the "In this repository" note at the top of each `SKILL.md`, two links in `social/references/listening.md` that now point at the original repository, and the `evals/` test folders, which are left out. To update one, copy the new version over it and make the same changes.
