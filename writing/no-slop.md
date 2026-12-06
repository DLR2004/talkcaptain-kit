# No slop

Slop is text that sounds finished and says nothing. A buyer spots it in one line, and from then on they doubt the true parts too. Below are the habits that make our writing sound machine-made or pushy, each with the fix. The voice itself lives in [voice and copy](../design-system/brand/voice-and-copy.md); this page is about what breaks it.

Every table tagged `lint:list` on this page feeds the linter directly: edit a row here and `lint.mjs` changes with it. Banned terms and wrong examples sit in inline code, which the linter skips.

## Three questions for every sentence

1. **Could a rival AI firm sign it unchanged?** Then it isn't ours yet. Name the call, the step or the outcome.
2. **Is it in facts.md?** Every claim, number and client comes from [facts.md](../design-system/brand/facts.md), word for word. If it isn't there, cut it or leave `[NEEDED: …]`.
3. **Does the reader know what happens next?** If not, add the step or the action.

## Hype words

Hype tells the reader to be impressed. Specifics do the impressing.

<!-- lint:list rule=hype level=error -->
| Avoid | Write instead |
|---|---|
| `revolutionary`, `revolutionise`, `revolutionize`, `revolutionising`, `game-changer`, `game-changing`, `transformative`, `transform your business` | The change, plainly |
| `unlock`, `unlocks`, `unlocking`, `unleash`, `empower`, `empowers`, `empowering`, `elevate`, `elevates`, `supercharge`, `turbocharge`, `harness`, `harnessing` | The verb for what happens: answers, calls back, books, hands over |
| `leverage`, `leverages`, `leveraging`, `utilise`, `utilises`, `utilising`, `utilize`, `utilizes` | use |
| `seamless`, `seamlessly`, `effortless`, `effortlessly`, `frictionless`, `hassle-free`, `plug-and-play`, `turnkey`, `one-stop shop` | What the buyer no longer has to do |
| `cutting-edge`, `state-of-the-art`, `next-generation`, `next-gen`, `bleeding-edge`, `best-in-class`, `world-class`, `industry-leading`, `market-leading`, `top-notch` | What it does, with a figure from facts.md if there is one |
| `robust`, `powerful`, `innovative`, `sophisticated`, `advanced AI`, `smart AI`, `intelligent automation` | What the agent does, in one plain clause |
| `AI-powered`, `AI-driven`, `AI-first`, `AI-enabled` | What the AI does: "answers questions from your documents" |
| `delve`, `delves`, `tapestry`, `realm`, `paradigm`, `synergy`, `synergies`, `ecosystem`, `holistic`, `the AI landscape`, `digital landscape` | Start with the point; name the parts |
| `crucial`, `pivotal`, `paramount`, `myriad`, `plethora` | The reason, stated once; or the count, or two real examples |
| `streamline`, `streamlines`, `streamlined`, `foster`, `bolster`, `optimal` | The change and how much, from facts.md |
| `actionable insights`, `data-driven`, `move the needle`, `low-hanging fruit`, `circle back`, `touch base`, `best practices`, `value-add`, `win-win` | Plain words for the actual thing |

- **Bad:** `Unlock seamless growth with our cutting-edge AI-powered agents.`
- **Good:** New leads get a call within a minute. The agent qualifies them, follows up and books the meeting before interest fades.

## Warm-up openers and wrap-ups

Machine-made text clears its throat at the start and recaps at the end. Cut both.

<!-- lint:list rule=opener level=error -->
| Avoid | Write instead |
|---|---|
| `In today's fast-paced world`, `In today's digital age`, `In today's world`, `In an ever-changing`, `In an ever-evolving`, `Now more than ever`, `In the age of AI` | What the buyer loses today, or what's new |
| `Imagine a world`, `Imagine if`, `Picture this`, `Are you ready to`, `Look no further`, `Say goodbye to`, `What if I told you`, `Ever wondered` | Give the answer straight away |
| `We're excited to announce`, `We are excited to`, `We're thrilled`, `We are thrilled`, `We're delighted to`, `We are proud to announce` | What's now live, and what it does for the buyer |
| `I hope this email finds you well`, `I hope you're well`, `Hope you're doing well`, `Just checking in`, `Just following up`, `Just circling back`, `Bumping this` | The reason for the email, in its first line |
| `It's important to note`, `It's worth noting`, `It's worth mentioning`, `Needless to say`, `It goes without saying`, `Let's dive in`, `Here's the thing`, `The best part?`, `The result?`, `The secret?`, `Let that sink in` | Make the point, or delete the line |
| `In conclusion`, `In summary`, `To sum up`, `At the end of the day`, `All in all`, `Feel free to reach out`, `Don't hesitate to contact`, `Hope this helps` | End on what happens next |
| `Moreover`, `Furthermore`, `Additionally` | Start a fresh sentence; link with "also" if you must |
| `Great question`, `As an AI language model`, `I'd be happy to help`, `I'd be glad to assist`, `I completely understand` | Answer, then offer one way forward |
| `Agree?`, `Thoughts?`, `Comment below`, `Drop a comment`, `Like and share` | Ask something you'd act on, or end without a question |

- **Bad:** `In today's fast-paced world, every missed call is a missed opportunity. Let's dive in.`
- **Good:** You get a written proposal after a free 30-minute call.

## Vague and unbacked claims

A claim with no source reads as a guess, because it is one.

<!-- lint:list rule=vague level=error -->
| Avoid | Write instead |
|---|---|
| `trusted by thousands`, `trusted by hundreds`, `trusted by leading`, `loved by`, `countless`, `many businesses`, `businesses everywhere`, `studies show`, `research shows`, `experts agree` | Name the source, or quote facts.md word for word |
| `#1`, `number one`, `the leading`, `award-winning`, `world's first`, `first-of-its-kind`, `unmatched`, `unparalleled`, `unrivalled`, `second to none` | Cut it: facts.md lists no award or ranking |
| `proven results`, `proven track record`, `guaranteed`, `risk-free`, `skyrocket`, `save time and money`, `double your` | A figure from facts.md with its label, or nothing |

- **Bad:** `Trusted by thousands of businesses, with proven results.`
- **Good:** Trusted by teams across the US, UK, Europe, the Middle East and India.

Numbers follow the same rule. A figure is quoted from facts.md exactly as written there, with its label ("100K+" "AI tutor sessions"), never rounded up and never moved to a different subject: client figures describe the client's own business, not ours. Demo numbers that aren't real carry the Sample label. `lint.mjs` warns on any claim-shaped number (with +, %, K or M) that isn't in facts.md, and with `--public` on every number that isn't.

- **Bad:** `Our agents cut missed calls by 80%.`
- **Good:** Day or night, the agent picks up, answers questions, routes what’s urgent and books straight into your calendar.

## AI overclaims

The agent handles the first conversation; people close. Anything that says otherwise overclaims.

<!-- lint:list rule=overclaim level=error -->
| Avoid | Write instead |
|---|---|
| `replaces your team`, `replace your team`, `replaces your staff`, `replace your staff`, `replaces your receptionist`, `headcount savings`, `AI employee`, `AI employees`, `digital employee`, `digital worker`, `AI workforce` | The agent handles the first conversation; your team takes it from there |
| `fully autonomous`, `never makes mistakes`, `zero errors`, `100% accurate`, `100%`, `always right`, `understands everything`, `any language`, `every language`, `all languages` | Its actual job, and the point where your team takes over; languages as facts.md words them |
| `human-like`, `humanlike`, `indistinguishable`, `sounds just like a person`, `sounds exactly like a human`, `passes as human`, `virtual human`, `virtual humans` | Our agents say they're AI; describe the conversation, not an illusion |
| `instant`, `instantly`, `lightning-fast`, `zero wait` | The time facts.md gives: within a minute, or in seconds for Jack's callbacks |

- **Bad:** `A human-like AI receptionist that replaces your front desk and never makes mistakes.`
- **Good:** The agent introduces itself as an AI assistant for your business, and any caller can ask for a person at any point.

## Aviation, military and nautical metaphors

The Captain is a friendly character, not a rank, and his cap is the only nautical touch. None of these, in any form:

<!-- lint:list rule=metaphor level=error -->
| Avoid | Write instead |
|---|---|
| `on board`, `aboard`, `welcome aboard`, `take off`, `takes off`, `taking off`, `took off`, `takeoff`, `liftoff`, `lift-off`, `blast off`, `co-pilot`, `copilot`, `autopilot`, `cockpit`, `flight plan`, `pre-flight`, `air traffic control`, `runway`, `launch pad`, `launchpad`, `wingman`, `on your radar`, `under the radar`, `land the plane` | Plain verbs: start, join, set up, go live |
| `navigate`, `navigates`, `navigated`, `navigating`, `mission`, `missions`, `mission-critical`, `fleet`, `squadron`, `troops`, `deploy the troops`, `battle-tested`, `battle-hardened`, `battleground`, `war room`, `arsenal`, `secret weapon`, `army of`, `boots on the ground`, `in the trenches`, `command centre`, `marching orders` | What the agent does: answers, follows up, books, hands over |
| `at the helm`, `set sail`, `smooth sailing`, `plain sailing`, `all hands on deck`, `full steam ahead`, `ahoy`, `aye aye`, `chart a course`, `charting a course`, `steer the ship`, `captain's log`, `first mate`, `shipshape` | Say it plainly |

- **Bad:** `Welcome aboard: your AI co-pilot takes the helm of every call.`
- **Good:** The agent puts the caller through to the right person where your phone system allows a live transfer.

## Words to check twice

These warn rather than fail, because each has honest uses. Usually, though, the line reads better after the change.

<!-- lint:list rule=check level=warning -->
| Usually change | To |
|---|---|
| `bot`, `bots`, `chatbot`, `chatbots`, `virtual assistant`, `robot`, `robots`, `AI brain`, `the machine` | AI agent, voice agent, chat agent; `bot` only inside a buyer's own words |
| `SMBs`, `SMEs`, `verticals`, `the enterprise` | growing businesses, or the industry by name |
| `24/7`, `round the clock`, `around the clock` | Day or night, or the hours facts.md gives |
| `real-time` | What happens and when: records reach your team after the call |
| `guarantee`, `ensure`, `ensures`, `ensuring` | What happens: checks, books, sends |
| `pilot`, `frontline`, `front line`, `crew` | a trial, the first agent; the front desk, your team |
| `end-to-end` | Name the parts |
| `large language model`, `large language models`, `LLM`, `LLMs`, `neural network`, `machine learning`, `prompt engineering`, `generative AI`, `GenAI` | The outcome, not the machinery (fine in technical documentation) |
| `learn more`, `click here`, `read more`, `submit` | Link or button text that says what happens: Book a free call, Hear a call |

<!-- lint:list rule=softener level=warning -->
| Usually cut | Why |
|---|---|
| `absolutely`, `totally`, `truly`, `really`, `very`, `highly`, `extremely`, `incredibly` | Emphasis words try to do the work evidence should do |
| `simply`, `just`, `easily`, `basically`, `obviously`, `of course`, `literally`, `actually` | Calling something easy makes a reader who struggles feel at fault |
| `arguably`, `potentially`, `somewhat`, `may potentially` | Keep a hedge only where the doubt is real, one at a time |

## Shapes

The linter catches contrast reveals and nothing else here. Read the draft aloud to hear the rest.

| Shape | Bad | Good |
|---|---|---|
| Contrast reveal | `It's not a chatbot. It's a teammate.` | Say what it is: "Answers every call, handles questions and books appointments." |
| Triplet for rhythm | `Fast. Smart. Human.` / `simple, scalable and secure` | Only the items that are real; one is often enough: "Calls new leads back in seconds." |
| Fake suspense | `The result? No more missed calls.` | State it: "Every call answered." |
| Teaser question | `Ever wondered where your missed calls go?` | Lead with what they'd want to know |
| Line-by-line suspense | A paragraph break after every sentence | Group related sentences, usually two to four, into one paragraph |
| Repeat at the end | A closing paragraph that restates the opening | Stop at the action, or end there |
| Stacked hedges | `could possibly help to reduce` | Commit to what it does, or drop the claim |
| Missing doer | `Calls are handled and leads are followed up.` | Name who: "The agent answers; your team closes." |
| Everyone at once | `From sole traders to global brands, …` | Pick the one buyer this is for: "If you run a dental clinic…" |
| Scripted empathy | `I completely understand how frustrating that must be.` | "Sorry about that. I'll book a callback." |

## Punctuation and symbols

- **Em dashes and spaced en dashes:** none. Bad: `Every call answered — day or night.` Good: Every call answered, day or night. Ranges keep an unspaced en dash: 9–5.
- **Exclamation marks:** none. Bad: `Your agent is live!` Good: Your agent is live.
- **Emoji:** none, anywhere we write, including posts and agent chats. Bad: `Big news 🚀` Good: the news, in words.
- **Three full stops:** use the ellipsis character (…), as in "Connecting…".

## AI vendor names

Never name the AI models, AI providers or cloud vendors behind the product, in any channel. Say what the agent does instead. Telephony and tool names that facts.md lists are fine (Twilio, HubSpot, Google Calendar). `lint.mjs` carries a broad list of common model, provider and cloud names, so the list says nothing about what we use; it warns on them, and fails them with `--public`.

- **Bad:** `Powered by [a model vendor's name], hosted on [a cloud's name].`
- **Good:** When the answer isn't there, it doesn't make one up: it takes the caller's details and hands over to your team.

## Trust, data and the company

These come from [AGENTS.md](../AGENTS.md) rules 3, 5 and 13 and voice rule 9; `lint.mjs` checks the common wordings.

- **Data and law:** only the data wording in facts.md, sections 3 and 5. "UK GDPR applies" is the wording; never claim compliance, a certificate or UK-only processing. Bad: `UK-based, fully GDPR compliant, and your data never leaves the UK.` Good: Your agent runs on our servers in London, UK. To understand and answer callers, it sends what they say to AI providers, some of which process it outside the UK, for example in the EU or the US. UK GDPR applies, and we go through it with you.
- **Certificates:** we hold none. Bad: `ISO 27001 certified.` Good, and only when asked: We don't hold ISO 27001, SOC 2 or Cyber Essentials certificates today, and we won't show a badge we haven't earned.
- **Location claims:** only the company line and the data sentences in facts.md. Anything else about where people or offices are stays out.
- **The company:** the company line from AGENTS.md, exactly, with the address in facts.md. No other legal detail, and never `Private Limited` or its short form.
- **Prices:** none in anything public. Bad: `Plans from £[amount] a month.` Good: We don't publish a price list, because we build each agent around one business's calls and tools, and a list price would be wrong for most of them. You get a written proposal after a free 30-minute call.
- **People and clients:** the only person we name is Vivek Kumar. Clients only as facts.md lists them, presented as our work. No invented quote, review, rating or result, not even as a placeholder.
