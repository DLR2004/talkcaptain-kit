---
title: "Handover: [NEEDED: agent name] for [NEEDED: business name]"
type: handover
agent: "[NEEDED: agent name]"
client: "[NEEDED: business name]"
handed_over: "[NEEDED: date, as 6 Dec 2026]"
owner: "[NEEDED: role]"
status: draft
last_checked: "[NEEDED: date, as 6 Dec 2026]"
---

<!-- Handover pack: the moment an agent moves from the people who built it to the people who run it day to
     day, on the client's side and ours. Write it so someone new could pick it up tomorrow.
     - Link to the agent spec, call flows, test plan and runbooks rather than repeating them.
     - Say where things are and who can reach them. Never write a password, key, token or webhook address:
       say where it's kept.
     - Roles, not names. -->

# Handover: [NEEDED: agent name] for [NEEDED: business name]

Handed over on [NEEDED: date] by [NEEDED: role] to [NEEDED: roles on the client's side and ours].

## What the agent does

[NEEDED: two or three sentences from the agent spec: who it talks to, its jobs, and when it hands over to a person.]

## Where everything is

| Thing | Where | Who can open it (roles) |
|---|---|---|
| Agent spec | [NEEDED: path] | [NEEDED] |
| Call flows | [NEEDED: path] | [NEEDED] |
| Test plan and results | [NEEDED: path] | [NEEDED] |
| Runbooks | [NEEDED: path] | [NEEDED] |
| Knowledge documents | [NEEDED: where the source files are kept] | [NEEDED] |
| Phone numbers and forwarding | [NEEDED: phone system, and where its settings are] | [NEEDED] |
| Connected tools | [NEEDED: each tool and what the agent does in it] | [NEEDED] |
| Access credentials | [NEEDED: where they're stored; never the values] | [NEEDED] |

## Who does what

| Task | The client's team | TalkCaptain |
|---|---|---|
| Takes handovers and callbacks | [NEEDED: role] | |
| Sends new or updated documents | [NEEDED: role] | Loads them |
| Asks for changes (greeting, hours, rules) | [NEEDED: role] | Makes and tests them |
| Weekly review of real conversations | [NEEDED: role] | [NEEDED: role] |
| Caller data requests | Passes them on | Deletes as asked |
| Something isn't working | Reports it to [NEEDED] | [NEEDED: role, and the hours it's watched] |

## How a change is made

1. [NEEDED: who asks, and how].
2. We change it and run the test plan's must-pass scenarios again.
3. The change goes live on [NEEDED: the agreed day or time], and the release notes say what changed.

## Known issues and limits

| Issue | What it means for callers or the team | Workaround |
|---|---|---|
| "The recording, transcript and summary reach your team after the call, not during it." | [NEEDED] | [NEEDED] |
| "Each client gets a dashboard with every call's recording, transcript and summary." | Where the team sees its calls: the dashboard and its own tools | [NEEDED] |
| [NEEDED: anything found in testing] | [NEEDED] | [NEEDED] |

## Handover checklist

- [ ] The client's team has the user guide and has asked their questions.
- [ ] Everyone who needs access has it, and nobody else does.
- [ ] Runbooks are walked through with [NEEDED: roles].
- [ ] The first weekly review is booked: [NEEDED: date].
- [ ] Open issues are listed above and agreed.

Signed off by [NEEDED: role, the business] and [NEEDED: role, TalkCaptain] on [NEEDED: date].
