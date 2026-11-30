# Publish

Prepare scanned, verified changes for exact publication approval; stop at actual PR inspection.

## Invocation

- `/looped-in publish #<issue>` or `/looped-in publish approved design artifacts`
- Codex: `$looped-in publish #<issue>` or `$looped-in publish approved design artifacts`

## Inputs

One issue and its current verification/approval evidence, or exact approved design artifacts.
Initial shell publication stays with init's approved split. Explicit invocation permits scan
preflight, not Git mutation, report files or remote writes. An eligible direct-main route must
be configured and confirmed in its exact commit/push draft.

## Reads

Read [integration](../policy/integration.md), [secrets](../policy/secrets.md),
[tracker](../policy/tracker.md), [evidence](../policy/evidence.md),
[verification](../policy/verification.md) and [sources](../policy/sources.md). Inspect current
scope, verdicts, every finding disposition, checkpoint/inputs, hooks, destination and remote state.

## Writes

Before approval: read-only scan preflight and reply only. After approval: only the selected local
and remote draft items, including eligible commit, ignored bookkeeping, single completion comment,
exact push and explicit PR creation. An independent local subset grants no remote authority.

## Stops at

Missing scope, verification, scanner coverage or access; otherwise the exact draft. After applying
approval, stop with the actual PR for user inspection. Direct-main confirms integration and only
explicitly approved completion items. No automatic merge, deployment or next task.

## Output

Exact draft or confirmed results, preserved work, actual scan/checkpoint/remote identities,
completion-comment and PR links when real, unknown/pending items, limits and one next action.

## Method

Follow [publication readiness](../policy/integration.md#publication-readiness), draft and apply
only the approved subset. Missing access permits a complete provisional draft, not a guessed
remote result. Retain the single completion comment through re-verification. Recover uncertain
writes before retrying; inspect actual target state instead of trusting command completion.

## Basis

| Practice | Source | Application / deliberate adaptation |
|---|---|---|
| Scan staged and committed inputs | [Gitleaks staged hook](https://github.com/gitleaks/gitleaks/blob/v8.30.1/.pre-commit-hooks.yaml), v8.30.1 | Full redaction without verbose output; full selected-head ancestry is our additional safeguard. |
| Explicit transfer | [Git push](https://git-scm.com/docs/git-push) | Exact head/destination, no implicit tags or submodule writes, separate human permission. |
| PR drafting | [gh pr create](https://cli.github.com/manual/gh_pr_create) | Exact body file after confirmed push; no dry-run that could push. |

Packaged checks: 2026-11-13; Git/CLI page revisions not recorded. Follow
[sources](../policy/sources.md) on every reply, including approval follow-ups. One comment,
operation boundaries and file layout are local workflow choices; see
[shared Basis](../policy/integration.md#basis). No live check or runtime proof follows from citation.

Every source cited above was last checked on 2026-11-30; see the
[release check](../policy/sources.md#release-check).
