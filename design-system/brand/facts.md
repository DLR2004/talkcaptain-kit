# Facts we can state

Use these word for word. Every row was checked against talkcaptain.com on 10 Dec 2026.
If a fact isn't here, leave a visible gap `[NEEDED: …]` and ask.
One figure everywhere, never rounded up.

Sources are paths in the website repo, relative to `site/`, with line numbers from the version live on 10 Dec 2026. Quoted text is verbatim, including its apostrophes; text outside quotes is a plain-words note, not copy.

## 1. Who we are

| Fact | Source | Live page |
|---|---|---|
| One-line description: "AI agents that answer every call, call new leads back within a minute, qualify them and book the meeting, then hand warm conversations to your team." | `src/lib/config.ts:5` | https://talkcaptain.com/llms.txt |
| Category line: "AI voice & chat agents for growing teams" | `src/content/home.ts:4` | https://talkcaptain.com/ |
| "TalkCaptain designs, builds and runs AI voice and chat agents for growing businesses: agents that answer every call, call every lead back, book the next step and hand warm conversations to your team." | `src/content/about.ts:9` | https://talkcaptain.com/about |
| /about headline: "We build AI agents that own the conversation and move it to an outcome" | `src/content/about.ts:7` | https://talkcaptain.com/about |
| Company line: "TalkCaptain is run by Softechinfra Limited, a UK company in Newcastle upon Tyne." | `src/content/about.ts:14` | https://talkcaptain.com/about |
| Registration: Softechinfra Limited, registered in England and Wales, company number 17624263 (incorporated on 8 December 2026) | `src/lib/config.ts` (`company`, `companyNumber`, `registeredIn`) | https://talkcaptain.com/privacy |
| Footer: "© 2026 Softechinfra Limited. Registered in England and Wales, company number 17624263." | `src/layouts/main/Footer.tsx` | https://talkcaptain.com/ (every page) |
| Registered office (footer label "Registered office"): 23 Riverside Studios, Amethyst Road, Newcastle Business Park, Newcastle upon Tyne NE4 7YL, United Kingdom | `src/lib/config.ts` (`address`) | https://talkcaptain.com/ (footer) |
| Contact email: contact@talkcaptain.com | `src/lib/config.ts:13` | https://talkcaptain.com/ (footer) |
| The only person we name: Vivek Kumar, "Co-founder" (shown as "Co-founder, TalkCaptain") | `src/content/team.ts:56-57` | https://talkcaptain.com/team/vivek-kumar |
| How we work, four principles: "Built with you", "Honest about AI", "Inside your tools", "Improved after launch" | `src/content/about.ts:22-35` | https://talkcaptain.com/about |
| "Every agent starts with a free 30-minute call and is shaped around your calls, your words and your rules." | `src/content/about.ts:23` | https://talkcaptain.com/about |
| "Our agents say they're AI, hand over when a person should step in, and never pretend to be something they're not." | `src/content/about.ts:27` | https://talkcaptain.com/about |
| "We review real conversations with you and tune the agent, so it gets better every week it runs." | `src/content/about.ts:35` | https://talkcaptain.com/about |

## 2. Headlines and the agent cast

| Fact | Source | Live page |
|---|---|---|
| Home headline: "Every call answered. Every lead called back." | `src/content/home.ts:5` | https://talkcaptain.com/ |
| "AI agents that pick up every call, ring new leads back within a minute, answer their questions and book the meeting, then hand warm conversations to your team." | `src/content/home.ts:7` | https://talkcaptain.com/ |
| "One team of AI agents for every first conversation." | `src/content/home.ts:20` | https://talkcaptain.com/ |
| "Voice, chat and automation working together, so no lead waits and no call goes unanswered." | `src/content/home.ts:22` | https://talkcaptain.com/ |
| Call to action: "Talk to an AI automation expert." | `src/content/home.ts:70` | https://talkcaptain.com/ |
| UK headline: "AI receptionist for UK businesses" | `src/content/marketPages/uk.ts:17` | https://talkcaptain.com/uk |
| India headline: "AI calling agent for Indian businesses" | `src/content/marketPages/india.ts:23` | https://talkcaptain.com/in |
| Amy, "Receptionist": "Answers every call, handles questions and books appointments." | `src/content/agents.ts:22-24` | https://talkcaptain.com/ |
| Jack, "Sales qualifier": "Calls new leads back in seconds, qualifies them and books the meeting." Jack is the featured middle card. | `src/content/agents.ts:29-31` | https://talkcaptain.com/ |
| Zoe, "Customer support": "Resolves routine questions, tracks orders and hands tricky cases to a person." | `src/content/agents.ts:36-38` | https://talkcaptain.com/ |
| Card order: Amy, Jack, Zoe. Jack is also the site guide, on the "Ask Jack" pill on every page. | `src/content/agentNames.ts:8-12` | https://talkcaptain.com/ |
| "Live demo agents. Uses your microphone, no sign-up needed." | `src/content/home.ts:11` | https://talkcaptain.com/ |

## 3. What the product does

| Fact | Source | Live page |
|---|---|---|
| "Day or night, the agent picks up, answers questions, routes what’s urgent and books straight into your calendar." | `src/content/capabilities.ts:92` | https://talkcaptain.com/ |
| "New leads get a call within a minute. The agent qualifies them, follows up and books the meeting before interest fades." | `src/content/capabilities.ts:109` | https://talkcaptain.com/ |
| "A portal, ad or website enquiry triggers a call within a minute." | `src/content/solutions.ts:192` | https://talkcaptain.com/solutions/lead-callback |
| "The same knowledge and personality on your website chat, with a person one tap away when it matters." | `src/content/capabilities.ts:124` | https://talkcaptain.com/ |
| Website chat: "visitors ask in their own words, by chat or voice, and get a straight answer, the right page and a booking, without hunting through menus." | `src/content/solutions.ts:410` | https://talkcaptain.com/solutions/website-chat |
| "A clean summary, an updated CRM, a booked slot and an alert to the right person, the moment the call ends." | `src/content/capabilities.ts:137` | https://talkcaptain.com/ |
| Numbers: "Forward calls from the number your customers already know, or take a new one. The agent works with your existing phone provider or SIP trunk, and client calls are live in the UK today." | `src/content/marketPages/uk.ts:34` | https://talkcaptain.com/uk |
| India: "The agent works with your existing phone provider or SIP trunk, or with new numbers, and client calls are live in India today." | `src/content/marketPages/india.ts:41` | https://talkcaptain.com/in |
| "You choose which calls reach the agent: every call, only when you're closed, or only the ones your team can't get to." | `src/content/marketPages/uk.ts:39` | https://talkcaptain.com/uk |
| Handover: "The agent puts the caller through to the right person where your phone system allows a live transfer. Where it doesn't, or when nobody picks up, it books a callback and sends your team the details." | `src/content/productPageEntries.ts:199` | https://talkcaptain.com/product/call-transfer |
| "A live transfer works on Twilio, Telnyx, Plivo, Cloudonix and Asterisk phone systems." | `src/content/productPageEntries.ts:205` | https://talkcaptain.com/product/call-transfer |
| "A transfer that fails comes back to the agent. It tells the caller, takes their details and books a callback, so the call isn't lost." | `src/content/productPageEntries.ts:222` | https://talkcaptain.com/product/call-transfer |
| "On other phone systems, or out of hours, the agent books a callback and sends your team the caller's details through the tools you use." | `src/content/productPageEntries.ts:229` | https://talkcaptain.com/product/call-transfer |
| Limits: "The agent can't brief your colleague in private before the caller joins. On Twilio it can say a short introduction that both people hear." | `src/content/productPageEntries.ts:237` | https://talkcaptain.com/product/call-transfer |
| Limits: "Once a call is with your team, your colleague can't pass it back to the agent." and "The recording, transcript and summary reach your team after the call, not during it." | `src/content/productPageEntries.ts:238-239` | https://talkcaptain.com/product/call-transfer |
| Outbound: "An AI calling agent that works through your own lists: old leads to win back, renewals coming up, payments and appointments to follow up, open days and admissions to chase, and leads to qualify. It calls in the hours you set, tries again for the people it missed and books interested people in with your team." | `src/content/solutions.ts:317` | https://talkcaptain.com/solutions/outbound-calls |
| "Lead callback rings each new enquiry within a minute of it arriving. Outbound calling works through a list you choose, on a schedule: old leads, renewals, follow-ups and invitations." | `src/content/solutions.ts:343` | https://talkcaptain.com/solutions/outbound-calls |
| Who outbound calls: "People you're allowed to call for that purpose: your own customers about their own accounts, and people who agreed to hear from you." | `src/content/solutions.ts:353` | https://talkcaptain.com/solutions/outbound-calls |
| Integrations: "They read from and write to your CRM, calendars, sheets and team tools, so every conversation turns into action, and your teams stay in sync." | `src/content/home.ts:31` | https://talkcaptain.com/ |
| "Anything with an API or webhook can be connected, including your own internal tools." | `src/content/home.ts:33` | https://talkcaptain.com/ |
| "Common tools work out of the box. Anything else with an API or webhook can be connected as part of your setup." | `src/content/integrations.ts:79` | https://talkcaptain.com/integrations |
| How they connect: "We connect the agent to your CRM, calendar or team chat through their APIs, so the record lands where your team already works." | `src/content/productPageEntries.ts:418` | https://talkcaptain.com/product/call-records |
| Tools shown as logos on /integrations: HubSpot, Salesforce, Google Calendar, Google Sheets, Calendly, Zendesk, Intercom, Slack, WhatsApp, Shopify, Stripe, Twilio, Zapier, n8n | `src/content/integrations.ts:60-71` | https://talkcaptain.com/integrations |
| Records: "Two things are kept for every call, whatever the agent is built to do." "A recording of the call" and "A written transcript of what both sides said" | `src/content/productPageEntries.ts:401-402` | https://talkcaptain.com/product/call-records |
| Summaries: "A review step runs after the call. We add it when you want summaries, and it skips very short calls and voicemail." It gives "A short summary of the call", the details you ask for and the outcome. | `src/content/productPageEntries.ts:407-412` | https://talkcaptain.com/product/call-records |
| "A summary is written only for agents with the review step, and never for calls under 15 seconds or voicemail." | `src/content/productPageEntries.ts:434` | https://talkcaptain.com/product/call-records |
| "Each client gets a dashboard with every call's recording, transcript and summary, under your brand if you're a partner." | `src/content/productPageEntries.ts:433` | https://talkcaptain.com/product/call-records |
| Knowledge base: "When the answer isn't there, it doesn't make one up: it takes the caller's details and hands over to your team." | `src/content/productPageEntries.ts:35` | https://talkcaptain.com/product/knowledge-base |
| File types: "PDF, Word (DOCX), plain text, Markdown, CSV, HTML and JSON files, up to 5 MB each" | `src/content/productPageEntries.ts:44` | https://talkcaptain.com/product/knowledge-base |
| "You can't upload documents yourself yet. We load them for you." | `src/content/productPageEntries.ts:74` | https://talkcaptain.com/product/knowledge-base |
| Product name: "TalkCaptain Call Desk", always in full, never "CallDesk" or "Call Desk" alone. Its page's heading: "TalkCaptain Call Desk: an AI dispatcher for plumbing and heating" | `src/content/productPageEntries.ts:18` | https://talkcaptain.com/product/ai-dispatcher |
| Testing: "Before go-live we run test calls on the moments that break agents: names, interruptions, the way people really talk, handovers and the end of the call. A person reviews every one, and you can listen too." | `src/content/productPageEntries.ts:117` | https://talkcaptain.com/product/testing |
| "With test calls between agents. One agent plays your business and another plays a caller from a written persona. A person reviews the result." | `src/content/productPageEntries.ts:134` | https://talkcaptain.com/product/testing |
| Languages: "Agents speak English, with other languages on request, including major Indian languages. We test each one before callers hear it." | `src/content/programmes.ts:1342` | https://talkcaptain.com/partners/call-centres |
| "The agent introduces itself as an AI assistant for your business, and any caller can ask for a person at any point." | `src/content/marketPages/uk.ts:85` | https://talkcaptain.com/uk |
| Hours: "Your agent answers whenever you choose: all day, evenings, weekends and bank holidays, or only when nobody else can. We set the hours with you." | `src/content/marketPages/ukInfo.ts:166` | https://talkcaptain.com/uk/about |

### Security and data (/security)

| Fact | Source | Live page |
|---|---|---|
| "We process your data in your region. For UK and EU clients, calls, recordings and transcripts are processed and stored in the UK and the EU. For US clients, it's processed in the US. For clients in India, it's processed in India." | `src/content/productPageEntries.ts:481` | https://talkcaptain.com/security |
| "We follow UK GDPR (and EU GDPR for EU clients). Where we process personal data for you, we sign a data processing agreement. We agree with you how long recordings and transcripts are kept, and we delete them when you ask." | `src/content/dataRegion.ts:23` | https://talkcaptain.com/security |
| Encryption: "Data travels encrypted between our website, our agent platform and our automation" and "The platform stores its access credentials encrypted" | `src/content/productPageEntries.ts:490-491` | https://talkcaptain.com/security |
| "Recordings are private, and links to them expire: after 30 days for the links sent to your tools" | `src/content/productPageEntries.ts:492` | https://talkcaptain.com/security |
| "We back up the platform's data and test that we can restore it" | `src/content/productPageEntries.ts:493` | https://talkcaptain.com/security |
| "Only team members who need to can open recordings and transcripts. Admin access to our agent platform needs two-step verification." | `src/content/productPageEntries.ts:499` | https://talkcaptain.com/security |
| "Our agents say they're an AI at the start of a call. We don't build agents that pretend to be a person." | `src/content/productPageEntries.ts:506` | https://talkcaptain.com/security |
| Certifications: "We don't hold ISO 27001, SOC 2 or Cyber Essentials certificates today, and we won't show a badge we haven't earned." | `src/content/productPageEntries.ts:514` | https://talkcaptain.com/security |
| "Tell us which caller and we delete their recording, transcript and call traces from our platform. Copies in our encrypted backups go as those backups expire, within about six months." | `src/content/productPageEntries.ts:456` | https://talkcaptain.com/security |

## 4. Pricing (no figures)

| Fact | Source | Live page |
|---|---|---|
| "We don't publish a price list, because we build each agent around one business's calls and tools, and a list price would be wrong for most of them. You get a written proposal after a free 30-minute call." | `src/content/productPageEntries.ts:561` | https://talkcaptain.com/pricing |
| What shapes a quote: "The jobs the agent does: answering, callbacks, bookings, reminders"; "How many calls it takes and how long they run"; "Your phone numbers and the phone system they're on"; "The tools it connects to, such as a CRM or a calendar"; "The languages your callers speak" | `src/content/productPageEntries.ts:568-572` | https://talkcaptain.com/pricing |
| "After the call we send a proposal for your business: what we'll build and what it costs." | `src/content/productPageEntries.ts:578` | https://talkcaptain.com/pricing |

## 5. Data handling for UK buyers

| Fact | Source | Live page |
|---|---|---|
| "We process your data in your region. For UK and EU clients, calls, recordings and transcripts are processed and stored in the UK and the EU." | `src/content/marketPages/ukInfo.ts:111` | https://talkcaptain.com/uk/about |
| "We follow UK GDPR, and we go through it with you." | `src/content/marketPages/ukInfo.ts:111` | https://talkcaptain.com/uk/about |
| "We follow UK GDPR (and EU GDPR for EU clients). Where we process personal data for you, we sign a data processing agreement. We agree with you how long recordings and transcripts are kept, and we delete them when you ask." | `src/content/marketPages/ukInfo.ts:135` | https://talkcaptain.com/uk/about |
| "We write the greeting with you, so callers hear that the call is recorded before the conversation starts." | `src/content/marketPages/uk.ts:90` | https://talkcaptain.com/uk |
| "Callbacks go to people who made an enquiry, and reminders to your own customers about their own bookings. Sales calls to lists are a different matter under PECR and the TPS, so we'd plan those with you first." | `src/content/marketPages/uk.ts:95` | https://talkcaptain.com/uk |
| "Ask to see, correct or delete your data at contact@talkcaptain.com. We acknowledge a UK complaint within 30 days, and you can also complain to the Information Commissioner's Office." | `src/content/marketPages/ukInfo.ts:183` | https://talkcaptain.com/uk/about |
| The UK pages' data and calling rules come with: "This isn't legal advice." | `src/content/marketPages/uk.ts:80` | https://talkcaptain.com/uk |

## 6. Markets

| Fact | Source | Live page |
|---|---|---|
| Market order on every page's switcher: "UK", "India", "Global" | `src/content/markets.ts:96-97, 102, 121, 141` | https://talkcaptain.com/ |
| Where we sell (structured data and llms.txt): "United Kingdom", "Europe", "United States", "India" | `src/lib/config.ts:39` | https://talkcaptain.com/llms.txt |
| "Running a business in the UK or India? See our" AI receptionist for UK businesses "or" AI calling agent for Indian businesses. | `src/content/home.ts:16` | https://talkcaptain.com/ |
| UK: "TalkCaptain sets up and runs AI receptionists for UK businesses, from estate agents and trades to dental and private clinics." | `src/content/marketPages/uk.ts:24` | https://talkcaptain.com/uk |
| UK: "We design, build and run AI voice and chat agents for UK estate and letting agents, trades, dental and private clinics, and schools." | `src/content/marketPages/ukInfo.ts:156` | https://talkcaptain.com/uk/about |
| India: "TalkCaptain builds and runs AI calling agents for Indian businesses, from real estate and admissions teams to insurers, lenders and clinics." | `src/content/marketPages/india.ts:25` | https://talkcaptain.com/in |
| Client reach: "Trusted by teams across the US, UK, Europe, the Middle East and India" | `src/content/work.ts:896` | https://talkcaptain.com/work |
| The site is in British English. | `src/lib/config.ts:26` | https://talkcaptain.com/llms.txt |

## 7. Client stories

Only the clients in this section may be named. Every figure carries its label exactly as shown. Each visible story carries a "Powered by TalkCaptain" badge (`src/content/work.ts:82`). A story's "Where an AI agent fits" line is our view, never the client's result (`src/content/work.ts:109`). The figures describe each client's own business or product; never present them as TalkCaptain's results, ratings or reviews.

| Fact | Source | Live page |
|---|---|---|
| "An AI English tutor, a gamified learning platform and the CRM behind Reliance General Insurance’s farmer helpline, all built by our team." | `src/content/work.ts:894` | https://talkcaptain.com/ |
| TalkDrill (Education · India, with learners worldwide): "TalkDrill: an AI English tutor you talk to, powered by TalkCaptain". Figures: "100K+" "AI tutor sessions"; "30K+" "learners"; "100K" "clicks from Google search a month"; "4.7/5" "learners’ rating of its human tutors" | `src/content/work.ts:172, 201-206` | https://talkcaptain.com/work/talkdrill |
| Lead headline: "100K+ AI tutor sessions on TalkCaptain’s voice AI" | `src/content/work.ts:876` | https://talkcaptain.com/work |
| Reliance General Insurance (Insurance · India): "Reliance General Insurance: the CRM behind a farmers’ helpline". A CRM we built, not a voice agent. Figures: "2.5M+" "farmer records handled"; "~50" "telecallers working in it"; "~19,500" "call recordings, searchable"; "5+ years" "in use, season after season" | `src/content/work.ts:236, 266-271` | https://talkcaptain.com/work/reliance-general-insurance |
| PenLeap (Education · United Kingdom): "PenLeap: a gamified English platform with an AI examiner inside". Figure (on cards): "99" "lessons across six levels" | `src/content/work.ts:412, 416` | https://talkcaptain.com/work/penleap (figure: https://talkcaptain.com/work) |
| Chelmsford 11 Plus (Education · Chelmsford, Essex, UK): "Chelmsford 11 Plus: an 11+ tuition business run on automation and AI". Figure (on cards): "~800" "families on the platform" | `src/content/work.ts:356, 360` | https://talkcaptain.com/work/chelmsford-11-plus (figure: https://talkcaptain.com/work) |
| Insofy (Insurance broking · Faridabad, India): "Insofy: insurance agents onboarded by automation, from sign-up to first sale". Figures: "500+" "insurance agents onboarded" (cards: "agents onboarded"); "8" "insurance product lines"; "6" "onboarding steps online, KYC to e-sign" | `src/content/work.ts:517, 521, 547-551` | https://talkcaptain.com/work/insofy |
| Radiant Finance (Lending · Faridabad, India): "Radiant Finance: loan leads captured in the field, even offline". Figures: "₹5 crore+" "in loans disbursed"; "3" "apps and an admin panel, on one platform"; "0" "bars of signal needed to log a lead" | `src/content/work.ts:581, 611-615` | https://talkcaptain.com/work/radiant-finance |
| Oasis Homes (Senior care · Sylmar, California, USA): "Oasis Homes: one back office for a California care home". Figure (on cards): "17" "state forms, filled in one click" | `src/content/work.ts:640, 644` | https://talkcaptain.com/work/oasis-homes (figure: https://talkcaptain.com/work) |
| Applied View (Professional network · Dubai, UAE): "Applied View: a professional network built on real reputation". Figures: "63,000+" "company pages in its directory"; "4" "platforms: iPhone, iPad, Android and web"; "2.5 years" "of continuous development" | `src/content/work.ts:689, 719-723` | https://talkcaptain.com/work/applied-view |
| Logo strip, the complete list we may show: Reliance General Insurance, TalkDrill, PenLeap, Chelmsford 11 Plus, Applied View, Insofy, Radiant Finance, Oasis Homes, Avanza, ChipMakersHub, ASN IT, Jan Mitra Sewa Sanstha. The last four are logos only: no story, no figure, no description. | `src/content/work.ts:839-861` | https://talkcaptain.com/ |

## 8. Sample-call disclosures

| Fact | Source | Live page |
|---|---|---|
| Real recordings, badge "Real AI call": "Real AI call, pauses shortened. Both voices are AI: the caller is an AI playing a customer. Business details are fictional." | `src/content/calls.ts:12-13, 478-481` | https://talkcaptain.com/calls |
| Scripted examples, badge "Example call" (never "Real AI call"): "Example call. Both voices are AI. Business details are fictional." | `src/content/calls.ts:15-17, 478-481` | https://talkcaptain.com/calls |
| "Six real recorded calls across six industries, plus example calls with harder callers: angry, panicking, anxious and sceptical." | `src/content/calls.ts:488` | https://talkcaptain.com/calls |

## 9. Partners

| Fact | Source | Live page |
|---|---|---|
| "Technology partners": "We partner with technology companies to give our clients the best service, with TalkCaptain as the AI layer for their calls and chats." | `src/content/partners.ts:40-41` | https://talkcaptain.com/about |
| TalkDrill, a client and a technology partner: "TalkDrill's AI tutors run on TalkCaptain's AI layer, the same technology our agents use on business calls." | `src/content/partners.ts:46` | https://talkcaptain.com/about |
| Softechinfra, a technology partner: "Softechinfra builds CRMs, portals and apps for its clients, with TalkCaptain as the AI layer inside them." | `src/content/partners.ts:55` | https://talkcaptain.com/about |

## Not facts (never state)

- Prices, price ranges or anything that reads as a price.
- Any security certificate or badge; we hold none.
- Any client, number, quote, review or rating that isn't in this file.
- Names of the AI models, AI providers or cloud vendors behind the product. The telephony and tool names in section 3 are fine.
- Competitor names in buyer-facing material.
- Any person other than Vivek Kumar, including the personas in sample calls and demos.
- Legal details beyond the company line and the address.
