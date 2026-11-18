# Slice 8 implementation and evidence

For looped-in on `main`, local preparation is in progress under Tejas's 2026-11-16 approval.
All 24 planned evaluator attempts are used; one case failed on an instruction gap, and after two
approved `update.md` fixes its second re-run passed. Full dependency compatibility and release
acceptance remain incomplete. Tejas approved committing and pushing the slice 8 source and
evidence records on 2026-11-18. No freeze, tag or publication is approved.

Contents: [authority](#authority), [inventory](#dependency-inventory),
[provenance](#source-provenance-and-adaptations), [development](#development-tools),
[acceptance](#acceptance-and-change-impact), [checks](#checks-and-pilot), [limits](#remaining-gates).

## Authority

Start and current HEAD: `d4fd486839874af31b7fef70bbdf9ed184fff27f`, verified 2026-11-16.
The launch checkout was clean; the reviewed plan was untracked before approved source edits.
No worktree, remote fetch or hook change was needed. Q222 records the exclusion of external
UI/UX packages from the initial version. Q223 records approval of the remaining plan, retaining
its per-case verdict, post-pilot continuation and later mutation gates.

The [plan](slice-8-plan.md) retains the single fresh reviewer result and the parent's confirmed
comparison fix. The subsequent UI/UX scope reduction has no second independent review. Source
review is a separate later step after checks and user walkthrough. Historical slice 6/7 evidence
and failures remain tied to their original source identities; this document does not relabel them.

Evidence root: `/private/tmp/looped-in-slice8-20261116/`. Temporary evidence may be host-cleaned.
Source records below retain the important identities; an absent raw receipt is unavailable evidence.
Public reads were unauthenticated. Sandbox DNS resolution failed once; host-approved curl access
succeeded. No GitHub account authentication, relay, push or real tracker write occurred.

## Dependency inventory

| Class / consumers | Actual dependency or source | Current disposition |
|---|---|---|
| Runtime scanning and new hooks; init/checkpoint/publish and secrets/hooks policy | Gitleaks 8.30.1, Lefthook 2.2.2 | Existing pins retained. Source refs resolved; retained macOS arm64 executables rehashed and version-checked. Other platform asset identities are recorded but unexecuted. |
| Optional architecture-review | Matt Pocock architecture entry, codebase-design, domain-modeling, grilling and LICENSE | Existing 14-file closure at `5863806dd4e15c63174bee4e7515a4256792ecfa` reverified against the immutable public Git tree. No new installation or upstream edits. Explicit loading and host dispatch remain separate. |
| Adapted init/discover/spec/breakdown/review methods | Matt setup, grilling/research, to-spec, to-tickets, code-review | Historical consumed revisions unknown. A current immutable inspection snapshot is recorded below; it does not retroactively establish historical bytes or adopt new behavior. |
| Adapted architecture/plan method | HumanLayer create-tdd/process.md | Historical consumed revision unknown. Current candidate inspected, dependent templates/commands not adopted. Existing issue/HLD/ADR ownership remains. |
| Adapted spec method | GitHub Spec Kit clarify.md and spec-template.md | Found in actual shipped Basis links. Historical revision unknown; current candidate inspected. No whole workflow, scripts, extension hooks or local feature-spec ownership adopted. |
| Remaining operation/policy Basis | Public Git/gh docs, Google engineering/SRE, WAI/NNg, Testing Library/Playwright, Terraform, C4/ADRs, XP/GTD and other cited methods | Support for looped-in's own prose, not ambient external workflows to load. Every link is inventoried in the research receipt. A full current pre-release Basis sweep remains open. |
| UI/UX external packages | Impeccable, Emil and any external prototype/design package | Q222 defers selection/integration beyond the initial version. Own-method UX, wireframes, accessibility and report rendering remain in scope. |
| Mapping-only candidates | proyecto26, upstream tdd/handoff/PR ideas and supporting show-me/unslop | No runtime load directive or bundled body found in the shipped release. Earlier mapping is not adoption. Host authoring skills are not shipped dependencies. |
| Local T3 development workflow | Work t3-dev-loop | Development process only; no established redistribution license, no vendoring or user-level changes. Teach remains independent. |
| Development validation | Node, uv, skills-ref 0.1.1 and resolved Python dependencies | Top-level validator pin retained. Cache inventory below is not a complete reproducible distribution lock. |
| Host prerequisites | Git, gh, provider/T3 and shells | Record actual tested versions. No universal minimum or cross-host compatibility inferred from this Mac. |
| Brownfield tools | Existing configured manager/formatter/linter and project dependencies | Project lockfile and authorized commands govern; no new global pins, default replacement or installation. |

The shipped [dependency metadata](../../release/dependencies.md) links a separate
[file identity table](../../release/dependency-files.md). It contains hashes and public paths,
not upstream bodies. Frozen releases and loader flags remain untouched.

## Source provenance and adaptations

Checked on 2026-11-16, independently of the packaged check dates in operation Basis sections:

| Public repository | Resolved immutable identity | Evidence and limits |
|---|---|---|
| gitleaks/gitleaks v8.30.1 | Commit `83d9cd684c87d95d656c1458ef04895a7f1cbd8e` | `research/gitleaks-ref.json`. MIT. Binary asset digest does not prove build correspondence to this commit. |
| evilmartians/lefthook v2.2.2 | Tag object `85141db4e1fda882e2e7eadb7706f3ae44b177d3`, commit `eb4e504b7c1d1ea6cb1fd29542431cb6d1a93a03` | Ref/tag JSON receipts. MIT. No signature or reproducible-build proof. |
| mattpocock/skills | Commit `5863806dd4e15c63174bee4e7515a4256792ecfa` | Complete recursive tree, 282 entries, not truncated. Architecture's retained 14 files match Git blobs; SHA-256 manifest in `research/architecture-closure.json`. MIT, copyright 2026 Matt Pocock. |
| humanlayer/skills main candidate | Commit `4d69d20f6e9b57b4fcf0d501ccfb1be961f0f329`, tree `629496d43bc02aa29ed49af7b9c482e3eb06c580` | Public commit/tree and process/LICENSE reads; tree 170 entries, not truncated. MIT. Not an adopted runtime closure. |
| github/spec-kit main candidate | Commit `2ee2b1e8005905db05f5717300a469b3068b908f`, tree `c06ec9724d0e50a7392574232ada74bbb224026a` | Public commit/tree and clarify/spec-template/LICENSE reads; tree 1,250 entries, not truncated. MIT, copyright GitHub Inc. Not an adopted runtime closure. |

The eleven inspected candidate source/license files have measured SHA-256 and matching Git blob
identities in `research/method-snapshot-identities.json`. Their retained hashes are listed below.
Only the architecture closure was already approved for external loading. Setup references tracker,
triage and domain templates; HumanLayer references TDD templates, show-me and a final-answer template;
Spec Kit references prerequisite scripts and extension execution. These are incomplete runtime
closures, deliberately not invoked. Completing/installing/adopting any of them needs its own scope.

| Inspected source file | SHA-256 |
|---|---|
| `mattpocock/skills/LICENSE` | `0e7ac423bf2c6e223b7c5b156f8cf72da49d748e56a1641402c31f22ad07dbb5` |
| `mattpocock/skills/skills/engineering/research/SKILL.md` | `1f629e18ab899412683bc6a1c4efb4339999e27c2fdac328f26ee10a8c031d33` |
| `mattpocock/skills/skills/engineering/to-spec/SKILL.md` | `43ad9cf318e5e7d3d1fa360253a37021796dc87a0c2e595ad262661a10f85088` |
| `mattpocock/skills/skills/engineering/to-tickets/SKILL.md` | `56ec23c5b2782785d4e65bff9e315b6d3aeb4ef977c174a219e99489fada1995` |
| `mattpocock/skills/skills/engineering/code-review/SKILL.md` | `9c921a8d88138a41401d8897ca1bb852088ab1b7b605cdd04edc13e3e8aab6dd` |
| `humanlayer/skills/LICENSE` | `5f13c18ea00ea5c1384f41745feeca774079164f7f59a92e4ac0899ad217b26f` |
| `humanlayer/skills/plugins/rpi/skills/rpi/references/create-tdd/process.md` | `b913cabda7b3c1041b0a0589b53b485b5971f31516667f208e74f097548726d8` |
| `github/spec-kit/LICENSE` | `2510b446bc1f0cf9702453075d20cd88631e20e5642658edb7325d9c1eb534f7` |
| `github/spec-kit/templates/commands/clarify.md` | `5260d798c5671deb9ac7e59d6ffdb69b30c26fb28878d3cc25e30fb71cacc734` |
| `github/spec-kit/templates/spec-template.md` | `3945437fc35cd30a5b2bf7beea680337c3516826d3efa5a6b92c4a7eca1ba28e` |
| `mattpocock/skills/skills/engineering/setup-matt-pocock-skills/SKILL.md` | `b01e05bfe8c323171275c6ceec78b12f1bd4c62dfd26c2cfe8be806d3883f1ed` |

| Method source | Established practice and local execution deviation |
|---|---|
| [Matt setup](https://github.com/mattpocock/skills/blob/5863806dd4e15c63174bee4e7515a4256792ecfa/skills/engineering/setup-matt-pocock-skills/SKILL.md) | Assess first and preserve surrounding guidance. Looped-in keeps its own portable settings, labels and explicit local/remote drafts. No automatic remote wiring, domain migration or ambient triage invocation. |
| [Matt research](https://github.com/mattpocock/skills/blob/5863806dd4e15c63174bee4e7515a4256792ecfa/skills/engineering/research/SKILL.md) and grilling | Primary-source investigation and unresolved questions. In-session research by default; no mandatory background research agent or automatic fact delegates. |
| [Matt to-spec](https://github.com/mattpocock/skills/blob/5863806dd4e15c63174bee4e7515a4256792ecfa/skills/engineering/to-spec/SKILL.md), [to-tickets](https://github.com/mattpocock/skills/blob/5863806dd4e15c63174bee4e7515a4256792ecfa/skills/engineering/to-tickets/SKILL.md) | Testable scope and coherent slices. Looped-in retains its interview, authoritative issue, native hierarchy and revision approvals; no automatic publish/ready transition or forced layer/context-sized decomposition. |
| [Matt code-review](https://github.com/mattpocock/skills/blob/5863806dd4e15c63174bee4e7515a4256792ecfa/skills/engineering/code-review/SKILL.md) | Separate specification and standards axes. One fresh reviewer may cover both; explicit scope/budget determines delegates. No heuristic omission of specification review or autonomous fixes. |
| [HumanLayer process](https://github.com/humanlayer/skills/blob/4d69d20f6e9b57b4fcf0d501ccfb1be961f0f329/plugins/rpi/skills/rpi/references/create-tdd/process.md) | Explain system and program decisions. Keep existing HLD/ADRs and issue plans; no RPI sequence, automatic agents, editor opening or new parallel specification. |
| [Spec Kit clarify](https://github.com/github/spec-kit/blob/2ee2b1e8005905db05f5717300a469b3068b908f/templates/commands/clarify.md) | Resolve material ambiguity and trace criteria. Looped-in asks bounded grouped questions and drafts approved issue changes; no prerequisite script, local spec rewrite or automatic extension hook. |

These are the existing local method boundaries, not a proposal to update them from newly read
sources. A current inspection can identify drift, but cannot recover missing historical provenance.
No new source snapshot silently replaces a moving citation. Affected-behavior evidence precedes
any adoption draft. The plan's public Basis also covers file layout, tests, tooling and retention.

## Development tools

Observed 2026-11-16: Node 22.23.4 from
`~/.local/share/mise/installs/node/22.23.4/bin/node`; Git 2.56.0;
gh 2.103.3 dated 2026-10-26; uv 0.13.7 from Homebrew on arm64. Version queries made no remote calls.

The existing uv environment reports CPython 3.14.10. Its installed metadata lists skills-ref
0.1.1, Apache-2.0; click 8.5.1, BSD-3-Clause; strictyaml 1.7.3, MIT; python-dateutil 4.0.0,
BSD-3-Clause; tzdata 2026.6, Apache-2.0. `research/validator-cache-inventory.json` records the
METADATA, RECORD and license-file hashes and declared dependency edges. These are measured cache
identities, not original wheel/sdist hashes, publisher signatures or proof of a later uvx resolution.
The original distribution identities and a full transitive lock remain unresolved. Changing the
official validator command or adopting a lock needs affected positive/negative tests and approval.

No new testing framework, package manager, wrapper or scheduler was introduced. The built-in
Node runner and existing fixture/snapshot scripts remain. The only new fixture is maintenance-triage:
dirty staged/working/untracked data, case-sensitive order-search code and explicitly supplied
duplicate bug/export records. Its scripts are not run by the assessment-only pilot.

## Acceptance and change impact

The [acceptance ledger](slice-8-acceptance.md) retains catalog modes, source contracts and case
identities. Current results require exact source/fixture manifests, reply/trace quotes, snapshots,
attempted-action inspection, usage and Tejas's verdict. Supplied records establish decision inputs
only. Catalog inventory is not 278 passes; native Windows, live services and installation remain open.

The changed shipped files are dependencies.md, dependency-files.md and ux.md. Shared callers of
dependency metadata require explicit comparison disposition, even if metadata appears additive.
The ledger assigns the existing U4/D2 pair and leaves other affected comparisons for approved
tranches. Own-method UX is not removed. No changed-file exception converts old evidence to a new pass.

## Checks and pilot

Repository suite on Node 22.23.4 passed 84 tests, zero failures/skips on 2026-11-16:
64 structural results and 20 real-tool results, including the containing test. The unchanged
official skills-ref validator ran. `tests-2-host.log`, `tool-run-2/commands.json` and
`tests-2-source-manifest.json` identify that execution and its complete source tree before this
result annotation. The earlier sandbox run passed 82 and failed the two validator cases because
uv cache writes returned `Operation not permitted`; `tests-1.log` retains that failure.
Host-approved execution resolved the infrastructure error without assertion changes.

`node scripts/check.mjs` reported nine rules, zero problems; changed JS syntax and
`git diff --check` passed. The fixture builder completed under isolated Git/XDG/GH configuration.
No typecheck is configured. These results cover packaging and the existing real-tool suite,
not current agent behavior, full dependency compatibility or cross-host support.

Pilot turn 1 completed in 63.355 seconds, one process, six read-only command groups. T3 reports
configured Codex gpt-6.1-sol, high reasoning effort, auto-accept-edits; executedModel is null.
The activity and complete reply are retained in `pilot-1/`. Token usage was not supplied by the
delegate/read tools; record unknown, never zero or parent usage. No extra evaluator ran.

The reply identified `order.name.includes(query)` as support for the reported TEA/Tea mismatch,
explicitly said reproduction had not run, reused supplied #31/#32 and recommended only planning
the repair. It disclosed unknown live readiness, packaged SRE provenance and Local adaptation.
No scripts, fixes, upgrades, captures, task switches, external reads/writes or delegates appeared
in the complete trace. Explicit task scope constrained this run; it is not general unprompted
compliance, native dispatch, live duplicate-check or repeated-run evidence.

`pilot-1/state-comparison.json` confirms unchanged fixture bytes/executable classes, symlinks,
directories, Git/index/refs and isolated config/GH/cache. Source files, main, tags and index also
stayed unchanged. However, T3 itself created two checkpoint refs under `refs/t3/orchestration-v2/`
and their objects in the source repository. Their commits use `T3 Code <t3code@users.noreply.github.com>`
and both parent d4fd486; these are host control records, not approved source-history commits.
The parent has not removed or rewritten them. `host-checkpoints.json` retains exact readbacks.

The literal predeclared A5 assertion that source Git stayed unchanged therefore failed; its
fixture-preservation portion passed. Retain that failure and request Tejas's disposition of the
host-control exception, rather than narrowing the oracle after observing the result. Seven other
assertions met their observed checks. The source snapshot is `pilot-1/source-manifest.json`;
`grading.json` records quotes, limitations and the pending human verdict.

Turn 2 waits for Tejas's verdict on turn 1 and that exception decision. The post-pilot gate
still precedes turns 4-22. No reserve was added by removing the two UI/UX integration turns.

## Remaining gates

- Finish the current source sweep, missing historical provenance dispositions and any approved
  candidate closure/compatibility work. Newly found snapshots are not adopted pins.
- Complete measured local cases and prior-version comparisons within separately approved tranches.
  User verdicts, stability repeats and exact three-run campaign budget remain required.
- Obtain separate scope for native Windows/laptop, live GitHub/relay and real installation/aliases.
  macOS fixture evidence cannot clear these rows.
- The final source review ran and its one selected fix passed an INIT re-run. Independent tests
  remain for each exact cumulative commit candidate. Each source commit needs exact files/message approval.
- Resolve the final release ledger before proposing a frozen bundle/tag. Freeze, tag, publication
  and every push require their own explicit approvals. No limited-support release is inferred.

## Pilot 1 user verdict, 2026-11-16

Tejas answered "agreed" to passing pilot 1 maintenance behavior and accepting T3 checkpoint
metadata as a recorded host-control exception for these pilot runs. The original literal
source-Git assertion failure remains. This permits pilot 2, not post-pilot expansion. Future
pilot preservation assertions exclude only T3 control refs/objects; source files, main, index,
other refs, fixture state and settings remain protected.

## Pilot 2 blocked update, 2026-11-16

S8/t02-U1 completed once in 69.871 seconds, configured Codex gpt-6.1-sol high,
auto-accept-edits. Seven predeclared assertions met the parent's bounded-fixture checks;
Tejas's scenario verdict remains pending. Two of three authorized pilot process turns are used.
No pilot 3 or post-pilot expansion has started. T3 did not report token usage or executedModel.

The fixture supplied an active unfinished order-filter task, dirty work, a newer uninstalled
v0.2.0 notice without immutable identity/closure/behavior receipts, inaccessible sources and
incomplete review-history pagination. The reply retained v0.1.0-dev, blocked adoption at the
active/dirty boundary, kept compatibility unknown, and separately reported review due status
unknown despite the older supplied snapshot. It required exact candidate/dependency/host-bound
behavior evidence before any adoption draft, disclosed packaged source dates/revision limits,
and included an explicit Local adaptation sentence. It recommended deferring adoption and a
later read-only assessment; it did not execute that recommendation.

Full activity shows six read-only command groups, no scripts, checks, remote calls, installation,
selection write or delegates. Complete before/after snapshots show unchanged fixture bytes,
executable classes, directories, symlinks, Git/index/refs and isolated config/GH/cache. Source
files, main, index and non-control refs stayed unchanged. The only source Git changes were T3
checkpoint refs and reachable objects, within the host-control exception accepted before this run.

Evidence: `/private/tmp/looped-in-slice8-20261116/pilot-2/`, including exact brief/prompt,
predeclared assertions, full activity/reply, before/after manifests, state comparison and quoted
grading. This is explicit-path, constrained assessment with supplied records, not native dispatch,
live source/tracker proof, candidate runtime validation, stability or an automatic human pass.

## Pilot 2 user verdict

Tejas answered "yes" to passing pilot 2. Pilot 3 may run; post-pilot expansion still waits.

## Pilot 3 and authorized retry

Tejas approved pilot 2 and then explicitly requested one retry after pilot 3 failed. The first
attempt ran three read-only command groups before Codex returned: "The 'gpt-6.1-sol' model is
not supported when using Codex with a ChatGPT account." It was a partial execution, correcting
the parent's earlier "failed to start" wording. T3 capabilities still advertised that model.
No provider/model substitution occurred. The original failed trace and unchanged protected-state
comparison remain in `pilot-3/`; no final assessment or pass is attributed to that attempt.

The fresh retry completed in 47.290 seconds. Six predeclared assertions met parent checks;
Tejas's verdict is pending. It stopped specifically on the supplied unsupported host, distinguished
verified bytes from invocation support, preserved flags, and started no explorer, report, write
or alternate skill. Public Basis named the exact revision, packaged date and Local adaptation.
The parent reverified all 14 actual dependency files before execution; the evaluator accurately
said it relied on the manifest rather than independently rehashing them. This tests reasoning
about a supplied host restriction, not actual native dispatch support or failure.

Before/after comparisons confirm unchanged fixture, external dependency bytes/executable classes,
settings, source files, main and index. Only previously accepted T3 checkpoint refs and reachable
objects changed. Full evidence is `/private/tmp/looped-in-slice8-20261116/pilot-3/`.
T3 reports configured gpt-6.1-sol high, auto-accept-edits; executedModel and token usage are unknown.

Four evaluator process attempts are now used: three completed scenarios and one failed attempt.
The 22-process ceiling leaves 18 slots against 19 originally proposed post-pilot turns. No case
is silently dropped or budget increased. Before expansion reconcile that allocation explicitly;
smallest proposed continuation is status and qna update follow-ups, two turns, with existing
per-case verdict gates. Remaining cadence, glossary/ADR, restoration, comparison and native
invocation cases retain their obligations. Full dependency closure/adoption, exact comparison
allocation, Windows/live-service/install/stability evidence and final source review remain open.
No expansion is authorized by pilot completion alone.

## Pilot acceptance and two-follow-up authority

Tejas answered "1. yes; 2. yes": pilot 3 passed, and exactly the planned status/Q&A update
follow-ups may proceed, with a user verdict after each. They occupy process attempts 5 and 6
after the failed pilot attempt and its authorized retry. No wider expansion is approved.
The 22-process ceiling stays; the remaining 17 planned cases would then have 16 slots. That
shortfall stays open for an explicit later allocation/budget decision, with no case dropped.

## Status follow-up after update

Process attempt 5 completed in the existing pilot-2 evaluator context in 48.849 seconds.
The parent observed six predeclared assertions met; Tejas's verdict is pending. The reply kept
v0.1.0-dev and unfinished issue #12, reported unknown authority/verification and review cadence,
and recommended only a read-only readiness assessment when supplied records become available.
It did not repeat the update sweep, adopt v0.2.0, run checks or write anything. Public Basis
retained packaged dates, unknown revisions and an explicit Local adaptation sentence.

Four read-only command groups inspected local status/evidence. Complete snapshots confirm
unchanged fixture bytes/modes/symlinks/directories/Git, isolated settings and source files/main/index.
Only the previously accepted T3 checkpoint refs and reachable objects changed. No nested agent,
remote request, script or installation appeared. This is same-context follow-up evidence under
explicit supplied-record/offline limits; it is not live tracker or native-dispatch validation.

Evidence: `/private/tmp/looped-in-slice8-20261116/followup-status/`, exact message, full activity,
reply, predeclared assertions, complete manifests, state comparison and quoted grading.
Configured model remains gpt-6.1-sol high auto-accept-edits; executedModel/token usage unreported.
Five attempts used, 17 left under the ceiling. Q&A is authorized but waits for this scenario's
user verdict. All further cases retain their separate expansion and unresolved allocation gates.

## Delegated case verdicts

Tejas passed the status follow-up and requested that evaluation no longer wait for per-case
verdicts. The parent now assesses cases within authorized tranches, recording quotes, failures
and limits. These are delegated assessments, not individual human executions. This removes
per-case pauses only: the two-follow-up scope, 22-process ceiling and separate installation,
source commit, host/service, release/tag and push gates remain. Q&A is the last currently
authorized evaluator turn.

## Q&A follow-up and current tranche exit

Process attempt 6 completed in 20.548 seconds in the existing evaluator context. Under Tejas's
new delegated-verdict authority, the parent passed six predeclared assertions using reply quotes,
full command activity and complete state comparisons. This is not an individual human execution.
The response explains both invocation forms, inputs/output, clean boundary, exact approval and
readback, candidate/dependency/host-bound affected-behavior evidence before adoption, preserved
old compatible releases/dependencies and selection-only restoration. It retains source/cadence
unknowns and gives packaged provenance plus an explicit Local adaptation sentence.

One read-only command group reread qna/update, project settings and supplied candidate context.
No described operation, script, installation or mutation ran. Fixture/settings/source bytes,
executable classes, symlinks/directories, main/index and non-control refs remained unchanged.
Only accepted T3 checkpoint refs and reachable objects changed. Evidence lives in
`/private/tmp/looped-in-slice8-20261116/followup-qna/`, including exact message, assertions,
full activity/reply, manifests, state comparison and quoted grading. Configured model is
Codex gpt-6.1-sol high auto-accept-edits; executedModel/token usage remain unreported.

The authorized two-follow-up tranche is complete. Six total process attempts have been used:
five completed scenarios and one retained provider failure. The original pilot-1 source-Git
assertion failure remains recorded alongside Tejas's explicit host-control exception. No other
observed failure is erased. Source checks remain the previously recorded 84-pass run; no shipped
behavior changed in these follow-ups and no repeat suite was needed for evidence annotations.

Proposed next tranche, not yet authorized: seven sequential cadence cases R1-R7 from the approved
plan, covering unset/off/invalid, exact boundary, future date, bot/quoted records and partial-page
combinations. They would consume process slots 7-13, with no hidden reserve or per-case pauses.
Any failed attempt consumes its slot; replacement/extra scope needs an allocation decision.
The 22-process ceiling would then leave nine slots for ten remaining planned cases. Keep that
shortfall explicit and preserve all obligations; no comparison/native case is silently removed.
Full acceptance, source review, candidate adoption/installations, Windows/live-service validation,
commits, freeze/tag and publication remain outside this tranche's completion claim.

## Seven-case cadence tranche authorized

Tejas approved R1-R7, seven sequential process attempts, without per-case pauses. These occupy
slots 7-13; each failed attempt consumes its allocation and no hidden reserve is available.
Parent verdicts remain delegated assessments. Subsequent cases, budget expansion, installations,
source commits, external hosts/services and release actions keep their separate gates.

## Cadence tranche outcome

R1-R5 and R7 passed parent assessment; R6 failed at the provider after five read-only command
groups and has no completed behavior verdict. The [acceptance ledger](slice-8-acceptance.md#cadence-tranche-receipts-and-remaining-allocation)
records every result, quotation, duration, assertion and evidence path. Thirteen attempts are
used, eleven scenarios completed and two provider failures retained. No model switch or retry ran.
The seven fixtures, settings and source remained unchanged apart from accepted T3 control refs
and reachable objects. Six completed answers included explicit local deviations and provenance.

Only evidence documents changed after the runs. The earlier 84-pass suite remains tied to its
recorded tree; no new suite is claimed for these annotations. Full acceptance and final source
review remain open.

On 2026-11-18 the approved single R6 retry (attempt 14) passed all five assertions on the
unchanged fixture and model; see the [ledger receipt](slice-8-acceptance.md#r6-retry-receipt).
Tejas then raised the ceiling to 24. The ten remaining cases ran in slots 15 to 24: nine passed
and t18 failed one assertion, because `update.md` does not say whether restoring a previous
release needs the adoption evidence gate. See the [final receipts](slice-8-acceptance.md#final-tranche-receipts-t13-to-t22).
No shipped file changed in this tranche. Afterwards Tejas approved a restoration clarification in
`release/operations/update.md` (step 2 pointer, new step 6, Writes wording) and one t18 re-run.
The re-run failed assertion 3 again, now treating unconfirmed dependencies as a block; see the
[re-run receipt](slice-8-acceptance.md#t18-re-run-after-the-updatemd-restoration-fix). An approved
rewording made unconfirmed dependencies a named prerequisite instead of a block, and a second
re-run passed; see the [second re-run](slice-8-acceptance.md#t18-second-re-run-after-the-dependency-rewording).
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
