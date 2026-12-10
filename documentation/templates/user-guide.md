---
title: "Working with your AI agent: a guide for [NEEDED: business name]"
type: user-guide
agent: "[NEEDED: agent name and role]"
client: "[NEEDED: business name]"
owner: "[NEEDED: role]"
status: draft
version: "[NEEDED]"
last_checked: "[NEEDED: date, as 6 Dec 2026]"
---

<!-- User guide for a client's team: what the agent does, when it hands a caller to them, what reaches them
     after every call, and how to ask for changes.
     - Each client gets a dashboard (facts.md). Describe only what facts.md says it holds, and write mostly
       about calls, handovers and the team's own tools.
     - Lines in quotation marks are from design-system/brand/facts.md: keep them word for word.
     - Steps: one action each, ending with what the reader will see. Roles, not names.
     - A4 version: design-system/documents/user-guide.html. -->

# Working with your AI agent

For the team at [NEEDED: business name]: what [NEEDED: agent name] does, when it hands a caller to you, and what reaches you after every call.

## 1. What your agent does

[NEEDED: what this agent does for this business, in two sentences, from the agent spec.]

- "The agent introduces itself as an AI assistant for your business, and any caller can ask for a person at any point."
- Its jobs: [NEEDED: from the agent spec, such as answering questions and booking appointments]

### Which calls reach it

"You choose which calls reach the agent: every call, only when you're closed, or only the ones your team can't get to."

| | |
|---|---|
| Calls that reach the agent | [NEEDED: as agreed] |
| Hours | [NEEDED: as agreed] |
| The number callers ring | [NEEDED] |

## 2. When a caller needs a person

"The agent puts the caller through to the right person where your phone system allows a live transfer. Where it doesn't, or when nobody picks up, it books a callback and sends your team the details."

### When a call is transferred to you

1. **Answer as you would any call.** It rings on [NEEDED: the number or line].
2. **Greet the caller.** "The agent can't brief your colleague in private before the caller joins. On Twilio it can say a short introduction that both people hear."
3. **Take it from there.** "Once a call is with your team, your colleague can't pass it back to the agent." You'll see the recording and transcript in [NEEDED: tool] after the call ends.

### When the agent books a callback

"A transfer that fails comes back to the agent. It tells the caller, takes their details and books a callback, so the call isn't lost."

1. **Find the callback** in [NEEDED: the calendar, CRM or team chat].
2. **Call the person back** [NEEDED: by when, as your team agreed].
3. **Record the outcome** in [NEEDED: tool].

## 3. After every call

"Two things are kept for every call, whatever the agent is built to do." "A recording of the call" and "A written transcript of what both sides said". "A summary is written only for agents with the review step, and never for calls under 15 seconds or voicemail."

| What | Where you'll find it |
|---|---|
| Recording and transcript | [NEEDED: tool] |
| Summary and outcome | [NEEDED: tool, or "not set up"] |
| Bookings | [NEEDED: calendar] |
| Alerts | [NEEDED: who gets them, and where] |

> [!NOTE]
> "Each client gets a dashboard with every call's recording, transcript and summary, under your brand if you're a partner." "Recordings are private, and links to them expire: after 30 days for the links sent to your tools"

## 4. Keeping its answers right

"When the answer isn't there, it doesn't make one up: it takes the caller's details and hands over to your team." To teach it something new:

1. **Send the document** to [NEEDED: the contact or channel agreed with you]. "PDF, Word (DOCX), plain text, Markdown, CSV, HTML and JSON files, up to 5 MB each"
2. **We load it for you.** "You can't upload documents yourself yet."
3. **Ask for other changes the same way:** the greeting, the hours, who takes a handover.

"We review real conversations with you and tune the agent, so it gets better every week it runs." The review: [NEEDED: when, and who joins].

## 5. Callers' data

"Tell us which caller and we delete their recording, transcript and call traces from our platform. Copies in our encrypted backups go as those backups expire, within about six months."

<!-- UK clients only: -->
"Ask to see, correct or delete your data at contact@talkcaptain.com. We acknowledge a UK complaint within 30 days, and you can also complain to the Information Commissioner's Office."

## 6. Who to ask

| For | Contact |
|---|---|
| Changes to the agent | [NEEDED] |
| Something isn't working | [NEEDED: contact, and the hours it's watched] |
| Data requests | contact@talkcaptain.com |

---
Owner: [NEEDED: role] · Last checked: [NEEDED: date] · Applies to: [NEEDED: agent and version]
