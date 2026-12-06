# Conversation

From a business's calls and chats to an AI agent that knows what to say: its greeting and AI disclosure, the flows it handles, when and how it hands over, its written instructions, and the tests it must pass before a real caller hears it.

## Stages

| Stage | Does | Reads | Writes |
|---|---|---|---|
| `stages/01-brief/` | Pins down the business, the callers, the jobs and what the agent must never do | The request | `output/[slug]-brief.md` |
| `stages/02-flows/` | Maps each conversation, with handovers and callbacks | The brief, the conversation guide | `output/[slug]-flows.md` |
| `stages/03-instructions/` | Writes the agent's instructions and its fixed lines | The flows, the conversation guide | `output/[slug]-instructions.md` |
| `stages/04-tests/` | Writes the test plan and the go-live checklist | The flows, the instructions | `output/[slug]-tests.md` |

## What to load

| Stage | Load | Don't load |
|---|---|---|
| 01 brief | `documentation/templates/agent-spec.md`, `design-system/brand/facts.md` | `video/`, `design-system/templates/` |
| 02 flows | The brief, `writing/channels/agent-conversations.md`, `documentation/templates/call-flow.md`, `documentation/diagrams.md` | Other channels |
| 03 instructions | The flows, `writing/channels/agent-conversations.md`, `writing/no-slop.md` | Other templates |
| 04 tests | The flows, the instructions, `documentation/templates/agent-test-plan.md`, `documentation/templates/go-live-checklist.md` | Other channels |

## Short jobs

Changing one line an agent says (a greeting, a closing) needs only `writing/channels/agent-conversations.md` and the linter. Use this workspace for a new agent, or a change to what an agent does.
