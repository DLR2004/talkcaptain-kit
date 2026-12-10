# Product copy

The words inside the product and the website's interactive parts: the Ask Jack panel, the live demo agents, call players, booking forms, and every screen built with `product-ui-kit/`. The core rules are in [voice and copy](../../design-system/brand/voice-and-copy.md), "Calls to action" and "Interface microcopy"; this file adds the patterns. What an agent says inside a chat is in [agent conversations](agent-conversations.md).

## Buttons

- **Verb first, saying what happens:** Book a free call, Talk live, Hear a call, End call, Stop listening, Try again, Send.
- **Two to four words,** sentence case, no full stop.
- **Never** `Submit`, `Click here`, `Learn more` or `OK` when a verb would say more.
- **One coral action per view:** the booking. Everything else is quiet.
- **Actions that stop or remove something name it:** "End call", not "Cancel".

## Status and the Captain

Status is always in words beside any animation, so nobody depends on the Captain's face. The expression for each moment is in the app-state table in `design-system/captain/README.md`; these are the words that go with it.

| Moment | Words |
|---|---|
| A call or chat is starting | "Connecting…" |
| The agent is speaking | "Live · 0:42", with live captions where the player has them |
| The user is speaking or typing | "Listening…" |
| The agent is working on a reply | "Thinking…", or "Jack is thinking…" where the agent is named |
| Something is done | Past tense and specific: "Booked", "Details sent to the team" |
| Something failed | The error message (below), never only a sad face |
| Paused or idle | "Paused", or nothing |
| The call has ended | "Call ended" |

## Errors

What happened, then what to do, in plain words. No blame, no codes on their own, no "Oops".

| Situation | Write |
|---|---|
| The microphone is blocked | "[Agent name] needs your microphone to talk. Allow it in your browser, then try again." |
| A call won't connect | "We couldn't connect the call. Try again, or type instead." |
| A field is wrong | "Enter an email address we can reply to." Not "Invalid input". |
| Our side failed, cause unknown | "Something went wrong on our side. Try again in a minute." |

Be specific whenever you know the cause; the last row is for when you don't.

## Empty states

Say what will appear and the one action that fills it. The Captain can sit here, smiling or saying hello.

- "No messages yet. Ask Jack anything."
- "No sample calls match this filter. Clear the filter to see them all."

## Confirmations

Past tense and specific: what happened and where. "Booking sent to your calendar." "Callback booked for Tue 8 Dec, 2:30 pm." "Details sent to the team." Never "Success" on its own.

## Forms

- **Labels sit above fields,** in sentence case. Grey placeholder text can show an example; it never replaces the label.
- **Ask only for what's needed,** and say why when it isn't obvious: "So the team can call you back."
- **Consent and privacy text** is quoted from the live privacy notice, not written fresh: `[NEEDED: consent wording; facts.md doesn't hold it]`.

## Demos and samples

- **Made-up data** is labelled Sample; **simulated actions** are labelled Demo mode (AGENTS.md rule 12). The honest-demo parts are in `product-ui-kit/`.
- **Sample calls** carry their badge and disclosure from facts.md, section 8.
- **Show only what the product does,** as facts.md says it. Each client gets a dashboard, but no screen shows a real client's account: label samples as demo screens.

## Numbers, dates and times

As [mechanics](../mechanics.md) writes them, in their compact forms: "Tue 8 Dec", "2:30 pm", "0:42". Recent times as "Now", "5 min ago", then the time, then the date.

## Accessible interfaces

- **Icon-only buttons carry an accessible name:** "End call", "Mute microphone".
- **Errors are read out** by screen readers and linked to their field.
- **Status changes are announced** in words, not only shown.

## Before handing over

- `node writing/lint.mjs <file>` on the copy (or the HTML) shows no errors.
- [review.md](../review.md) passes.
