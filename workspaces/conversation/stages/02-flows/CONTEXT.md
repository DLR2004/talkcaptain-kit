# Stage 02: Flows

Map each conversation the agent handles, from the first line to the end of the call or chat.

## Inputs

| Source | File/Location | Section/Scope | Why |
|---|---|---|---|
| Previous stage | `../01-brief/output/` | The most recent brief (full) | The jobs and limits |
| Conversations | `writing/channels/agent-conversations.md` | Full file | Greetings, disclosure, handovers, endings |
| Call flow | `documentation/templates/call-flow.md` | Full file | How to write a flow |
| Diagrams | `documentation/diagrams.md` | Full file | The diagram style |

## Process

1. Write the opening: the greeting with the AI disclosure and, on calls, the recording notice.
2. For each job, write the flow: what the agent asks (one question at a time), what it confirms, what it does, and how it ends.
3. Add the branches: the caller asks for a person, the agent can't help, the line is silent, the caller is upset, a voicemail.
4. Draw each flow as a diagram in the brand style.
5. Mark every point where the agent hands over or books a callback.

## Checkpoints

| After step | Agent presents | Person decides |
|---|---|---|
| 5 | The flows and diagrams | Whether each flow treats callers the way the business wants |

## Audit

| Check | Pass condition |
|---|---|
| Opening | AI disclosure in the first line; recording notice on calls |
| Questions | One at a time |
| Branches | Person, can't help, silence, upset, voicemail covered |
| Endings | Every flow ends cleanly |

## Outputs

| Artifact | Location | Format |
|---|---|---|
| Flows | `output/[slug]-flows.md` | One section per flow with its diagram |
