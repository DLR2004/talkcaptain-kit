# Voice and copy

How TalkCaptain writes: on the website, in documents, posts, emails, the product's interface and what our agents say. This file is the one home for the voice rules. The channel guides, the no-slop list and the linter in [`../../writing/`](../../writing/CONTEXT.md) build on it.

## How we sound

Plain, confident, fast, intelligent and human. We talk to a busy owner or manager about their business, in their words. We say what happens, and we stop.

## The rules

1. **The buyer's problem first.** Open with what they live with (missed calls, slow follow-up, after-hours enquiries), then what changes. How it works comes last, and only as much as they need.
2. **The outcome, not the machinery.** Say what the buyer gets: the call answered, the lead called back, the booking made, the conversation handed to the right person. Don't talk about models, prompts, pipelines or workflows.
3. **Facts only.** Every claim, number, client, channel and integration comes from [`facts.md`](facts.md), word for word. If you can't source it, cut it or leave `[NEEDED: …]`. Never invent a quote, review, rating, award or result, not even as a placeholder.
4. **Honest about limits.** The agent handles the first conversation; people close. Say when it hands over and to whom. Never `replaces your team`, `fully autonomous`, `never makes mistakes` or `100%`.
5. **Plain and specific.** Short sentences, one idea each. Name the thing ("calls new leads back and books the meeting"), not the category (`an AI-powered engagement solution`).
6. **Confident, not loud.** No superlatives, no hype, no exclamation marks. Let the specifics carry the weight.
7. **No AI vendor names.** Never name the AI models, AI providers or cloud vendors behind the product. Telephony and CRM names that `facts.md` lists are fine.
8. **No aviation or military metaphors.** Not `on board`, `take off`, `co-pilot`, `at the helm`, `navigate`, `mission`, `fleet`, `launch pad`, `cockpit`, `squadron`, `autopilot` or `deploy the troops`. The Captain is a friendly character, not a rank.
9. **Data sentences come from `facts.md` only,** with no other claim about where people or data are. They cover: that we process each client's data in their region (the UK and the EU for UK and EU clients, the US for US clients, India for clients in India), and "We follow UK GDPR". Never claim UK-only processing, a certification we don't hold, or "GDPR compliant".
10. **No prices in anything public, and no competitor names in anything a buyer sees.** No rates, "from" prices or savings in money. A proposal shows prices only when a person gives them for it.
11. **Sample calls are labelled.** Our sample calls are AI talking to AI about fictional businesses. Wherever one appears (a page, a post, a video, a deck), put its disclosure from `facts.md` next to it, word for word, and never present it as a customer's call.
12. **Demos are labelled.** Made-up data in a product screen is labelled Sample; simulated actions are labelled Demo mode.
13. **People.** The only person we name is Vivek Kumar, co-founder. Articles are bylined to him or to one of our AI agents, labelled as an AI agent. Clients are named only as `facts.md` lists them.
14. **Mechanics.** British English (organise, colour, centre). Sentence case for headings, buttons and labels. No em dashes: use a comma, a colon or a full stop. No emoji. Numerals for numbers.

## Words

| Prefer | Avoid |
|---|---|
| AI agents, voice agents, chat agents | `bots`, `chatbots` (except when quoting a buyer) |
| answers, calls back, books, hands over, follows up | `leverage`, `empower`, `unlock`, `supercharge`, `elevate` |
| your team, the right person | `replaces your staff`, `headcount savings` |
| works with your CRM and calendar (as `facts.md` lists) | `seamless integration`, `plug-and-play ecosystem` |
| fast, within the time `facts.md` gives | `instant`, `lightning-fast`, `real-time everything` |
| sample call, example call, demo | `real customer call` (for a sample), `case study` (for a demo) |
| the agent, Jack, the Captain | `our AI brain`, `the robot` |

The full list of banned words and openers is in [`../../writing/no-slop.md`](../../writing/no-slop.md); `writing/lint.mjs` reads it.

## Calls to action

| Use | Text |
|---|---|
| The main action, everywhere | **Book a free call** |
| Trying a live demo agent | **Talk to an agent**, **Talk live** |
| Playing a sample call | **Hear a call** |
| Asking the site's guide | **Ask Jack** |
| Moving on to a page | **Explore** and the industry's name, **Read the article**, **See how it works** |
| Stopping a demo | **End call**, **Stop listening** |

Buttons say exactly what happens, verb first. One coral action per view: usually the booking. The home hero is the exception: there the coral button is "Talk to an agent", with "Book a free call" beside it as the secondary button.

## Interface microcopy

- **Labels:** one to three words, sentence case, no full stop: "Call duration", "Next step".
- **Status:** always in words beside any animation, so nobody depends on the Captain's face: "Connecting…", "Live · 0:42", "Thinking…", "Saved".
- **Progress:** use the ellipsis character (…), never three full stops.
- **Errors:** what happened, then what to do, without blame: "We couldn't connect the call. Check your microphone and try again." Never "Invalid input" or an error code alone.
- **Empty states:** say what will appear here, and the one action that fills it if there is one: "No calls yet. They'll appear here as the agent takes them."
- **Confirmations:** past tense and specific: "Booking sent to your calendar", not "Success".
- **Agent replies** in the product follow [`../../writing/channels/agent-conversations.md`](../../writing/channels/agent-conversations.md).

## Formatting

- **Headings:** sentence case. A headline written as a statement can end with a full stop, as the home headline does; other section titles don't.
- **Numbers:** numerals ("3 calls"; `24/7` only if `facts.md` says it). Times as 9 pm, 11:30 am. Durations as 0:42 in players.
- **Dates:** 6 December 2026, or 6 Dec 2026 in tight spaces.
- **Lists:** short items; full stops only when the items are full sentences.
- **Names:** TalkCaptain, one word. Products and clients as their owners write them, from `facts.md`.

## Before and after

<!-- lint:off -->
| Before | After |
|---|---|
| Revolutionise your customer experience with cutting-edge conversational AI. | (The home headline, from `facts.md`, word for word.) |
| Our AI co-pilot takes the helm of your inbound calls. | Day or night, the agent picks up, answers questions, routes what’s urgent and books straight into your calendar. (`facts.md`, section 3) |
| Powered by the latest large language models. | (Leave it out. Say what the agent does.) |
| Listen to a real customer call. | Hear a sample call. (Then its disclosure from `facts.md`.) |
| Error 502. | We couldn't reach the calendar. Try again in a minute. |
<!-- lint:on -->

See also: [brand guidelines](brand-guidelines.md), [`facts.md`](facts.md), the writing system in [`../../writing/`](../../writing/CONTEXT.md).
