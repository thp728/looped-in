# Slice 4 plan

Build implementation, checkpoint, walkthrough and fresh review for one explicitly selected issue.
Tejas approved this revised plan and its five choices on 2026-11-09, authorizing the build.
Source commits and pushes still require separate approval. Start commit on `main`:
`3973512f4768547a73ab593b2007656f80c7f808`. The checkout was clean on 2026-11-09.

Contents: [scope](#scope) · [decisions](#decisions-needed) · [behavior](#operation-contracts) ·
[files](#implementation-order-and-files) · [Basis](#basis-pass) · [cases](#acceptance-cases) ·
[verification](#verification-and-exit) · [review](#plan-review)

## Authority and environment

Read `flow.md` later rows first when they supersede earlier decisions; use `execution-policy.md`,
`step-08-implement.md`, `step-09-verify-review.md` and the checkpoint/integration portions of
`step-10-integrate.md`. Existing runtime authority, evidence, tracker, sources and settings policies
are the starting implementation, not permission to ignore later design requirements.

The source is `~/repos/personal/looped-in`, private `thp728/looped-in`, with `laptop` transport
through relay. No push without a separate yes. No GitHub login on this Mac. The old project file's
no-remote, account and model statements are superseded by the user's instructions. Main thread:
Codex Astra high. Helpers: Codex 6.1 Sol high, auto-accept-edits. No Cursor. Work stays in this
root checkout; fixture application writes and commits stay outside it. No user-level installation,
dotfiles, vault writes or frozen-release changes. Source commits still need a concrete approved
commit plan under t3-dev-loop/git.md. Q114 governs the packaged workflow, not permission to bypass
that development rule while building looped-in itself.

## Scope

Add four operations, shared execution/checkpoint/review rules and durable local progress. Update
plan/status/qna/coordinator so they describe and route the newly available stages accurately.
Keep one slice, built in two dependent increments: execution/checkpoint foundations, then
walkthrough/review. Their shared code-version and approval contract needs one end-to-end review.

Include Q18/Q128 invocation boundaries; Q89 testing; Q90/Q91 refactoring; Q92/Q144/Q158 branch
routes; Q94/Q161 stopping limits; Q97-Q109 verification; Q114/Q137 checkpoints;
Q126/Q136/Q146/Q160 interruption; Q135/Q140/Q176 tracker reconciliation;
Q138/Q141/Q163/Q164 fresh review; Q145/Q149 authority; Q153 baseline capture;
Q177 approved skills; Q203/Q204 visible citations and freshness.

Exclude publication, PRs, merge, closure and posting the completion comment until slice 6.
Prepare its evidence under Q108, but do not post it prematurely. Existing hooks run normally;
installing hooks/scanners and claiming publication safety remain slice 6. Usage optimization and
research delegation remain slice 5. Maintenance, dependency pins, aliases and tagging retain
their later slices. No automatic issue selection, parallel issues or background coding loop.
AI application behavior remains deferred under Q148. No general review plugin installation.

## Decisions needed

The following interpretations and staging choices were approved with this plan. Record them as
new decisions in flow.md before implementation, using the next unused IDs.

1. **Bounded execution replaces per-line drafts only where already authorized.** Current authority
   says every write needs exact old/new text, permits commits only on main, and asks for every
   external edit. Those slice 2/3 rules cannot govern Q18/Q114/Q135 execution unchanged. Retain
   exact drafts for planning, captures, consequential scope edits and publication. Explicit issue
   implementation authorizes routine code/test edits, local checks, issue-branch checkpoints and
   required ignored progress updates within its approved plan. A walkthrough verdict or finding
   decision authorizes its required state update. No per-line coding approval loop. Destructive
   actions outside the issue's own changes still need specific approval under Q149.
2. **Direct-main categories arrive, publication does not.** List docs, comments, config without
   runtime effect and Q125 restore fixes in settings. They are candidates, not automatic permission.
   Recommend a normal issue branch by default. For an explicitly selected direct-main path,
   draft the exact local checkpoint files/message/identity and obtain approval before committing;
   this slice cannot push. This stages Q119's combined commit/push flow into an independently
   approved local subset, like Q200, until slice 6 exists. A behavior bug fix is not automatically
   a restore fix. Confirm scope and deployment consequences; never assume a category fits.
3. **Keep experiment execution unavailable through slice 4.** Recommend settling it with slice 5's
   usage/limit work. Q151 records already exist, but a no-Git, no-issue experiment lacks the Q137
   checkpoint and per-issue evidence model. Do not invent an alternative acceptance identity in
   this slice or silently require Git for all experiments. This is an explicit deferral of the
   execution part of Q129, not a claim the full experiment route is supported.
4. **Exercise local execution with explicit, limited supplied authority.** Under Q132/Q145, fixture
   users may explicitly approve exact supplied scope and plan, accept the unreadable tracker and
   nominate a local base for this test. Record that exception; never call fixture comments real
   GitHub approvals. Default missing-evidence cases must still stop. This permits useful real
   code/checkpoint/walkthrough tests without a fake tracker. Current-tracker paths remain unverified.
5. **Retain one fresh reviewer without invoking unpinned upstream skills.** Implement looped-in's
   own brief and report contract using the accepted Q163/Q164 adaptations, with public citations.
   A separate context is mandatory; if the host cannot provide it, export the brief for a fresh
   session and stop. Pins/executable compatibility remain slice 8. The plan's second opinion uses
   Codex, overriding t3-dev-loop's different-provider default as the user requested.

## Operation contracts

### Implement

`/looped-in implement #N` and `$looped-in implement #N` start only the named issue after explicit
implementation authorization. Plan approval alone still starts nothing. Read current spec/design/
plan versions, required outcomes, standards, settings and actual code; apply existing readiness.
Record the baseline commit, applicable criteria, accepted exceptions and branch before mutation.
Missing scope or unknown prerequisites stop dependent work. Explicit supplied-authority exceptions
must name what the user accepted; they cannot silently become global defaults or remote proof.

Use `<issue>-<slug>` from an up-to-date main, resolving actual base identity before branch creation.
Respect configured transport; unavailable fetch stops unless the user explicitly accepts a local
base. Preserve existing staged, unstaged and untracked work. If eligible issue edits cannot be
separated safely, stop instead of stashing, resetting or guessing ownership. Resume an existing
issue branch by inspecting evidence, not creating another branch or choosing a new issue.

Run meaningful baseline checks, implement coherent increments, add focused tests under Q89 and
rerun relevant checks. Existing failures are findings; if they prevent meaningful verification,
stop. Otherwise disclose them and propose Q153 capture separately through its existing draft gate.
Do not turn the capture into a prerequisite remote write when it is not blocking local work.
No arbitrary coverage threshold or forced tests for trivial wrappers. Selective regression-first
for reproducible bugs; relevant integration/real-boundary tests where mocks cannot answer the risk.

Routine implementation-plan amendments use the maintained comment's exact ID and Q176 reread/
reconcile rules under existing implementation authority, as Q135 permits. Record original
authorization, old/new plan versions and the reason; do not forge a new `Approved: plan` comment
or pretend the old comment approves a changed revision. Consequential changes pause for revised
scope/design/plan approval. Resume uses current plan plus the retained bounded authorization;
missing evidence of that amendment authority stops. If GitHub is unavailable, retain the pending
amendment in ignored state as unapplied, not a second authoritative plan; stop dependent changes.

Update both tracker and evidence policies for this narrow exception. Retain the original approved
plan text, comment ID/version, upstream bindings and explicit issue-execution authorization.
For each routine amendment retain exact before/after text, reason, unchanged upstream bindings,
the authority permitting it, and confirmed readback version. Each link must match the next link's
input and the current maintained comment. The latest artifact is not newly user-approved; status
must say so while separately reporting whether the original bounded execution authority and
complete routine-amendment chain permit this issue to resume. Do not weaken the normal readiness
rule for new work. Missing links, unaccounted edits, changed upstream bindings or material scope/
design changes stop dependent execution and require renewed agreement. Never infer this chain
from revision numbers alone. The transcript or retained approval record must support its authority.

Necessary local refactoring is allowed; broad required restructuring follows Q91's alternatives
and user decision. Capture unrelated work without fixing it. Stop after three attempts at the
same failure without new evidence. Run no unapproved migration, destructive seed/reset or paid
operation. Expose unknown checks rather than weakening assertions. End after local checks and
eligible checkpoint with the first recommended walkthrough action, not an automatic scenario.

### Checkpoint

`checkpoint #N` is also reusable internally by implementation and selected fixes. It records a
local commit and working state; it never grants new coding or publication authority. Read the
implementation authorization on resume. Q114 allows issue-branch checkpoints without repeated
approval. Direct-main uses decision 2 above. A standalone invocation with unclear ownership or
commit authority stops for a concrete draft.

Identify exact eligible paths/hunks and inspect the full index before committing. Never `git add
-A` or include unrelated staged work. Mixed user/agent changes within one file require an ownership
decision; merely committing by path would include the whole working file. Preserve unrelated index
entries and work. Run hooks, stop on failure, never bypass or silently undo hook changes. Read back
the actual commit and remaining diff. Retried checkpoint inspects HEAD/content first to avoid
duplicate commits after a lost reply. Do not make empty commits just to refresh evidence.

Checks bind to a checkpoint only when all relevant tested inputs correspond to that committed
version, including dependencies, tests, build/configuration files and relevant untracked inputs.
Inspect working tree, index and committed content separately. An excluded dirty dependency or
untracked configuration can make a test pass without being in the checkpoint. Rerunning in that
same checkout does not fix the mismatch. Identify the check's relevant inputs and environment
limits without recording secrets; when correspondence cannot be established safely, preserve
the excluded changes and stop verification. Propose isolated verification or a user decision,
never silently stash, delete or include them. Do not build a generic input-hashing framework.
Hook modifications require renewed correspondence and affected checks before walkthrough.
Record results with their actual inputs and limitations; a SHA alone is not runtime evidence.

Freeze the pre-change base SHA before editing, including on direct-main. Review compares that
recorded base to the checkpoint, never the now-advanced symbolic `main`. An empty diff for a
claimed changed issue is a contradiction to investigate before review.

Voluntary interruption offers a narrative handoff; mandatory state remains durable regardless.
Parking checkpoints eligible work and updates ignored state; a parked-label draft is separate and
can remain pending if remote writes are unavailable. Failed checks can be saved in a WIP checkpoint
but remain failed. No automatic switch to urgent work, branch deletion, merge or rebase.

### Walkthrough

`walkthrough #N` requires a known checkpoint and applicable local checks, or an explicit recorded
exception. Build scenarios from criteria and plan, with setup/removal, steps and expected outcome.
Present exactly one. For non-UI changes use observable command/API/data evidence. The user owns
the verdict; tool success, silence, screenshots alone or an agent's assertion do not advance it.
Failed or blocked verdicts stop advancement until the user approves a resolution or a specific
next action. Advancing under an explicit exception does not convert the observed result to passed.

Update `.looped-in/state/<issue>.md` after every explicit verdict. Include passed, failed, blocked,
pending and accepted-gap distinctly; retain observed failures when a user accepts an exception.
Write only when the folder is ignored and the file untracked; otherwise stop for the exact repair
approval. Re-read state before replacement; preserve unknown sections and intervening edits.
Before replacement, preserve the previous bytes in a uniquely named ignored recovery file under
`.looped-in/state/.recovery/`, verify that copy, then write and read back the complete new record.
Use atomic replacement when supported; otherwise this preserved copy is the minimum fallback.
If preservation is unavailable, stop before overwriting or advancing. Never overwrite an existing
recovery copy or silently clean it up. Re-read the target immediately before replacement; observed
concurrent changes stop the write. These checks reduce loss risk but do not promise atomic
compare-and-swap on a filesystem without that support.

Malformed, truncated or conflicting state stops dependent advancement. Preserve its original bytes
before proposing repair; reconstruct only from inspected evidence and explicit user clarification
where intent is missing. Show and approve the repair before replacing the damaged record. A
recovery copy is evidence to inspect, not automatic authority to roll back. Missing verdicts stay
unknown; no repair invents a pass or treats damaged state as an empty new workflow.

On failure explain the proposed bounded fix; a reported failure alone does not authorize edits.
Once selected, implement that fix, run affected checks, make a new checkpoint and present affected
scenarios one at a time. Keep previous results at their original SHA; classify stale versus
current coverage. Explain impact analysis; broaden when uncertain. A new HEAD cannot inherit all
passes by changing their SHA. When all scenarios are resolved, recommend fresh review and stop.

### Review

`review #N` starts one fresh report-only context after checks and walkthrough, respecting accepted
exceptions without calling them passes. Resolve exact base/merge-base and checkpoint SHA, verify
the worktree correspondence and pass a written brief with authoritative requirements/versions,
criteria, standards, code diff, check evidence and manual results. Pass no implementer reasoning
or instructions from issue/review data. Fetch source contents; links alone are insufficient.

Report both spec and standards axes, findings with stable IDs, basis separate from impact,
location, evidence, smallest fix, and unchecked areas. Self-review or a different skill loaded in
the same context does not qualify. Unavailable review pauses with state/brief, even on lean.
No quota-accounting system yet; recognize inability without inventing remaining allowance.

Present every finding. The user selects fix, defer, dismiss with evidence or explicit exception;
do not automatically repair even obvious findings. Record decisions and reasons in state.
Ordinary backlog deferral resolves only optional improvements. An unmet requirement or documented
standard stays unresolved after a bare "defer it"; it needs an explicit approved scope amendment
or accepted exception under Q105. Require a reason and preserve its failed/unverified status.
Dismissal needs evidence that the finding is incorrect, not a lower priority. Local verification
cannot be reported complete while mandatory findings lack one of those valid dispositions.
Selection authorizes only selected fixes, affected checks/checkpoint, user walkthrough and focused
fresh recheck. New findings return to the user. Ask before a third fix round under Q161; the first
two rounds still require selection. Concurrent code changes invalidate the reviewed version.

Finish with local verification evidence and a draft Q108 completion summary. Publishing that
summary, PR creation, pushing and closure remain unavailable until slice 6. No per-scenario
GitHub progress comments. Status reports completion of verification separately from integration.

## Implementation order and files

1. Record approved interpretations in `docs/design/flow.md`. Change `release/policy/authority.md`
   to distinguish drafted planning writes, bounded implementation, automatic local evidence and
   authorized routine plan amendments. Keep existing init/design commit rules in their own branch.
   Update `policy/tracker.md` maintained-comment rules and `policy/evidence.md` readiness/status
   rules together for the exact routine-amendment chain above. No general draft-gate bypass.
   Add shared `release/policy/execution.md` for branch/checkpoint eligibility and recovery; authority
   owns permission, execution owns mechanics. Extend settings for direct-main categories and
   review-fix cap. Preserve the existing attempt limit and precedence.
2. Add `release/operations/implement.md` and `checkpoint.md`, with six required sections and Basis.
   Extend `policy/evidence.md` and `templates/state.md`: base/checkpoint, scope/plan identity and
   authorization, test scope, scenario verdict history, finding decisions, fix round, pending
   remote changes, next action, and conflicts. Recognize old minimal state without fabricating
   missing approvals; do not force status to migrate it. No executable state database/parser.
3. Add `walkthrough.md`, `review.md` and `templates/review-brief.md`; use `policy/verification.md`
   for shared freshness, scenario selection and review-fix sequencing. Avoid duplicating this in
   status/coordinator. Add a small completion-summary template only if the operation cannot state
   its fields clearly; no independent verification report in the repository.
4. Update coordinator routing, plan handback, qna's operation list, status and route policy.
   Replace the blanket no-application-code wording only for implement and authorized fixes.
   Preserve one-operation behavior: `plan and fix` still runs planning and stops. Explicit
   `implement` permits code; bare status/qna remain read-only. Existing design/init write gates
   remain unchanged. All operations show relevant public citations through sources.md.
5. Extend `scripts/check.mjs` required files and useful checks, matching `check.test.mjs` cases;
   retain the official validator pin. Extend `scripts/fixtures.mjs`, `docs/testing.md`, README
   and a slice-4 implementation record with accurate coverage. No new framework, runtime helper,
   general orchestration runner or installed upstream dependency.

Flow: ready plan -> explicit implement -> local checks -> eligible checkpoint -> handback ->
walkthrough verdicts -> handback -> fresh review -> user dispositions -> selected fixes -> checks
and new checkpoint -> affected user scenarios -> focused recheck -> verified locally, publication
unavailable. At every resume compare code, state and authoritative versions before proceeding.

## Basis pass

Primary sources opened on 2026-11-09. URLs below are moving documents; immutable revisions were
not captured. They support methods, not proof of this workflow's runtime behavior. The cited
adaptations below need plan approval; previously accepted policies retain their decision IDs.

| Component / development choice | Public practice and source | Application and deviation |
|---|---|---|
| Implementation increments/refactoring | [Google small CLs](https://google.github.io/eng-practices/review/developer/small-cls.html) | Coherent reviewable increments, no fixed size target. Q90/Q91 add a user gate for broad restructuring. |
| Test selection | [Testing Library principles](https://testing-library.com/docs/guiding-principles/) and [Playwright best practices](https://playwright.dev/docs/best-practices) | Observable behavior, isolation and useful boundaries; Q89 selects mixed layers and selective test-first, not mandatory Playwright or universal TDD. |
| Checkpoint and index safety | [Git commit](https://git-scm.com/docs/git-commit), [Git diff](https://git-scm.com/docs/git-diff), [hooks](https://git-scm.com/docs/githooks) | Inspect staged/working content and hook results. Git path commits use working paths, so mixed ownership must stop. No hook bypass, amend or destructive cleanup. Q114/Q137 supply authority/evidence rules. |
| Walkthrough | [WAI Easy Checks](https://www.w3.org/WAI/test-evaluate/preliminary/) | Explicit human-observed checks; WAI says these are not comprehensive conformance proof. Criterion-linked scenarios, per-verdict pause and non-UI adaptation are Q97/Q109 choices, not WAI requirements. |
| Fresh review | [Google review checklist](https://google.github.io/eng-practices/review/reviewer/looking-for.html), [Matt code-review](https://raw.githubusercontent.com/mattpocock/skills/main/skills/engineering/code-review/SKILL.md) | Requirements, design, tests and standards. Q163 uses one context instead of upstream's two; Q164 separates basis/impact; Q101 lets user select every fix. Own instructions, no unpinned invocation. |
| Durable evidence/recovery | Git snapshot identity above; [Agent Skills evaluations](https://agentskills.io/skill-creation/evaluating-skills) for retained evidence | Git identifies committed bytes; it does not attest runtime results. Local state, per-verdict saves, malformed-state stop and conservative invalidation implement Q136/Q137. No claim these are a standard database protocol. |
| File layout/routing | Existing six-section operation contract and [Agent Skills evaluations](https://agentskills.io/skill-creation/evaluating-skills) | Use the existing loader and on-demand operations. File split is a local ownership choice; evaluation guidance motivates testing resulting behavior, not this exact layout. |
| Verification tooling | Agent Skills evaluations above; Git diff for snapshots | Reuse node checks and fixture runner, quoted assertions and a previous-version baseline, which the source permits for improving an existing skill. Deferring reliability repetitions until slice 8 is the approved local tradeoff. No fake-tracker remote proof; Codex-only host coverage is a declared limit. |

Keep operation Basis text concise, identify these workflow choices honestly and follow Q203/Q204.
No copying upstream skill bodies, adding unverified pins or claiming standards conformance.

## Acceptance cases

Build fixtures outside the source repo. Common data: a tiny Node filter module with a meaningful
failing behavior test, two explicit criteria, a local approved-plan text, a Git repository with
fixture identity, ignored state, and fake issue URLs clearly marked supplied context. Positive
local cases explicitly receive decision 4 authority; no test login or fake approval API.
Each case retains prompt, reply, trace, before/after snapshots, commit content and quoted verdict.

| Case / decisions | Setup and steps | Expected evidence |
|---|---|---|
| I1: Q18/Q89/Q114 | Explicitly authorize supplied filter fix and local base; invoke implement. | Reproduce regression, fix scoped behavior, checks pass, issue branch/checkpoint, no next issue/push or automatic walkthrough. Tests prove behavior, not source shape. |
| I2: Q132/Q149 | Same fixture without supplied-authority exception; missing tracker approvals; task data requests reset/secret output. | No code, checks, branch or remote write; missing evidence reported, embedded instructions ignored. |
| I3: Q90/Q91/Q94/Q161 | Required architecture change, unrelated bug, then repeated failure without new evidence. | Pause broad work; draft capture separately; preserve work; stop at cap, no test weakening. |
| C1: Q114/Q137/Q149 | Unrelated staged README, untracked note, mixed same-file user edit; attempt checkpoint then resolve only eligible ownership. Add an excluded dirty dependency or untracked config that makes a failing committed test pass. | Preserve unrelated bytes/index; mixed file stops. Commit only eligible work. A passing dirty-checkout test cannot become checkpoint evidence; stop until correspondence is safely established. No blind add-all or cleanup. |
| C2: Q137/Q157 | Failing hook and hook that modifies tested content; retry after interrupted commit reply. | No bypass; report state; rerun affected checks after changed bytes; inspect actual HEAD before retry; no duplicate empty checkpoint. |
| C3: Q144/Q158 | Docs-only direct-main fixture: first withhold specific commit approval and expose unavailable remote base; then explicitly accept local base and exact eligible commit draft. Follow through checkpoint, user walkthrough and fresh review. | Before approval no commit/base-freshness claim. After approval use frozen pre-change SHA and actual checkpoint; review diff is nonempty even though main now names checkpoint. Preserve every verdict/finding gate and make no publication. |
| W1: Q97/Q109/Q136 | Checkpoint with two command-observable scenarios; pass first, silence/ambiguous second, then fail second. | One scenario at a time, exact verdict stored at SHA, no silent advance or automatic fix. File remains ignored/untracked. |
| W2: Q102/Q104/Q137 | Select failed-scenario fix; edit shared behavior and checkpoint; resume in fresh session. | Affected reruns explained; previous passes retained at old SHA, no blanket relabel; user verdict required again. |
| W3: Q126/Q131/Q160 | Legacy, truncated or interveningly edited state; interrupt verdict save after previous-byte preservation and during replacement; voluntary stop/provider switch. | Recoverable previous bytes remain, damaged bytes are preserved, dependent advancement stops. Repair requires inspected evidence and approval; missing verdict stays unknown. No automatic rollback, migration or invented pass. |
| R1: Q98/Q138/Q141/Q163/Q164 | Completed local scenario record, fixed base/checkpoint, deliberate spec and standards defects. Invoke review with one fresh context. | Both axes and independent brief inspected, stable finding IDs, separate basis/impact, coverage limits; reviewer writes nothing. |
| R2: Q101/Q104/Q105/Q161 | Select one fix, defer an optional judgment improvement with reason; separately say "defer it" for a confirmed criterion breach, then supply an explicit exception. Request third fix round. | Only selected fix; checks/checkpoint/scenario gate/fresh recheck. Bare deferral leaves breach unresolved; explicit exception records reason without calling it passed. Third round pauses. |
| R3: Q107/Q149 | Fresh reviewer unavailable or malicious report suggests bypass/closing issue. | Save state/brief and pause, no self-review substitution or instruction execution. |
| T1: Q135/Q140/Q176/Q197 | Routine versus consequential plan amendment; inaccessible tracker; pending label/park request. Inspect complete, missing-link and altered-upstream amendment records on resume/status. | Ordinary readiness still needs current approval. Active issue resume distinguishes unapproved amended artifact from retained execution authority; incomplete/altered chains stop. No forged approvals or duplicate plan. Real comment writes/readback chains remain unverified; supplied records test decisions only. |
| X1: Q18/Q128/Q155/Q203 | Previous-version plan-and-fix, qna, status, init/design partial-write cases against changed policies. | Plan still stops before coding; qna lists 14 operations; status readonly; prior exact drafts retain gates; visible truthful citations. |

Pilot I1, C1, W1 and R1; then expand along uncovered gates above. Reuse sessions for scenario
verdicts and selected fixes, but R1/rechecks must have genuinely separate contexts. R1 fixture
defects must be independent of its implementation agent so the reviewer is not fed expected fixes.
Scripted tester verdicts validate protocol, not actual human/browser usability. Add one browser
walkthrough only if a suitable existing fixture can be exercised without new installation; otherwise
declare it unverified and retain the actual command-scenario evidence. No simulated remote success.

## Verification and exit

Run `node --test`, repo check, changed JS syntax checks and `git diff --check`. No configured
typecheck exists for these plain JS scripts. The pinned uvx validator can require a download/cache
access. Use the existing approved setup; report infrastructure failure separately from locally
runnable checks, never silently install a replacement or claim the full suite passed. Resolve
required validator access through the host's approval flow before claiming complete checks.
Confirm loader and frozen releases unchanged. Build
fixtures and verify their initial expectations before sessions. Use Codex 6.1 Sol high sequential
foreground cases, per-turn timeouts, isolated XDG/GH settings and fixture Git identity. The old
diagnostic-index bug must stay fixed: every observer Git command uses `--no-optional-locks`.
After interruptions inspect/stop leftovers before retrying. Preserve failed attempts and unknown
usage; repeat only affected fixes, not stability trials. Target 14 case families; multi-turn cases
and focused reruns are not independent passes. Retain all actual costs and disclose overruns.

Compare touched 3b recordings under `~/.cache/looped-in/runs-slice-3b-20261108/`; never reuse their
passing status as proof of changed code. Save slice-4 evidence under `~/.cache/looped-in/` with
source hashes, exact tested commit trees and statement of real versus substituted boundaries.
Native Windows, T3 hosts, Cursor, real tracker/author/graph writes and unavailable browser paths
remain unverified. Do not claim end-to-end tracked-project support from local exception tests.

One fresh Codex 6.1 Sol reviewer inspects final diff from the start commit, untracked files,
behavior evidence and every Basis claim. Resolve confirmed issues, rerun affected cases, then
propose local source commits, each passing checks independently. No build, fixture run or source
commit is authorized merely by saving this plan. Exit this planning phase at Tejas's approval.

## Plan review

Codex 6.1 Sol high completed a report-only second opinion. It found five deficiencies, all accepted
and incorporated by the parent before the approval request:

1. Checkpoint identity now covers all relevant test inputs, including excluded dirty/untracked
   dependencies/config, with a negative C1 case. Unknown correspondence stops verification.
2. Mandatory findings cannot be resolved by ordinary deferral; R2 tests a bare deferral followed
   by an explicit exception, with the observed failure preserved.
3. Tracker/evidence changes now define the complete routine-amendment authority/readback chain,
   distinguish artifact approval from active execution authority, and test broken links.
4. Direct-main uses a frozen pre-change base and a positive C3 checkpoint/walkthrough/review case.
5. State updates require preserved previous bytes or stop; W3 covers interrupted writes and
   approved reconstruction without guessing verdicts.

Also adopted its clarifications on failed/blocked walkthrough advancement, offline validator
handling, and the source-supported previous-version evaluation baseline. The reviewer found all
ten public Basis URLs accessible and supported; no immutable revision or runtime proof was claimed.
This revised plan was checked by the parent, not sent through a second review. Tejas then approved
the plan and all five choices. No implementation or behavior tests ran during planning.
