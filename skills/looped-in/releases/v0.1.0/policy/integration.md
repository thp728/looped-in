# Publication and integration

Publish only exact approved writes; merge only after separate confirmation of the actual PR.
Read [authority](authority.md), [tracker](tracker.md), [evidence](evidence.md),
[verification](verification.md) and [secrets](secrets.md) before drafting. One operation ends at
its own stop. No next issue, deployment or release follows from successful integration.

Contents: [readiness](#publication-readiness) · [draft](#publication-draft) ·
[apply](#apply-publication) · [merge](#merge-draft-and-application) ·
[completion](#confirm-content-and-complete) · [recovery](#recover-uncertain-writes) · [Basis](#basis)

## Publication readiness

1. Identify the route, actual repository/branch, full head and frozen pre-change base. Read the
   current issue/spec/design/plan and original execution/amendment authority. Implementation issues
   require checkpoint-bound checks, explicit user scenario verdicts, one fresh spec/standards
   review, every finding's selected valid disposition and affected rechecks. Accepted gaps retain
   their failed/unverified observations. A supplied fixture exception is not real tracker approval.
2. Init's first publication uses its exact approved shell scope and local/GitHub split; design
   artifacts use the producing step's approval and exact files. Neither invents an implementation
   issue, walkthrough or review. A direct-main implementation issue still needs all issue gates.
   Confirm its configured category, exact changes, verification and deployment consequences.
3. Compare actual code, index, working/untracked inputs and retained evidence. Use
   [input correspondence](execution.md#input-correspondence). Dirty unrelated work is preserved;
   it cannot be swept into an eligible commit or treated as verified committed content. Later
   content changes require a new checkpoint and affected verification. No review is skipped for
   exhausted allowance.
4. Read effective transport, all destinations, remote head/base and existing PRs through the
   allowed host/transport. Resolve deployment triggers and applicable repository rules. Missing
   access leaves a provisional blocked draft, never permission to authenticate or change transport.
   A local-base exception permits only its recorded local scope, not remote publication.
5. Run the permitted [scan preflight](secrets.md) and establish complete coverage. Existing valid
   scans may be presented as prior evidence, but publication requires fresh execution and matching
   inputs. For init, draft scanning as a dependency inside the approved publication subset.

## Publication draft

Show one concrete draft with local and remote parts, dependencies and separately selectable items.
Use [batch bookkeeping](tracker.md#draft-and-batch), including exact initial record, draft bodies,
readback substitutions and cleanup. A user may approve independent local bookkeeping or an
eligible commit while all remote work remains unapproved/blocked. No file writes before that
local approval. Keep secrets out of every draft, including remote URLs and error text.

Include only applicable writes:

- Exact eligible commit paths/hunks, message, identity and hooks, if no checkpoint exists. Reuse
  an existing eligible checkpoint; no empty commit. A commit-producing subset needs its own final
  content/readback/scan before a dependent push. Mark its unknown SHA as a readback substitution;
  changed content returns for verification and renewed agreement, never a blind placeholder fill.
- One completion comment with outcome, checkpoint, actual local commands/results, manual verdicts,
  fresh review result, valid resolutions, accepted exceptions and deferred optional findings.
  Use [verification](verification.md#local-completion), with a direct issue URL. Include
  `Verified checkpoint: <full-sha>` for a new comment; preserve existing comment content/keys on
  an edit, adding `Re-verified at <full-sha>` when the verified version changes.
- Exact approved destination, branch and head-to-branch refspec, with scan result/limits and
  deployment effects. A direct-main draft explicitly approves both commit and push, or clearly
  only its local subset. Required per-push host/user gates still apply.
- PR title, full body, repository, base/head and any labels using
  [pull-request template](../templates/pull-request.md). Name the completion-comment URL as a
  confirmed readback substitution. Show meaningful risks/accepted gaps in the PR itself.
- Ignored state/batch/draft-file writes and their cleanup. Completion closure or branch cleanup
  are conditional explicit items, not hidden in publication or merge commands.

Find an existing completion comment by retained numeric ID or all paginated candidate comments
and exact issue/checkpoint/content evidence. Duplicates or ambiguous historical comments stop;
never choose the latest or use edit-last. Create only when absence is established. Edits name
the exact numeric comment ID, old version and full preserved old/new content. Reuse the same
comment after re-verification and integration. No per-scenario remote progress comments.

Avoid automatic issue-closing keywords by default so closure follows verified integration.
Preserve explicitly approved user closing intent when applicable to the actual default branch;
disclose automatic closure and reconcile it afterward. Never add closing language silently.

## Apply publication

Apply only the approved subset, in dependency order, rereading each target before writing.
Preserve intervening edits and renew drafts on drift. Use the existing ignored state recovery
rules before replacement. Invalid/missing upstream authority or scan evidence stops dependent work.

1. Finish approved eligible local work under [local commits](authority.md#local-commits), read
   actual content/HEAD/index, and establish the final scan and verification identities. If a hook
   changed relevant input, affected verification precedes further publication.
2. Create or edit the single approved completion comment using the tracker body-file and exact-ID
   procedures; read back author, text, ID/version and direct URL. Uncertain write stops the batch.
   An initial/design-artifact publication without an implementation issue skips this comment.
3. Recheck the approved head, remote head/base, config and every
   [transfer control](secrets.md#match-the-transfer). Push only through the allowed transport.
   Inspect the actual remote branch afterward; command success alone is insufficient. A branch
   that changed since the draft needs reconciliation, not a force push.
4. For the PR route, inspect existing PRs for this exact repository/head/base first. Use explicit
   `gh pr create --repo <owner>/<name> --base <base> --head <head> --title "<title>" --body-file "<path>"`
   only after the branch's push is confirmed. No implicit push/fork, `--fill` or
   `gh pr create --dry-run` preview, which can push. Check installed help and current host support.
   Read back URL, head/base SHA, exact title/body and labels; record any divergence and stop.
5. Stop with the actual PR ready for user inspection. All green checks do not authorize merge.
   Direct-main has no synthetic PR gate: confirm accepted content arrived, then apply only
   separately listed/approved completion items below. A remote write never starts another issue.

## Merge draft and application

An explicit merge invocation prepares a draft; it is not confirmation of an unseen PR/result.
Read actual PR identity/head, target branch/SHA, current required checks and host reviews, merge
rules/queue requirement, retained user PR inspection and the completion-comment version. The
host's approvals and looped-in's fresh issue review are different evidence. Unknown requirements,
unresolved findings or incomplete inspection stop dependent work.

Changed head or base requires impact analysis of the combined result, affected checks/scenarios
and fresh recheck before renewed merge confirmation. Do not automatically resolve conflicts,
rebase, change scope or infer authority from an old approval. Queue-only repositories stop for a
separately supported route; neither auto-merge, queue enrollment nor admin bypass is supported.

Draft repository/PR, full head SHA, observed target SHA, method, exact merge commit text and
conditional comment update, issue closure, local main update and cleanup. Default to squash for
one coherent issue, with PR title and issue number as subject. Respect an approved project method.
Show the residual target race: the head guard does not atomically bind the target branch.

After explicit approval reread both refs and rules. Drift stops for reassessment. For supported
GitHub squash use explicit target and head guard:

```text
gh pr merge <number> --repo <owner>/<name> --squash --match-head-commit <full-head-sha> --subject "<approved-subject>" --body-file "<approved-body-path>"
```

No `--admin`, `--auto` or `--delete-branch`. Check current CLI/API behavior before relying on it.
Record actual outcome and read the merged commit, parents/tree, PR state and branch afterward.
An exit code is not proof of integration. Do not retry an unknown merge before reconciliation.

## Confirm content and complete

Confirm accepted content reached the intended default branch. Squash creates a different SHA;
ancestry alone is insufficient. Retain the verified head/base and inspect the actual integrated
change/tree, accounting for separately verified base changes. Required local object retrieval is
an explicitly approved write through the configured transport, not a hidden fetch in assessment.

If an unexpected target change after approval prevents proving the verified combined content,
report **integrated, verification unresolved**. Preserve that state, hold closure/cleanup and
propose affected verification. No automatic rollback or claim the pre-merge checks cover it.

After confirmed integration, update the same completion comment with integrated SHA/evidence
under its exact approved draft. Preserve actual failures, exceptions and historical checkpoint.
Close the issue only under its approved exact write, linking that comment. If GitHub already
closed it through approved closing keywords, read back instead of repeating the action.

Cleanup is separately listed and conditional. Preserve staged/unstaged/untracked work and inspect
all worktrees and extra branch commits first. Return to/update the configured main only through
the approved fast-forward action; divergence or unsafe switching stops. Never delete the current
branch, another worktree's branch or additional unmerged work. Ordinary branch deletion refusing
after squash requires a separate exact deletion decision with content evidence; no automatic
`branch -D`. Remote branch deletion is its own approved remote write. A partial failure retains
completed items and pending remainder. Stop after reporting; deployment is separate.

## Recover uncertain writes

Read the approved batch as evidence, then inspect actual remote state before retrying. Ask for
continue on confirmed missing work after an interrupted session under [tracker recovery](tracker.md#recovery).
Do not repeat already successful comments, pushes, PR creation, merges, closure or cleanup.

- Comment: exact ID, all candidate pages and durable item key plus exact content/author/version.
- Push: exact approved destination/branch and remote SHA; distinguish absent, matching, advanced
  and divergent states. An advanced branch is not permission to rewind or repush.
- PR: explicit repository/head/base lookup across open and closed PRs, full pagination and exact
  approved content/key. Multiple matches remain ambiguous. Tracker issue recovery excludes PRs,
  so it is not sufficient for PR creation recovery.
- Merge/closure: actual PR state, merge commit and intended branch content, then exact issue state.
- Cleanup: actual branch/worktree/local-content state, preserving anything still needed.

When access is unavailable, name the target, expected SHA/content and exactly what the user must
inspect. Keep outcome unknown and remaining actions pending. Never authenticate, switch transport,
force a write or treat supplied fixture records as live remote proof.

## Basis

Packaged sources checked 2026-11-13; revisions not recorded:

| Practice | Public source | Application and adaptation |
|---|---|---|
| Explicit PR targets/body files | [gh pr create](https://cli.github.com/manual/gh_pr_create) | Push only after approval, then create with explicit targets. Local drafts replace dry-run preview because it can push. |
| Head-guarded merge | [gh pr merge](https://cli.github.com/manual/gh_pr_merge) | Separate human confirmation, no queues/admin bypass, disclose unguarded target race and verify actual content. |
| Safe transport scope | [Git push](https://git-scm.com/docs/git-push) | One approved destination/ref, no implicit tags/submodule pushes. |
| Completion evidence | [gh issue comment](https://cli.github.com/manual/gh_issue_comment) | One maintained comment is workflow ownership policy, not a CLI requirement. Use exact-ID edits from tracker policy. |

The operation split, file layout, closure order and user gates are deliberate workflow choices.
Public documentation establishes provenance, not remote runtime or concurrency proof.

Every source cited above was last checked on 2026-11-30; see the
[release check](sources.md#release-check).
