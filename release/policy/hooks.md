# Commit hooks

Set up hooks only inside an approved bootstrap or repair issue. Products and personal tools need
staged formatting, linting and secret scanning; experiments may choose otherwise. Init reports
gaps but installs nothing. Read [authority](authority.md), [dependencies](../dependencies.md) and
[secrets](secrets.md) before setup. Existing viable hook managers stay in place.

## Inspect and draft

Inspect the effective hooksPath, existing hook files/manager/config, manifests, lockfiles and
actual formatter/linter commands. Treat executable hooks as side effects to inspect, not harmless
configuration. Draft exact project-local tool pins, config changes, install command and generated
hook paths. Missing stack tools need approved dependency work. No force install, implicit hook
replacement or hooksPath reset. No universal formatter template can establish a project's stack.

For a new Lefthook setup use the pinned version and ordinary `lefthook install` only after approval.
Configure sequential formatter, linter, then scanner jobs, with explicit order. Use `piped: true`
and `parallel: false` so a failure stops subsequent jobs. Format and lint intended staged files;
the scanner checks the entire final index under [secrets](secrets.md). Tests/full typechecking
stay in the normal pre-walkthrough check run. Keep shell commands portable and paths quoted.

## Prove preservation before enabling auto-staging

Enable `stage_fixed` only for the reviewed staged scope after actual commits establish:

- Fully and partially staged files commit only intended content, with formatting applied.
- Unstaged edits, unrelated staged content and untracked files remain intact. Snapshot actual
  index blobs and working bytes; a successful command alone does not prove preservation.
- Filenames with spaces/non-ASCII, CRLF and intent-to-add either preserve content or stop safely
  before a commit. Unsupported cases require a scoped resolution, not widening the staged set.
- Formatter/linter/scanner failure and interruption leave the commit blocked and recovery material
  available. Pre-existing user stash identities and bytes survive successful and failed hooks.
- Native Windows behavior is actually tested before claiming support there.

The manager may temporarily hide unstaged edits with its own stash/patch mechanism. Disclose
that behavior and its recovery artifacts in the bootstrap plan. This grants the agent no general
stash/reset authority. If preservation cannot be established, block that setup and propose a
scoped plan amendment; do not silently replace required formatting with check-only formatting.

## Commit and recover

Exercise hooks through ordinary `git commit`, not just a standalone manager invocation. Inspect
the actual committed content, remaining index/working/untracked bytes and recovery material.
Re-establish [input correspondence](execution.md#input-correspondence) and affected checks after
hook changes. Scan success before formatting does not cover the resulting index.

On failure or interruption inspect actual HEAD first and report whether a commit happened. Preserve
hook edits, pre-existing stashes and temporary recovery files. Do not rerun until the observed
state and intended recovery are understood; unknown recovery blocks advancement. Never bypass
hooks through flags/environment, drop stashes, delete recovery files or silently undo changes.
An approved hook configuration change is separate from a bypass.

## Basis

Packaged sources checked 2026-11-13: [Git hooks](https://git-scm.com/docs/githooks), revision not
recorded; [Lefthook](https://github.com/evilmartians/lefthook/tree/v2.2.2), tag v2.2.2;
[stage_fixed](https://lefthook.dev/configuration/stage_fixed/) and
[piped](https://lefthook.dev/configuration/piped/), revisions not recorded. They support hook
execution, staging and failure ordering. Workflow adaptations: preserve existing managers,
require preservation evidence before auto-staging, separate installation approval and no bypass.
Documented options are not proof of restoration on the invoking host.
