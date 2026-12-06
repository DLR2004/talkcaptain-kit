---
title: "Call flow: [NEEDED: the job, such as booking an appointment]"
type: call-flow
agent: "[NEEDED: agent name]"
client: "[NEEDED: business name]"
channel: "[NEEDED: inbound call, outbound call or website chat]"
owner: "[NEEDED: role]"
status: draft
last_checked: "[NEEDED: date, as 6 Dec 2026]"
---

<!-- Call flow: one conversation, from the first ring (or the first message) to every way it can end.
     - One job per file. It belongs to an agent spec; link the spec at the top.
     - Steps say what the agent does and listens for, in plain words. The exact lines the agent says follow
       writing/channels/agent-conversations.md; quote them here only once they're agreed.
     - Every flow shows where a person steps in and what happens when nobody picks up.
     - Draw it once in Mermaid with the theme from documentation/diagrams.md. -->

# Call flow: [NEEDED: the job]

Part of the agent spec: [NEEDED: path]. [NEEDED: one sentence on when this flow starts and what it's for.]

## Trigger

[NEEDED: what starts it: a caller rings, an enquiry arrives, a due date on a list.]

## The flow

```mermaid
%%{init: {"theme": "base", "themeVariables": {"fontFamily": "Satoshi, ui-sans-serif, system-ui, sans-serif", "fontSize": "15px", "primaryColor": "#FFFFFF", "primaryBorderColor": "#E3DFD6", "primaryTextColor": "#121417", "secondaryColor": "#F6F4EF", "tertiaryColor": "#FFFFFF", "lineColor": "#8A8F97", "textColor": "#4A4F57", "clusterBkg": "#F6F4EF", "clusterBorder": "#E3DFD6", "edgeLabelBackground": "#FFFFFF", "noteBkgColor": "#EFECE5", "noteBorderColor": "#E3DFD6", "noteTextColor": "#121417"}, "flowchart": {"curve": "basis", "nodeSpacing": 36, "rankSpacing": 48}}}%%
flowchart LR
  A([NEEDED: trigger]) --> B(The agent answers<br/>and says it's an AI)
  B --> C(NEEDED: step)
  C --> D([NEEDED: end state])
  B -->|asks for a person| E(NEEDED: handover)
  classDef ends fill:#F6F4EF,stroke:#E3DFD6,stroke-width:1px,color:#121417;
  class A,D ends
  linkStyle 0,1,2 stroke:#F04E23,stroke-width:2px;
```

Caption: [NEEDED: one sentence saying what the diagram shows.]

## Steps

<!-- One row per step. "Listens for" is what moves the conversation on; "Branch" is where it can go instead. -->

| # | The agent | Listens for | Next | Branch |
|---|---|---|---|---|
| 1 | Greets the caller and says it's an AI | What they need | 2 | Asks for a person: step [NEEDED] |
| 2 | [NEEDED] | [NEEDED] | [NEEDED] | [NEEDED] |
| 3 | [NEEDED] | [NEEDED] | [NEEDED] | [NEEDED] |

## What it collects

| Detail | Required | Checked how | Written to |
|---|---|---|---|
| [NEEDED: name] | [NEEDED: yes or no] | [NEEDED: read back to the caller] | [NEEDED: tool and field] |
| [NEEDED: phone number] | [NEEDED] | [NEEDED] | [NEEDED] |

## Handover points

| When | To | How | If nobody picks up |
|---|---|---|---|
| The caller asks for a person | [NEEDED: role] | [NEEDED: live transfer or callback] | It books a callback and sends the team the details |
| [NEEDED: another moment] | [NEEDED] | [NEEDED] | [NEEDED] |

## How it can end

| End state | What the caller hears | What the team gets |
|---|---|---|
| [NEEDED: booked] | [NEEDED] | [NEEDED: the booking and an alert] |
| Handed to a person | [NEEDED] | [NEEDED] |
| Callback booked | [NEEDED] | The caller's details in [NEEDED: tool] |
| The caller hangs up early | Nothing | [NEEDED: what's recorded] |

## Edge cases

<!-- The moments that break agents: names, interruptions, the way people really talk, handovers and the end
     of the call. Add each as a scenario in the test plan. -->

- [NEEDED: a name the agent might mishear, and how it confirms it]
- [NEEDED: the caller interrupts or changes their mind]
- [NEEDED: the answer isn't in the agent's knowledge]
