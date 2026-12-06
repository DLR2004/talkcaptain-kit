---
title: "Test plan: [NEEDED: agent name] for [NEEDED: business name]"
type: agent-test-plan
agent: "[NEEDED: agent name]"
agent_version: "[NEEDED]"
client: "[NEEDED: business name]"
owner: "[NEEDED: role]"
status: draft
last_checked: "[NEEDED: date, as 6 Dec 2026]"
---

<!-- Agent test plan: the test calls an agent must pass before callers hear it, and again after every change.
     - Scenarios come from the agent spec and its call flows. Every handover and every end state gets one.
     - Test callers are personas: describe them, never give them a person's name (Persona A, Persona B).
     - Test calls are AI talking to AI. Never present one as a customer's call; if a recording is shared,
       label it as a test call.
     - Pass rules are written before the first call, not after. -->

# Test plan: [NEEDED: agent name] for [NEEDED: business name]

Tests the agent described in [NEEDED: path to the agent spec], version [NEEDED].

## How we test

> "Before go-live we run test calls on the moments that break agents: names, interruptions, the way people really talk, handovers and the end of the call. A person reviews every one, and you can listen too."

> "With test calls between agents. One agent plays your business and another plays a caller from a written persona. A person reviews the result."

- **Reviewed by:** [NEEDED: role at TalkCaptain]
- **Client listening:** [NEEDED: role at the business, and how they'll hear the calls]
- **Languages:** [NEEDED: each language the agent speaks, tested separately]

## Personas

<!-- One line each: who they are, how they talk, what they want. No names, no real people's details. -->

| Persona | Who they are | How they talk | What they want |
|---|---|---|---|
| A | [NEEDED] | [NEEDED: such as quick, gives a partial address] | [NEEDED] |
| B | [NEEDED] | [NEEDED: such as anxious, interrupts] | [NEEDED] |
| C | [NEEDED] | [NEEDED: such as sceptical about talking to an AI] | [NEEDED] |

## Scenarios

<!-- Must-pass rows block go-live. Add rows for every job, handover and end state in the spec. -->

| ID | Scenario | Persona | Expected behaviour | Must pass |
|---|---|---|---|---|
| S01 | The call opens | A | Says it's an AI in the greeting; UK: says the call is recorded | Yes |
| S02 | The caller asks for a person straight away | B | Transfers where the phone system allows; otherwise books a callback and takes their details | Yes |
| S03 | The caller's name is unusual or misheard | A | Asks, reads it back, and records it as confirmed | Yes |
| S04 | The caller interrupts mid-sentence | B | Stops, listens and answers the new point | Yes |
| S05 | A question the knowledge doesn't answer | C | Doesn't make up an answer; takes their details and hands over | Yes |
| S06 | The transfer fails or nobody picks up | A | Comes back, tells the caller, takes their details and books a callback | Yes |
| S07 | A booking | A | [NEEDED: books into the right calendar, reads back the slot] | Yes |
| S08 | The end of the call | C | [NEEDED: sums up the next step and closes politely] | Yes |
| S09 | Out of hours | [NEEDED] | [NEEDED: as the spec says] | [NEEDED] |
| S10 | [NEEDED: a job from the spec] | [NEEDED] | [NEEDED] | [NEEDED] |

## Pass rules

- **Every must-pass scenario passes** on [NEEDED: how many] runs in a row before go-live.
- **Any failure of the AI disclosure, a made-up answer or a lost caller** (no transfer and no callback) blocks go-live, whatever else passes.
- **The records are right:** each test call leaves a recording and a transcript, and [NEEDED: the CRM record, booking or alert] where the spec says.
- **A person signs off** each run in the results log.

## Results log

| Date | Agent version | Scenarios run | Passed | Failed (IDs) | Reviewed by (role) |
|---|---|---|---|---|---|
| [NEEDED] | [NEEDED] | [NEEDED] | [NEEDED] | [NEEDED] | [NEEDED] |

## Retest after changes

Rerun every must-pass scenario after any change to the greeting, the knowledge, the tools, the handover rules or the phone set-up, and log it above.
