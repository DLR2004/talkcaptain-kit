<!-- lint:allow vendor -->
# Changelog

## 1.0.0 (6 December 2026)

The first release of TalkCaptain's kit: the brand, the writing system, the documentation system, the product UI kit, the characters and the video system, organised for people and AI agents.

- **Brand:** the facts we can state, sourced line by line from talkcaptain.com; the voice; the logo, the mark and their two animations; the Captain, his 12 expressions and the live animated Captain; colour, type, tokens (CSS, Tailwind, JSON), layout, components, conversation components, motion, imagery; social files; templates for share images, LinkedIn, YouTube, slides, email and video calls; a visual guide.
- **Documents:** seven A4 templates (letter, proposal, one-pager, case study, agent spec, user guide, release notes) with a print stylesheet and `pdf.sh`, and sample PDFs.
- **Writing:** No slop, mechanics, nine channel guides including what AI agents say on calls and in chats, 18 before-and-after examples, a review checklist, and `lint.mjs` with its self-test.
- **Documentation:** principles, document types, formats, a diagram style with two example diagrams, and 14 templates (agent spec, call flow, agent test plan, go-live checklist and more).
- **Product UI:** React 19 + Tailwind 4 parts for product and demo screens (call records, transcripts, the live test call, the website chat); honest-demo labels; four sample screens; help-centre parts; a playground and a visual guide.
- **Video:** an HTML-to-MP4 renderer, nine compositions, the kit film (16:9 and 9:16) and example renders.
- **Workspaces:** staged pipelines for writing, documents, agent conversations, video, demos and design.
- **Agents:** setup for ChatGPT, Claude, Codex, Cursor, Copilot and Gemini; a paste-in system prompt; the six-file knowledge bundle; recipes.
- **Tools:** `check.mjs` (the publish gate), `still.sh`, `bundle.mjs` and `copy-template.mjs`.

## 1.0.1 (6 December 2026)

- Data rules written as allowlists; facts.md lists no open gaps.
- The product UI kit is described as product and demo screens.
- `copy-template.mjs` rewrites same-folder links, so copied documents keep their stylesheet.

## 1.0.2 (8 December 2026)

- Softechinfra Limited is registered (England and Wales, company number 17624263): `facts.md` has the registration, the footer line and the registered office as Companies House records it ("23 Riverside Studios, Amethyst Road").
- Document and email footers carry the registration and the registered office, as UK law asks of business letters and emails. Sample PDFs and email previews re-rendered.

## 1.0.3 (10 December 2026)

- Where data is processed, as talkcaptain.com now says it: "We process your data in your region. For UK and EU clients, calls, recordings and transcripts are processed and stored in the UK and the EU." US clients' data is processed in the US, and data for clients in India in India. The wording is "We follow UK GDPR", never "GDPR compliant". `facts.md`, the writing rules, the linter's advice, the document templates and the samples all use it; the London, Mumbai and "EU or the US" lines are gone, and so is the /security line about calls moving between servers.
- Each client gets a dashboard with every call's recording, transcript and summary, under the partner's brand for a partner's clients. The "no client sign-in yet" line is gone from `facts.md`, the templates, the writing guides and the product UI kit's demo rule, which now says to label samples as product and demo screens.
- New facts: the product name "TalkCaptain Call Desk" (always in full) and where we sell (the UK, Europe, the US and India). The languages line leads with English.
- Every source line number in `facts.md` points at the site as live on 10 December 2026. Sample PDFs for the proposal, agent spec and user guide re-rendered; the agent bundle and `llms.txt` rebuilt.

## 1.0.4 (2 January 2027)

- Five skills for Claude Code in `.claude/skills/`: `social-opus56`, TalkCaptain's own social post writer, and `product-marketing`, `social`, `copywriting` and `copy-editing` from Corey Haines's marketing skills (MIT). `KIT-RULES.md` puts the kit's facts, voice and posting rules ahead of all five.
- `check.mjs` lets the four copied skills use the ordinary word that is also the name of a sister brand's colour, and keep their own file lengths. Every other check still covers them.
