# Stage 01: Brief

Turn the request into a one-page brief, so the draft has one reader, one job and only real facts.

## Inputs

| Source | File/Location | Section/Scope | Why |
|---|---|---|---|
| Request | The person's message | Full | What they asked for |
| Channel | `writing/channels/[channel].md` | Full file | The shape, length and rules of the channel |
| Facts | `design-system/brand/facts.md` | Full file | The only claims we may make |

## Process

1. Name the reader (who, what they already know, what they worry about) and the one thing they should do after reading.
2. Pick the channel and read its guide.
3. List the facts the text will use, each copied word for word from `design-system/brand/facts.md`. Mark any fact the request needs but the file doesn't have as `[NEEDED: …]`.
4. Write the one ask (the call to action) and the first line's direction.
5. If the text names a client, check the client and every figure are in the facts file.

## Checkpoints

| After step | Agent presents | Person decides |
|---|---|---|
| 4 | The reader, the job, the facts list with any gaps, the one ask | Whether to go ahead, and how to fill each gap (or drop the point) |

## Audit

| Check | Pass condition |
|---|---|
| Reader | One named reader with a stated worry |
| Facts | Every fact quoted from the facts file; gaps marked |
| Ask | Exactly one call to action |

## Outputs

| Artifact | Location | Format |
|---|---|---|
| Brief | `output/[slug]-brief.md` | Reader, job, channel, facts (quoted), gaps, ask, first-line direction |
