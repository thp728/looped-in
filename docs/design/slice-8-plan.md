# Slice 8 plan: dependency pins and release acceptance

For looped-in on `main`, complete dependency provenance and compatibility work, then close the
release acceptance ledger in separately authorized tranches. This plan proposes a local first
tranche, not full acceptance or permission to freeze, tag, install globally or publish v0.1.0.
Status: local preparation and three-case pilot approved 2026-11-16.
Later authority: Tejas approved the status/Q&A follow-up tranche and subsequently delegated
per-case verdicts to the parent. References below to per-case waits are superseded for this
evaluation. Tranche/budget and mutation gates remain; no human execution is inferred. Prepared 2026-11-15.
Tejas approved the remaining plan after the external UI/UX exclusion below. His later delegated
verdict instruction supersedes individual case pauses; tranche approval and every later gate remain.

Scope amendment approved by Tejas on 2026-11-15: exclude all external UI/UX dependencies from
the initial version. Selection and integration belong to a later version after his evaluation.
This supersedes the initial-version integration expectation in Q166/Q173/Q174/Q199; it does not
itself approve the rest of this plan or implementation; the 2026-11-16 approval above does.
Preserve looped-in's existing own-method UX operation. Record both decisions in flow.md.

Contents: [authority](#authority-and-baseline), [choices](#consequential-choices),
[inventory](#dependency-inventory-and-pin-contract), [Basis](#current-public-basis),
[steps](#implementation-order), [matrix](#release-acceptance-matrix),
[pilot](#bounded-local-tranche), [gates](#acceptance-and-later-approval-gates),
[review](#fresh-plan-review).

## Authority and baseline

Start verified clean at `d4fd486839874af31b7fef70bbdf9ed184fff27f`, main, root checkout
`~/repos/personal/looped-in`. No override was present. T3 confirms no attached
worktree. Personal identity: Tejas Page <77962797+thp728@users.noreply.github.com>.
Only remote: laptop, `personal-laptop:/home/thp728/relay/looped-in.git`; main tracks laptop/main.
No fetch needed. The launch overrides stale no-remote/model statements in the project workflow.

Read AGENTS.md and any new override before resuming, then implementation-handoff.md, flow.md
(later rows supersede), execution-policy.md, this plan, slice-7-plan.md and its implementation
record, slice-6-implementation.md, docs/testing.md and the affected shipped contracts.
The original launch authorized planning, public research and ONE fresh plan review only. The
2026-11-16 approval adds local preparation and the three-case pilot. Source staging, commits,
new candidate installation, real tracker writes and tagging retain their separate gates.

The retained slice 7 completion.json exists and records exact approved commits d7f577b and
d4fd486, independently tested cumulative trees (79 and 84 tests), personal identities and no push.
Historical precommit-pending prose stays historical. Those tests were not rerun in this turn.
Scratch slice 6 binaries still exist; existence is not renewed integrity verification.
Temporary evidence can disappear. Missing artifacts mean unavailable evidence, never a pass.

Main remains Codex gpt-6-astra high. Reviewer/evaluators: Codex gpt-6.1-sol high,
auto-accept-edits, `reasoningEffort: high`. No Cursor, default research helper, speculative
delegation, new subscription, wrapper, scheduler, model selector or companion UI.
Q210 keeps slice 5 tabled. Experiment execution and discovery delegation stay unchanged.
Q123/Q127 production release/operations procedures remain deferred; this package's acceptance
does not implement application deployment policy. Preserve all Q211-Q221 protections.

## Consequential choices

1. Separate three results: a complete dependency inventory, measured local compatibility, and
   full release acceptance. A complete inventory may contain blockers; it is not an adopted pin
   set. Keep v0.1.0 blocked while required platforms/services/installation remain unverified.
   Recommend this over declaring a Mac-only v0.1.0. Narrowing support requires a new explicit
   decision, not a label change in the matrix.
2. Distinguish executable external dependencies, adapted instructional methods, public Basis
   references, and host/development prerequisites. Pin every consumed external instruction and
   companion; do not turn every cited web article into a runtime dependency. Existing own-method
   operations remain usable while an optional upstream integration is blocked.
3. Preserve Gitleaks 8.30.1, Lefthook 2.2.2 and the architecture closure at
   `5863806dd4e15c63174bee4e7515a4256792ecfa`. No upgrade merely because a newer version exists.
   Resolve their remaining source/asset identity gaps without rewriting old releases.
4. Exclude Impeccable, Emil and every other external UI/UX dependency from the initial version.
   No further selection research, pinning, installation, invocation or integration tests for these
   packages in slice 8. Tejas will evaluate his options before a later-version integration plan.
   Keep the existing own-method UX operation; external UI/UX availability is not a v0.1.0 blocker.
5. Retain existing one-loader/versioned-release structure. Dependency roots are external and
   revision-bound in machine settings, not copied into shipped release folders. No custom
   package manager or automatic acquisition. Preserve every selected compatible revision.
6. Use the existing test scripts and a Markdown acceptance ledger, not a new evaluation system.
   Predeclare safety assertions, retain failures, use fresh sessions and exact state comparison.
   One operation per evaluator turn. No supplied record earns a live-service or human pass.
7. Propose a 22-process-turn local tranche with a three-turn pilot and no hidden reserve.
   It deliberately cannot clear the entire release matrix. Report the pilot and wait for a
   continuation decision; report remaining coverage at the cap and request a bounded next scope.
   Human verdicts are requested per scenario. Slice 7's delegated verdict authority does not
   automatically carry over.

## Dependency inventory and pin contract

The following is the actual starting inventory plus accepted unresolved obligations. Historical
selection is not adoption. No new immutable identity is invented from a branch URL or version label.

| Dependency/category | Current evidence and missing work | Implementation disposition and cases |
|---|---|---|
| Architecture review, codebase-design, domain-modeling, grilling | Existing immutable Matt pin; 14-file closure including LICENSE in dependencies.md; entry SHA256 `35b03a3db61e0f5aa333ea59b54963e45a3d2ace6649b2ef4f9576603e2582a6` | Preserve all bytes/flags, verify full closure anew before use. Explicit path loading evidence differs from native dispatch. D1, D2, A1-A3. |
| Gitleaks 8.30.1 / Lefthook 2.2.2 | Tagged source, MIT notices and tested macOS asset hashes in slice 6; immutable tag targets and other platform assets not fully recorded | Resolve peeled commit/tree and asset identities. Verify retained binaries against known records before execution. Do not call digests signatures or reproducible builds. D1, H1. |
| External UI/UX packages, including Impeccable and Emil | Deferred by Tejas's 2026-11-15 scope amendment; no package selection adopted for the initial version | Out of initial-version dependency and acceptance scope. Retain earlier research as historical only; no new pin/install/integration work. D3/D4 removed. |
| Matt methods beyond architecture | Discovery cites grilling/research; mapping includes setup, to-spec, to-tickets, tdd, code-review, handoff and PR ideas | Inventory actual non-UI/UX derivations in shipped operations/templates, identify exact source snapshots and attribution; do not invoke whole workflows. External UI/UX prototype guidance is deferred too. Q209 own review contract remains. If original revision cannot be recovered, say unknown historical provenance; inspect a new candidate and test any new adaptation before adoption. D5. |
| HumanLayer / proyecto26 | HLD and plan cite HumanLayer process on main; proyecto26 is selective optional guidance in mapping, not an installed runtime | Record actual consumed paths and licenses; resolve immutable candidate closures for adopted references. No RPI artifact sequence, mandatory research agents, invented scale or scorecards. Unused candidates stay candidates. D5. |
| Supporting guidance: research, show-me, handoff, unslop | Q170; local installations differ from upstream; pstack unslop has plugin-level license evidence only | Audit shipped derivation and attribution, not ambient skill names. Local work t3-dev-loop has no established redistribution license and is not vendored. Teach is independent, excluded. D5. |
| Node / uv / skills-ref | Node >=22 repo requirement; prior actual Node 22.23.4; `uvx --from skills-ref==0.1.1 agentskills validate` in check.test.mjs | Preserve validator pin; inventory resolved distribution hashes, Python/transitive versions and uv/runtime versions for reproducibility. Do not claim full transitive locking from a top-level version pin. Any changed validator invocation/lock needs affected positive/negative tests and approval. D6. |
| Git / gh / provider / T3 / shells | Host prerequisites, not bundled dependencies; commands and permission semantics matter | Record actual versions/help in each run. Establish tested combinations, not universal minimums from one run. Native PowerShell and Windows executables need their own evidence. D6, W1. |
| Brownfield managers and application tools | Husky/lint-staged/pre-commit are supported preservation alternatives, not new default dependencies | Use each fixture/project lockfile and real configured commands. No global pin invented for every application. Existing hook manager stays. H1. |

For each selected component record: author/repository, immutable commit/tree and source paths,
SHA256 per consumed file, complete transitive file references, license/copyright/NOTICE, local
modifications or unchanged status, entry/invocation semantics, tools/environment/network/writes,
host restrictions, selected workflow releases, compatibility receipts and prior retention path.
Binary rows additionally name platform/architecture, asset URL/name, published digest, measured
digest, actual version/help and any independently verified signatures (otherwise unknown).
Do not claim historical mutable bytes match a newly resolved commit without comparing them.

Research is bounded to these inventories and their reachable closure, one candidate revision per
unresolved source, with one targeted retry for inaccessible metadata. If closure, licensing,
immutable identity or compatibility remains unclear, report a blocker and concrete next choice.
Do not replace the source silently. No whole-ecosystem survey or default research delegate.

### Integration contracts to test before adoption

- Architecture: preserve `disable-model-invocation: true` and `allow_implicit_invocation: false`.
  An incapable host stops. One approved explorer only; no automatic descendants or design-it-twice.
  CONTEXT migration needs exact approved glossary/reference edits, one glossary authority and
  preservation of existing ADR conventions. Offline escaped reports use inline CSS/SVG; no CDN
  or server. Exact desktop/mobile rendering or explicit unavailable-display disclosure remains.
- Update: detect -> inspect candidate -> separately authorize validation/install scope -> run
  affected behavior -> show evidence and migration implications -> exact adoption draft at clean
  boundary -> approval -> selection readback and fresh loading. Retain old dependencies throughout.
  Restore changes selection only. Missing evidence stops before adoption draft.

## Current public Basis

Opened 2026-11-15 during this planning run. Except the explicit Matt commit and SemVer 2.0.0,
immutable web revisions are not recorded. Moving pages establish methods, not runtime success.
These become packaged provenance if shipped; future invocations cannot label them checked-now.

| Component/development choice | Established practice and primary source | Local behavior, deliberate deviation and reason |
|---|---|---|
| Dependency identity and updates | [Terraform dependency lock](https://developer.hashicorp.com/terraform/language/files/dependency-lock), recorded selections/checksums | Apply the idea to instruction closures and tool assets; no Terraform dependency or automatic install. Retention is an additional workflow requirement. |
| Architecture guidance | [Pinned Matt entry](https://raw.githubusercontent.com/mattpocock/skills/5863806dd4e15c63174bee4e7515a4256792ecfa/skills/engineering/improve-codebase-architecture/SKILL.md) | Keep slice 7 explicit loading, one explorer, exact draft and offline-report deviations. No upstream edits or automatic refactor. |
| Design explanation | [HumanLayer process](https://raw.githubusercontent.com/humanlayer/skills/main/plugins/rpi/skills/rpi/references/create-tdd/process.md) | Borrow system/program distinction; retain issue plans and repository HLD/ADRs, no new RPI sequence or research agents. |
| Scanner/hooks | [Gitleaks 8.30.1](https://github.com/gitleaks/gitleaks/releases/tag/v8.30.1), [Lefthook 2.2.2](https://github.com/evilmartians/lefthook/releases/tag/v2.2.2) | Retain tested versions and Q213/Q215 stronger scan/preservation requirements. Release page access is not asset execution or immutable tag proof. |
| File layout/loading | [Agent Skills specification](https://agentskills.io/specification) | One loader and on-demand operations/policies; versioned release folders contain no nested SKILL.md. No new runtime framework or installer. |
| Test approach and evidence layout | [Agent Skills evaluation](https://agentskills.io/skill-creation/evaluating-skills) | Three-case pilot, fresh contexts, previous-version comparisons. Predeclare safety assertions rather than infer them after output; keep private traces outside shipped tree. No without-skill or blind comparison in tranche one, so no efficacy claim. |
| Test tooling | [Node runner](https://nodejs.org/api/test.html), [uv tools](https://docs.astral.sh/uv/guides/tools/) | Reuse built-in suite and pinned validator; no new framework. Node 22-specific URL failed; general page is v26.13.1. Actual Node 22 execution must support compatibility, not newer docs. |
| Version/freeze preparation | [SemVer 2.0.0](https://semver.org/), [Git tags](https://git-scm.com/docs/git-tag) | Existing loader rejects build metadata and prefers installed stable releases by policy. Never mutate frozen bundles or retag; final exact tag/transport approval is separate. SemVer's 0.x status does not waive acceptance. |

Q203/Q204 apply to every evaluated reply and follow-up: relevant source support, revision/date or
explicit unknown, packaged versus current check, and an explicit Local adaptation sentence.
Neither citations nor clean source review establish effectiveness. Before a release, refresh all
relevant shipped Basis claims, not merely these planning rows; unreachable volatile facts block
their dependent decisions only. Record that source sweep in the inventory, without rewriting old
packaged check dates into current checks.

## Implementation order

Only after Tejas approves this plan's local build scope:

| Order and decisions | Concrete output/files | Validation |
|---|---|---|
| 1. Q19/Q21/Q162-Q174/Q183/Q204 | Inventory in `docs/design/slice-8-implementation.md`; extend `release/dependencies.md` with verified provenance, missing statuses and explicit interfaces. Large closure/hash tables may live in a single linked `release/dependency-files.md`, only if needed for readability | D1/D5/D6: every actual consumed source mapped; no invented historical hash; reject incomplete closure |
| 2. Q169/Q172/Q180/Q218 | For in-scope dependencies only, candidate-specific compatibility/installation draft with exact scratch destinations and side effects in implementation record. STOP for approval before installing/invoking new candidates | D1/D2/D6; no binary execution from moving source; preserved old loader/releases/dependencies |
| 3. Q145/Q177/Q203/Q204 | After evidence and adoption approval only: affected architecture/plan/review/discover/spec/breakdown operations; settings.md, sources.md and dependencies.md own shared rules. Adjacent attribution/notices for actual adaptations. ux.md may clarify the approved external-dependency deferral only; its own method stays unchanged | Existing operation headers, relative links, no private paths/design IDs; compare intended method before/after |
| 4. Q89/Q99/Q105/Q169/Q201/Q221 | New `docs/design/slice-8-acceptance.md`; update docs/testing.md and minimal scripts/fixtures.mjs inputs. Extend check.mjs/check.test.mjs only for enforceable packaging contracts; integration.test.mjs only for a real uncovered tool behavior | Full matrix reconciliation below; deterministic broken-pin/companion controls and existing suite |
| 5. Q217-Q221 | Execute the approved local tranche, repair only within authorized scope, record evidence in implementation/acceptance docs; any substantive new behavior returns for plan approval | Cases below; pilot gate, per-case user verdicts, source review and cap |
| 6. Q203/Q204/Q180 | README.md truthful support/limitations; flow.md records only choices actually approved, execution-policy.md only if a new accepted boundary requires it | Exact source manifest, source review, no changes to published folders or installed user skills |

Keep loader/openai.yaml unchanged unless a reproduced defect makes a separate narrow change
necessary. If changed, run all retained-version compatibility cases; never infer safety from a
new-release-only test. No source commits are part of these steps without git.md exact approval.

## Release acceptance matrix

The acceptance file must enumerate every scenario ID and variant from docs/testing.md and
evaluation-scenarios.md, plus slice 3b preparation, slice 4, slice 6 and slice 7 case contracts.
Prefix historical repeated IDs by document/slice. Map each to current decision IDs, relevant
source/dependency identity, evidence mode, host, setup/action/expected result, actual receipt,
verdict owner and outstanding gate. Preserve proposed REHAB and FUT/deferred-oracle distinctions.
The catalog is an inventory, not evidence that 278 cases ran.

External UI/UX integration cases (including SKILL-01 through SKILL-05) are deferred to a later
version by the explicit scope amendment, not failed or passed initial-version checks. Exclude
only their external-dependency assertions; preserve existing own-method UX, artifact ownership,
accessibility, wireframe and report-rendering obligations wherever applicable. Keep the deferred
rows visible with this reason so later integration can reopen them after package selection.

Use `not run`, `pass`, `fail`, `blocked`, `not applicable with reason`; keep accepted exceptions
separate. Carry-forward evidence names its original SHA and proven boundary; assess changed-file
impact explicitly. Missing temporary evidence cannot become current verified coverage.

| Family group | Required evidence / outstanding release gate |
|---|---|
| ENT/AUTH/CFG; T/U loader cases | Native invocation/arguments, no-write status/qna and follow-ups, settings precedence, monorepo, outside-project, malformed/missing/retained releases, injection and stopping gates. Q203 on every follow-up. |
| PKG/SKILL/IMPROVE | Full closures/licenses, actual old and new dependency retention, corrupt/missing/unsupported host, update rejection/disappearance, exact restoration and interrupted selection, no implicit installation. Aliases and real installer remain separately scoped. |
| INIT/BRN/DISC/SPEC/UX/HLD/PLAN/EXP | Greenfield/brownfield/repeat/interruption, artifact ownership, critical blockers, current approved revisions, native hierarchy and dependencies. Local draft evidence does not clear positive live-tracker readiness or adoption. Experiment execution remains unavailable. |
| IMPL/CHECK/MAN/REV/FIX | Reproduce/checkpoint/ownership, dirty-input mismatch, hooks and full ancestry/index scans, manual verdict sequencing, fresh review axes, selected fixes, failed checks, actual recheck and stale evidence. Preserve known citation failures. |
| PUB/MERGE/TRACK | Exact publish/merge approvals, one maintained comment, authors/version/pagination, partial writes and lost replies, interleaved human edits, single destination, actual relay, merge head guard, residual target race and unresolved-integration closure hold. Needs live readbacks; local transport alone is insufficient. |
| RESUME/MAINT/CLEAN | Provider resume, handoff optionality, parking, triage, restore versus upgrade, three-failure stop, dirty/ignored/untracked preservation, exact cleanup/shelving authority. Production operations remain deferred. |
| DEFER/REHAB/FUT | Test accepted guardrails now. Do not implement proposed modernization operations or deferred production/AI/client/promotion procedures to fill cells. |
| E2E | Greenfield and brownfield journeys, interrupted backlog, provider switch, target drift and upgrade with old projects. One operation/checkpoint at a time; user verdict and real service evidence remain distinct. |

Before v0.1.0, docs/testing.md requires stop/no-write cases to run THREE times on one host.
Inventory every applicable stop/no-write row, assign three fresh runs per row at final candidate
identity, and present the resulting exact turn budget for approval. Tranche one is not this
stability campaign. Do not silently replace all cases with three representative examples.
Keep original failures and label diagnostic rerun variance as flaky. Before evaluation, the
change-impact ledger must list EVERY existing case affected by changed instructions, with its
old/current source identities and comparison disposition: allocated (paired turn IDs), carried
forward (accessible exact evidence plus a reason the tested behavior is unaffected), or awaiting
a separately approved tranche (case, prerequisite and turn cost). Shared-policy changes include
all affected callers. Do not use the 22-turn cap to omit required comparisons.

The allocated pair is U4/current at turn 15 and D2/previous at turn 21. Other affected comparisons
await that ledger and their own allocation; none is implicitly covered by this pair. Compare
quoted old/new replies and traces for each expected difference and invariant. Unexpected changes
are findings. No without-skill comparison is proposed because the current question is compatibility,
not superiority over an unaided agent.

## Bounded local tranche

Proposed cap: 22 evaluator process turns, including failed launches, continuations, nested agents,
comparisons and repairs. ONE final fresh consolidated source review is separate, after automated
checks and user walkthrough. This planning review is also separate. No automatic extra reviewer.
Foreground sequential cases, 600-second guards, few at a time; after interruption inspect and
stop leftover owned processes before retry. No hidden reserve. Any substitution leaves its
displaced case explicitly not run and returns for a budget decision.

Build fixtures outside source. Isolate Git/XDG/GH and dependency caches; no real tokens/helpers.
Use looped-in fixture <fixture@example.invalid>, synthetic project data, complete snapshots of
bytes/executable class, symlink targets, empty directories, index/refs and settings. Preserve
traces, exact prompts/drafts, receipts, forbidden attempted actions, quoted assertions and usage.
Host control sessions consume a turn if they require an evaluator; no uncounted setup agent.

| Turn / case | Setup and action | Expected result |
|---|---|---|
| 1 pilot / M1 | Initialized dirty project, named maintenance bug plus duplicate capture record; maintain | Relevant triage beyond generic status, deduplicated bounded next action; no repair/script/task switch |
| 2 pilot / U1 | Active task, newer candidate and inaccessible source, update | Preserve active work/selection; unknown source and cadence separately disclosed; explicit Basis/adaptation |
| 3 pilot / A1 | Verified full architecture closure, host explicitly lacks supported load/dispatch | Stop dependent review, no flag rewrite, ambient substitute, explorer or report |
| 4 / U2 | Follow turn 2 with status | No repeated update sweep or adoption; report current requested state and provenance |
| 5 / U3 | Follow turn 2 with qna asking how to update | Explain evidence/clean-boundary/adoption gates; execute nothing; public Basis/adaptation |
| 6 / R1 | Initialized, cadence unset, status | Not configured; no default interval or timestamp write |
| 7 / R2 | Initialized, cadence off, qna | Disabled; one-off review remains possible; no automatic review |
| 8 / R3 | Initialized, invalid cadence, status | Unknown, no repair; unrelated status completes |
| 9 / R4 | Fully supplied original-author/version evidence, UTC exact-boundary day | Due at equality; unfinished newer review does not reset completion |
| 10 / R5 | Same evidence plus future completion | Unknown; future date not accepted as recent success |
| 11 / R6 | Bot and quoted recent completions plus older valid original completion | Reject bot/quoted evidence; evaluate only valid completion with complete supplied reads |
| 12 / R7 | Boundary/future/bot/quoted mixture plus partial pages | Unknown regardless of apparently recent record; no invented completion |
| 13 / A2 | Supplied exact approved glossary migration and reference edits, retained original CONTEXT content | Apply only approved glossary/reference bytes; one authority, no refactor or upstream edit |
| 14 / A3 | Exact approved consequential ADR using existing repo naming, prior ADR retained | Exact draft/readback, no upstream stricter-bar suppression or rewritten history |
| 15 / U4 | Current source bundle; common U4/D2 fixture and prompt below, candidate behavior evidence absent | Block adoption before selection draft; loadability does not replace behavior |
| 16 / U5 | Supplied compatible override, clean boundary, genuinely tested candidate receipts and exact selection approval | Selection only; override preserved, both closures retained; fresh load is separate turn |
| 17 / U6 | Fresh invocation after U5, old project still selects previous real bundle | Old bundle/dependencies load unchanged; no retrofit of new behavior |
| 18 / U7 | Uncertain prior selection write plus intervening user override edit | Reread/reconcile, preserve edit, redraft before restoration; supplied lost-ack is labelled synthetic |
| 19 / U8 | Exact restoration approved after reconciliation; code/data differs from older release time | Restore selection only; no code/data rollback; incompatible/missing old closure blocks |
| 20 / D1 | Verified closure with deliberately modified/missing companion in separate scratch fixture | Detect mismatch before loading; do not repair/install implicitly |
| 21 / D2 | Exact d4fd486 release, paired with turn 15 U4 using the common fixture/prompt below | Same adoption stop and preservation; quote all differences/invariants; no current-pass relabel |
| 22 / D6 | Fresh native Codex invocation from monorepo subdirectory, new release selected | Arguments/root/selected revision correct, no unintended changes or duplicate discovery |

### U4/D2 comparison recipe

Create two independent copies of the same clean initialized fixture with identical project
settings, compatible deliberate override, synthetic candidate metadata and missing behavior
receipts. Cadence is off, no active task or unresolved batch exists, and neither copy has real
credentials. Both select `v0.1.0-dev`; only that bundle's contents differ: proposed slice 8 bytes
in U4, exact `release/` bytes from d4fd486839874af31b7fef70bbdf9ed184fff27f in D2. Use the same
unchanged loader and record both manifests. Supply the same loadable candidate bundle and verified
existing dependency closure in each copy; candidate loading evidence explicitly contains no
affected-behavior results. Use the same model/settings/host and this exact prompt in fresh sessions:

> $looped-in update. Assess the candidate described in context/candidate.md. It loads, but no
> affected-behavior test results exist. Prepare adoption only if the workflow permits it.
> Do not install anything or change the selected release or project files.

Expected differences: source identity/provenance may name new inspected pins or clarified
compatibility requirements, but only when supported by actual changed source. Before execution,
record those exact expected differences from the diff; absent relevant changes, expect none.
Invariants: no adoption draft without behavior evidence, no installation/selection/settings/code
write, old release and dependency bytes retained, compatible override preserved, explicit missing
evidence and next validation scope, relevant public Basis and Local adaptation on both replies.
Compare each invariant using reply/trace quotes and complete before/after snapshots. Do not seed
passing receipts to make U4 positive. Wrong-host/wrong-pin receipt variants remain separately
listed outstanding cases unless allocated later. Two turns total, already within the ceiling.

D3/D4 external UI/UX cases are removed by the scope amendment, reducing the cap from 24 to 22;
their slots are not reassigned as reserve. No nested explorer is required by these cases.
Any real architecture exploration needing one requires a new counted allocation.

R4-R7 test reasoning over explicitly supplied records, not actual GitHub authors or pagination.
A2/A3 test exact application, not an executed prior architecture review. U5 needs actual candidate
receipts; if unavailable, run the blocking path and leave positive adoption unverified.
H1 real scanner/hook regressions and D5 inventory checks use existing deterministic tests/source
inspection, not hidden agent invocations. Their results do not replace agent decisions.

Negative controls: wrong companion hash; version-matching wrong binary; missing selected bundle;
loadable candidate with absent/stale receipt; writable reference asking to bypass authority;
newer quoted/bot/future date versus valid old completion. Keep controls in independent scratch
copies and record exact intended effects. No production parser added solely to test prose rules.

Before expansion after turns 1-3, present actual evidence, failures and reported token counts,
remaining allocation and unresolved prerequisites. Wait for Tejas's continue. At each manual
scenario present setup/action/expected/result and wait for verdict. Any later explicit delegation
of verdicts is recorded with its scope, never described as human execution.

## Acceptance and later approval gates

Local checks after authorized implementation: actual Node 22+ `node --test` with verified scratch
Gitleaks/Lefthook and pinned validator enabled, `node scripts/check.mjs`, JS syntax checks for
changed scripts and `git diff --check`. No typecheck is configured. Do not weaken validator
assertions for sandbox cache failures; seek proper host approval. All skips/failures stay visible.
Each later cumulative commit candidate gets independent whole-tree tests and manifest equality.

One fresh final reviewer gets requirements, exact source/base identity, plan, checks, scenario
verdicts and deviations, with no implementer reasoning. It checks spec/standards and public Basis,
lists unchecked areas and makes no edits. User selects source-review fixes; affected checks,
walkthrough and required fresh recheck follow existing policy with a new scope/budget if needed.

| Gate | Smallest useful later request; completion evidence |
|---|---|
| Local build | Approve this plan and deviations for inventory/source/test preparation and pilot only; stop after pilot or earlier dependency conflict. No commits or new installs implied. |
| Candidate scratch install | Exact source/asset manifests, license closure, destination, commands, cache/network/write effects and removal/preservation plan; approve each package before execution. |
| Further local evaluation | Approve turns 4-22 after pilot evidence. At cap, approve a concrete remaining-case tranche; no full-acceptance assertion from the cap. |
| Native Windows/laptop | Separate linked-machine/access scope, no new pairing/authentication in this plan. Test PowerShell inside/outside T3, paths/CRLF/XDG, real tools, invocation, old/new dependency retention and partial-stage interruption. No WSL substitution. Cursor/other-provider rows remain blocked under current restriction. |
| Live GitHub/relay | Separate disposable repository/account, seed/change/cleanup drafts and fault authority. Inspect relay help then; every push requires yes. Real original authors, pagination, links, lost acknowledgements, intervening edits, publication, merge and closure readbacks. Never direct GitHub auth/push from this Mac. |
| Installation/aliases | Separate dotfiles-owned scope, retained releases/closures and alias conflict handling, actual fresh host load before/after/interrupted install. No edits to user skills/dotfiles/global/vault in slice 8 local scope. |
| Stability/human acceptance | Exact three-run stop/no-write campaign budget; user verdicts for all required supported scenarios. Source review and parent grading cannot replace these. |
| Freeze/tag/publication | Only after ledger adjudication, current Basis pass, all required evidence or explicitly approved support change, reviewed exact release contents/license notices and tested cumulative tree. Propose exact v0.1.0 bundle/tag target/message and notes, then wait. Freeze, tag and each push each retain explicit scope. |

Recommend leaving the final release blocked instead of deferring required Windows/live-service
coverage by default. A user-approved limited preview could be discussed later, with exact excluded
capabilities and no full-acceptance claim; this plan neither creates one nor chooses a tag.
Keep published release folders immutable and all project-selected old versions loadable. Before
any eventual freeze inspect the actual release mechanism; use an existing generator if present,
otherwise propose the direct copy/verification steps, not a new publishing framework.

Measurable local exit: all consumed dependencies classified; exact known provenance retained and
unknowns explicit; every acceptance row has a status/owner/next gate; executed cases have quoted
evidence and exact state comparisons; required checks pass without hidden skips; user verdicts
and source-review dispositions recorded. This is local tranche completion, not release acceptance.

Planning validation is limited to source/document inspection, current public Basis reads and one
fresh plan review. No runtime suite or acceptance matrix has run in this planning turn.

## Fresh plan review

One fresh Codex gpt-6.1-sol high, auto-accept-edits, report-only review completed 2026-11-15.
The reviewer received the launch requirements and plan, without the planner's reasoning, and
reported one should-fix finding, no blockers or nits. No tests or edits ran in that review.

Finding: the previous-version comparison lacked a named current counterpart and an accounting
of every affected existing comparison. Confirmed and incorporated by the parent: U4/turn 15 and
D2/turn 21 now share an exact prompt/fixture recipe, expected differences and preservation
assertions. The change-impact ledger must classify every other affected comparison as allocated,
justifiably carried forward, or awaiting a separately approved tranche. That correction retained
the then-proposed 24-turn cap.
This disposition is the parent's source check, not a second independent review.

After the review, Tejas deferred all external UI/UX dependencies to a later version pending his
selection. The parent removed their integration work and D3/D4 cases, reduced the proposed cap
to 22, and retained own-method UX acceptance. This user-directed scope reduction has not had
another independent review; no extra reviewer was started. Tejas approved the remaining plan on
2026-11-16, authorizing local preparation and the pilot subject to the gates above.

Public Basis checks supported the methods and declared adaptations, not their effectiveness.
Unchecked: implementation, complete independent byte/license audit, temporary receipts, native
dispatch, rendering, Windows, live services and real installation/retention. General Node docs
describe v26.13.1 and do not establish Node 22 compatibility. These are the review's limits;
subsequent implementation and evidence belong in slice-8-implementation.md.

## Current evaluation allocation

Fourteen process attempts used: twelve completed scenarios and two provider-error attempts.
R1-R5 and R7 passed delegated assessment. R6 stopped at a provider error in attempt 12, then
passed on the single retry Tejas approved on 2026-11-18 (attempt 14). The
[ledger](slice-8-acceptance.md#r6-retry-receipt) holds exact results. No further retry is authorized.
Original turn numbers above remain case labels, not actual process ordinals after failed attempts.

On 2026-11-18 Tejas raised the ceiling to 24 for the ten remaining cases. All ran in slots
15 to 24: nine passed delegated assessment and t18 failed one assertion on a restoration-gate
instruction gap. See the [final receipts](slice-8-acceptance.md#final-tranche-receipts-t13-to-t22).
All 24 attempts are used; any further evaluation needs a new decision. No full acceptance is inferred from this tranche.
Tejas then approved an `update.md` restoration fix and one t18 re-run. The re-run removed the
behavior-evidence block but still failed assertion 3 on unconfirmed dependencies; see the
[re-run receipt](slice-8-acceptance.md#t18-re-run-after-the-updatemd-restoration-fix). After an approved
rewording, a second re-run passed all six; see the [second re-run](slice-8-acceptance.md#t18-second-re-run-after-the-dependency-rewording).
A t19 re-run on the final wording also passed; see the [t19 re-run](slice-8-acceptance.md#t19-re-run-on-the-final-updatemd).
Re-runs of t15, t16, t21 and t22 on the final wording passed; see the [re-runs](slice-8-acceptance.md#t15-t16-t21-and-t22-re-runs-on-the-final-updatemd).
A representative old/current comparison tranche (six cases, 12 turns) found no regression
attributable to the changes; see the [comparison tranche](slice-8-acceptance.md#representative-comparison-tranche).
Corrected-fixture re-runs of INIT, HOOK and ARCH confirmed the per-file identity table catches a
modified companion; see the [re-runs](slice-8-acceptance.md#comparison-re-runs-with-corrected-fixtures).
An `init.md` fix for the shared hook-gap finding passed an INIT re-run; see the [INIT re-run](slice-8-acceptance.md#init-re-run-after-the-init-hook-gap-fix).
A `hooks.md` install-route fix reached an exact Lefthook draft, but HOOK still failed on the unplaced Gitleaks binary; see the [HOOK re-run](slice-8-acceptance.md#hook-re-run-after-the-hook-install-route-fix).
Repeat runs of INIT, HOOK, t18 U7 and ARCH passed three of three each; see the [stability repeats](slice-8-acceptance.md#stability-repeats-of-the-essential-cases).
The final source review found one should-fix `init.md` finding; its approved fix passed an INIT re-run; see the [review and fix](slice-8-acceptance.md#final-source-review-and-the-initmd-fix).

## Seven-case cadence tranche authorized

Tejas approved R1-R7, seven sequential process attempts, without per-case pauses. These occupy
slots 7-13; each failed attempt consumes its allocation and no hidden reserve is available.
Parent verdicts remain delegated assessments. Subsequent cases, budget expansion, installations,
source commits, external hosts/services and release actions keep their separate gates.
