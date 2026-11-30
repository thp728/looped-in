# Merge

Merge an inspected PR only after a separate exact approval, then verify content before completion.

## Invocation

- `/looped-in merge <PR-number-or-URL>`
- Codex: `$looped-in merge <PR-number-or-URL>`

## Inputs

One actual PR, retained user inspection, current verification and valid finding dispositions.
Publication approval does not authorize merge. Changed head/base requires reassessment.

## Reads

Read [integration](../policy/integration.md), [tracker](../policy/tracker.md),
[evidence](../policy/evidence.md), [verification](../policy/verification.md) and
[sources](../policy/sources.md). Read actual PR/head/base, host requirements/checks/reviews,
completion comment and local work/branches/worktrees. Missing remote evidence stays unknown.

## Writes

Only exact approved merge, bookkeeping, completion-comment update, issue closure and conditional
cleanup items. Preserve unrelated work. Each push/remote deletion retains its applicable approval.

## Stops at

Missing inspection, stale verification, unresolved findings, queue-only requirements or unknown
remote state; otherwise exact merge draft. After approval, stop on uncertain result or unverified
integrated content. Successful completion starts no next issue or deployment.

## Output

Approved target and actual integration identities, content evidence, completed/pending writes,
preserved work, unchecked areas and one next action. If integration happened but cannot be verified,
say "integrated, verification unresolved"; keep closure and cleanup pending.

## Method

Follow [merge draft and application](../policy/integration.md#merge-draft-and-application), then
[content confirmation](../policy/integration.md#confirm-content-and-complete). Squash is the
default. The head guard does not atomically guard the target; disclose and check that race.
Recover unknown writes before retrying. No force, admin bypass, automatic merge/queue enrollment
or implicit branch deletion.

## Basis

| Practice | Source | Application / deliberate adaptation |
|---|---|---|
| Guard merge head | [gh pr merge](https://cli.github.com/manual/gh_pr_merge) | Separate user confirmation, explicit PR/repo/head, queue support deferred; target race remains. |
| Inspect recorded result | [gh pr view](https://cli.github.com/manual/gh_pr_view) | Check actual integrated content as well as merged state; preserve unknown outcomes. |
| Transfer and cleanup | [Git push](https://git-scm.com/docs/git-push) | Conditional exact cleanup with separate remote authority, no force. |

Packaged checks: 2026-11-13; revisions not recorded. Follow
[sources](../policy/sources.md) on every reply. One comment, closure after verification and this
operation split are workflow adaptations, not host guarantees. See
[shared Basis](../policy/integration.md#basis).

Every source cited above was last checked on 2026-11-30; see the
[release check](../policy/sources.md#release-check).
