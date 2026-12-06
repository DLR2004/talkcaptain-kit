# Stage 01: Brief

Describe the agent before anyone writes a line it will say.

## Inputs

| Source | File/Location | Section/Scope | Why |
|---|---|---|---|
| Request | The person's message and any notes about the business | Full | What the agent is for |
| Spec | `documentation/templates/agent-spec.md` | Full file | What an agent brief must answer |
| Facts | `design-system/brand/facts.md` | Full file | The only claims we may make |

## Process

1. Name the business (or a fictional one for a demo, labelled Sample), its callers and the channels: phone in, phone out, website chat or voice.
2. List the jobs the agent does, in the callers' words, and what counts as done for each.
3. List what it must never do (give prices the business hasn't given, give legal or medical advice, promise what the business can't do).
4. Name the people it hands over to, how (a live transfer where the phone system allows it, otherwise a callback with the details sent to the team) and when.
5. List the tools and knowledge it needs, using only capabilities in the facts file. Mark anything else `[NEEDED: …]`.

## Checkpoints

| After step | Agent presents | Person decides |
|---|---|---|
| 5 | The brief | Whether the jobs, limits and handovers are right |

## Audit

| Check | Pass condition |
|---|---|
| Capabilities | Only what the facts file says the product does |
| Limits | Never-do list present |
| Handover | Who, how and when are clear |

## Outputs

| Artifact | Location | Format |
|---|---|---|
| Brief | `output/[slug]-brief.md` | The agent spec's sections, filled where known |
