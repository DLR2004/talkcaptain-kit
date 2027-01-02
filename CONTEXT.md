<!-- lint:allow vendor -->
# Where to go

Find your task, open the file it points to, and load only what that file names. Every area has its own `CONTEXT.md` that routes further.

## By task

| You need | Go to |
|---|---|
| A web page, article, LinkedIn post, email, case study, product copy, video script | `writing/CONTEXT.md`, or the pipeline `workspaces/write/CONTEXT.md` |
| A skill for social posts, page copy, editing or product marketing | `.claude/skills/KIT-RULES.md`, then the skill's `SKILL.md` |
| What an AI agent says on a call or in a chat: greetings, disclosures, handovers, prompts | `writing/channels/agent-conversations.md` |
| A proposal, letter, user guide, release notes, runbook, handover, agent spec, README | `documentation/CONTEXT.md`, or the pipeline `workspaces/document/CONTEXT.md` |
| A PDF in the brand | `design-system/documents/README.md` |
| A social image, banner, share image, slide, email, end card | `workspaces/design/CONTEXT.md` and `design-system/templates/README.md` |
| A product screen, demo or prototype; a chat or call widget | `product-ui-kit/README.md`, or the pipeline `workspaces/demo/CONTEXT.md` |
| A help centre or docs site | `documentation/formats.md` ("Web docs") and `product-ui-kit/README.md` ("Docs pages") |
| A product video, explainer, social clip, logo sting | `video/CONTEXT.md`, or the pipeline `workspaces/video/CONTEXT.md` |
| The Captain: stills, expressions, the live animated character | `design-system/captain/README.md` and `design-system/web-kit/README.md` |
| A diagram | `documentation/diagrams.md` |
| A page's look (not its words) | `design-system/components/components.md`, `design-system/layout/layout.md`, `design-system/tokens/` |
| The logo, colours, fonts or tokens | `design-system/README.md` |
| Facts about TalkCaptain | `design-system/brand/facts.md` |
| To set up ChatGPT, Claude or another tool | `agents/CONTEXT.md` |

## By area

| Area | Routing file | Holds |
|---|---|---|
| Brand | `design-system/README.md` | Facts, voice, logo, Captain, colour, type, tokens, layout, components, motion, web kit, templates, A4 documents |
| Writing | `writing/CONTEXT.md` | No slop, mechanics, channels, agent conversations, examples, review, linter |
| Documentation | `documentation/CONTEXT.md` | Principles, document types, formats, diagrams, templates |
| Product UI | `product-ui-kit/README.md` | Parts, conversation UI, honest-demo pieces, samples, docs pages |
| Video | `video/CONTEXT.md` | Compositions, renderer, templates, renders |
| Workspaces | `workspaces/CONTEXT.md` | Staged pipelines: write, document, video, demo, design |
| Agents | `agents/CONTEXT.md` | Setup per tool, instructions, bundle, recipes |

## Brand or product kit?

- **The brand** (`design-system/`) dresses everything that goes out under the TalkCaptain name: the website, documents, decks, emails, social posts and videos.
- **The product UI kit** (`product-ui-kit/`) is every screen inside the product and its demos: call records, transcripts, the chat and call widgets. It uses the same tokens, more compactly.
