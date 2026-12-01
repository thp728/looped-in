# Checkpoint

Save eligible local issue work without granting coding or publication authority.

## Invocation

- `/looped-in checkpoint #<issue>`
- Codex: `$looped-in checkpoint #<issue>`

## Inputs

One named issue with retained implementation/checkpoint authority, known ownership and base.
Standalone invocation without it stops for an exact files/message/identity draft.

## Reads

Read [authority](../policy/authority.md#local-commits), [execution](../policy/execution.md),
[evidence](../policy/evidence.md), current plan/authorization, full index, working/untracked inputs,
[hook preservation](../policy/hooks.md), and current HEAD. Compare with any interrupted attempt before retrying.
Read [sources](../policy/sources.md) before citing method provenance.

## Writes

Only eligible local checkpoint and required ignored state. Issue-branch authority does not
extend to direct-main; its exact local draft needs approval. No push, closure or PR.

## Stops at

Ambiguous hunks/authority, hook failure or unknown correspondence. Failed checks may be saved as
WIP, still failed. Stop before walkthrough if verification cannot attest committed inputs.

## Output

Actual SHA and frozen base, exact committed/remaining changes, preserved unrelated index/work,
hook and check results with scope/limits, state path and next action.

## Method

Use [checkpoint mechanics](../policy/execution.md#checkpoint), then establish
[input correspondence](../policy/execution.md#input-correspondence). Read back actual content,
not just commit success. No empty retry commits. Parking saves required state; a parked-label
draft and voluntary narrative handoff remain separate. No branch switch/delete/rebase/merge.

## Basis

Packaged research checked 2026-11-09; revisions not recorded. Follow
[sources](../policy/sources.md) for visible citations and freshness. These sources give provenance,
not runtime proof.

[Git commit](https://git-scm.com/docs/git-commit), [diff](https://git-scm.com/docs/git-diff) and
[hooks](https://git-scm.com/docs/githooks) support index/content inspection and hook behavior.
Workflow choices: focused local authority, no bypass, full relevant-input correspondence and
frozen-base evidence. Git identity does not attest runtime results.

[Agent Skills evaluations](https://agentskills.io/skill-creation/evaluating-skills) supports retained
behavior evidence. Local state/recovery and operation layout are workflow choices, not a database
protocol or a claim of atomic updates.

Every source cited above was last checked on 2026-11-30; see the
[release check](../policy/sources.md#release-check).
