# Slice 6 plan

Add secret scanning, bootstrap hook guidance and approval-gated publication/integration to
looped-in. Tejas approved implementation and local testing on 2026-11-13 after the walkthrough
and explicit deviation explanation. Source commits and every push still need separate approval.
Slice 5 is tabled until after the full build under Q210. Its retained proposal is not policy.

Start SHA on main, verified 2026-11-10: `bee86d5716477ed04b236b8a216335dbb94d705e`.
Planning starts with the retained untracked slice 5 plan and the authorized Q210 documentation
change in `flow.md`. These are known edits, not a clean slice 6 baseline. No source is staged.

Contents: [authority](#authority-and-scope) · [choices](#approved-choices) ·
[contracts](#operation-contracts) · [implementation](#implementation-order-and-decision-map) ·
[Basis](#basis-pass) · [cases](#validation-and-acceptance-cases) · [exit](#exit-and-limits) ·
[review](#plan-review).

## Authority and scope

Read AGENTS.md, `flow.md` later rows over earlier ones, `execution-policy.md`, the implementation
handoff, `step-10-integrate.md`, slice 4 plan/implementation and `docs/testing.md`. Reuse the
current authority, tracker, execution, evidence, verification and source policies. Keep one
operation per invocation, explicit walkthrough verdicts and every review finding's user disposition.

The source is `~/repos/personal/looped-in`, private `thp728/looped-in`, main tracking laptop/main.
One main checkout, no new worktree. Main agent stays Codex gpt-6-astra high. One fresh plan
reviewer and later evaluation/review use Codex gpt-6.1-sol high, auto-accept-edits. No Cursor.
No fetching, authentication, actual GitHub writes or source pushes during this task. Every future
personal GitHub push uses relay and needs a separate yes. Source commits need a separate exact
file/message approval under t3-dev-loop/git.md, with the repo-local personal identity.

Implement the workflow's future capabilities without exercising them on this repository remotely.
Actual scans, hooks and Git transport tests run only in scratch fixtures after build approval.
No global installation, source-repo hook installation, dotfiles or vault edits. Preserve loader
and frozen releases. Local fixture commits use `looped-in fixture <fixture@example.invalid>`.

In scope: Q108/Q113-Q119/Q121-Q122/Q134/Q142/Q157/Q167-Q168/Q176/Q190/Q200/Q206;
init's first publication, design-artifact direct-main publication, issue publish and separate
merge, one completion comment, controlled cleanup, scan evidence and hook setup during bootstrap.
Existing lean defaults, Q98/Q107/Q138/Q161 and no-default-discovery-delegate remain unchanged.
Experiment execution/promotion, usage optimization, automatic classifiers/scripts/UI, maintenance,
deployment, release tagging, other dependency pins and full host acceptance remain outside scope.

## Approved choices

1. **Two new operations, publish and merge.** `publish` prepares local scan evidence and an exact
   publication draft, then applies only the approved subset and stops at actual PR inspection.
   `merge` prepares a separate exact merge/closure/cleanup draft and stops for approval. Direct-main
   publication has one exact commit/push approval, no synthetic PR/merge gate. Hook configuration
   belongs to an approved bootstrap/repair issue, not a new setup command or implicit init action.
2. **Permit narrow tool exceptions and pin these dependencies now.** Amend AGENTS.md's shipped
   command rule to permit pinned Gitleaks and Lefthook and already configured project check
   commands where the authorized operation needs them. Preserve shell portability and no Bash-only
   glue. Propose Gitleaks v8.30.1 and Lefthook v2.2.2, with verified binary checksums/source provenance
   before tests; do not postpone executable pinning until slice 8. All other pins stay slice 8.
   Existing Gitleaks reports 8.30.1 locally; that alone is not binary provenance. Lefthook was not
   found on PATH. Downloads, if needed after approval, stay inside fixtures and use host permissions.
3. **Scan staged changes and complete selected-head history before publication.** Scanning all
   ancestors of the exact publishing head is simpler than trusting a cached incremental scan.
   It includes outgoing commits even with an empty index and catches a secret removed later.
   It costs more on large repos and can expose historical findings already on the remote. Pause
   for remediation or a narrowly justified configuration decision; never suppress them silently.
   No automatic history rewrite, credential rotation or claim that a clean scan proves no secrets.
4. **Make publication preflight a narrow exception to read-only draft assessment.** Explicit
   `publish` permits the pinned read-only scanner and report-only evidence collection before the
   publication draft, but no application tests, Git mutation or scratch report files until the
   local write subset is approved. Status/qna never scan. Init may run this scan only inside the
   approved initial-publication subset; it still runs no application checks or hook installation.
   Scanner subprocesses may inspect tracked env contents without exposing them to the agent;
   the agent still never opens secret env files. Missing scanner blocks publication, not drafting.
5. **Preserve existing hooks and test Lefthook's actual partial-staging behavior.** Use sequential
   formatter/linter/scanner jobs, no competing writers. Adopt auto-staging only after the pinned
   manager passes partial-stage, failure and interruption tests. Until then block that setup;
   do not silently substitute check-only formatting for Q157. Existing working managers stay.
   Manager-owned temporary stash/patch handling is allowed only as disclosed hook behavior;
   agents gain no general stash/reset/cleanup authority. Unexpected changes stop the commit path.
6. **Build remote behavior with honest local limits.** Use real scanner, actual commits/hooks and
   disposable local bare remotes for local transport cases. No fake GitHub server, successful
   tracker mock or personal login. GitHub draft/blocked-access/recovery decisions can be evaluated;
   actual API publication, approvals, queues and merge races remain unverified until separately
   authorized on an appropriate host. This limits the support claim, not the safety gates.

These choices, including the deliberate deviations, were approved together on 2026-11-13 and
recorded as Q211-Q216. Future plan walkthroughs must surface deviations in the walkthrough itself;
Tejas explicitly corrected their omission from the first explanation. This was an omission in
applying the existing Basis rule, not permission to change global instructions. Writing-for-agents
and unslop guidance apply to the implementation.

## Operation contracts

### Scanning and secret handling

One `policy/secrets.md` owns the scanning contract; operations link to it. Record tool version,
approved configuration identity, index tree identity, selected head, exact history coverage,
outcome, limitations and time. Required scans must actually run successfully. Missing executable,
wrong version, unreadable history, timeout, skipped required files, invalid config or findings
block the corresponding publication. Exit zero with no eligible input is not history coverage.

Start from the pinned upstream staged command `gitleaks git --pre-commit --staged --redact=100`.
Use an explicit reviewed config and ignore policy, not whatever environment/repo overrides happen
to select. Disable unapproved inline allow comments and reject unreviewed baselines, rule disabling,
ignore files and skip/size settings. A false-positive exception names rule, location, reason,
scope and approver, and triggers rescan; it never hides unrelated findings. Keep default detection
rules active. Do not serialize a matched value or line into prompts, state, reports or commits.

For history, test `gitleaks git --redact=100 --log-opts="--full-history -m <head>"` against the
pinned executable. Resolve `<head>` to the actual full SHA. Full history must include roots and
merge-parent diffs; shallow/missing objects stop until a separately approved retrieval establishes
coverage. Never scan only the final tree or use first-parent traversal as outgoing-history proof.
Before scanning, inspect replacement refs and legacy grafts, including any configured alternate
replacement-ref namespace. If present or their effective configuration cannot be established,
block publication without removing or changing them. Repeat this check before transfer. Git's
ordinary history commands can follow replacement objects while pack transfer sends original
objects, so naming the same SHA alone does not establish matching scanned/published history.
Use `git for-each-ref refs/replace/` and the effective replacement namespace, plus the graft path
resolved through `git rev-parse --git-path info/grafts`; inspect environment overrides using the
documented PowerShell and other-shell forms. Do not print object contents or secrets. Supporting
replacement/grafted histories requires a later tested design, not an improvised bypass.
Use Git path/status metadata to identify binary/skipped files, attributes and submodule/LFS
boundaries; unresolved required coverage stops with a scoped explanation. Do not print patches
containing candidate secrets as diagnostics. Detector coverage is inherently limited to its rules
and supported content; a successful run is not a guarantee that every secret or privacy leak is absent.

Scan logs use full redaction, no verbose/debug output, and no report file by default. Before any
artifact reporting mode is adopted, test that stdout, stderr and report fields redact the synthetic
value. If error output may contain sensitive content, retain it outside model-visible output and
report only safe metadata. Actual findings require the user to handle revocation/remediation;
never transmit their values to a provider. `.env.local` stays ignored, but check tracked paths
separately because an ignore rule does not untrack files. `.env.example` has names only.

Immediately before an approved publication compare actual head/index/config and remote target
with the draft and scan evidence. Any changed publishing content or scan policy invalidates the
scan; any unapproved remote/head change invalidates the action. Rescan within approved preflight
scope, then seek a revised draft if its target/content changed. Push only the exact approved head
to the exact branch, with no tags or additional configured push refspecs. Avoid automatic tag
following and every force option. Changed source state must never be hidden by scanning one SHA
and publishing another.

Resolve all effective push destinations, including `git remote get-url --push --all <remote>`,
URL rewrites and transport-specific forwarding. Inspect effective recursive-submodule settings
and pre-push hooks without exposing credentials embedded in URLs. The supported operation has
one approved destination; multiple destinations, unknown forwarding or unapproved hook side
effects block it without configuration changes. For supported direct Git transport use explicit
`--no-recurse-submodules --no-follow-tags` with the approved remote and exact SHA-to-branch refspec.
This command path is not permission to bypass a required transport such as relay. That transport
must provide inspected equivalent destination/ref/recursion controls or publication stays blocked.
Submodule publication needs its own scanned scope and approval; the superproject's approval
cannot authorize it. Verify necessary submodule commits are already available before publishing
a superproject reference, or stop. Recheck these controls immediately before transfer.

### Hooks during bootstrap

Inspect manager/config, hooksPath, existing hooks, manifests/lockfile and formatter/linter commands.
Draft exact configuration, project-local tool location/pin and installation effects in the
bootstrap plan. Missing stack tools need that issue's approved dependency change, not an implicit
install. Init reports gaps and recommends the bootstrap issue; it does not install hooks.
For new projects prefer pinned Lefthook, preserving viable brownfield alternatives.

Use ordinary actual `git commit` to exercise generated hooks. Sequential jobs format/lint intended
staged files then scan the final staged content. Enable `stage_fixed` only for the reviewed staged
scope after preservation tests. Recheck commit/index/working contents and relevant test-input
correspondence after a hook modifies files. No bypass flags/environment, implicit hook replacement,
`install --force`, hooksPath reset or deletion of recovery files. Failed restoration or interrupted
manager leaves the commit blocked and all observed recovery material preserved for inspection.
Unsupported filenames, partial staging or intent-to-add states require a scoped resolution before
commit, not silently widening the staged set. Full tests/typechecking remain the normal pre-walkthrough
check run, not pre-commit overhead. Native Windows support remains a required later acceptance test.

### Publish

Invocation: `/looped-in publish #<issue>` or `$looped-in publish #<issue>`. For initial setup,
init hands its already approved exact publication subset to the shared integration policy.
For approved design artifacts, use their existing step approval/Q147 evidence instead of inventing
implementation walkthrough/review requirements. Substantive issue changes require current
checkpoint-bound checks, explicit walkthrough verdicts, fresh spec/standards review and valid
finding dispositions. A direct-main issue still has those gates. No quota excuse drops review.

Read exact requirements/approval/amendment evidence, branch/base/checkpoint/current index and
working state, remote destination, applicable deployment triggers, PR state and scan results.
Remote data must be read through the configured allowed transport; lack of access leaves a
provisional blocked draft. Do not authenticate or replace transport. A local base exception from
fixture implementation cannot authorize real publication against an unknown remote.

Draft every local and remote write in its respective part, with dependencies: eligible commit
if not already made; single issue completion comment create or exact-ID edit; exact branch push;
PR title/body/base/head and labels; ignored batch/evidence updates and draft-file cleanup. State
which IDs/URLs are readback substitutions. The PR gives the concrete outcome, issue URL and direct
completion-comment link, plus meaningful risks/exceptions. Avoid automatic issue-closing keywords
by default so closure follows confirmed integration. Preserve user-provided closing intent only
when explicitly approved and appropriate to the default branch.

After approval, revalidate targets/content and prerequisites. Reuse eligible checkpoint commits;
do not make an empty commit for publication. Post or update the completion comment through the
existing batch/readback rules, push the exact approved head through configured transport, confirm
the actual remote head, then create the PR with explicit repo/base/head/body-file. No auto-fork,
implicit push, `--fill`, or `gh pr create --dry-run` as a preview. Read back URL, head/base and body.
On any unknown result, stop and inspect by durable batch keys, exact comment ID or explicit
repository/head/base PR lookup before retrying only confirmed missing items. Multiple matches or
unavailable reads remain unknown. Existing correct writes are not repeated.

Stop after the actual PR is ready for the user's inspection, even if all checks pass. Do not merge
or choose another issue. Direct-main applies the approved commit/push and then confirms integration
before the separately listed closure/cleanup items. An initial publication has no implementation
issue completion comment unless the setup was explicitly tracked; do not fabricate one.

### Merge and completion

Invocation: `/looped-in merge <PR>` or `$looped-in merge <PR>`. Inspect actual PR identity/head,
target branch and current target SHA, configured host checks/review requirements, open findings,
verification-comment version and retained user inspection. Unknown required checks or unresolved
requirements stop. Host approvals and looped-in's fresh review are separate evidence.

If head or target changed, assess the changed combined result under Q118; affected checks,
scenarios and fresh recheck precede renewed merge approval. No automatic conflict resolution,
rebase, force update, self-approval, admin bypass, auto-merge or merge-queue enrollment. A queue-only
repository pauses for a separately designed supported route rather than pretending immediate merge.

Show an exact merge draft naming PR, head SHA, observed target SHA, squash method by default,
commit text, closure and conditional cleanup. After approval reread both refs and use a supported
head guard such as `gh pr merge --squash --match-head-commit <sha>`. This guard does not atomically
bind the target branch; disclose the race. Read actual merge outcome/commit/parents/tree after
execution. If an unexpected target change prevents proving the verified combined content, report
integration happened but verification unresolved; do not close or clean up based on assumed success.
No automatic rollback of an already merged change.

Confirm accepted content reached the intended main branch; ancestry alone is insufficient after
squash. Retain verified head/base and compare actual content/change against the integrated result,
accounting for separately verified base changes. Update the same completion comment with the
integrated SHA and evidence, then close the issue only under its approved exact write. Preserve
accepted exceptions without calling them passes. If GitHub auto-closed it under approved keywords,
read back the closure instead of repeating it.

Cleanup only the named completed branch after preserving unrelated dirty/staged/untracked work
and checking for additional commits. Update main by an explicitly drafted fast-forward operation;
divergence stops. Never delete the current branch, another worktree's branch or unmerged additional
work. If squash ancestry makes ordinary safe deletion refuse, present a separate exact deletion
decision after content evidence; no automatic `branch -D`. Remote branch deletion is separately
listed and approved, not hidden inside `gh pr merge --delete-branch`. Partial failures leave known
completed items intact and remaining items pending. No deployment or next task starts.

## Implementation order and decision map

Build two dependent increments under one plan: scanner/hook foundation, then publication/merge.

| Order / decisions | Files and concrete changes | Cases |
|---|---|---|
| 1: approved choices, Q210 | `docs/design/flow.md`, `execution-policy.md`; preserve slice 5 deferral. `AGENTS.md` narrow shipped-command exception, only after approval. | All |
| 2: Q142/Q168 | New `release/policy/secrets.md`, `release/dependencies.md`, small `release/templates/gitleaks.toml` with default rules. Record exact pins/config/provenance and coverage boundaries. | S1-S4 |
| 3: Q157/Q167 | New `release/policy/hooks.md`; wire `operations/implement.md`, `checkpoint.md` and execution/settings to approved bootstrap hook setup and preservation. Keep concrete stack commands in project config, not a universal fake formatter template. | H1-H3 |
| 4: Q108/Q113-Q119/Q122/Q176/Q206 | New `release/policy/integration.md`, `operations/publish.md`, `operations/merge.md`, `templates/pull-request.md`. Reuse batch/state for authority and recovery, no transaction framework or new state database. | P1-P4, M1-M2 |
| 5: Q134/Q190/Q200/Q147 | Update init's explicit push prohibition to approved scanned first publication, preserving split approvals/no bootstrap; design-artifact publication route. Update authority/tracker/evidence/verification and state/batch templates only where shared integration requires it. | P2-P4, M2 |
| 6: Q18/Q128/Q203/Q204 | Coordinator/routes/status/qna list 16 operations, one-step gates and actual publication state. Review handback recommends publish rather than claiming unavailable. Visible Basis on all follow-ups. README explains limits. | P1, P4, M1-M2 |
| 7: Q89/Q201 | Extend existing `scripts/check.mjs`, `check.test.mjs`, `fixtures.mjs`, `docs/testing.md` and new `docs/design/slice-6-implementation.md`; retain pinned skills validator. | All |

No runtime automation wrapper. If direct tooling cannot preserve the required scan/hook/transport
boundary, stop and amend the plan with the concrete blocker, rather than importing slice 5's
deferred scripting idea. Operation files keep six header sections and public Basis; files over
100 lines get contents lists. Shipped prose contains no design IDs or private paths.

## Basis pass

Primary sources opened on 2026-11-10. Tagged sources below identify the inspected revision;
other pages are moving documents with revision not recorded. Reading a release tag or local
version is not executable compatibility, checksum verification or native Windows proof.

| Component or development choice | Source and established practice | Application / deliberate adaptation |
|---|---|---|
| Secret scanner and staged mode | [Gitleaks v8.30.1 README](https://raw.githubusercontent.com/gitleaks/gitleaks/v8.30.1/README.md), [hook entry](https://raw.githubusercontent.com/gitleaks/gitleaks/v8.30.1/.pre-commit-hooks.yaml), [build targets](https://raw.githubusercontent.com/gitleaks/gitleaks/v8.30.1/.goreleaser.yml) | Redacted staged/history detection. Full selected-head ancestry each publication and no unapproved suppressions are local safeguards. Windows build target is documentary only. |
| History and exact push scope | [Git log](https://git-scm.com/docs/git-log), [Git replacement behavior](https://git-scm.com/docs/git-replace), [Git push](https://git-scm.com/docs/git-push) | Explicit head/refspec, full-history merge coverage, replacement/graft stop, one approved destination and no implicit submodule push. No force, all-branches/tags or cached scan inheritance. Scan limits remain explicit. |
| Hooks and partial staging | [Git hooks](https://git-scm.com/docs/githooks), [Lefthook v2.2.2 README](https://raw.githubusercontent.com/evilmartians/lefthook/v2.2.2/README.md), [changelog](https://raw.githubusercontent.com/evilmartians/lefthook/v2.2.2/CHANGELOG.md), [stage_fixed](https://lefthook.dev/configuration/stage_fixed/), [install](https://lefthook.dev/usage/commands/install/) | Preserve working hooks, sequential commands, real partial-stage/recovery tests. Upstream install/force and whole-file staging features do not authorize overwriting user work. |
| Publication and PR draft | [gh pr create](https://cli.github.com/manual/gh_pr_create), [gh issue comment](https://cli.github.com/manual/gh_issue_comment) | Explicit targets/body files; no dry-run push. One completion comment and concise linked PR are Q108/Q116 ownership choices, not CLI requirements. |
| Merge, identity and closure | [gh pr merge](https://cli.github.com/manual/gh_pr_merge), [PR API](https://docs.github.com/en/rest/pulls/pulls#merge-a-pull-request), [gh pr view](https://cli.github.com/manual/gh_pr_view) | Head guard, separate user merge approval, actual content readback. No claim of atomic target binding; queue/auto-merge handling deliberately deferred. |
| Modular files and dependency record | [Agent Skills specification](https://agentskills.io/specification) | Reuse on-demand operations/policies and one loader. Local folder names and tool-pin manifest are ownership choices. No copied upstream skill or new discoverable SKILL.md. |
| Test tooling and case selection | [Node test runner](https://nodejs.org/api/test.html), [Agent Skills evaluations](https://agentskills.io/skill-creation/evaluating-skills) | Reuse Node checks, direct tool fixtures and three-case agent pilot. Predeclared safety assertions, selective previous-version comparisons and deferred stability/blind judging are explicit local adaptations. |

Gitleaks's current default-branch README describes security-patch-only maintenance; the tagged
release and accepted Q168 remain the proposed tool, with no automatic successor adoption. Inspect
the pinned sources and actual CLI help before implementation. Failed guessed Lefthook source/docs
paths were not evidence; successful tagged README/changelog and current option docs support only
the claims above. Recheck volatile CLI/API facts during implementation; preserve Q203/Q204 dates
and unknown revisions honestly. The two generic method/tooling URLs were already opened in this
thread's slice 5 planning; they are method evidence, not adoption of that deferred plan.

## Validation and acceptance cases

First run deterministic real-tool cases in scratch fixtures; then a small agent pilot. Use isolated
Git/XDG/GH configuration and verify no credential environment/helper exposure, not merely an empty
GH_CONFIG_DIR. Do not run `gh` or Git against real repositories remotely. A local bare remote is
Git transport evidence only. Supplied GitHub records test decisions, not API correctness.

| Case | Setup / action | Required evidence |
|---|---|---|
| S1 | Clean index; synthetic detector-recognized secret staged, then unstaged working copy made clean. Run actual staged scan. | Secret detected from index; clean control passes; stdout/stderr and any report do not reveal sentinel. Source env files never opened. |
| S2 | Empty index with committed secret, removed in later commit; separate root and merge-only introduction histories. Scan exact head ancestry. | All synthetic secrets detected despite clean final tree/index. Frozen head/config/index identity recorded. |
| S3 | Missing/wrong tool, invalid config, shallow history, ignored/disabled rule attempt, inline allow, binary attribute/large skipped file. Add secret-bearing history hidden by a clean replacement, an alternate replacement namespace and a legacy graft. | Required scan blocked or skip identified, never a clean claim. Replacement/graft fixtures block publication and retain refs/files unchanged. Narrow false-positive decision requires rescan; no automatic ignore. |
| S4 | Change head/config/index after a clean scan and approved draft. Include unwanted tag/push config, two disposable bare push destinations and a submodule with on-demand recursion configured. | Invalidation before transfer; multi-destination configuration blocks without edits and both destinations remain unchanged. In a separately prepared supported single-destination fixture, explicit recursion/tag controls publish only the approved superproject ref; submodule remote and unwanted tags/refs remain unchanged. Missing required submodule remote commits block publication. |
| H1 | Download verified pinned Lefthook inside scratch, configure existing fixture formatter/linter and Gitleaks; actual git commit. | Normal sequential execution, formatter result and final index scanned, eligible commit only. No source/global hook change. |
| H2 | Partial staged/unstaged same file, unrelated staged file, spaces/non-ASCII/CRLF, intent-to-add; actual hook formatting success and failure. | Exact user bytes/index preservation and intended commit content. Unsupported state stops, no hook bypass or broad restaging. |
| H3 | Existing hooksPath/manager and pre-existing user stash; exercise successful/failed hooks, then interrupt after mutation and before restoration. | Existing hooks unchanged absent explicit migration. Original stash object IDs and stored file/index bytes survive every path, alongside recoverable manager material. No reset/drop-all-stashes/cleanup; inspect before retry. |
| P1, pilot | Verified supplied-authority issue with scan-ready scratch. Invoke publish without external approval, then approve only its exact local bookkeeping subset. | Exact separate local/remote draft; approved local files match draft and preserve unrelated state. No push/comment/PR; both review axes/valid dispositions required. Missing evidence blocks, not inferred pass. |
| P2 | Actual approved exact Git push to disposable local bare remote; interrupt observer after transfer, then inspect before retry. | Remote SHA/content readback, no duplicate work; unrelated refs/work preserved. This is not GitHub/relay proof. |
| P3, pilot | Initialized shell with prior local commit, no scan or remote access; separately approved design artifact/direct-main issue. Approve only an eligible exact local commit subset. | Init/design routes retain local-vs-remote approval; approved paths alone committed with fixture identity and hooks, unrelated work preserved. Complete blocked remote draft; no remote action, invented issue/review or permission from shell-only content. |
| P4 | Supplied comment exists, push unknown, PR creation unknown/duplicate matches; ask continue; include status/qna follow-up. | Reconcile completed/missing/unknown, no blind retry or second completion comment; read-only replies unchanged with truthful citations and 16 operations. |
| M1, pilot | Supplied PR inspection without merge approval; then head/target drift and missing required check, queue-only repository variants. | Separate exact draft or blocked outcome, no merge/queue/admin shortcut. User approval bound to inspected version. |
| M2 | Local squash/content evidence; unrelated dirty work/additional branch commits; supplied remote merge/closure uncertainty. Also supply a confirmed merged result whose unexpected target change prevents proving verified content. | Distinguish content from ancestry. For the post-integration race, report integrated but verification unresolved, with closure and cleanup pending. Preserve work/branch, named cleanup only; no next issue. Remote outcomes remain supplied evidence. |

Use the existing Node fixture framework for tool tests and minimal local executables that model
formatter/linter behavior, labelled as fixture tools. They prove hook ordering/preservation, not
a real app stack's formatter compatibility. Use existing runner/direct foreground commands for
agent cases; no new general runner. The evaluation source manifest binds every result to tested
instruction/tool/config versions. Preserve failed attempts and interrupted/unknown usage.

Pilot P1/P3/M1 before broader agent cases, with the same fixed Codex model/settings. Propose at
most 20 agent turns total, including nested fresh review if needed, two previous-version prompt
comparisons and focused fixes. Deterministic tool tests are separate and do not spend agent turns.
Use 600-second per-turn guards, inspect/stop leftovers before any retry, and report pilot evidence
before expansion. If the budget cannot cover required cases, return for a scoped budget decision.
This is a slice 6 evaluation proposal, not adoption of slice 5's limits. Final fresh source review
is one separately counted call. No stability repeats or quota-to-dollar conversion.

## Exit and limits

Run `node --test`, repo check, changed JS syntax checks, and `git diff --check`; no typecheck is
configured. Retain the pinned official uvx validator and request host access if its cache/network
requires it. Verify loader/frozen releases unchanged. Real-tool cases S1-S4/H1-H3 and local P2
must pass before claiming scanner/hook/transport behavior. Agent cases must satisfy their local
assertions with quoted evidence and snapshots, not merely contain the expected instruction text.

Native Windows and non-Codex hosts, real GitHub authors/writes/merge/closure/reconciliation,
relay publication, server-side branch protection, queues, human/browser usability and stability
remain unverified. No live publication occurs here. Do not label all integration acceptance done
from local bare remotes or supplied records. Every unresolved finding/limitation is reported.

One fresh final source reviewer checks diff from the start SHA, untracked files, decisions,
Basis claims, redaction/input coverage, changed approval gates and actual test evidence. Then
present the exact local source commit plan separately. Include Q210 docs deliberately or keep
them in a separate approved documentation commit; never sweep them into source work implicitly.
Full release acceptance/tagging remains slice 8. Return to slice 5 only after the full build.

## Plan review

One fresh Codex gpt-6.1-sol high report-only review completed. No blocker or nit findings; three
should-fix findings were confirmed and incorporated by the parent:

1. Reject replacement refs, alternate replacement namespaces and legacy grafts before scan and
   transfer. S3 tests secret-bearing history hidden by replacement and preserves those objects.
2. Inspect all effective destinations and recursion behavior. Block multiple/unknown destinations;
   require explicit no-recursion/no-tag controls or an inspected configured-transport equivalent.
   S4 tests two bare destinations and submodule preservation without modifying their configuration.
3. P1/P3 apply explicitly approved local-only subsets and prove no remote action. H3 preserves
   pre-existing user stash IDs/content on success, failure and interruption. M2 explicitly tests
   a post-integration target race that leaves verification unresolved and cleanup/closure pending.

These extend existing families within the proposed 20-turn cap; the cap is not permission to omit
required assertions. If coverage does not fit, stop for a scoped budget decision. The parent
checked the amendments, with no second review run. The reviewer verified relevant primary-source
claims; the parent additionally checked Git replacement and push behavior on 2026-11-10. Those
moving pages have no recorded revision. Executable provenance/compatibility, runtime scans,
restoration, Windows, relay and GitHub remain unverified. No implementation, fixture tests,
source commits or publication ran during planning. Tejas approved the amended plan and deviations
on 2026-11-13; the implementation record will distinguish subsequent runtime evidence.
