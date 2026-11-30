# Secret scanning

Publication requires successful scans of staged content and all history reachable from the exact
publishing head. A clean scan is limited evidence, not a guarantee that no secret or privacy leak
exists. Read [authority](authority.md), [dependencies](../dependencies.md) and
[sources](sources.md) first. Missing tools or coverage block publication, not a provisional draft.

Contents: [permission](#permission-and-privacy) · [inputs](#establish-inputs) ·
[scan](#run-and-record) · [destination](#match-the-transfer) · [Basis](#basis)

## Permission and privacy

Explicit `publish` permits local read-only scanner preflight before its draft. Init scans only
inside its approved first-publication subset. Status/qna never scan. No install, application
test, report-file write or Git mutation follows from this preflight permission.

Secret values stay in ignored local env files; examples contain names only. An ignore rule does
not untrack a file. Identify tracked env paths without opening them. Scanner subprocesses may
inspect their bytes locally; the agent never opens secret env files or receives matched values.
Use full redaction, no verbose/debug logging and no report file. If the host cannot keep potentially
sensitive error output out of model-visible logs, stop instead of running through that interface.
Report safe metadata only: rule, path, location and outcome, never a matched line or value.

Findings stop publication for user remediation or a justified false-positive decision. A proposed
exception names rule, location, reason, scope and approver; show exact configuration and rescan
after approval. Never disable unrelated rules, rotate credentials, rewrite history or send values
to a provider as a diagnostic. Retain failure/unknown status until actually resolved.

## Establish inputs

1. Resolve the full publishing SHA, current branch, index entries and staged path/blob identities,
   working-tree status, approved config and ignore-file bytes, scanner version/provenance and
   intended destination. Use read-only Git with `--no-optional-locks`. Do not run `write-tree`
   during preapproval assessment; the exact `git ls-files --stage` manifest can identify the index.
   Reject unmerged index entries. Unstaged work is preserved and does not become scan coverage.
2. Require complete history: inspect `git rev-parse --is-shallow-repository`, object availability
   and partial-clone boundaries. Missing history needs separately approved retrieval. Prevent
   implicit object downloads during read-only preflight; if completeness cannot be established
   without fetching, stop. An empty index is not evidence about committed history.
3. Reject replacement refs and legacy grafts before scan and again before transfer. Inspect
   `git for-each-ref refs/replace/`, the namespace in `GIT_REPLACE_REF_BASE` when set, and the file
   resolved by `git rev-parse --git-path info/grafts`. Inspect `GIT_GRAFT_FILE` when set as well.
   Read variables with `$env:NAME` in PowerShell or `printenv NAME` elsewhere. Unknown effective
   overrides or any active replacement/graft stop publication; preserve them unchanged. Ordinary
   history reads can follow replacements while push sends original objects.
4. Inspect path/mode/size and diff-attribute metadata across the selected history and index, not
   just the current tree. Before any diff or scanner, inspect effective Git config for external
   diff commands and text converters, including `diff.external`, `diff.<driver>.command` and
   `diff.<driver>.textconv`, and the `GIT_EXTERNAL_DIFF` environment variable. Configured drivers
   or unknown effective configuration block preflight unchanged. Gitleaks's staged mode can run
   text converters even with external diff disabled; they can execute code and hide input.
   Use `--no-ext-diff --no-textconv` for metadata diff/log reads. Account for binary files,
   archives, attributes hiding text, size skips,
   LFS objects and submodules. The Git patch scanner does not prove those contents were scanned.
   Unresolved required coverage stops publication with the specific boundary; do not dump patches
   or blobs to diagnose it. Do not silently reduce the approved scanning scope.
5. Use the explicit reviewed config and ignore file, normally the shipped
   [default config](../templates/gitleaks.toml) and [empty ignore policy](../templates/gitleaks.ignore).
   Inspect every included config and override. Keep upstream rules active. No unapproved baseline,
   rule selection/disabling, inline allow comment, ignore entry or size limit may suppress input.
   Environment-selected configuration cannot replace the explicit config. Unknown configuration
   means unknown coverage. Verify installed help before relying on these flags.

## Run and record

Resolve placeholders to exact paths and a full SHA. These commands create no report files:

```text
gitleaks git --pre-commit --staged --redact=100 --ignore-gitleaks-allow --config "<approved-config>" --gitleaks-ignore-path "<approved-ignore-file>" --max-target-megabytes=0 --exit-code=1 --log-level=warn --no-banner --no-color --timeout=120
gitleaks git --redact=100 --ignore-gitleaks-allow --config "<approved-config>" --gitleaks-ignore-path "<approved-ignore-file>" --max-target-megabytes=0 --exit-code=1 --log-level=warn --no-banner --no-color --timeout=120 --log-opts="--no-ext-diff --no-textconv --full-history --root --diff-merges=separate <full-head-sha>"
```

Run in the actual project root. Explicit root and separate merge-parent options override Git
configuration that could hide those patches. Full traversal includes both; never use
first-parent or the final tree alone. Timeout, nonzero exit, missing tool, malformed config,
skipped required files or unreadable objects block. Exit zero without eligible input is not a
history pass. Keep the inherent detector/encoding/archive limits explicit; broader coverage needs
a scoped tested approach, not an improvised claim. After a hook changes the index, scan its final
staged contents again. A scanner failure never authorizes a commit-hook bypass.

Record date, exact commands, tool identity, config/ignore identity, full head, index manifest,
history range/coverage, actual exits, findings and limitations. Before local bookkeeping approval,
keep evidence in the reply only; after approval retain it in the existing ignored state/batch.
No matched values in either. Before adopting report output, separately test its redaction fields.

## Match the transfer

Immediately before publication compare head, index, config and history controls with the scan
evidence. Drift invalidates it. Rescan within authorized preflight scope, and get a revised draft
when the publishing content or target changed. Never scan one SHA and push a moving branch name.

Inspect all effective push URLs using `git remote get-url --push --all <remote>`, URL rewrites,
configured push refspecs/mirror behavior, recursion settings and pre-push hooks. Keep credentials
embedded in URLs out of tool output. One approved destination is supported. Multiple or unknown
destinations, mirror mode, hidden forwarding or unapproved hook side effects block without config
changes. Inspect required transport-specific forwarding too; Git flags alone cannot constrain it.

For an approved direct Git transport, the command is:

```text
git push --no-recurse-submodules --no-follow-tags <approved-remote> <full-head-sha>:refs/heads/<approved-branch>
```

No force, tags or additional refs. This does not authorize bypassing a required transport. That
transport needs inspected equivalent controls or publication stays blocked. Verify referenced
submodule commits are already available at their intended remotes; implicit submodule publication
is excluded and needs its own scanned scope and approval. Recheck destination/recursion controls
immediately before transfer and confirm the remote branch SHA afterward. Remote read uncertainty
stays unknown; follow [integration recovery](integration.md#recover-uncertain-writes).

## Basis

Packaged sources checked 2026-11-13. [Gitleaks README](https://github.com/gitleaks/gitleaks/blob/v8.30.1/README.md)
and [staged hook](https://github.com/gitleaks/gitleaks/blob/v8.30.1/.pre-commit-hooks.yaml), tag
v8.30.1, support staged/history scans and redaction. Adaptations: omit verbose output, enforce
explicit config, full ancestry every publication and human-approved exceptions.
[Pinned Git subprocess source](https://github.com/gitleaks/gitleaks/blob/v8.30.1/sources/git.go)
shows staged mode does not disable text conversion; rejecting configured drivers protects the
read-only preflight and scan input.
[Git replacement behavior](https://git-scm.com/docs/git-replace) and
[push](https://git-scm.com/docs/git-push), revisions not recorded, support graph and destination
checks. Blocking replacement/grafted histories and requiring one destination are local safeguards.

[Git log](https://git-scm.com/docs/git-log), checked 2026-11-14, revision not recorded,
documents explicit root and separate merge-parent diffs. These options prevent repository
defaults from weakening the prescribed history coverage.

Every source cited above was last checked on 2026-11-30; see the
[release check](sources.md#release-check).
