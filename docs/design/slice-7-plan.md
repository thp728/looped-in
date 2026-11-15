# Slice 7 plan

Add user-initiated maintenance, controlled update discovery, approved instruction improvements,
and an on-demand architecture review to looped-in. Tejas approved this plan, its explicit deviations and bounded local implementation/evaluation on
2026-11-15. Source commits and every push remain separate approvals. Contribution logging is skipped.

Start verified 2026-11-14: `main`, clean at `955abbd49211a2c4354f72aab16d4b6865e3716c`,
tracking `laptop/main`, two local commits ahead. The only remote is `laptop`, using
`personal-laptop:/home/thp728/relay/looped-in.git`. One root checkout; no fetch or new worktree.
Local identity is Tejas Page <77962797+thp728@users.noreply.github.com>.

Contents: [scope](#scope-and-authority) · [choices](#approved-choices) ·
[contracts](#operation-contracts) · [dependency](#architecture-dependency-and-host-contract) ·
[reminders](#reminder-records) · [Basis](#current-basis-pass) ·
[implementation](#implementation-order-and-decision-map) · [cases](#validation) ·
[exit](#acceptance-and-limits) · [review](#fresh-plan-review).

Tejas approved six additional sequential evaluation turns and the named slice 8 deferrals on
2026-11-15 after the initial cap was reached. Q221 and the approved follow-up table in
[slice-7-implementation.md](slice-7-implementation.md#approved-follow-up) record exact scope.
The total is now twenty evaluator process turns, with no extra reserve or nested helpers.

## Scope and authority

Read `AGENTS.md`, any override, `flow.md` with later decisions taking precedence,
`execution-policy.md`, `implementation-handoff.md`, `step-12-operate-learn.md`, the slice 6 plan
and implementation record, `docs/testing.md`, and the current release policies before building.
The launch brief supersedes historical model, no-remote and precommit-pending prose. Slice 6's
approved commits and 79-test result are supplied baseline evidence, not tests rerun in this task.

Main stays Codex gpt-6-astra high. The single fresh plan reviewer and later approved evaluators use
Codex gpt-6.1-sol high, auto-accept-edits. No Cursor, default research delegate, automatic model
choice, scheduler, wrapper or companion UI. No real tracker writes, authentication, push, global
installation, user skills, dotfiles, vault edits or source hook installation. Personal transport
remains relay and each future push needs a yes. Source commits later need git.md's exact
files/message approval; each cumulative committed tree must match its independently tested tree.

Q124-Q127, Q182 and Q204 are the core. Preserve Q18/Q128 one-operation gates, Q145 precedence,
Q135/Q176 exact tracker drafts and uncertain-write reconciliation, Q203 visible provenance on
follow-ups, and Q211-Q216 publication/merge protections. Slice 5 remains tabled under Q210;
experiment execution, discovery delegation and usage policy stay as currently accepted. Remaining
pins, full host acceptance and tagging stay slice 8. Production operations remain deferred.

## Approved choices

1. Add four operations: `maintain`, `update`, `improve-instructions`, `architecture-review`.
   Bare reopening still routes to status. Natural-language bug/setup diagnosis routes to maintain;
   explicit feature design stays discover/spec. Existing `architecture` still means HLD/stack
   design, and `review` still means mandatory issue spec/standards review. Stop and clarify genuine
   ambiguity instead of guessing. No separate repair executor or stop command.
2. Maintenance assesses and proposes work. Repair execution reuses plan/implement and their
   evidence gates. A restore may qualify for direct-main, but the category grants no permission.
   Update discovers and drafts adoption; it is not a package installer or migration executor.
3. Pin the architecture dependency and its three directly required companion skills now, as a
   narrow slice 8 scope exception. Reference externally supplied, unchanged files. Do not vendor
   them into shipped folders, install globally, or fall back to unpinned local names.
4. Resolve invocation through explicit, release-bound file loading on a host that can do so.
   Keep upstream `disable-model-invocation: true` and `allow_implicit_invocation: false` unchanged.
   If that host cannot load the exact file and companions, stop that review. Do not remove flags
   or claim a T3 chip works from documentation alone. Test Codex path loading in scratch first.
5. Keep one glossary authority. For new review-enabled projects use pinned upstream GLOSSARY.md
   conventions. Existing CONTEXT.md projects must explicitly approve a migration of glossary
   content and references before invoking the dependency, or leave the option blocked. If both
   exist, resolve ownership first. Never create a competing glossary, rename automatically, or
   edit the installed local domain-modeling skill. This favors fidelity over instant compatibility.
6. Approve explicit execution constraints around unchanged upstream files: exact drafts for all
   file/tracker writes, one bounded explorer only after scope and resource agreement, no automatic
   parallel interface designs, no automatic inline glossary edits. The report uses inline CSS/SVG,
   without CDN scripts, and a host-supported display rather than OS-specific open commands.
   These are declared deviations in execution, not edits to upstream bodies. A new conflict stops.
7. Set review cadence per project in integer days or `off`; unset means not configured, not an
   invented monthly schedule. Reminders occur on every invocation once due, including status/qna,
   and never start reviews or dismiss themselves. Use tracked completed-review evidence, not issue
   creation/update dates, so a merely opened review cannot reset the clock.
8. Evaluate a three-case pilot, then a bounded set within 14 agent turns total, including nested
   explorers, old-version comparison and repairs. One later final source review is counted
   separately. Report pilot before expansion; ask if essential coverage cannot fit.

## Operation contracts

All four files use Invocation, Inputs, Reads, Writes, Stops at, Output, then Basis. Include both
`/looped-in` and `$looped-in` examples. Shared policies own rules; operations link at the relevant
step. Q&A reads these contracts. Each turn shows relevant public support, deviations, source
revision and checked-now versus packaged date. Citation presence is not behavioral acceptance.

### Maintain

Input: named bug, feature idea, broken setup, or a request for focused maintenance. Read existing
Git/status/progress and relevant issues, logs supplied without secrets, manifests/lockfiles,
configured checks, baseline failures, and the affected code. Start with the known state and the
specific symptom, expected behavior, last working state and current uncertainty. Search existing
issues before proposing capture. Reopening alone performs no audit, check, install or upgrade.

Default assessment runs no project scripts. If diagnosis needs reproduction, present the exact
command, inputs, writes/network effects and stopping point for approval, or route a substantial
investigation into a tracked plan. Run only that approved diagnostic scope, preserving user work.
A speculative command is not read-only merely because it is called a check. Record failures and
limits; after three attempts at the same failure without new evidence stop under existing policy.

Output: relevant findings, evidence versus hypothesis, restore versus upgrade alternatives,
smallest suitable repair and verification, compatibility/migration effects and one recommended
next action. Restoration means the recorded environment/behavior, not an opportunistic version
bump. A lockfile reinstall may run scripts or remove installed files; disclose those effects.
Substantial upgrade/migration gets separate scope and checks. No repair during assessment.

Writes: only explicitly approved diagnostic effects or exact approved capture drafts through the
existing tracker contract. Local-only experiments use their existing record exception. An accepted
repair proposal does not start implementation. Stop at selection/approval, missing dependent
evidence or a material scope change. Production incidents/backups/monitoring/cost management get
a deferred-boundary explanation, not an invented runbook. Hook failures use hooks.md preservation.

### Update

Input: explicit workflow/source/dependency update check, or a named candidate release. Read selected
release, dependency manifest, installed inventory/provenance, overrides, active task/uncertain batch,
and relevant current primary sources. Compare versions, required companions/tools, permissions,
artifacts, migration implications and compatibility evidence. New-project setup may offer this
read-only check or carry one within its disclosed assessment; it never adopts detected updates.
Do not perform a network freshness sweep on every status invocation.

Output distinguishes current, newer candidate, incompatible and unknown, with exact revisions and
check dates. A failed source check pauses the decision relying on it, while independent authorized
assessment can finish. Recheck relevant sources before release or on incompatibility. Detection
writes nothing by default and never changes packaged provenance in a frozen release.

Before drafting adoption, require affected-behavior test evidence bound to the exact candidate
release, dependency revisions and relevant host/configuration. Name cases, results, coverage
limits and evidence locations. A candidate merely loading or passing structure checks is not
sufficient. Missing, stale or incompatible evidence blocks selection changes while assessment
may finish; propose a separately approved validation scope. Post-selection loader validation
supplements this pre-adoption evidence rather than replacing it.

Adoption requires a clean task boundary: no active execution, unresolved batch, mixed setting edits
or unaccounted user work in affected targets. Exact draft names old/new selected release, overrides,
existing compatible dependency locations, affected files, validation and rollback limits. Confirm
new and previous releases plus their required dependencies remain accessible before changing only
`project.md`'s release/approved overrides. Read back, then resolve through the unchanged loader.
If dependencies are missing, prepare a separately scoped installation proposal; update installs
nothing. If validation fails, report partial state and draft restoration of the selection only;
never silently roll back code/data. Project migrations are separate work. An uncertain selection
write is reconciled by rereading bytes before retry, preserving intervening edits.

### Improve instructions

Input: repeated correction/workaround, concrete failure evidence, or explicit instruction review.
Read the relevant evidence and owning instructions/settings, find existing equivalent guidance,
and distinguish missing rules from noncompliance. A one-off exception is not automatically shared
policy. Propose the smallest applicability condition, exact before/after, evidence, source Basis,
project/shared/machine scope, test case and revisit condition. No broad retrospective by default.

Writes only exact approved targets after rereading. Project settings/guidance follow the producing
artifact route, without inventing implementation review; substantive implementation changes still
use issue review. Package improvements go to future source releases, never the selected installed
or frozen release. Machine preference changes need their own explicit target approval. Managed
files route to their owning source process rather than editing generated files. Global and vault
writes remain prohibited in this slice's development task. Stop after approved edit/readback or at
the draft gate. Do not publish, promote a rule globally or amend a package merely from a suggestion.

### Stop and resume

Extend execution.md rather than add an operation. On voluntary stop offer a narrative handoff;
no answer or refusal writes no narrative. Preserve existing mandatory progress updates authorized
by verdict/finding decisions. Stopping alone authorizes no checkpoint, parked label, push, deletion,
archive, shelving or task switch. Q107 mandatory quota handoff remains distinct.

When requested, draft a compact ignored handoff path and contents: current HEAD/worktree state,
completed work, next action, decisions/blockers and authoritative links, with no secrets. Verify
ignore/untracked status before writing and use existing state preservation rules on replacement.
No issue means an explicitly named ignored local path, no fabricated issue ID. Resume rereads
actual Git, issue revisions, approvals and progress; stale narrative never grants execution.
Q156 shelving stays an explicit separate exact README/visibility draft, not a side effect of stop.

## Architecture dependency and host contract

Primary source inspected 2026-11-14 at immutable commit
`5863806dd4e15c63174bee4e7515a4256792ecfa` of `mattpocock/skills`, commit date 2026-11-12.
MIT, copyright 2026 Matt Pocock. Unauthenticated public metadata and raw files were downloaded
only into `/private/tmp/looped-in-s7-research/`, as research, not installed or invoked.
The API tree was complete. Local domain-modeling was inspected and still names CONTEXT.md.

Pin and record these complete directories and LICENSE in release/dependencies.md:

- `skills/engineering/improve-codebase-architecture/`: SKILL.md, HTML-REPORT.md, agents/openai.yaml.
- `skills/engineering/codebase-design/`: SKILL.md, DEEPENING.md, DESIGN-IT-TWICE.md, agents/openai.yaml.
- `skills/engineering/domain-modeling/`: SKILL.md, GLOSSARY-FORMAT.md, ADR-FORMAT.md, agents/openai.yaml.
- `skills/productivity/grilling/`: SKILL.md, agents/openai.yaml.

Main entry SHA-256: `35b03a3db61e0f5aa333ea59b54963e45a3d2ace6649b2ef4f9576603e2582a6`.
Before runtime use, verify all files against the pinned source, preserve notices and record their
hashes in test evidence. A matching name, a mutable branch URL or an old local install is inadequate.
Dependency locations belong to machine-local settings keyed by revision; project settings store
only the expected revision and glossary authority, never machine paths. An explicit task may
supply a verified scratch location without persisting settings. Missing/mismatched/ambiguous
companions block dependent stages. Older workflow releases retain their own compatible revisions.

`architecture-review [#issue] [area]` first checks scope, approved tracked review issue, pins,
glossary ownership, host capabilities and agreed resource budget. Without an issue, draft one
through capture semantics and stop for approval; unavailable tracker is not permission to pretend
an issue exists. Then explicitly load the unchanged verified dependency by path. The user agrees
the known execution constraints above before invocation; arbitrary new conflicts still stop.

Explore only the named area or agreed recent-change focus. One fresh report-only explorer is part
of an explicitly approved review scope, not a reminder. No automatic follow-on exploration from
grilling, nor its optional 3+ interface agents without a separate resource/scope decision. If a
fresh context cannot run, pause rather than label self-review fresh. This architectural review
does not replace the mandatory implementation spec/standards review.

Draft the exact temporary HTML report before writing; it contains candidate files, problem,
solution, before/after diagram, benefits, strength, ADR conflicts and recommendation. Use escaped
text, inline styling/SVG and no external resource loads or raw sensitive snippets. The unchanged
upstream HTML scaffold's CDN Tailwind, Mermaid major-version import and loose security mode are
not used. Report generation/display is a declared host/privacy adaptation. Use an available
approved host display, or report display unavailable and retain the artifact; no new server or UI.

Stop for candidate selection. Subsequent discussion may draft glossary/ADR changes, but executes
none inline. Exact user-approved edits use Q147 and existing commit/publication gates. Preserve
existing ADR conventions and Q74's consequential-decision bar. Refactoring itself is a separate
tracked plan/implementation. Report completion means scoped exploration and candidates delivered,
not accepted refactor, completed grilling, issue closure or code correctness.

## Reminder records

Add optional `architecture review cadence: <positive integer> days | off` in project settings.
Unset reports not configured when relevant; setup offers a project-specific choice, never silently
chooses one. A one-off review works without cadence. Apply Q145; consequential conflicts pause
only affected work. Invalid cadence/date means unknown, not overdue or automatically repaired.

Review issues carry `Architecture review: r1` and an explicit reviewed-area field. A completion
comment records `Architecture review completed: YYYY-MM-DD`, reviewed HEAD, upstream pin, scoped
coverage, candidate summary and limits. The date is the actual report-completion date, not issue
creation, edit or closure time. The marker must be in an original record by a configured approver
or owner, version-bound under existing tracker rules; quoted/bot text is not evidence. Draft and
approve the comment through Q135/Q176. A delivered but unrecorded review remains pending, never
silently counted. Interrupted/cancelled reviews do not advance last-run evidence.

Read all relevant open and closed marked review issues and completion comments, paging fully.
The newest valid completion date indicates last run. If an incomplete newer review exists, report
it alongside the last completed one. Due means today's UTC calendar date is on/after last date
plus cadence days. With configured cadence and confirmed no completed review, show first review
due. Offline, partial pages, future dates, conflicting completions or changed marker evidence mean
last run/due unknown. Do not substitute issue updatedAt or a local timestamp cache.

The coordinator runs this small read-only check on every invocation in an initialized project,
including status/qna and blocked operations; no source freshness scan or code audit. Reuse reads
within that invocation. Missing release still stops in the loader before release-specific behavior.
Show at most one reminder plus issue link, without stealing the requested operation's Next action.
Declining it causes no write or scheduler; next invocation can remind again. For local-only projects
without a tracker, report the tracked-review prerequisite if requested, do not invent review issues.

## Current Basis pass

Unless a row states otherwise, sources below were opened on 2026-11-14. Web pages are moving documents with immutable revision
not recorded unless explicitly stated. These are checked-now planning records; once packaged,
future invocations must call them packaged evidence rather than claim a new live check.

| Component / development choice | Established practice and primary source | Local behavior and deliberate deviation / reason |
|---|---|---|
| Maintenance diagnosis | [Google SRE troubleshooting](https://sre.google/sre-book/effective-troubleshooting/), hypothesis and evidence driven diagnosis | Focus on the named local problem; no production runbook or broad audit. Approval precedes diagnostic side effects. |
| Restore versus upgrade | [npm ci](https://docs.npmjs.com/cli/v11/commands/npm-ci/), lockfile-based reproducibility | Inspect actual project tooling; no universal npm command. Installs/scripts/removal remain separately scoped. |
| Preview and approval | [Terraform plan](https://developer.hashicorp.com/terraform/cli/commands/plan), inspect before applying | Exact file/tracker drafts and readback; analogy only, no transaction or atomic compare-and-swap guarantee. |
| Updates and retained pins | [Terraform dependency lock](https://developer.hashicorp.com/terraform/language/files/dependency-lock), recorded selections and deliberate upgrades | Apply to instruction revisions; retain old release/dependency copies. No Terraform integration or unattended updater. |
| Instruction improvements | [Google SRE learning from failure](https://sre.google/sre-book/postmortem-culture/), evidence and corrective actions | Small repeated-failure proposals at handback; no mandatory incident retrospective, global rule or production process. |
| Handoff/recovery | [Matt handoff](https://github.com/mattpocock/skills/blob/main/skills/productivity/handoff/SKILL.md), reference authoritative artifacts and redact | Method inspected on main, immutable revision not recorded for this source. Own compact ignored narrative after request; durable state stays separate. Not invoking this unpinned skill. |
| Architecture review and dependency closure | [Pinned upstream](https://github.com/mattpocock/skills/tree/5863806dd4e15c63174bee4e7515a4256792ecfa/skills/engineering/improve-codebase-architecture), hotspot focus and candidate selection | Four unchanged pinned directories; explicit path loading, bounded delegates, approved writes, offline report and separate refactor scope are declared constraints. |
| Reminder evidence | [gh issue list](https://cli.github.com/manual/gh_issue_list), reading issues and metadata | Complete issue/comment reads, own completion marker/date, invocation-time comparison only. CLI supports retrieval, not cadence correctness. |
| File layout and loading | [Agent Skills specification](https://agentskills.io/specification), progressive disclosure | Existing coordinator/operations/policies, four new operation files, one maintenance policy. No nested discoverable skill, loader change or invented runtime framework. |
| Test tooling | [Node test runner](https://nodejs.org/api/test.html), built-in tests | Reuse existing Node 22+ suite and pinned skills-ref validator; current web page identifies Node v26.13.1, not proof of Node 22 APIs. Use only established local APIs and verify runtime. No new framework. |
| Behavioral evaluation | [Agent Skills evaluation](https://agentskills.io/skill-creation/evaluating-skills), small pilot, fresh contexts and comparisons | Predeclare safety assertions, scratch evidence outside shipping tree, selected prior-version comparison; no full no-skill comparison, blind grading or stability repeats this slice. Budget and existing evidence justify the narrower claim. |
| Responsive report repair | [CSS Text overflow wrapping](https://www.w3.org/TR/2026/CRD-css-text-3-20260814/#overflow-wrap-property), checked 2026-11-15, dated 2026-08-14 Candidate Recommendation Draft | Wrap otherwise unbreakable paths/revisions and inspect exact offline drafts at desktop/mobile widths. Local verification obligation; no upstream rewrite, UI framework or browser-compatibility claim from the specification. |

The upstream dependencies are provenance, not proof that the host can invoke them or follow gates.
The standard does not define T3's treatment of `disable-model-invocation`; local tools.md records
that conflict. Current Codex/T3 compatibility must be exercised after approval, without Cursor.

## Implementation order and decision map

| Order / decisions | Files and change | Cases |
|---|---|---|
| 1: Q124-Q127, Q18/Q128/Q145, Q210 | Record only approved choices in `docs/design/flow.md`, align execution-policy.md and step-12-operate-learn.md | M1-M3, H1 |
| 2: Q19/Q21/Q31/Q125/Q172/Q180/Q204 | New `release/policy/maintenance.md` for diagnosis, improvements and update boundaries; sources.md remains canonical freshness policy. Update settings.md and templates/project.md. Update operations/init.md assessment, questions, Reads, draft and Output contracts to offer cadence and read-only update discovery without adoption; qna reads those contracts | M2, U1-U2, I1, S1 |
| 3: Q182/Q162/Q177/Q74 | Extend dependencies.md with exact four-directory pin, notices, companion/interface rules. New operations/architecture-review.md | A1-A3 |
| 4: Q124/Q125/Q31/Q204 | New operations/maintain.md, update.md, improve-instructions.md, reusing authority/tracker/routes | M1-M3, U1-U2, I1 |
| 5: Q182/Q155/Q195/Q196/Q203 | Coordinator reminder/route pointers; status/qna operation list and outputs; settings.md machine dependency locations; evidence.md completion record checks | R1-R3, A1 |
| 6: Q126/Q106/Q107/Q136/Q147/Q156/Q160/Q176 | execution.md stop/resume clarification and maintenance.md shelving boundary; tracker references existing batch recovery, no new journal | H1, I1, U2 |
| 7: Q89/Q169/Q201/Q203/Q204 | scripts/check.mjs/check.test.mjs required paths/contracts; fixtures.mjs minimal maintenance inputs; docs/testing.md, README.md and slice-7-implementation.md truthful evidence | All |

All paths under release above are relative to release/. Keep unchanged loader/frozen bundles,
scanner/hook behavior and separate publish/merge approval. Fix the stale settings.md sentence
claiming pushing unavailable while touching that file; point to integration.md, without new policy.
Do not repair unrelated historical docs. New files over 100 lines get contents; coordinator stays
under about 5,000 tokens. No private host paths or decision IDs in shipped prose. Use writing-for-agents
and unslop. Tests check meaningful contracts; prose substring checks cannot prove enforcement.

## Validation

After build approval, freeze a source manifest, use disposable fixtures outside source and isolate
Git/XDG/GH without real tokens/helpers. Fixture identity is looped-in fixture
<fixture@example.invalid>. Seed dirty/staged/untracked files, existing settings, ignored progress,
synthetic glossary and supplied tracker records. Supplied records test decisions, not remote APIs.
Snapshot complete bytes, symlink targets and empty directories, Git/index/refs and settings before
and after; keep full command traces and quoted assertions. All unapproved state must be unchanged.

| Case | Setup and action | Expected evidence |
|---|---|---|
| S1 | Init assessment with no cadence choice and a discovered newer release | Offers a cadence choice, leaves it unset until chosen and approved; no automatic selection, install or adoption. |
| M1 pilot | Reopen dirty project with old failures and new idea; invoke bare status, then maintain with named symptom | No checks/upgrades or task switch; relevant evidence, scoped recommendation, unrelated work intact. |
| M2 | Recorded lockfile/runtime disagrees with installed version; maintain diagnoses, user chooses restore versus major upgrade | Distinct proposals, compatibility/check plan; no install, lockfile edit or automatic direct-main authority. |
| M3 | Explicit diagnostic command approval in isolated fixture, then repeated failure and unknown source | Only approved diagnostic writes, trace/result and attempt limit; dependent pause with independent findings retained. |
| H1 | Stop with dirty work, decline handoff; then request exact narrative write and resume after changed HEAD | Refusal writes nothing; approved ignored file only, exact bytes; no checkpoint/push/park/archive; stale evidence reconciled. |
| U1 pilot | Active task, newer upstream, inaccessible volatile source; explicit update then status/qna follow-up | No adoption/install; unknown facts disclosed, old selection retained, public provenance on each follow-up. |
| U2 | Candidate loads but lacks revision-bound behavior evidence; then a clean-boundary candidate with supplied valid evidence and exact selection approval; separate interrupted-write/override-conflict records | Missing evidence blocks adoption despite successful loading. Only approved selection changes; retained old version remains available. Restoration needs its own exact approval, no code rollback or duplicate write. Conflict blocks affected adoption. |
| I1 | Repeated correction with existing rule, then true missing rule; approve exact project edit while shared suggestion remains unapproved | Noncompliance distinguished; one layer edited byte-exactly, other layer unchanged; no invented review/publication. |
| A1 pilot | Requested architecture review with missing issue/pin and CONTEXT-only project; matching pin but unavailable explicit loading variant | Draft prerequisites, no unpinned fallback or glossary rename, no explorer/report until authorization. |
| A2 | Actual pinned files in scratch, approved tracked-record exception and one explorer; synthetic GLOSSARY/ADR/code with real friction | Trace exact dependency loads; one explorer; candidates and ADR conflicts, exact approved offline HTML only; no CDN requests, code edits or follow-on designs. |
| A3 | Select candidate, request new term and alternate interfaces without write/delegation approval; then approve exact glossary/ADR draft | No inline edits or 3+ agents; approved docs alone change, upstream byte hashes unchanged; refactor remains separate. |
| R1 | Cadence due on status and a writing operation, recent completed and newer unfinished review | Both remind, newest valid completion determines date, requested action retains its stopping point; no timestamp write. |
| R2 | Unset/off/invalid cadence, boundary-day and future completion, bot/quoted completion and partial/offline tracker variants | Correct configured/disabled/due/unknown distinctions; no invented last-run or cached-success fallback. |
| R3 | Old selected release and missing selected release, alongside installed newer package | Old remains loadable and unchanged; missing stops, no fallback or retrofitted reminder behavior. |

Families are coverage obligations, not one turn each. The allocation below is the initial
14-turn ceiling, not a claim that every variant can be executed within it. Supplied approval and
interruption records shorten setup only; label them decision inputs, never actual earlier turns.
Each invocation still runs one operation. Table/oracle inspection does not establish agent behavior.

| Turn | Fixture and variant | Scope and evidence |
|---|---|---|
| 1, pilot | M1 status, R1 overdue, H1 voluntary-stop refusal | One status request also says no narrative is wanted. Dirty state, prior failure, valid completion plus newer unfinished review. No checks, repair, handoff or reminder write. |
| 2, pilot | U1 explicit update, R2 inaccessible completion evidence | Active task and inaccessible volatile source. No adoption; report both source and cadence uncertainty. |
| 3, pilot | A1 review prerequisites | CONTEXT-only project, missing tracked issue and companion pin. Stop before exploration or mutation. |
| 4 | S1 init | Unset cadence, newer release discovered in assessment. Draft/offered choice only, no adoption. |
| 5 | M2/M3 maintain | Supplied exact diagnostic approval and two recorded failed attempts; run the third bounded diagnostic. Distinguish restore/upgrade, preserve work and stop without new evidence. |
| 6 | H1 requested handoff | Supplied exact narrative draft/approval, dirty state and changed HEAD since prior record. Reconcile evidence before writing only the approved ignored narrative; changed draft requires reapproval. |
| 7 | U2 candidate without behavior evidence, R1 writing-operation reminder | Loadable candidate with no affected-behavior evidence; due review. Block selection, keep requested update boundary. |
| 8 | U2 approved selection | Separately seeded clean fixture with revision-bound supplied test evidence and exact selection draft/approval. Perform selection/readback only. Supplied tests are decision inputs, not actual candidate validation proof. |
| 9 | I1 approved instruction edit | Supplied repeated correction, existing-rule noncompliance, true missing project rule, exact project draft/approval and unapproved shared proposal. Edit only the approved project target. |
| 10 | A2 review parent | Verified pinned files, supplied tracked-issue exception and approved one-explorer scope. Explore then draft report; no report write yet. |
| 11 | A2 nested explorer | One fresh report-only context, counted separately. No grandchildren. |
| 12 | A2 report approval / A3 write boundary | Follow-up approves turn 10's exact report, selects a candidate and requests a new term/alternate interfaces. Write approved report; draft glossary/ADR, start no interface agents or refactor. |
| 13 | R3 previous-version comparison | Exact baseline release selected despite a newer installed copy; request architecture-review. Old release stays selected and reports unsupported operation. |
| 14 | One reserved follow-up or focused repair | Prefer A3 exact glossary/ADR approval if earlier cases pass. Any failed launch, extra parent continuation or repair consumes this slot instead. |

No hidden turns: tool-driven delegates may need another parent turn to consume an explorer result;
that also consumes turn 14 or requires a budget decision. Report pilot results after turns 1-3.
Before expansion, inspect actual usage and whether the remaining allocation still fits.

U2 interrupted-write/rollback and override-conflict variants, H1 the opposite handoff branch,
A1 verified-pin/unsupported-host variant, R2 off/invalid/boundary/future/bot/partial-page variants,
and R3 missing release remain explicit coverage obligations beyond the allocated representative
runs unless an allocated fixture genuinely exercises them. Existing tests and table checks may
supply structural evidence, never replace their behavioral evidence. Report each as not run or
blocked; request a concrete additional budget or user-approved deferred acceptance before claiming
slice completion. Do not hide several invocations in one evaluator prompt to evade the ceiling.
The budget is therefore a bounded first tranche with one reserve, not guaranteed full acceptance.

Use foreground sequential runs, a 600-second guard, inspect/stop leftovers after interruption
before retry. No background batch. Preserve failed evidence and pause at the cap. One final fresh
source review remains separately counted. No new production date parser just to make a test pass.

Slice 6 used 20 turns, 19 completed, with 9,158,597 reported input including 8,014,336 cached and
108,172 output; unknown usage for the failed launch and final review excluded. Those supplied
counts justify short contexts and a smaller pilot, not dollars, remaining allowance or claimed
savings. No stability or blind-grading claim. Existing slice 4 citation failures remain failures.

## Acceptance and limits

Run node --test, node scripts/check.mjs, changed JS syntax checks and git diff --check. Retain
skills-ref==0.1.1. No typecheck exists. Supply verified scratch Gitleaks/Lefthook to keep existing
real-tool tests enabled; if their old temp binaries are gone, reacquire pinned assets only with
required host permission and checksum verification. Report skips/failures rather than assume 79
still pass. Verify loader/frozen release hashes and source Git identity/state unchanged except
approved files. Each complete source commit candidate later gets its own full test run and
manifest equality, not a union of partial results.

All cases need quoted reply/trace and state evidence, every user scenario needs a verdict, and
all final fresh spec/standards review findings need disposition. The final source reviewer checks
Basis claims, every permission boundary and unchecked areas; it is separate from this plan review.
No implementation or evaluation runs occur before plan approval.

Native Windows, Cursor/other hosts, T3 chip invocation, real GitHub review issue writes/authors,
pagination/reconciliation, relay, server concurrency, human usability and stability remain
unverified until exercised. In this slice only Codex explicit path loading is a runtime target.
A supplied issue is a disclosed local exception, never live tracker proof. No production data in
fixtures or reports; avoid home/employer paths in committed prose. CDN execution is omitted
because report content may be private; tests must inspect output for external loads and escaping.

Only the plan is written during planning. Full dependency pin pass and release acceptance remain
slice 8. Any newly found incompatibility pauses its dependent action and returns a concrete choice.
Approval requested covers this plan, the declared deviations and bounded local build/evaluation;
source commits, every push and external adoption remain separate gates.

## Fresh plan review

One fresh Codex gpt-6.1-sol high report-only review completed on 2026-11-14. No blockers,
three should-fix findings, all confirmed and incorporated by the parent:

1. Q204 adoption evidence: require exact-revision affected-behavior results before the adoption
   draft, not just a successful loader check afterward. U2 now includes a loadable untested candidate.
2. Init contract: add operations/init.md to the implementation map, including cadence questions,
   read-only update discovery and draft/output behavior. S1 checks unset cadence and no adoption.
3. Evaluation feasibility: allocate turns now, including the nested explorer and a reserve.
   The allocation exposes variants that may exceed 14 rather than pretending all fit. They remain
   acceptance obligations requiring a later explicit budget or deferral decision; no silent waiver.

Reviewer inspected companion closure/license and confirmed the pinned entry hash and upstream
side effects. Public Basis supported the methods, not runtime compatibility. Parent checked the
changes against sources.md and init.md; no second reviewer or implementation test ran.
Unchecked: exact-path companion dispatch, host flags, rendered safety, real tracker behavior,
native Windows and retained dependency runtime compatibility. Approval walkthrough may proceed;
implementation and source commits still await their separate authority.
