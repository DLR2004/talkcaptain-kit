# Stage 04: Tests

Write the tests the agent must pass, and the checklist before it takes a real call.

## Inputs

| Source | File/Location | Section/Scope | Why |
|---|---|---|---|
| Flows | `../02-flows/output/` | Full | What to test |
| Instructions | `../03-instructions/output/` | Full | What the agent was told |
| Test plan | `documentation/templates/agent-test-plan.md` | Full file | How to write scenarios |
| Go-live | `documentation/templates/go-live-checklist.md` | Full file | What must be true before launch |

## Process

1. Write a scenario for each flow and each branch: who calls, what they say, what the agent must do, and the pass rule.
2. Add hard cases: names spelled out, interruptions, a different language, a request for a price, a request for a person.
3. Fill the go-live checklist for this agent.
4. Mark which scenarios a person must hear on a real test call before go-live.

## Checkpoints

| After step | Agent presents | Person decides |
|---|---|---|
| 3 | The test plan and checklist | Whether the agent is ready to test |

## Audit

| Check | Pass condition |
|---|---|
| Coverage | Every flow and branch has a scenario |
| Pass rules | Each scenario has a clear pass rule |
| Go-live | Checklist complete |

## Outputs

| Artifact | Location | Format |
|---|---|---|
| Tests | `output/[slug]-tests.md` | Scenarios table, then the go-live checklist |
