---
name: talkcaptain-kit
description: TalkCaptain's complete kit for anything made under the TalkCaptain name (talkcaptain.com, AI voice and chat agents). Covers the brand (facts, voice, the logo and its animations, the Captain character and the live animated Captain, coral on canvas, Satoshi, tokens, templates, A4 documents), the writing system (voice, no-slop rules, channel guides for web pages, articles, LinkedIn, email, case studies, product copy, video scripts and what AI agents say on calls and in chats, with a linter), the documentation system (user guides, help centres, agent specs, release notes, runbooks, proposals, diagrams), the product UI kit (React 19 and Tailwind 4 parts for product and demo screens: call records, transcripts and the chat and call widgets) and the video system (HTML-to-MP4 compositions, logo stings, Captain clips). Use it whenever you write, design, document, demo or film anything for TalkCaptain. It also includes staged pipelines for writing, documents, video, demos and design.
---

# TalkCaptain kit

Read `AGENTS.md` in this folder first: the rules that always apply and the folder map. Then open `CONTEXT.md` and load only the files it names for your task.

For staged jobs (anything public or for a client), run the matching pipeline in `workspaces/`: write, document, video, demo or design. Each stage's `CONTEXT.md` says what to read, what to do, where to stop for the person, what to check and where to write.

Before handing over any text, run `node writing/lint.mjs <file>` from this folder. Before any commit, run `node tools/check.mjs`.
