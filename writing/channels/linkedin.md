# LinkedIn

Posts from the TalkCaptain company page, and drafts for Vivek Kumar's own profile. An agent drafts; a person edits and posts. Agents never post.

## What to post

- **The product, shown:** a sample call clip with its disclosure, how a handover works, what lands in a team's tools after a call.
- **What we've learned building and testing agents,** first-hand, as in [articles](articles.md).
- **A limit, said honestly:** what the agent can't do yet, and what it does instead (facts.md, section 3).
- **A new article,** with its answer in the post itself and the link after it.

Not for posts:

- **Client stories and their figures.** They belong on the website, in proposals and in decks (AGENTS.md rule 4).
- **Prices, competitors, AI vendor names,** and opinions about AI in general that say nothing about what we do.

## Shape

1. **The first line is the point.** Most readers stop at the fold, so it has to stand alone.
2. **A few short paragraphs:** the specific thing, how it works, why the buyer should care.
3. **One action:** a link to the page that answers it, or **Book a free call**.
4. **Hashtags:** none, or up to three at the end, only tags people follow.

Length: usually 80 to 200 words. Stop when the point is made.

## Voice

- **The company page** says "we". **Vivek's profile** says "I", in his own words: he rewrites the draft and posts it himself.
- **No emoji,** including as bullets. No exclamation marks.
- **No engagement bait** (`Agree?`, `Thoughts?`, `Comment below`) and no one-sentence-per-line drama.
- **No announcement voice:** `We're thrilled`, `humbled` and `excited to share` go. Say what is live.

## Images and video

- **Brand templates** for post images and covers: `design-system/social/` and `design-system/templates/`.
- **A sample call clip** carries its badge and its disclosure from facts.md, section 8, on screen and in the post text.
- **Describe every image** in its alt text.

## Template

```
[The point, in one line that works alone.]

[What happens, specifically: the call, the step, the outcome.]

[Why it matters to the person reading: the missed call, the slow follow-up.]

[One link or "Book a free call".]
```

## Example

> A transfer that fails comes back to the agent. It tells the caller, takes their details and books a callback, so the call isn't lost.
>
> The agent puts the caller through to the right person where your phone system allows a live transfer. Where it doesn't, or when nobody picks up, it books a callback and sends your team the details.
>
> How call transfer works: talkcaptain.com/product/call-transfer

Every sentence is facts.md, word for word; the first one works alone.

## Before posting

- `node writing/lint.mjs <file> --public` shows no errors.
- [review.md](../review.md) passes, and a person posts it.
