# TalkCaptain kit: instructions for agents

You are working in TalkCaptain's kit: the brand, the writing system, the documentation system, the product UI kit, the characters and the video system, in one repository. TalkCaptain builds AI voice and chat agents, and the automation behind them, for growing businesses. TalkCaptain is run by Softechinfra Limited, a UK company in Newcastle upon Tyne.

Read this file first. Then go to `CONTEXT.md` to find the files for your task, and load only those.

## Rules that always apply

1. **Facts.** Only the facts in `design-system/brand/facts.md`, word for word. Never invent a number, client, quote, testimonial, review, rating, award, feature or result, not even as a placeholder. If you need a fact that isn't there, leave a visible gap (`[NEEDED: …]`) and ask.
2. **People.** The only person you may name is Vivek Kumar, co-founder. Articles are bylined to him or to one of our AI agents, labelled as an AI agent.
3. **The company.** Write it exactly as "TalkCaptain is run by Softechinfra Limited, a UK company in Newcastle upon Tyne". Where legal details belong (document and email footers, legal pages), use the registration and the registered office from the facts file, word for word. Nothing else from the company's filing. TalkDrill and Softechinfra are technology partners; TalkDrill is also a client.
4. **Clients.** Only the clients listed in the facts file, each presented as our work, with only the numbers listed there. Client stories belong on the website, in proposals and in decks.
5. **Prices.** None in anything public. A proposal states prices only when a person gives them to you for it.
6. **Voice.** Plain, confident, fast, intelligent, human. British English, sentence case, the buyer's result first, honest about limits: the agent handles the first conversation and people close. Canonical rules: `design-system/brand/voice-and-copy.md`.
7. **No slop.** Nothing from `writing/no-slop.md`. Run `node writing/lint.mjs <file>` on anything you write, and fix what it finds.
8. **The name.** TalkCaptain: one word, capital T and capital C.
9. **Logo and Captain.** Only the files in `design-system/logo/` and `design-system/captain/`. Never retype, redraw, recolour, stretch or rotate them, never add effects, never put them in a badge or on coral. The live Captain is `design-system/web-kit/`; never build another.
10. **Look.** Canvas `#F6F4EF`, white and ink `#121417`, with coral `#F04E23` as the one signal colour (about 10%, never a large background). Satoshi 500 for headings, 400 for text; 700 belongs to the logo. Everything rounded. Phosphor icons, regular weight. No stock photos, robots, AI brains, glows, glossy 3D or aviation and military imagery; the Captain's cap is the only nautical touch.
11. **Sample calls.** Our sample calls are AI talking to AI about fictional businesses. Wherever one appears, quote its disclosure from the facts file word for word, and never present it as a customer call.
12. **Honest demos.** Product screens use `product-ui-kit/` and show only what the facts file says the product does. Made-up data is labelled Sample, simulated actions Demo mode.
13. **Data and trust.** Describe how data is handled only with the data sentences in the facts file, and make no other claim about where people or data are. Never claim UK-only processing (UK and EU clients' data is in the UK and the EU), certifications we don't hold, or "GDPR compliant": the wording is "We follow UK GDPR".
14. **Fonts.** Satoshi is licensed from Fontshare and is never committed to this repo or sent to anyone. Templates load it from the Fontshare API; PDFs may embed it.
15. **People send.** Agents prepare drafts. A person reviews, decides and sends, posts or publishes.
16. **Check your work** before you hand it over: `writing/review.md` for text, the audit in the stage you're running for everything else, and `node tools/check.mjs` before any commit.

## Folder map

```
talkcaptain-kit/
├── AGENTS.md          you are here: the rules
├── CLAUDE.md          loads this file for Claude Code
├── CONTEXT.md         task routing: which files to load
├── SKILL.md           makes the repo a Claude Code skill
├── .claude/skills/    writing skills for Claude Code; the kit's rules come first (KIT-RULES.md)
├── design-system/     the brand: facts, voice, logo, Captain, colour, type, tokens, layout, components, motion, web kit, templates, A4 documents
├── writing/           the writing system: no slop, mechanics, channel guides, agent conversations, examples, review, the linter
├── documentation/     the documentation system: principles, document types, formats, diagrams, templates
├── product-ui-kit/    React 19 + Tailwind 4 parts for TalkCaptain product screens and conversation UI, with samples
├── video/             the video system: HTML compositions, the renderer, templates and renders
├── workspaces/        staged pipelines: write, document, video, demo, design
├── agents/            setup for ChatGPT, Claude and other tools; instructions; knowledge bundle; recipes
└── tools/             small helpers: copy a template, render a still, build the bundle, check the repo
```

## How work flows

- **Quick jobs** (a line, a short reply, a button label): load the area's `CONTEXT.md`, do it, run the linter.
- **Jobs that matter** (anything public, anything for a client): run the matching workspace in `workspaces/`, stage by stage, stopping at each checkpoint for a person.
- **Learn from the guides, not from old outputs.** Never copy the style of a previous piece of work; follow the reference files.

## Triggers

| Say | The agent |
|---|---|
| `status` | Shows each workspace's stages as COMPLETE or PENDING (see `workspaces/CONTEXT.md`) |
| `next` | Runs the next pending stage in the current workspace |
| `lint <file>` | Runs `node writing/lint.mjs <file>` and fixes what it finds |
| `check` | Runs `node tools/check.mjs` and fixes what it finds |
