# Planning issue body

Use only the sections the operation needs. Remove these instructions and placeholders from the draft.
Discovery begins with `Route:`. Spec inserts `Spec revision: rN` before it. Experiments have no spec.
Preserve existing discovery, keys and unrelated content on edits.

```markdown
Spec revision: r1
Route: planned feature

## Discovery

- Purpose and intended user:
- Problem or question:
- Outcome and constraints:
- Alternatives and sources:
- Chosen direction, evidence and assumptions:
- Uncertainty:
- Decision and next action:

## Outcome

Link the discovery section rather than repeat it.

## Behavior

## Acceptance criteria

- AC-1:
- AC-2:

## Excluded

## Constraints

## Risks and blockers

| Assumption / affected scope | Evidence, source, revision, checked date | Resolution | Status |
|---|---|---|---|

## Open decisions

| Decision | Owner | Blocks |
|---|---|---|

<!-- looped-in: <batch-id>/<n> -->
```

For an experiment use `Route: experiment` and `Experiment revision: r1`, then `## Experiment`:
question, success evidence, effort/cost/time limits, workflow exceptions, how to run, stopping point
and next action. Later execution adds what was tried, results and known limits; discovery runs none.
For local-only experiments the question already lives in project `purpose`.
