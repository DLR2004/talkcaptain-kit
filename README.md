<!-- lint:allow vendor -->
<p>
  <img src="design-system/logo/full-logo/talkcaptain-logo-color.svg" alt="TalkCaptain" width="240">
</p>

# TalkCaptain kit

The brand, the words, the documents, the product screens, the Captain and the videos of TalkCaptain, in one repository that people and AI agents can both work from.

TalkCaptain builds AI voice and chat agents, and the automation behind them, for growing businesses: agents that answer every call, call new leads back within a minute, book the next step and hand warm conversations to the team. TalkCaptain is run by Softechinfra Limited, a UK company in Newcastle upon Tyne. This kit is how everything we make looks, reads and holds together.

[![From the kit film: the logo, the palette, the Captain and a sample call](video/renders/kit-film-16x9-preview.gif)](video/renders/kit-film-16x9.mp4)

*From the kit film (no sound). [Watch it](video/renders/kit-film-16x9.mp4), or the [9:16 cut](video/renders/kit-film-9x16.mp4).*

## What's inside

| Area | What it gives you | Start here |
|---|---|---|
| **Brand** | The facts we can state, the voice, the logo and its two animations, the Captain with 12 expressions and the live animated Captain, coral on canvas, Satoshi, tokens (CSS, Tailwind, JSON), layout, components, motion, social files and templates | [`design-system/`](design-system/README.md) · [visual guide](design-system/index.html) |
| **Documents** | A4 templates for letters, proposals, one-pagers, case studies, agent specs, user guides and release notes; one command to a PDF | [`design-system/documents/`](design-system/documents/README.md) |
| **Writing** | No slop, mechanics, channel guides (web, articles, LinkedIn, X, email, case studies, product copy, video scripts), what AI agents say on calls and in chats, before-and-after examples, a review checklist and a linter | [`writing/`](writing/CONTEXT.md) |
| **Documentation** | How our agent specs, call flows, test plans, guides, help articles, release notes, runbooks and handovers work; a diagram style; 14 templates | [`documentation/`](documentation/CONTEXT.md) |
| **Product UI** | React 19 + Tailwind 4 parts for product and demo screens: call records, transcripts, the live test call and the website chat, with honest-demo labels and sample screens | [`product-ui-kit/`](product-ui-kit/README.md) · [visual guide](product-ui-kit/index.html) |
| **Video** | An HTML-to-MP4 renderer, the kit film, and title, lower-third, transcript, stat, logo-sting, Captain and end-card compositions | [`video/`](video/README.md) |
| **Workspaces** | Staged pipelines for writing, documents, agent conversations, video, demos and design, each stage with its inputs, checkpoints and checks | [`workspaces/`](workspaces/CONTEXT.md) |
| **Agents** | Setup for ChatGPT, Claude, Codex, Cursor and others; a paste-in system prompt; the kit as six knowledge files; prompt recipes | [`agents/`](agents/CONTEXT.md) |

<p>
  <img src="design-system/templates/previews/share-image.png" alt="A share image: Every call answered. Every lead called back." width="49%">
  <img src="design-system/templates/previews/slides-5-call.png" alt="A slide showing an example call with its disclosure" width="49%">
</p>

## Use it with

- **Claude Code:** clone the repo and run `claude` in it; `CLAUDE.md` loads the rules. Or clone it into `~/.claude/skills/talkcaptain-kit` to use it from any folder. See [`agents/setup-claude.md`](agents/setup-claude.md).
- **ChatGPT:** make a custom GPT or a Project with [`agents/instructions.md`](agents/instructions.md) as its instructions and [`agents/bundle/`](agents/bundle) as its knowledge. See [`agents/setup-chatgpt.md`](agents/setup-chatgpt.md).
- **Codex, Cursor, Copilot, Gemini and others:** they read [`AGENTS.md`](AGENTS.md). See [`agents/setup-other-agents.md`](agents/setup-other-agents.md).
- **People:** open the visual guides in a browser ([`index.html`](index.html) links them all), and read the area you need.

## Try it

```bash
node writing/lint.mjs my-post.md --public                       # check text against the writing system
sh design-system/documents/pdf.sh proposal.html proposal.pdf    # an A4 document to PDF (Chrome)
sh tools/still.sh design-system/templates/share-image.html share.png 1200 630   # an HTML design to a 2x PNG
cd video && npm install && node render.mjs title-card --params params/title-card.json   # a title card to MP4
cd product-ui-kit && npm install && npm run dev                 # the product UI playground on port 3320
node tools/check.mjs                                            # the check to run before any commit
```

Node 18 or later and Google Chrome are all the tools need. The product UI kit and the video renderer install their own packages; the renderer also needs ffmpeg. Satoshi isn't in the repo: templates load it from Fontshare, so render while online.

## The rules, in brief

The full list is in [`AGENTS.md`](AGENTS.md). The ones that matter most:
1. **Real facts only.** Every claim comes from [`design-system/brand/facts.md`](design-system/brand/facts.md), word for word. Nothing is invented.
2. **Plain words.** British English, sentence case, the buyer's result first, no hype, no em dashes, no aviation or military metaphors. The linter checks.
3. **One signal colour.** Coral `#F04E23` on canvas `#F6F4EF`, white and ink `#121417`, set in Satoshi.
4. **The logo and the Captain are files,** never retyped, redrawn or recoloured.
5. **Honest demos and sample calls.** Made-up data says Sample, simulated actions say Demo mode, and every sample call carries its disclosure.

## How it's organised

The repository follows the Interpretable Context Methodology (ICM): the folders are the instructions. An agent reads `AGENTS.md` (the rules), then `CONTEXT.md` (where to go), then one area's `CONTEXT.md` or one stage's contract, and loads only the files that names. Every stage writes to its own `output/` folder, where a person can read and edit the work before the next stage. Credit: [ICM by Jake Van Clief](https://github.com/RinDig/Interpretable-Context-Methodology).

## Licence

All rights reserved. You may read the kit and use it to make material for TalkCaptain; anything else needs written permission. Satoshi is licensed separately from Fontshare and isn't included. Details in [`LICENSE.md`](LICENSE.md).

Changes: [`CHANGELOG.md`](CHANGELOG.md) · [talkcaptain.com](https://talkcaptain.com)
