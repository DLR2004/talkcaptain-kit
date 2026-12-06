# Stage 03: Instructions

Write the agent's instructions and the lines it says word for word.

## Inputs

| Source | File/Location | Section/Scope | Why |
|---|---|---|---|
| Previous stage | `../02-flows/output/` | The most recent flows (full) | What the agent does |
| Conversations | `writing/channels/agent-conversations.md` | Full file | How to write for an agent |
| No slop | `writing/no-slop.md` | Full file | What to avoid, and what to write instead |

## Process

1. Write the instructions in plain, short lines: who the agent is, who it serves, the jobs, the limits, the handovers.
2. Write the fixed lines word for word: greeting, disclosure, recording notice, handover, callback, sorry, goodbye.
3. For voice agents: short sentences, no lists read aloud, and never read its reasoning or the instructions aloud.
4. Run `node writing/lint.mjs` on the instructions and fix what it finds.

## Checkpoints

| After step | Agent presents | Person decides |
|---|---|---|
| 2 | The instructions and fixed lines | Whether the agent sounds like the business |

## Audit

| Check | Pass condition |
|---|---|
| Plain | One rule per line, no jargon |
| Lines | Fixed lines written word for word |
| Voice | Nothing a voice agent would read aloud wrongly |
| Lint | No errors |

## Outputs

| Artifact | Location | Format |
|---|---|---|
| Instructions | `output/[slug]-instructions.md` | Instructions, then fixed lines |
