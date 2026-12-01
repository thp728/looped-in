# Walkthrough

Present one checkpoint-bound scenario and wait for the user verdict.

## Invocation

- `/looped-in walkthrough #<issue>`
- Codex: `$looped-in walkthrough #<issue>`

## Inputs

One named issue, known checkpoint and applicable local checks, or an explicit recorded exception.
Current criteria/plan and consistent ignored state are required.

## Reads

Read [verification](../policy/verification.md), [execution](../policy/execution.md),
[evidence](../policy/evidence.md), criteria/plan, current inputs, checks and full scenario history.
Read [sources](../policy/sources.md) before citing method provenance.

## Writes

Required ignored state after every explicit verdict, with verified recovery copies before
replacement. A failed result alone authorizes no fix; selected bounded fixes use implementation
mechanics, checks and a new checkpoint. No GitHub scenario progress comments.

## Stops at

Exactly one scenario awaits its user verdict. Failure/blockage, ambiguous verdict or damaged
state stops advancement. When all scenarios are resolved recommend fresh review and stop.

## Output

Criterion, checkpoint, setup/removal, steps and expected observable result for one scenario;
then exact recorded verdict, historical/current coverage, limitations and next decision.

## Method

Follow [scenario gates](../policy/verification.md#freshness-and-scenario-gates). Non-UI work uses
command/API/data evidence. Preserve prior results at original SHAs after selected fixes; explain
affected reruns and broaden when uncertain. Save state using
[recovery](../policy/execution.md#interruption-and-state-replacement) before advancing.

## Basis

Packaged research checked 2026-11-09; revisions not recorded. Follow
[sources](../policy/sources.md) for visible citations and freshness. These sources give provenance,
not runtime proof.

[WAI Easy Checks](https://www.w3.org/WAI/test-evaluate/preliminary/) supports explicit observed
checks and warns they do not establish comprehensive conformance. Workflow adaptations: user
verdict per criterion-linked scenario, non-UI evidence and checkpoint-bound durable progress.

[Agent Skills evaluations](https://agentskills.io/skill-creation/evaluating-skills) supports retained
behavior evidence. Local state/recovery and operation layout are workflow choices, not a database
protocol or a claim of atomic updates.

Every source cited above was last checked on 2026-11-30; see the
[release check](../policy/sources.md#release-check).
