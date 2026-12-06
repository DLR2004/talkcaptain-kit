---
title: "[NEEDED: the procedure, such as Send calls back to the team]"
type: runbook
applies_to: "[NEEDED: agent name, or all agents]"
risk: "[NEEDED: low, medium or high]"
owner: "[NEEDED: role]"
status: draft
last_tested: "[NEEDED: date, as 6 Dec 2026]"
---

<!-- Runbook: one procedure for the person on duty, possibly under pressure.
     - Title: the job, as a verb ("Send calls back to the team"). One procedure per runbook.
     - Short sentences, one action per step, the result that shows it worked, and a way back.
     - Every command copyable. Never paste a secret, a key or a webhook address: say where it's kept.
     - Roles, not names. Test it, and write the date you did. -->

# [NEEDED: the procedure]

**Use this when:** [NEEDED: the trigger, such as callers say the agent isn't answering].
**Time:** about [NEEDED]. **Risk:** [NEEDED: low, medium or high, and why].

> [!WARNING]
> [NEEDED: the one thing that can make it worse, such as changing forwarding during busy hours. Delete if none.]

## Who

| Role | Does | Decides | Is asked | Is told |
|---|---|---|---|---|
| [NEEDED: on-call engineer] | ✓ | | | |
| [NEEDED: delivery lead] | | ✓ | | |
| [NEEDED: the client's contact] | | | | ✓ |

## Before you start

- [ ] [NEEDED: access you need, and where it's kept]
- [ ] [NEEDED: who to tell first, and how]
- [ ] [NEEDED: what to check, such as when the problem started]

## Steps

1. [NEEDED: action]. You'll see: [NEEDED: result].
2. [NEEDED: action]. You'll see: [NEEDED: result].

   ```bash
   [NEEDED: command, if there is one]
   ```

3. [NEEDED: action]. You'll see: [NEEDED: result].

## Check it worked

- [ ] [NEEDED: something you can observe, such as a test call reaches the right place]
- [ ] [NEEDED: a second check]

## If it goes wrong

1. [NEEDED: the step back to the last good state, such as calls forwarded to the team's own number]
2. [NEEDED: who to call]

## Escalation

| When | Contact (role) | How |
|---|---|---|
| [NEEDED: after how long without progress] | [NEEDED] | [NEEDED: channel] |

## Afterwards

- Tell the client what happened and what changed, in plain words.
- Log it in [NEEDED: where incidents are recorded], and update this runbook if a step was wrong.

## Revision history

| Version | Date | Change | By (role) |
|---|---|---|---|
| [NEEDED] | [NEEDED] | First version | [NEEDED] |
