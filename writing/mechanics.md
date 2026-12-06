# Mechanics

Spelling, capitals, numbers, dates, money, punctuation, lists, links and accessible text: the small decisions that make text look cared for. [Voice and copy](../design-system/brand/voice-and-copy.md) sums them up under "Formatting"; the detail is here. Should the two ever differ, voice and copy wins and this file is corrected.

## Spelling

British English everywhere, for buyers in the UK, India and anywhere else. Leave code, URLs, file names and other companies' product names spelt as they are (the CSS `color` property stays as it is). `lint.mjs` reads this table.

<!-- lint:list rule=spelling level=error -->
| US spelling | British spelling |
|---|---|
| `color`, `colors`, `colored`, `coloring`, `colorful` | colour, colours, coloured, colouring, colourful |
| `favorite`, `favorites`, `favor`, `favors`, `favored` | favourite, favourites, favour, favours, favoured |
| `behavior`, `behaviors`, `honor`, `labor`, `neighbor`, `flavor`, `humor`, `harbor`, `rumor` | behaviour, behaviours, honour, labour, neighbour, flavour, humour, harbour, rumour |
| `center`, `centers`, `centered`, `theater`, `fiber`, `liter`, `caliber` | centre, centres, centred, theatre, fibre, litre, calibre |
| `organize`, `organizes`, `organized`, `organizing`, `organization`, `organizations` | organise, organises, organised, organising, organisation, organisations |
| `recognize`, `recognized`, `realize`, `realized`, `apologize`, `apologized`, `specialize`, `specialized` | recognise, recognised, realise, realised, apologise, apologised, specialise, specialised |
| `analyze`, `analyzed`, `analyzing`, `paralyze`, `catalyze` | analyse, analysed, analysing, paralyse, catalyse |
| `customize`, `customized`, `customization`, `personalize`, `personalized`, `personalization` | customise, customised, customisation, personalise, personalised, personalisation |
| `optimize`, `optimized`, `optimizing`, `optimization`, `prioritize`, `prioritized`, `summarize`, `summarized`, `summarizing` | optimise, optimised, optimising, optimisation, prioritise, prioritised, summarise, summarised, summarising |
| `minimize`, `maximize`, `standardize`, `finalize`, `finalized`, `visualize`, `authorize`, `authorized`, `authorization` | minimise, maximise, standardise, finalise, finalised, visualise, authorise, authorised, authorisation |
| `categorize`, `synchronize`, `emphasize`, `criticize`, `memorize`, `familiarize`, `digitize`, `monetize` | categorise, synchronise, emphasise, criticise, memorise, familiarise, digitise, monetise |
| `canceled`, `canceling`, `traveled`, `traveling`, `traveler`, `labeled`, `labeling`, `modeled`, `modeling`, `signaled`, `fueled`, `leveled`, `counselor` | cancelled, cancelling, travelled, travelling, traveller, labelled, labelling, modelled, modelling, signalled, fuelled, levelled, counsellor |
| `enroll`, `enrolls`, `enrollment`, `fulfill`, `fulfills`, `fulfillment`, `installment`, `skillful`, `willful` | enrol, enrols, enrolment, fulfil, fulfils, fulfilment, instalment, skilful, wilful |
| `defense`, `offense`, `pretense`, `catalog`, `catalogs`, `gray`, `aging`, `plow` | defence, offence, pretence, catalogue, catalogues, grey, ageing, plough |
| `pediatric`, `pediatrician`, `orthopedic`, `gynecology`, `anesthesia`, `anesthetic`, `esthetic` | paediatric, paediatrician, orthopaedic, gynaecology, anaesthesia, anaesthetic, aesthetic |
| `aluminum`, `mom`, `cozy`, `math`, `gotten`, `toward`, `afterward`, `acknowledgment` | aluminium, mum, cosy, maths, got, towards, afterwards, acknowledgement |
| `zip code`, `cell phone`, `cellphone`, `vacation`, `practicing`, `practiced` | postcode, mobile, mobile, holiday, practising, practised |

Nouns and verbs differ: a **licence**, to **license**; a **practice**, to **practise**. Buyers make an **enquiry** (facts.md's word). Keep **program** for software.

## Capitals

- **Sentence case** wherever a title appears: headings, buttons, menus, labels, table heads, email subjects and video titles. Capitals go on the first word and on names, nowhere else. A label heading such as "Stage 01: Brief" may keep a capital after its colon.
- **No capitals for emphasis.** Bold one phrase if a skimmer needs it.

| Write | Not |
|---|---|
| TalkCaptain: one word, capital T and capital C | `Talk Captain`, `Talkcaptain`, `TALKCAPTAIN`, `TC` |
| talkcaptain.com, all lower case | `TalkCaptain.com` |
| the Captain: lower-case "the", capital C (he's a character) | `the captain`, `Captain TalkCaptain` |
| Amy, Jack, Zoe | `AMY`, `Jack the bot` |
| AI agent, voice agent, chat agent, AI receptionist, AI calling agent | `AI Agent`, `Voice Agent`, `AI Receptionist` |
| Ask Jack (the pill's label) | `ask jack`, `Ask JACK` |
| Real AI call, Example call (badge text, exactly) | `real call`, `Customer call` |
| Sample, Demo mode (labels) | `SAMPLE`, `Demo Mode` |
| call transfer, knowledge base, call records, lead callback, website chat (features are not names) | `Call Transfer`, `Knowledge Base` |
| UK GDPR, PECR, TPS | `Gdpr`, `UK-GDPR` |
| Client and tool names as facts.md writes them: Reliance General Insurance, PenLeap, HubSpot, WhatsApp | Any other spelling |

## Numbers

- **Numerals** for numbers: "3 calls", "6 onboarding steps". Words only inside set phrases ("one question at a time", "a person").
- **Figures from facts.md exactly as written,** with their labels: "100K+" "AI tutor sessions", "~19,500" "call recordings, searchable", "4.7/5" "learners’ rating of its human tutors". Never convert ("100,000"), round, or drop the label.
- **Thousands** take a comma: "63,000+". Indian amounts keep Indian grouping (see Money).
- **Units** take a space: "5 MB", "15 seconds", "24 px". Compound modifiers take a hyphen: "a free 30-minute call".
- **Ranges:** an unspaced en dash in tables and interfaces ("9–5"); "from 9 am to 5 pm" in sentences.
- **Percentages** only with a source next to them, and say what they're a percentage of. facts.md has none today.
- **Durations** in players: "0:42". Elsewhere in words: "30 days", "about six months" (as facts.md writes them).

## Dates and times

- **Dates:** 6 December 2026, shortened to 6 Dec 2026 where space is short. Skip ordinals such as "6th". Avoid all-number dates in prose, since the UK, India and the US read them differently.
- **Schedules:** "Tue 8 Dec". **Data and file names:** "2026-12-06".
- **Times:** "9 pm", "11:30 am", lower case with a space. "Midday" and "midnight", never "12 pm" or "12 am". Name the time zone if readers span more than one: "10 am UK time".
- **Spoken dates and times** follow the rules for voice agents in [agent conversations](channels/agent-conversations.md).

## Money

- **No prices in anything public:** no rates, "from" prices, ranges or savings in money. Say what facts.md says about pricing instead (section 4).
- **A proposal** states prices only when a person gives them for it. Then: the currency symbol first with no space (`£X,XXX`), Indian amounts in Indian grouping (`₹X,XX,XXX`) or in lakh and crore, and whether VAT or GST is included.
- **The one money figure** in facts.md is a client's: "₹5 crore+" "in loans disbursed", on Radiant Finance's story. It describes their lending, not our results.

## Punctuation

- **Full stops** end sentences, including list items that are sentences. Headings, buttons and labels don't take them; a headline written as a statement can (see voice and copy).
- **Commas:** no comma before the last "and" in a list ("answers questions, routes what’s urgent and books"), unless leaving it out would confuse.
- **Colons** introduce an explanation, an example or a list. Lower case after one, unless a name or a full quoted sentence follows.
- **Dashes:** none as punctuation. See [no slop](no-slop.md).
- **Quotation marks:** double for quotes and interface text ("Book a free call"), single inside double. Quote facts.md with its own apostrophes.
- **Ampersands:** write "and". The exception is a line facts.md writes with one, such as the category line.
- **Ellipsis:** the character (…), for progress states such as "Connecting…". Not for trailing off.
- **Slashes:** "or", not "and/or". A slash stays in a figure facts.md writes with one ("4.7/5").
- **Brackets:** rarely; most asides should go.

## Lists

- **Bullets** suit three or more items of the same kind; **numbers** are for sequences.
- **Parallel:** every item built the same way, such as all noun phrases, or all starting with a verb.
- **A capital** to start each item; a full stop only when the items are full sentences.
- **Short:** if an item needs two sentences, it may want to be a paragraph.

## Links

- **Links are named for their destination:** "Hear a call", "the security page". Never `click here`, `read more` or a bare URL in running text. Print and video may show "talkcaptain.com".
- **Put the link on the key words,** never across a whole sentence.
- **Point to the page that answers it:** the matching solution, product or work page from facts.md's "Live page" column.

## Accessible text

- **Plain words for a reader in a hurry,** on a phone, perhaps in their second language. One idea per sentence.
- **Headings in order:** one H1, no skipped levels, each saying what its section holds.
- **Alt text** says what the image shows and why it's there: "The Captain, smiling, in his white cap". Decorative images get empty alt text. The logo's alt text is "TalkCaptain".
- **Never colour or position alone:** "Book a free call", not "the coral button" or "the link on the right".
- **Status in words** beside any animation (see "Interface microcopy" in voice and copy).
- **Captions** on every video, and a transcript or captions for every sample call.
- **Abbreviations** spelt out on first use, except ones every reader knows (AI, UK, CRM). Write "PECR (the Privacy and Electronic Communications Regulations)" the first time.
- **No emoji and no symbols as words:** screen readers read them out.

## People

- **Vivek Kumar** is the only person we name: "Vivek Kumar, Co-founder, TalkCaptain" the first time, then "Vivek".
- **Everyone else is a role:** "the caller", "a lettings manager", "your team". Personas in sample calls and demos are never named.
- **Use "they"** when you don't know how someone refers to themselves.
