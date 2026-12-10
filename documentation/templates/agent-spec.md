---
title: "[NEEDED: agent name], [NEEDED: role] for [NEEDED: business name]"
type: agent-spec
agent: "[NEEDED: agent name]"
client: "[NEEDED: business name]"
market: "[NEEDED: UK or India]"
owner: "[NEEDED: role]"
status: draft
version: "[NEEDED]"
last_checked: "[NEEDED: date, as 6 Dec 2026]"
---

<!-- Agent spec: one AI agent, agreed with the client before the build. It's the reference every other
     document points to: call flows, the test plan, the go-live checklist, the user guide.
     - One agent per spec. Fill every [NEEDED: …] gap from the client or the build team, or delete the row.
     - Lines in quotation marks or blockquotes are from design-system/brand/facts.md: keep them word for word.
     - Roles, never names (the only person we name is Vivek Kumar). Never name the AI models or providers.
     - A4 version: design-system/documents/agent-spec.html. -->

# [NEEDED: agent name], [NEEDED: role] for [NEEDED: business name]

[NEEDED: what the agent does, for whom, and the outcome, in one sentence.]

## 1. At a glance

| | |
|---|---|
| Role | [NEEDED: receptionist, sales qualifier, customer support, outbound calls] |
| Channels | [NEEDED: inbound calls, outbound calls, website chat] |
| Phone numbers | [NEEDED: forwarded from the business's number, or a new one] |
| Phone system | [NEEDED: provider or SIP trunk] |
| Which calls reach it | [NEEDED: every call, only when you're closed, or only the ones your team can't get to] |
| Hours | [NEEDED: as agreed] |
| Languages | [NEEDED: each one tested before callers hear it] |
| Data region | [NEEDED: the UK and the EU for a UK or EU client, the US for a US client, India for a client in India] |
| Go-live | [NEEDED: date] |

## 2. Purpose

- **The outcome:** [NEEDED: what's true for the business when the agent works, in their words]
- **How we'll know:** [NEEDED: the measures the business will watch, from them]

## 3. Who it talks to

<!-- Inbound: who rings and why. Outbound: who it may call, which must be people the business is allowed
     to call for that purpose. For a UK business planning sales calls to lists, quote the PECR and TPS
     sentence from facts.md, section 5, and plan it with them first. -->

| Who | Why they get in touch | What they usually need |
|---|---|---|
| [NEEDED: caller type] | [NEEDED] | [NEEDED] |
| [NEEDED: caller type] | [NEEDED] | [NEEDED] |

Outbound only: "People you're allowed to call for that purpose: your own customers about their own accounts, and people who agreed to hear from you."

## 4. Greeting and AI disclosure

<!-- Write the greeting with the client. It says the caller is talking to an AI and, for UK callers, that
     the call is recorded. Wording rules for what the agent says: writing/channels/agent-conversations.md. -->

> [NEEDED: the greeting, word for word, as agreed with the client]

- "The agent introduces itself as an AI assistant for your business, and any caller can ask for a person at any point."
- UK: "We write the greeting with you, so callers hear that the call is recorded before the conversation starts."

## 5. What it can do

<!-- One row per job. A job the agent can't do yet doesn't go here: it goes in section 9 or nowhere. -->

| Job | Trigger | What the agent does | Result, and where it's recorded |
|---|---|---|---|
| [NEEDED: answer questions] | [NEEDED] | [NEEDED] | [NEEDED] |
| [NEEDED: book an appointment] | [NEEDED] | [NEEDED] | [NEEDED] |
| [NEEDED: call a new lead back] | [NEEDED] | [NEEDED] | [NEEDED] |

## 6. Conversation flows

<!-- One call-flow document per job (templates/call-flow.md). List them here with a line each. -->

| Flow | Covers | File |
|---|---|---|
| [NEEDED: flow name] | [NEEDED: from the first ring to the end state] | [NEEDED: path] |

## 7. Handover and callback

> The agent puts the caller through to the right person where your phone system allows a live transfer. Where it doesn't, or when nobody picks up, it books a callback and sends your team the details.

| When | Hand to | How |
|---|---|---|
| The caller asks for a person | [NEEDED: role and number] | [NEEDED: live transfer, or a callback] |
| The answer isn't in the agent's knowledge | [NEEDED: role] | It takes the caller's details and hands over to your team |
| Something urgent | [NEEDED: role and number] | [NEEDED: what counts as urgent, and the route] |
| The transfer fails, or it's out of hours | [NEEDED: role] | A callback, with the caller's details sent to [NEEDED: tool] |

- "A live transfer works on Twilio, Telnyx, Plivo, Cloudonix and Asterisk phone systems."
- Limits: "The agent can't brief your colleague in private before the caller joins. On Twilio it can say a short introduction that both people hear." "Once a call is with your team, your colleague can't pass it back to the agent."

## 8. Tools, knowledge and records

| Tool | Reads or writes | What for | Owner at the business |
|---|---|---|---|
| [NEEDED: CRM] | [NEEDED] | [NEEDED] | [NEEDED: role] |
| [NEEDED: calendar] | [NEEDED] | [NEEDED] | [NEEDED: role] |
| [NEEDED: team chat or email] | [NEEDED] | [NEEDED: alerts, to whom] | [NEEDED: role] |

**Knowledge sources**

| Document | Owner | Last updated |
|---|---|---|
| [NEEDED] | [NEEDED: role] | [NEEDED] |

File types: "PDF, Word (DOCX), plain text, Markdown, CSV, HTML and JSON files, up to 5 MB each". "You can't upload documents yourself yet. We load them for you."

**Records after each call:** "Two things are kept for every call, whatever the agent is built to do." "A recording of the call" and "A written transcript of what both sides said". Summary: [NEEDED: yes or no; if yes, the details to capture and where they go].

## 9. What it never does

- Pretends to be a person.
- Makes up an answer that isn't in its knowledge.
- Calls anyone outside the people the business is allowed to call for that purpose.
- [NEEDED: the business's own rules, such as topics it always hands to a person]

## 10. Data

[NEEDED: for a UK or EU business, the sentences in facts.md, section 5, starting "We process your data in your region."; for a business in India, the India sentence in facts.md's security table.]

## 11. Tests and go-live

- Test plan: [NEEDED: path to the agent-test-plan document]
- Go-live checklist: [NEEDED: path to the go-live-checklist document]

## Sign-off

| For | Role | Date |
|---|---|---|
| The business | [NEEDED] | [NEEDED] |
| TalkCaptain | [NEEDED] | [NEEDED] |

## Change log

| Version | Date | Change | By (role) |
|---|---|---|---|
| [NEEDED] | [NEEDED] | First version | [NEEDED] |
