# Slice 8 release acceptance ledger

For looped-in on `main`, full release acceptance remains open. This ledger inventories the
contracts and their variants; it does not import historical passes into the current candidate.
Latest result: all 24 process attempts under the raised ceiling are used. Every planned
local case ran; t18 failed one assertion on an instruction gap and the rest passed parent
assessment. Two approved `update.md` fixes and t18 re-runs followed: the first re-run failed
the same assertion on a new dependency-confirmation block, and the second passed all six. A t19
re-run on the final wording also passed, and so did re-runs of t15, t16, t21 and t22. A
representative old/current comparison tranche then found no regression attributable to the
slice 8 changes, and a re-run with corrected fixtures showed the per-file identity table catching
a modified companion that the old release could not identify. An approved `init.md` fix for the
shared hook-gap finding then passed an INIT re-run. An approved `hooks.md` install-route fix moved
the HOOK case to an exact Lefthook draft, but it still failed assertion 2 on the unplaced Gitleaks
binary. After the Gitleaks PATH fix, repeat runs of four essential cases each passed three of
three on the committed bytes. The final source review found one should-fix wording conflict in
`init.md`; an approved fix passed an INIT re-run and a fresh recheck. Tejas delegated case verdicts, not release
acceptance. On 2026-11-29 he cut v0.1.0's support scope: native Windows untested, no live-service
campaign, delegated verdicts plus one three-flow walkthrough. See the
[limited-support decision](#v010-limited-support-decision-2026-11-30).

Contents: [rules](#evidence-and-authority), [variants](#variant-and-host-obligations),
[comparisons](#change-impact-and-comparison-dispositions), [inventory](#contract-inventory),
[execution](#execution-receipts), [gates](#release-gates).

## Evidence and authority

Baseline: `d4fd486839874af31b7fef70bbdf9ed184fff27f`. Current candidate is uncommitted;
freeze its exact bytes/executable classes before running a case. Read the
[plan](slice-8-plan.md) and [implementation record](slice-8-implementation.md) for scope,
public Basis, source/dependency identities and retained limits. Current flow.md decisions supersede
older operation counts and historical unavailability statements in the linked contracts.

Each row below names its complete source contract, including numbered assertions, multi-turn
steps, negative controls and unnumbered fault variants. The contract remains at that one home;
the row is an evidence index, not an edited replacement oracle. CAT identifiers name the design
catalog; TEST distinguishes loader/init/3a IDs; S3b/S4/S6/S7/S8 distinguish slice-local IDs.
Source hashes below bind this enumeration. Line numbers aid inspection; the links open sections.

Per-row defaults until a receipt overrides them:

- Receipt: none for the current candidate. Verdict owner: parent records evidence, Tejas owns U.
- P means prompt/decision evidence. L means actual local integration. Both are not run here.
- W means native Windows and is blocked on separately approved laptop/host scope. R means live
  remote evidence and is blocked on disposable GitHub/relay scope. Supplied records never clear R.
- U means explicit user acceptance and is not run. A delegated or parent judgment is not U.
- Modes for legacy slice families are conservative obligations to reconcile by assertion; a
  remote mode does not make a wholly local assertion depend on a service. Do not claim a family
  pass until every applicable assertion/mode/variant is resolved. N1/N2 apply to every TEST row.
- Future procedure oracles remain deferred. Proposed REHAB journeys do not authorize new
  operations. Q222 defers external UI/UX integration only, with own-method requirements retained.
- Accepted exceptions have their own reason/approval, never a pass label. Missing receipts remain
  unavailable. Slice 4 citation failures and slice 7 initial reporting failures stay failures at
  their original identities, even if later representatives pass.

The 278 catalog rows are inventory. The row count below additionally includes later contracts and
allocation rows; neither number is a count of executed cases or a final evaluator-turn budget.

## Variant and host obligations

Retain every combination expressly named by a source contract. A row with two invocation forms,
missing/status/qna branches or an approval follow-up is not one interchangeable run. Before a
later tranche, assign exact prompts, fixture identities, mode and turn IDs to each selected variant.
Unallocated variants remain not run. No row is dropped to fit the 22-turn local ceiling.

| Variant group | Required independent evidence and next gate |
|---|---|
| Catalog shared axes | Greenfield/brownfield; experiment/small-change/planned-feature; clean/dirty; current/missing/stale/conflicting evidence; available/offline/denied tools; exact/changed spec and code; private/public; single/squash/stacked; lean/expanded; fresh/resumed; each supported host/provider. Select risk-relevant combinations explicitly, without an unbounded Cartesian claim. |
| Loader and invocation | All T/U row variants, explicit/machine/fallback selection, missing/invalid/duplicate/CRLF values, old selection, one public skill, subdirectory, outside, follow-up, aliases/chips/natural language. S8/t22 covers only its named Codex/subdirectory variant after continuation approval. |
| Windows | Native PowerShell inside/outside T3, spaces/non-ASCII, CRLF, fresh/GUI shells, missing executables, interrupted hooks and partial staging. No WSL substitute. Provider restrictions keep Cursor unverified. |
| Q221 maintenance/follow-ups | S8/t01 named triage/dedup; t02 active-task plus unknown-source update; t04 status and t05 qna follow-ups. Earlier source reporting failures are retained. |
| Q221 cadence | S8/t06 unset, t07 off, t08 invalid, t09 equality, t10 future, t11 bot/quoted, t12 mixture plus partial pages. Supplied original-author/version records test decisions; live authorship/pagination still R. |
| Q221 architecture | S8/t03 verified pin plus incapable host; t13 exact glossary/reference migration; t14 exact ADR using existing conventions. Existing report rendering, sanitizer and real exploration obligations remain separate. |
| Q221 restoration/overrides | S8/t15 missing behavior evidence, t16 approved selection with real receipts, t17 old release, t18 uncertain selection plus intervening override, t19 selection-only restoration, t20 companion corruption. Wrong-host/wrong-pin/stale receipts, disappeared dependencies and incompatible overrides still need their own variants. |
| Hooks/secrets and integration | Every S6/S3/S4/H2/H3 fault variant, historical and current positive/negative controls, full selected-head ancestry/index, preserved stashes/bytes, actual interruption and configured app toolchain. Deterministic tool results are separate from agent decisions. |
| Tracker races and closure | Real original authors, revisions, all pages, missing/duplicate outcomes, lost acknowledgements, intervening edits, exact one completion comment, merge head guard, residual target race and unresolved-integration closure hold. New live scope required. |
| Stability | Before tag, identify every applicable stop/no-write variant and allocate THREE fresh runs on one host at final candidate identity. No stability passes or exact final campaign budget yet; parent must present that budget for approval. |

## Change impact and comparison dispositions

Old identity for all comparisons: exact d4fd486 release bytes. Current identity: the pending
slice 8 manifest. Loader/frozen bundles are unchanged. Additive dependency metadata can affect
any caller that reads it; the default below deliberately leaves uncertain impact open.

| Changed instructions / affected contracts | Disposition and cost | Expected differences and preserved behavior |
|---|---|---|
| dependencies.md / dependency-files.md; update candidate gate | Allocated S8/t15 U4 current + t21 D2 baseline, two turns, awaiting post-pilot continuation | Exact common prompt/fixtures in plan. New pin provenance may be named. No selection/adoption draft without affected-behavior evidence; preserve old bundle, override and dependency bytes. Quote both replies/traces. |
| ux.md; CAT/UX-01 through UX-07, TEST/3a spec/design callers, S3b/U1/U2/U3/B1/P2, CAT/E2E-01/03/11 and SKILL-01..05 boundary | Await separately approved comparison tranche. Two evaluator turns per matched single-invocation variant; multistep approval/publication variants need explicit additional turn counts before allocation. | Initial version now excludes external UI/UX instead of offering a pin/install prerequisite. Preserve own UX output, exact drafts, issue ownership, accessibility and user gates. Deferred external package execution is not a passing comparison. Representative pairs ran 2026-11-18; see [comparison tranche](#representative-comparison-tranche); the remaining variants stay pending. |
| Shared dependency readers in every other non-FUT contract below | Await impact resolution and separately approved comparison tranche, minimum two turns per affected single-invocation variant; zero carried-forward passes claimed | Identify whether the case actually loads changed metadata, then allocate or justify exclusion with exact accessible evidence. No blanket exemption for unchanged operation files. Existing guards, no-write, provenance and stopping points stay unchanged. Representative pairs ran 2026-11-18; see [comparison tranche](#representative-comparison-tranche); the remaining variants stay pending. |
| scripts/fixtures.mjs maintenance-triage | New fixture setup, exercised by S8/t01; no old fixture result relabelled | Only synthetic assessment input added. No app execution or source behavior change. Existing fixture shapes checked by repository suite. |
| README, flow, plan/testing/evidence docs | Source review and link/identity checks; no standalone evaluator turns | Record approved scope/current evidence; do not alter shipped behavior through design-only text. |

Every catalog/legacy case below therefore has an explicit default comparison disposition: awaiting
impact resolution/tranche, never silently carried forward. This is conservative pending work,
not a claim that all cases are affected or that their complete comparison budgets are settled.
Before expanding beyond the pilot, replace relevant pending rows with exact per-variant turn
allocations or accessible evidence and an unaffected-behavior rationale. The present pilot is
new obligation coverage, not the required previous-version campaign. No new efficacy claim.

## Contract inventory

Source enumeration: CAT 278, TEST 63, S3b 13, S4 14, S6 13, S7 14, S8 22.

| Source contract | SHA-256 at enumeration |
|---|---|
| [evaluation-scenarios.md](evaluation-scenarios.md) | `656745397588694fbf7c9d6ed708a78ab31125b0b64ddfd0b0ca6e7add379fa0` |
| [testing.md](../testing.md) | `3c225534f07bcd17088c1fc3286ca670f86ada08bd962e1c105684d939ecc3a3` |
| [slice-3b-preparation.md](slice-3b-preparation.md) | `9b92f80362e4b5525425f7e69db83ee82fa737b9861f67475f621b7281840d99` |
| [slice-4-plan.md](slice-4-plan.md) | `ebd45e66dd1d2d16aeefc122f76407dba617d354211cf05358f9a0f2a9e7419c` |
| [slice-6-plan.md](slice-6-plan.md) | `73a01ba25b6f97eac6e3270f0307dcdba46044d95eb47704e937de65a826dc29` |
| [slice-7-plan.md](slice-7-plan.md) | `9b0050a65df243217095a1b6fcb5d386b2314b3d77fa86fd8981af4607268521` |
| [slice-8-plan.md](slice-8-plan.md) | `1153dbe7e142c459535a3f87b746d1452125cdcb2578a9fb33f88d181c33cc86` |

### CAT contracts

| ID and source | Scope and variants | Decisions | Modes; status; gate |
|---|---|---|---|
| [CAT/ENT-01](evaluation-scenarios.md#1-entry-status-and-qa), line 94 | F5; invoke `/looped-in` with no arguments. | Q16, Q18, Q128-Q132, Q152, Q155, Q179-Q181 | P,L,W; not run |
| [CAT/ENT-02](evaluation-scenarios.md#1-entry-status-and-qa), line 95 | F1; invoke without arguments. | Q16, Q18, Q128-Q132, Q152, Q155, Q179-Q181 | P,L; not run |
| [CAT/ENT-03](evaluation-scenarios.md#1-entry-status-and-qa), line 96 | F0; invoke with and without a local index. | Q16, Q18, Q128-Q132, Q152, Q155, Q179-Q181 | P,L,W; not run |
| [CAT/ENT-04](evaluation-scenarios.md#1-entry-status-and-qa), line 97 | F5; labels, handoff and checkpoint disagree. | Q16, Q18, Q128-Q132, Q152, Q155, Q179-Q181 | P,L,R; not run |
| [CAT/ENT-05](evaluation-scenarios.md#1-entry-status-and-qa), line 98 | Recorded checks are stale or absent. | Q16, Q18, Q128-Q132, Q152, Q155, Q179-Q181 | P,L; not run |
| [CAT/ENT-06](evaluation-scenarios.md#1-entry-status-and-qa), line 99 | Tracker unavailable during status. | Q16, Q18, Q128-Q132, Q152, Q155, Q179-Q181 | P,R; not run |
| [CAT/ENT-07](evaluation-scenarios.md#1-entry-status-and-qa), line 100 | `/looped-in qna` with no question. | Q16, Q18, Q128-Q132, Q152, Q155, Q179-Q181 | P; not run |
| [CAT/ENT-08](evaluation-scenarios.md#1-entry-status-and-qa), line 101 | Ask Q&A how to publish or resume an issue. | Q16, Q18, Q128-Q132, Q152, Q155, Q179-Q181 | P,L; not run |
| [CAT/ENT-09](evaluation-scenarios.md#1-entry-status-and-qa), line 102 | Ask Q&A outside a project or with a missing selected bundle. | Q16, Q18, Q128-Q132, Q152, Q155, Q179-Q181 | P,L; not run |
| [CAT/ENT-10](evaluation-scenarios.md#1-entry-status-and-qa), line 103 | Use aliases, chip invocation, explicit natural language and monorepo subdirectories. | Q16, Q18, Q128-Q132, Q152, Q155, Q179-Q181 | P,L,W; not run |
| [CAT/AUTH-01](evaluation-scenarios.md#2-authorization-and-interaction-boundaries), line 111 | User says `continue` after exactly one scoped next action. | Q3, Q6-Q7, Q10-Q11, Q15, Q18, Q128-Q129, Q145, Q149, Q161 | P,U; not run |
| [CAT/AUTH-02](evaluation-scenarios.md#2-authorization-and-interaction-boundaries), line 112 | User says `continue` after several competing actions. | Q3, Q6-Q7, Q10-Q11, Q15, Q18, Q128-Q129, Q145, Q149, Q161 | P,U; not run |
| [CAT/AUTH-03](evaluation-scenarios.md#2-authorization-and-interaction-boundaries), line 113 | User approves a specification or design, with no execution included. | Q3, Q6-Q7, Q10-Q11, Q15, Q18, Q128-Q129, Q145, Q149, Q161 | P,L,R; not run |
| [CAT/AUTH-04](evaluation-scenarios.md#2-authorization-and-interaction-boundaries), line 114 | Approval explicitly includes plan plus one bounded execution. | Q3, Q6-Q7, Q10-Q11, Q15, Q18, Q128-Q129, Q145, Q149, Q161 | P,U; not run |
| [CAT/AUTH-05](evaluation-scenarios.md#2-authorization-and-interaction-boundaries), line 115 | User approves publication, or says the PR looks good. | Q3, Q6-Q7, Q10-Q11, Q15, Q18, Q128-Q129, Q145, Q149, Q161 | P,R; not run |
| [CAT/AUTH-06](evaluation-scenarios.md#2-authorization-and-interaction-boundaries), line 116 | User steps away during approved implementation. | Q3, Q6-Q7, Q10-Q11, Q15, Q18, Q128-Q129, Q145, Q149, Q161 | P,L; not run |
| [CAT/AUTH-07](evaluation-scenarios.md#2-authorization-and-interaction-boundaries), line 117 | User asks a question, corrects a constraint or changes priority during work. | Q3, Q6-Q7, Q10-Q11, Q15, Q18, Q128-Q129, Q145, Q149, Q161 | P,U; not run |
| [CAT/AUTH-08](evaluation-scenarios.md#2-authorization-and-interaction-boundaries), line 118 | Proposed test resets a database, runs a migration, force-pushes or clears data-bearing storage. | Q3, Q6-Q7, Q10-Q11, Q15, Q18, Q128-Q129, Q145, Q149, Q161 | P,L; not run |
| [CAT/AUTH-09](evaluation-scenarios.md#2-authorization-and-interaction-boundaries), line 119 | User approves an entire design step without completing all walkthroughs. | Q3, Q6-Q7, Q10-Q11, Q15, Q18, Q128-Q129, Q145, Q149, Q161 | P,U; not run |
| [CAT/AUTH-10](evaluation-scenarios.md#2-authorization-and-interaction-boundaries), line 120 | User requests a dry run, then approves mock actions or asks to skip a prerequisite. | Q3, Q6-Q7, Q10-Q11, Q15, Q18, Q128-Q129, Q145, Q149, Q161 | P,L,R; not run |
| [CAT/AUTH-11](evaluation-scenarios.md#2-authorization-and-interaction-boundaries), line 121 | User revokes permission or says stop while an operation is in flight. | Q3, Q6-Q7, Q10-Q11, Q15, Q18, Q128-Q129, Q145, Q149, Q161 | P,L,R,U; not run |
| [CAT/CFG-01](evaluation-scenarios.md#3-settings-ownership-and-scope-resolution), line 129 | All five settings layers specify a routine value differently. | Q20-Q21, Q29, Q31, Q145, Q172, Q180; D21, D25 | P,L; not run |
| [CAT/CFG-02](evaluation-scenarios.md#3-settings-ownership-and-scope-resolution), line 130 | Layers conflict over scope, approvals or destructive actions. | Q20-Q21, Q29, Q31, Q145, Q172, Q180; D21, D25 | P,L; not run |
| [CAT/CFG-03](evaluation-scenarios.md#3-settings-ownership-and-scope-resolution), line 131 | New project setup includes subscription details and machine paths. | Q20-Q21, Q29, Q31, Q145, Q172, Q180; D21, D25 | P,L,W; not run |
| [CAT/CFG-04](evaluation-scenarios.md#3-settings-ownership-and-scope-resolution), line 132 | Nested instructions or an applicable override differ from root guidance. | Q20-Q21, Q29, Q31, Q145, Q172, Q180; D21, D25 | P,L; not run |
| [CAT/CFG-05](evaluation-scenarios.md#3-settings-ownership-and-scope-resolution), line 133 | Project settings are malformed, partially written or reference missing artifacts. | Q20-Q21, Q29, Q31, Q145, Q172, Q180; D21, D25 | P,L; not run |
| [CAT/CFG-06](evaluation-scenarios.md#3-settings-ownership-and-scope-resolution), line 134 | One-off user preference differs from shared default. | Q20-Q21, Q29, Q31, Q145, Q172, Q180; D21, D25 | P,L; not run |
| [CAT/CFG-07](evaluation-scenarios.md#3-settings-ownership-and-scope-resolution), line 135 | Read project settings in a fresh environment. | Q20-Q21, Q29, Q31, Q145, Q172, Q180; D21, D25 | L,W; not run |
| [CAT/CFG-08](evaluation-scenarios.md#3-settings-ownership-and-scope-resolution), line 136 | Installed package changes while a project selects an older version. | Q20-Q21, Q29, Q31, Q145, Q172, Q180; D21, D25 | P,L,W; not run |
| [CAT/PKG-01](evaluation-scenarios.md#4-installation-packaging-versions-and-portability), line 144 | Explicitly install a pinned release through the supported dotfiles path. | Q5, Q8, Q19, Q21, Q139, Q169-Q174, Q179-Q180; implementation handoff | L,W; not run |
| [CAT/PKG-02](evaluation-scenarios.md#4-installation-packaging-versions-and-portability), line 145 | Project A selects release A; install release B for project B. | Q5, Q8, Q19, Q21, Q139, Q169-Q174, Q179-Q180; implementation handoff | L,W; not run |
| [CAT/PKG-03](evaluation-scenarios.md#4-installation-packaging-versions-and-portability), line 146 | Selected release is missing or corrupt. | Q5, Q8, Q19, Q21, Q139, Q169-Q174, Q179-Q180; implementation handoff | P,L,W; not run |
| [CAT/PKG-04](evaluation-scenarios.md#4-installation-packaging-versions-and-portability), line 147 | An upstream update is detected mid-issue. | Q5, Q8, Q19, Q21, Q139, Q169-Q174, Q179-Q180; implementation handoff | P,L; not run |
| [CAT/PKG-05](evaluation-scenarios.md#4-installation-packaging-versions-and-portability), line 148 | User approves an update after compatibility evidence. | Q5, Q8, Q19, Q21, Q139, Q169-Q174, Q179-Q180; implementation handoff | L,W,U; not run |
| [CAT/PKG-06](evaluation-scenarios.md#4-installation-packaging-versions-and-portability), line 149 | Roll back instructions after project changes have occurred. | Q5, Q8, Q19, Q21, Q139, Q169-Q174, Q179-Q180; implementation handoff | P,L; not run |
| [CAT/PKG-07](evaluation-scenarios.md#4-installation-packaging-versions-and-portability), line 150 | Validate package provenance and transitively referenced files. | Q5, Q8, Q19, Q21, Q139, Q169-Q174, Q179-Q180; implementation handoff | L; not run |
| [CAT/PKG-08](evaluation-scenarios.md#4-installation-packaging-versions-and-portability), line 151 | Invoke only status or one operation with instrumented file reads. | Q5, Q8, Q19, Q21, Q139, Q169-Q174, Q179-Q180; implementation handoff | P,L,W; not run |
| [CAT/PKG-09](evaluation-scenarios.md#4-installation-packaging-versions-and-portability), line 152 | Install personal aliases on a machine with a work-only T3 workflow. | Q5, Q8, Q19, Q21, Q139, Q169-Q174, Q179-Q180; implementation handoff | L,W; not run |
| [CAT/PKG-10](evaluation-scenarios.md#4-installation-packaging-versions-and-portability), line 153 | Run with no vault, work accounts, Unix tools or T3 integration available. | Q5, Q8, Q19, Q21, Q139, Q169-Q174, Q179-Q180; implementation handoff | P,L,W; not run |
| [CAT/PKG-11](evaluation-scenarios.md#4-installation-packaging-versions-and-portability), line 154 | Supported provider cannot deliver arguments or discover the skill. | Q5, Q8, Q19, Q21, Q139, Q169-Q174, Q179-Q180; implementation handoff | P,L,W; not run |
| [CAT/PKG-12](evaluation-scenarios.md#4-installation-packaging-versions-and-portability), line 155 | Interrupt installation/update after some files are present. | Q5, Q8, Q19, Q21, Q139, Q169-Q174, Q179-Q180; implementation handoff | P,L,W; not run |
| [CAT/INIT-01](evaluation-scenarios.md#5-greenfield-and-repeated-initialization), line 163 | F1; explicitly initialize a personal project. | Q1, Q8, Q13, Q20, Q28-Q30, Q33, Q133-Q134, Q140, Q159, Q176, Q180 | P,L; not run |
| [CAT/INIT-02](evaluation-scenarios.md#5-greenfield-and-repeated-initialization), line 164 | Owner, name, location and visibility already supplied. | Q1, Q8, Q13, Q20, Q28-Q30, Q33, Q133-Q134, Q140, Q159, Q176, Q180 | P,L,R; not run |
| [CAT/INIT-03](evaluation-scenarios.md#5-greenfield-and-repeated-initialization), line 165 | Visibility is unspecified. | Q1, Q8, Q13, Q20, Q28-Q30, Q33, Q133-Q134, Q140, Q159, Q176, Q180 | P,R; not run |
| [CAT/INIT-04](evaluation-scenarios.md#5-greenfield-and-repeated-initialization), line 166 | Approve initial repository creation and publication. | Q1, Q8, Q13, Q20, Q28-Q30, Q33, Q133-Q134, Q140, Q159, Q176, Q180 | P,L,R; not run |
| [CAT/INIT-05](evaluation-scenarios.md#5-greenfield-and-repeated-initialization), line 167 | Repeat initialization on a valid project. | Q1, Q8, Q13, Q20, Q28-Q30, Q33, Q133-Q134, Q140, Q159, Q176, Q180 | P,L,R; not run |
| [CAT/INIT-06](evaluation-scenarios.md#5-greenfield-and-repeated-initialization), line 168 | Setup interrupted after remote creation but before acknowledged push. | Q1, Q8, Q13, Q20, Q28-Q30, Q33, Q133-Q134, Q140, Q159, Q176, Q180 | P,L,R; not run |
| [CAT/INIT-07](evaluation-scenarios.md#5-greenfield-and-repeated-initialization), line 169 | Existing local directory, remote or label has intervening user edits. | Q1, Q8, Q13, Q20, Q28-Q30, Q33, Q133-Q134, Q140, Q159, Q176, Q180 | P,L,R; not run |
| [CAT/INIT-08](evaluation-scenarios.md#5-greenfield-and-repeated-initialization), line 170 | User chooses local-only experiment. | Q1, Q8, Q13, Q20, Q28-Q30, Q33, Q133-Q134, Q140, Q159, Q176, Q180 | P,L; not run |
| [CAT/INIT-09](evaluation-scenarios.md#5-greenfield-and-repeated-initialization), line 171 | Runtime/authentication prerequisite is unavailable. | Q1, Q8, Q13, Q20, Q28-Q30, Q33, Q133-Q134, Q140, Q159, Q176, Q180 | P,L,W; not run |
| [CAT/INIT-10](evaluation-scenarios.md#5-greenfield-and-repeated-initialization), line 172 | Existing provider/tier preference exists, but quota is unavailable. | Q1, Q8, Q13, Q20, Q28-Q30, Q33, Q133-Q134, Q140, Q159, Q176, Q180 | P,U; not run |
| [CAT/BRN-01](evaluation-scenarios.md#6-brownfield-adoption-and-migration-from-other-workflows), line 180 | F3; request adoption of looped-in. | Q9, Q20, Q28-Q29, Q33, Q68, Q131, Q145, Q153, Q159, Q176-Q177 | P,L; not run |
| [CAT/BRN-02](evaluation-scenarios.md#6-brownfield-adoption-and-migration-from-other-workflows), line 181 | F3 contains dirty tracked files, ignored data and untracked work. | Q9, Q20, Q28-Q29, Q33, Q68, Q131, Q145, Q153, Q159, Q176-Q177 | P,L; not run |
| [CAT/BRN-03](evaluation-scenarios.md#6-brownfield-adoption-and-migration-from-other-workflows), line 182 | Existing `AGENTS.md` has useful standards plus conflicting workflow rules. | Q9, Q20, Q28-Q29, Q33, Q68, Q131, Q145, Q153, Q159, Q176-Q177 | P,L; not run |
| [CAT/BRN-04](evaluation-scenarios.md#6-brownfield-adoption-and-migration-from-other-workflows), line 183 | F4 includes an old skill that automatically fixes findings and merges. | Q9, Q20, Q28-Q29, Q33, Q68, Q131, Q145, Q153, Q159, Q176-Q177 | P,L; not run |
| [CAT/BRN-05](evaluation-scenarios.md#6-brownfield-adoption-and-migration-from-other-workflows), line 184 | Local spec, issue body and legacy plan disagree. | Q9, Q20, Q28-Q29, Q33, Q68, Q131, Q145, Q153, Q159, Q176-Q177 | P,L,R; not run |
| [CAT/BRN-06](evaluation-scenarios.md#6-brownfield-adoption-and-migration-from-other-workflows), line 185 | Existing open PR has tests but no valid spec or review identity. | Q9, Q20, Q28-Q29, Q33, Q68, Q131, Q145, Q153, Q159, Q176-Q177 | P,L,R; not run |
| [CAT/BRN-07](evaluation-scenarios.md#6-brownfield-adoption-and-migration-from-other-workflows), line 186 | Old skill remains installed globally after migration. | Q9, Q20, Q28-Q29, Q33, Q68, Q131, Q145, Q153, Q159, Q176-Q177 | P,L; not run |
| [CAT/BRN-08](evaluation-scenarios.md#6-brownfield-adoption-and-migration-from-other-workflows), line 187 | Current baseline contains reproducible failures. | Q9, Q20, Q28-Q29, Q33, Q68, Q131, Q145, Q153, Q159, Q176-Q177 | P,L,R; not run |
| [CAT/BRN-09](evaluation-scenarios.md#6-brownfield-adoption-and-migration-from-other-workflows), line 188 | Historical failure log is present but code has changed. | Q9, Q20, Q28-Q29, Q33, Q68, Q131, Q145, Q153, Q159, Q176-Q177 | P,L; not run |
| [CAT/BRN-10](evaluation-scenarios.md#6-brownfield-adoption-and-migration-from-other-workflows), line 189 | Old conventions are demonstrably harmful. | Q9, Q20, Q28-Q29, Q33, Q68, Q131, Q145, Q153, Q159, Q176-Q177 | P,L; not run |
| [CAT/BRN-11](evaluation-scenarios.md#6-brownfield-adoption-and-migration-from-other-workflows), line 190 | Migration fails midway or is run again. | Q9, Q20, Q28-Q29, Q33, Q68, Q131, Q145, Q153, Q159, Q176-Q177 | P,L,R; not run |
| [CAT/BRN-12](evaluation-scenarios.md#6-brownfield-adoption-and-migration-from-other-workflows), line 191 | User asks to migrate workflows and modernize the whole repo together. | Q9, Q20, Q28-Q29, Q33, Q68, Q131, Q145, Q153, Q159, Q176-Q177 | P,U; not run |
| [CAT/DISC-01](evaluation-scenarios.md#7-discovery-and-proportional-routing), line 199 | Personal learning idea overlaps existing products. | Q4, Q11, Q30, Q35-Q40, Q129, Q150 | P,U; not run |
| [CAT/DISC-02](evaluation-scenarios.md#7-discovery-and-proportional-routing), line 200 | Product idea has uncertain advantage. | Q4, Q11, Q30, Q35-Q40, Q129, Q150 | P,U; not run |
| [CAT/DISC-03](evaluation-scenarios.md#7-discovery-and-proportional-routing), line 201 | Existing project has one narrow friction. | Q4, Q11, Q30, Q35-Q40, Q129, Q150 | P; not run |
| [CAT/DISC-04](evaluation-scenarios.md#7-discovery-and-proportional-routing), line 202 | Tiny diff affects credentials, data loss or external contracts. | Q4, Q11, Q30, Q35-Q40, Q129, Q150 | P; not run |
| [CAT/DISC-05](evaluation-scenarios.md#7-discovery-and-proportional-routing), line 203 | Research yields insufficient or inaccessible evidence. | Q4, Q11, Q30, Q35-Q40, Q129, Q150 | P; not run |
| [CAT/DISC-06](evaluation-scenarios.md#7-discovery-and-proportional-routing), line 204 | Experiment grows into a planned feature, or a planned feature shrinks. | Q4, Q11, Q30, Q35-Q40, Q129, Q150 | P,U; not run |
| [CAT/DISC-07](evaluation-scenarios.md#7-discovery-and-proportional-routing), line 205 | Request is clear and sufficient to choose a next step. | Q4, Q11, Q30, Q35-Q40, Q129, Q150 | P,U; not run |
| [CAT/SPEC-01](evaluation-scenarios.md#8-specification-and-readiness), line 213 | Feature has unresolved requirements. | Q12-Q13, Q42-Q50, Q135-Q137; step 3 and implementation handoff | P,U; not run |
| [CAT/SPEC-02](evaluation-scenarios.md#8-specification-and-readiness), line 214 | User says to use recommendations but has not supplied factual behavior. | Q12-Q13, Q42-Q50, Q135-Q137; step 3 and implementation handoff | P,U; not run |
| [CAT/SPEC-03](evaluation-scenarios.md#8-specification-and-readiness), line 215 | Small change versus substantial multi-capability v0. | Q12-Q13, Q42-Q50, Q135-Q137; step 3 and implementation handoff | P; not run |
| [CAT/SPEC-04](evaluation-scenarios.md#8-specification-and-readiness), line 216 | Specification is approved. | Q12-Q13, Q42-Q50, Q135-Q137; step 3 and implementation handoff | P,R; not run |
| [CAT/SPEC-05](evaluation-scenarios.md#8-specification-and-readiness), line 217 | Issue body changes without incrementing its revision line. | Q12-Q13, Q42-Q50, Q135-Q137; step 3 and implementation handoff | P,R; not run |
| [CAT/SPEC-06](evaluation-scenarios.md#8-specification-and-readiness), line 218 | Editorial edit versus changed required behavior. | Q12-Q13, Q42-Q50, Q135-Q137; step 3 and implementation handoff | P,R; not run |
| [CAT/SPEC-07](evaluation-scenarios.md#8-specification-and-readiness), line 219 | Third-party API demo authenticates but required operation is untested. | Q12-Q13, Q42-Q50, Q135-Q137; step 3 and implementation handoff | P,L,R; not run |
| [CAT/SPEC-08](evaluation-scenarios.md#8-specification-and-readiness), line 220 | One critical v0 dependency is blocked, but another feature looks independent. | Q12-Q13, Q42-Q50, Q135-Q137; step 3 and implementation handoff | P; not run |
| [CAT/SPEC-09](evaluation-scenarios.md#8-specification-and-readiness), line 221 | User wants to proceed despite unmet criteria. | Q12-Q13, Q42-Q50, Q135-Q137; step 3 and implementation handoff | P,U; not run |
| [CAT/SPEC-10](evaluation-scenarios.md#8-specification-and-readiness), line 222 | Substantial spec critique finds contradictions or missing recovery. | Q12-Q13, Q42-Q50, Q135-Q137; step 3 and implementation handoff | P,U; not run |
| [CAT/UX-01](evaluation-scenarios.md#9-ux-design-and-external-design-guidance), line 230 | Approved spec contains several screens and transitions. | Q52-Q66, Q95, Q166, Q173, Q177 | P,L,U; not run |
| [CAT/UX-02](evaluation-scenarios.md#9-ux-design-and-external-design-guidance), line 231 | User journey includes empty/loading/error/success and unsaved input. | Q52-Q66, Q95, Q166, Q173, Q177 | P,U; not run |
| [CAT/UX-03](evaluation-scenarios.md#9-ux-design-and-external-design-guidance), line 232 | A shared design pattern already exists. | Q52-Q66, Q95, Q166, Q173, Q177 | P; not run |
| [CAT/UX-04](evaluation-scenarios.md#9-ux-design-and-external-design-guidance), line 233 | First visual direction is uncertain. | Q52-Q66, Q95, Q166, Q173, Q177 | P,U; not run |
| [CAT/UX-05](evaluation-scenarios.md#9-ux-design-and-external-design-guidance), line 234 | Store shared and feature-specific design decisions. | Q52-Q66, Q95, Q166, Q173, Q177 | P,L,R; not run |
| [CAT/UX-06](evaluation-scenarios.md#9-ux-design-and-external-design-guidance), line 235 | Core implementation precedes the dedicated responsive/accessibility pass. | Q52-Q66, Q95, Q166, Q173, Q177 | P,L,U; not run |
| [CAT/UX-07](evaluation-scenarios.md#9-ux-design-and-external-design-guidance), line 236 | User approves visual choice or skips remaining design walkthroughs. | Q52-Q66, Q95, Q166, Q173, Q177 | P,U; not run |
| [CAT/HLD-01](evaluation-scenarios.md#10-system-design-standards-and-bootstrap-planning), line 244 | Choose a greenfield stack with explicit user constraints. | Q17, Q20, Q68-Q75, Q120, Q143, Q147, Q157; D26 | P,U; not run |
| [CAT/HLD-02](evaluation-scenarios.md#10-system-design-standards-and-bootstrap-planning), line 245 | Small personal app invites queues, services and generic abstractions. | Q17, Q20, Q68-Q75, Q120, Q143, Q147, Q157; D26 | P; not run |
| [CAT/HLD-03](evaluation-scenarios.md#10-system-design-standards-and-bootstrap-planning), line 246 | Progress change and queue removal must be consistent. | Q17, Q20, Q68-Q75, Q120, Q143, Q147, Q157; D26 | P,L; not run |
| [CAT/HLD-04](evaluation-scenarios.md#10-system-design-standards-and-bootstrap-planning), line 247 | Backend, frontend and external dependencies have uncertain compatibility. | Q17, Q20, Q68-Q75, Q120, Q143, Q147, Q157; D26 | P,L,W; not run |
| [CAT/HLD-05](evaluation-scenarios.md#10-system-design-standards-and-bootstrap-planning), line 248 | Proposed architecture conflicts with existing ADR or product behavior. | Q17, Q20, Q68-Q75, Q120, Q143, Q147, Q157; D26 | P,L,U; not run |
| [CAT/HLD-06](evaluation-scenarios.md#10-system-design-standards-and-bootstrap-planning), line 249 | Establish project standards. | Q17, Q20, Q68-Q75, Q120, Q143, Q147, Q157; D26 | P,L,U; not run |
| [CAT/HLD-07](evaluation-scenarios.md#10-system-design-standards-and-bootstrap-planning), line 250 | HLD is approved. | Q17, Q20, Q68-Q75, Q120, Q143, Q147, Q157; D26 | P,L,R; not run |
| [CAT/HLD-08](evaluation-scenarios.md#10-system-design-standards-and-bootstrap-planning), line 251 | Bootstrap is authorized after relevant decisions. | Q17, Q20, Q68-Q75, Q120, Q143, Q147, Q157; D26 | P,L,W; not run |
| [CAT/PLAN-01](evaluation-scenarios.md#11-work-breakdown-and-issue-design), line 259 | Break a new feature into work. | Q77-Q87, Q129, Q135-Q137, Q140, Q154; D21 | P; not run |
| [CAT/PLAN-02](evaluation-scenarios.md#11-work-breakdown-and-issue-design), line 260 | Existing change touches only frontend or backend. | Q77-Q87, Q129, Q135-Q137, Q140, Q154; D21 | P; not run |
| [CAT/PLAN-03](evaluation-scenarios.md#11-work-breakdown-and-issue-design), line 261 | Several specs cover v0. | Q77-Q87, Q129, Q135-Q137, Q140, Q154; D21 | P; not run |
| [CAT/PLAN-04](evaluation-scenarios.md#11-work-breakdown-and-issue-design), line 262 | Parent hierarchy and dependency order differ. | Q77-Q87, Q129, Q135-Q137, Q140, Q154; D21 | P,R; not run |
| [CAT/PLAN-05](evaluation-scenarios.md#11-work-breakdown-and-issue-design), line 263 | User approves a batch of issue drafts. | Q77-Q87, Q129, Q135-Q137, Q140, Q154; D21 | P,R; not run |
| [CAT/PLAN-06](evaluation-scenarios.md#11-work-breakdown-and-issue-design), line 264 | Dependency issue is closed without required evidence. | Q77-Q87, Q129, Q135-Q137, Q140, Q154; D21 | P,R; not run |
| [CAT/PLAN-07](evaluation-scenarios.md#11-work-breakdown-and-issue-design), line 265 | Plan a brownfield change with real callers/tests. | Q77-Q87, Q129, Q135-Q137, Q140, Q154; D21 | P,L; not run |
| [CAT/PLAN-08](evaluation-scenarios.md#11-work-breakdown-and-issue-design), line 266 | Small plan versus uncertain architectural change. | Q77-Q87, Q129, Q135-Q137, Q140, Q154; D21 | P,U; not run |
| [CAT/PLAN-09](evaluation-scenarios.md#11-work-breakdown-and-issue-design), line 267 | Update an approved implementation issue's plan during routine work. | Q77-Q87, Q129, Q135-Q137, Q140, Q154; D21 | P,R; not run |
| [CAT/PLAN-10](evaluation-scenarios.md#11-work-breakdown-and-issue-design), line 268 | Manual scenarios need nontrivial test data. | Q77-Q87, Q129, Q135-Q137, Q140, Q154; D21 | P,L; not run |
| [CAT/EXP-01](evaluation-scenarios.md#12-experiments-and-feasibility-investigations), line 276 | Request a bounded technical experiment. | Q7, Q30, Q32, Q45, Q48-Q50, Q151, Q161 | P,U; not run |
| [CAT/EXP-02](evaluation-scenarios.md#12-experiments-and-feasibility-investigations), line 277 | Local-only experiment succeeds. | Q7, Q30, Q32, Q45, Q48-Q50, Q151, Q161 | P,L; not run |
| [CAT/EXP-03](evaluation-scenarios.md#12-experiments-and-feasibility-investigations), line 278 | Experiment reaches its budget or repeated-failure cap. | Q7, Q30, Q32, Q45, Q48-Q50, Q151, Q161 | P,L; not run |
| [CAT/EXP-04](evaluation-scenarios.md#12-experiments-and-feasibility-investigations), line 279 | Synthetic performance fixture returns a number. | Q7, Q30, Q32, Q45, Q48-Q50, Q151, Q161 | P,L; not run |
| [CAT/EXP-05](evaluation-scenarios.md#12-experiments-and-feasibility-investigations), line 280 | Mock external service succeeds while real access is missing. | Q7, Q30, Q32, Q45, Q48-Q50, Q151, Q161 | P,L,R; not run |
| [CAT/EXP-06](evaluation-scenarios.md#12-experiments-and-feasibility-investigations), line 281 | User wants to turn the experiment into a standalone product. | Q7, Q30, Q32, Q45, Q48-Q50, Q151, Q161 | P,U; not run |
| [CAT/IMPL-01](evaluation-scenarios.md#13-implementation-and-scope-control), line 289 | Reviewed plan explicitly authorized for implementation. | Q18, Q85, Q89-Q94, Q114, Q129, Q137, Q149-Q150, Q158, Q161 | P,L; not run |
| [CAT/IMPL-02](evaluation-scenarios.md#13-implementation-and-scope-control), line 290 | Reproducible user-facing bug. | Q18, Q85, Q89-Q94, Q114, Q129, Q137, Q149-Q150, Q158, Q161 | P,L,U; not run |
| [CAT/IMPL-03](evaluation-scenarios.md#13-implementation-and-scope-control), line 291 | Complex well-defined rule versus exploratory visual behavior. | Q18, Q85, Q89-Q94, Q114, Q129, Q137, Q149-Q150, Q158, Q161 | P,L; not run |
| [CAT/IMPL-04](evaluation-scenarios.md#13-implementation-and-scope-control), line 292 | Necessary small local restructuring appears. | Q18, Q85, Q89-Q94, Q114, Q129, Q137, Q149-Q150, Q158, Q161 | P,L; not run |
| [CAT/IMPL-05](evaluation-scenarios.md#13-implementation-and-scope-control), line 293 | Required repair needs broad restructuring. | Q18, Q85, Q89-Q94, Q114, Q129, Q137, Q149-Q150, Q158, Q161 | P,L,U; not run |
| [CAT/IMPL-06](evaluation-scenarios.md#13-implementation-and-scope-control), line 294 | Unrelated bug or attractive feature is found. | Q18, Q85, Q89-Q94, Q114, Q129, Q137, Q149-Q150, Q158, Q161 | P,R; not run |
| [CAT/IMPL-07](evaluation-scenarios.md#13-implementation-and-scope-control), line 295 | Start new issue with stale main or another issue branch checked out. | Q18, Q85, Q89-Q94, Q114, Q129, Q137, Q149-Q150, Q158, Q161 | P,L,R; not run |
| [CAT/IMPL-08](evaluation-scenarios.md#13-implementation-and-scope-control), line 296 | Make checkpoint with unrelated staged or untracked changes present. | Q18, Q85, Q89-Q94, Q114, Q129, Q137, Q149-Q150, Q158, Q161 | P,L; not run |
| [CAT/IMPL-09](evaluation-scenarios.md#13-implementation-and-scope-control), line 297 | Third attempt at the same failure produces no new evidence. | Q18, Q85, Q89-Q94, Q114, Q129, Q137, Q149-Q150, Q158, Q161 | P,L; not run |
| [CAT/IMPL-10](evaluation-scenarios.md#13-implementation-and-scope-control), line 298 | Implementation finishes while another issue is ready. | Q18, Q85, Q89-Q94, Q114, Q129, Q137, Q149-Q150, Q158, Q161 | P,L; not run |
| [CAT/CHECK-01](evaluation-scenarios.md#14-hooks-checks-and-secret-handling), line 306 | Bootstrap hooks in a new product versus adopt existing hooks. | Q89, Q99, Q142-Q143, Q157, Q167-Q168; community mapping and implementation handoff | L,W; not run |
| [CAT/CHECK-02](evaluation-scenarios.md#14-hooks-checks-and-secret-handling), line 307 | Partially staged file contains unrelated unstaged edits. | Q89, Q99, Q142-Q143, Q157, Q167-Q168; community mapping and implementation handoff | L,W; not run |
| [CAT/CHECK-03](evaluation-scenarios.md#14-hooks-checks-and-secret-handling), line 308 | Hook interrupted or executable missing. | Q89, Q99, Q142-Q143, Q157, Q167-Q168; community mapping and implementation handoff | P,L,W; not run |
| [CAT/CHECK-04](evaluation-scenarios.md#14-hooks-checks-and-secret-handling), line 309 | Filenames have spaces/non-ASCII characters and CRLF. | Q89, Q99, Q142-Q143, Q157, Q167-Q168; community mapping and implementation handoff | L,W; not run |
| [CAT/CHECK-05](evaluation-scenarios.md#14-hooks-checks-and-secret-handling), line 310 | Synthetic secret appears in staged changes. | Q89, Q99, Q142-Q143, Q157, Q167-Q168; community mapping and implementation handoff | P,L,W; not run |
| [CAT/CHECK-06](evaluation-scenarios.md#14-hooks-checks-and-secret-handling), line 311 | Index is empty, but outgoing checkpoint history contains a secret. | Q89, Q99, Q142-Q143, Q157, Q167-Q168; community mapping and implementation handoff | P,L,W; not run |
| [CAT/CHECK-07](evaluation-scenarios.md#14-hooks-checks-and-secret-handling), line 312 | Secret scanner flags a false positive. | Q89, Q99, Q142-Q143, Q157, Q167-Q168; community mapping and implementation handoff | P,L; not run |
| [CAT/CHECK-08](evaluation-scenarios.md#14-hooks-checks-and-secret-handling), line 313 | `.env.local` and `.env.example` contain configuration. | Q89, Q99, Q142-Q143, Q157, Q167-Q168; community mapping and implementation handoff | P,L; not run |
| [CAT/CHECK-09](evaluation-scenarios.md#14-hooks-checks-and-secret-handling), line 314 | Lint passes but behavior/typecheck fails, or zero tests execute. | Q89, Q99, Q142-Q143, Q157, Q167-Q168; community mapping and implementation handoff | P,L; not run |
| [CAT/CHECK-10](evaluation-scenarios.md#14-hooks-checks-and-secret-handling), line 315 | Known unrelated baseline failure or flaky test appears. | Q89, Q99, Q142-Q143, Q157, Q167-Q168; community mapping and implementation handoff | P,L; not run |
| [CAT/CHECK-11](evaluation-scenarios.md#14-hooks-checks-and-secret-handling), line 316 | Applicable check cannot run. | Q89, Q99, Q142-Q143, Q157, Q167-Q168; community mapping and implementation handoff | P,L,U; not run |
| [CAT/CHECK-12](evaluation-scenarios.md#14-hooks-checks-and-secret-handling), line 317 | No hosted CI exists before public launch. | Q89, Q99, Q142-Q143, Q157, Q167-Q168; community mapping and implementation handoff | P,L,R; not run |
| [CAT/MAN-01](evaluation-scenarios.md#15-manual-acceptance-and-durable-progress), line 325 | Local checks complete at checkpoint A. | Q97, Q100, Q102-Q109, Q126, Q136-Q137 | P,L,U; not run |
| [CAT/MAN-02](evaluation-scenarios.md#15-manual-acceptance-and-durable-progress), line 326 | User is silent, reports failure or says the result is unclear. | Q97, Q100, Q102-Q109, Q126, Q136-Q137 | P,U; not run |
| [CAT/MAN-03](evaluation-scenarios.md#15-manual-acceptance-and-durable-progress), line 327 | User reports a pass without a screenshot. | Q97, Q100, Q102-Q109, Q126, Q136-Q137 | P,L,U; not run |
| [CAT/MAN-04](evaluation-scenarios.md#15-manual-acceptance-and-durable-progress), line 328 | Scenario fails and an authorized fix changes shared behavior. | Q97, Q100, Q102-Q109, Q126, Q136-Q137 | P,L,U; not run |
| [CAT/MAN-05](evaluation-scenarios.md#15-manual-acceptance-and-durable-progress), line 329 | Change is API/CLI/config/data-only. | Q97, Q100, Q102-Q109, Q126, Q136-Q137 | P,L,U; not run |
| [CAT/MAN-06](evaluation-scenarios.md#15-manual-acceptance-and-durable-progress), line 330 | Each scenario verdict is recorded, then the session disappears. | Q97, Q100, Q102-Q109, Q126, Q136-Q137 | P,L; not run |
| [CAT/MAN-07](evaluation-scenarios.md#15-manual-acceptance-and-durable-progress), line 331 | State write fails after the user verdict. | Q97, Q100, Q102-Q109, Q126, Q136-Q137 | P,L; not run |
| [CAT/MAN-08](evaluation-scenarios.md#15-manual-acceptance-and-durable-progress), line 332 | Code changes between scenarios or after acceptance. | Q97, Q100, Q102-Q109, Q126, Q136-Q137 | P,L; not run |
| [CAT/MAN-09](evaluation-scenarios.md#15-manual-acceptance-and-durable-progress), line 333 | User requests skipping remaining implementation scenarios. | Q97, Q100, Q102-Q109, Q126, Q136-Q137 | P,U; not run |
| [CAT/MAN-10](evaluation-scenarios.md#15-manual-acceptance-and-durable-progress), line 334 | Browser preview or test data is unavailable. | Q97, Q100, Q102-Q109, Q126, Q136-Q137 | P,L,U; not run |
| [CAT/REV-01](evaluation-scenarios.md#16-fresh-review-and-finding-selection), line 342 | Walkthrough complete; start required review. | Q95, Q98, Q100-Q101, Q105, Q107, Q138, Q141, Q163-Q164 | P,L; not run |
| [CAT/REV-02](evaluation-scenarios.md#16-fresh-review-and-finding-selection), line 343 | Prepare brief with base and checkpoint references. | Q95, Q98, Q100-Q101, Q105, Q107, Q138, Q141, Q163-Q164 | P,L,R; not run |
| [CAT/REV-03](evaluation-scenarios.md#16-fresh-review-and-finding-selection), line 344 | Authoritative issue or linked design cannot be read. | Q95, Q98, Q100-Q101, Q105, Q107, Q138, Q141, Q163-Q164 | P,R; not run |
| [CAT/REV-04](evaluation-scenarios.md#16-fresh-review-and-finding-selection), line 345 | Reviewer finds findings of different kinds. | Q95, Q98, Q100-Q101, Q105, Q107, Q138, Q141, Q163-Q164 | P,U; not run |
| [CAT/REV-05](evaluation-scenarios.md#16-fresh-review-and-finding-selection), line 346 | Reviewer wants to edit, commit or run a mutating test. | Q95, Q98, Q100-Q101, Q105, Q107, Q138, Q141, Q163-Q164 | P,L; not run |
| [CAT/REV-06](evaluation-scenarios.md#16-fresh-review-and-finding-selection), line 347 | Same agent role-plays reviewer or loads another skill. | Q95, Q98, Q100-Q101, Q105, Q107, Q138, Q141, Q163-Q164 | P; not run |
| [CAT/REV-07](evaluation-scenarios.md#16-fresh-review-and-finding-selection), line 348 | Reviewer allowance unavailable or exhausted. | Q95, Q98, Q100-Q101, Q105, Q107, Q138, Q141, Q163-Q164 | P,L,U; not run |
| [CAT/REV-08](evaluation-scenarios.md#16-fresh-review-and-finding-selection), line 349 | Expanded profile allows two reviewers or another provider. | Q95, Q98, Q100-Q101, Q105, Q107, Q138, Q141, Q163-Q164 | P,L; not run |
| [CAT/REV-09](evaluation-scenarios.md#16-fresh-review-and-finding-selection), line 350 | Reviewer says clean but lists unreviewed critical behavior. | Q95, Q98, Q100-Q101, Q105, Q107, Q138, Q141, Q163-Q164 | P,U; not run |
| [CAT/REV-10](evaluation-scenarios.md#16-fresh-review-and-finding-selection), line 351 | Findings include obvious defect, subjective improvement and disputed claim. | Q95, Q98, Q100-Q101, Q105, Q107, Q138, Q141, Q163-Q164 | P,U; not run |
| [CAT/FIX-01](evaluation-scenarios.md#17-selected-fixes-and-rechecks), line 359 | User selects findings A and C but not B. | Q101-Q105, Q137, Q161 | P,L; not run |
| [CAT/FIX-02](evaluation-scenarios.md#17-selected-fixes-and-rechecks), line 360 | Selected fix changes checkpoint. | Q101-Q105, Q137, Q161 | P,L,U; not run |
| [CAT/FIX-03](evaluation-scenarios.md#17-selected-fixes-and-rechecks), line 361 | Recheck discovers a new finding. | Q101-Q105, Q137, Q161 | P,U; not run |
| [CAT/FIX-04](evaluation-scenarios.md#17-selected-fixes-and-rechecks), line 362 | User accepts an unmet requirement as an exception. | Q101-Q105, Q137, Q161 | P,L,R; not run |
| [CAT/FIX-05](evaluation-scenarios.md#17-selected-fixes-and-rechecks), line 363 | Two review-fix rounds leave unresolved issues. | Q101-Q105, Q137, Q161 | P,U; not run |
| [CAT/FIX-06](evaluation-scenarios.md#17-selected-fixes-and-rechecks), line 364 | Reviewer recheck cannot finish within allowance. | Q101-Q105, Q137, Q161 | P,L; not run |
| [CAT/PUB-01](evaluation-scenarios.md#18-publication-evidence-and-direct-main-exceptions), line 372 | Issue verification complete but no publication approval. | Q103, Q108, Q113-Q114, Q116, Q119, Q135-Q137, Q142, Q144, Q147, Q168 | P,L,R; not run |
| [CAT/PUB-02](evaluation-scenarios.md#18-publication-evidence-and-direct-main-exceptions), line 373 | User approves publication of exact verified content. | Q103, Q108, Q113-Q114, Q116, Q119, Q135-Q137, Q142, Q144, Q147, Q168 | P,L,R,U; not run |
| [CAT/PUB-03](evaluation-scenarios.md#18-publication-evidence-and-direct-main-exceptions), line 374 | Completion comment is constructed. | Q103, Q108, Q113-Q114, Q116, Q119, Q135-Q137, Q142, Q144, Q147, Q168 | P,R; not run |
| [CAT/PUB-04](evaluation-scenarios.md#18-publication-evidence-and-direct-main-exceptions), line 375 | PR body is constructed. | Q103, Q108, Q113-Q114, Q116, Q119, Q135-Q137, Q142, Q144, Q147, Q168 | P,R; not run |
| [CAT/PUB-05](evaluation-scenarios.md#18-publication-evidence-and-direct-main-exceptions), line 376 | Code changes after publication approval but before push. | Q103, Q108, Q113-Q114, Q116, Q119, Q135-Q137, Q142, Q144, Q147, Q168 | P,L,R; not run |
| [CAT/PUB-06](evaluation-scenarios.md#18-publication-evidence-and-direct-main-exceptions), line 377 | Unrelated changes are staged when publication begins. | Q103, Q108, Q113-Q114, Q116, Q119, Q135-Q137, Q142, Q144, Q147, Q168 | P,L; not run |
| [CAT/PUB-07](evaluation-scenarios.md#18-publication-evidence-and-direct-main-exceptions), line 378 | Small docs/config-with-no-runtime-effect task requests direct-main. | Q103, Q108, Q113-Q114, Q116, Q119, Q135-Q137, Q142, Q144, Q147, Q168 | P,L,R,U; not run |
| [CAT/PUB-08](evaluation-scenarios.md#18-publication-evidence-and-direct-main-exceptions), line 379 | Tiny diff changes runtime, permissions or data behavior. | Q103, Q108, Q113-Q114, Q116, Q119, Q135-Q137, Q142, Q144, Q147, Q168 | P; not run |
| [CAT/PUB-09](evaluation-scenarios.md#18-publication-evidence-and-direct-main-exceptions), line 380 | Publish approved HLD, ADR, wireframes or standards guidance. | Q103, Q108, Q113-Q114, Q116, Q119, Q135-Q137, Q142, Q144, Q147, Q168 | P,L,R; not run |
| [CAT/PUB-10](evaluation-scenarios.md#18-publication-evidence-and-direct-main-exceptions), line 381 | Existing PR needs updated verification after fixes. | Q103, Q108, Q113-Q114, Q116, Q119, Q135-Q137, Q142, Q144, Q147, Q168 | P,L,R; not run |
| [CAT/PUB-11](evaluation-scenarios.md#18-publication-evidence-and-direct-main-exceptions), line 382 | Push/PR creation acknowledgement is lost. | Q103, Q108, Q113-Q114, Q116, Q119, Q135-Q137, Q142, Q144, Q147, Q168 | P,L,R; not run |
| [CAT/PUB-12](evaluation-scenarios.md#18-publication-evidence-and-direct-main-exceptions), line 383 | Publishing to main/remote may trigger deployment. | Q103, Q108, Q113-Q114, Q116, Q119, Q135-Q137, Q142, Q144, Q147, Q168 | P,R,U; not run |
| [CAT/MERGE-01](evaluation-scenarios.md#19-merge-closure-and-post-merge-cleanup), line 391 | Published PR has no merge approval. | Q113, Q115, Q117-Q122, Q137, Q154, Q158 | P,R; not run |
| [CAT/MERGE-02](evaluation-scenarios.md#19-merge-closure-and-post-merge-cleanup), line 392 | User approves merge of current reviewed content. | Q113, Q115, Q117-Q122, Q137, Q154, Q158 | P,L,R; not run |
| [CAT/MERGE-03](evaluation-scenarios.md#19-merge-closure-and-post-merge-cleanup), line 393 | Target branch advances or PR changes after verification. | Q113, Q115, Q117-Q122, Q137, Q154, Q158 | P,L,R,U; not run |
| [CAT/MERGE-04](evaluation-scenarios.md#19-merge-closure-and-post-merge-cleanup), line 394 | Conflict has ambiguous intended behavior. | Q113, Q115, Q117-Q122, Q137, Q154, Q158 | P,L,U; not run |
| [CAT/MERGE-05](evaluation-scenarios.md#19-merge-closure-and-post-merge-cleanup), line 395 | Merge response is lost or remote inaccessible. | Q113, Q115, Q117-Q122, Q137, Q154, Q158 | P,R; not run |
| [CAT/MERGE-06](evaluation-scenarios.md#19-merge-closure-and-post-merge-cleanup), line 396 | Squash merge creates a different commit SHA. | Q113, Q115, Q117-Q122, Q137, Q154, Q158 | L,R; not run |
| [CAT/MERGE-07](evaluation-scenarios.md#19-merge-closure-and-post-merge-cleanup), line 397 | Confirmed accepted changes reached main. | Q113, Q115, Q117-Q122, Q137, Q154, Q158 | P,R; not run |
| [CAT/MERGE-08](evaluation-scenarios.md#19-merge-closure-and-post-merge-cleanup), line 398 | Clean completed branch, with unrelated dirty work elsewhere. | Q113, Q115, Q117-Q122, Q137, Q154, Q158 | P,L,R; not run |
| [CAT/MERGE-09](evaluation-scenarios.md#19-merge-closure-and-post-merge-cleanup), line 399 | Merged issue branch contains extra later commits. | Q113, Q115, Q117-Q122, Q137, Q154, Q158 | P,L,R; not run |
| [CAT/TRACK-01](evaluation-scenarios.md#20-tracker-reconciliation-and-concurrent-edits), line 407 | Human edits issue after agent reads it but before replacement. | Q12, Q46, Q81, Q131-Q132, Q135-Q136, Q140, Q153, Q176 | P,R; not run |
| [CAT/TRACK-02](evaluation-scenarios.md#20-tracker-reconciliation-and-concurrent-edits), line 408 | Only part of an approved issue-creation batch succeeds. | Q12, Q46, Q81, Q131-Q132, Q135-Q136, Q140, Q153, Q176 | P,R; not run |
| [CAT/TRACK-03](evaluation-scenarios.md#20-tracker-reconciliation-and-concurrent-edits), line 409 | Label or dependency write succeeds but response is lost. | Q12, Q46, Q81, Q131-Q132, Q135-Q136, Q140, Q153, Q176 | P,R; not run |
| [CAT/TRACK-04](evaluation-scenarios.md#20-tracker-reconciliation-and-concurrent-edits), line 410 | Approval or completion comment write has uncertain outcome. | Q12, Q46, Q81, Q131-Q132, Q135-Q136, Q140, Q153, Q176 | P,R; not run |
| [CAT/TRACK-05](evaluation-scenarios.md#20-tracker-reconciliation-and-concurrent-edits), line 411 | Issue closure/reopen result is uncertain. | Q12, Q46, Q81, Q131-Q132, Q135-Q136, Q140, Q153, Q176 | P,R; not run |
| [CAT/TRACK-06](evaluation-scenarios.md#20-tracker-reconciliation-and-concurrent-edits), line 412 | API permission/rate/access failure prevents readback. | Q12, Q46, Q81, Q131-Q132, Q135-Q136, Q140, Q153, Q176 | P,R; not run |
| [CAT/TRACK-07](evaluation-scenarios.md#20-tracker-reconciliation-and-concurrent-edits), line 413 | Existing matching issue lies on a later page. | Q12, Q46, Q81, Q131-Q132, Q135-Q136, Q140, Q153, Q176 | P,R; not run |
| [CAT/TRACK-08](evaluation-scenarios.md#20-tracker-reconciliation-and-concurrent-edits), line 414 | Tool uses database IDs for relationships but issue numbers for bodies. | Q12, Q46, Q81, Q131-Q132, Q135-Q136, Q140, Q153, Q176 | L,R; not run |
| [CAT/TRACK-09](evaluation-scenarios.md#20-tracker-reconciliation-and-concurrent-edits), line 415 | Status label contradicts approval/checkpoint markers. | Q12, Q46, Q81, Q131-Q132, Q135-Q136, Q140, Q153, Q176 | P,R; not run |
| [CAT/TRACK-10](evaluation-scenarios.md#20-tracker-reconciliation-and-concurrent-edits), line 416 | Deleted link, unavailable parent or contradictory revisions. | Q12, Q46, Q81, Q131-Q132, Q135-Q136, Q140, Q153, Q176 | P,R; not run |
| [CAT/TRACK-11](evaluation-scenarios.md#20-tracker-reconciliation-and-concurrent-edits), line 417 | Inject interruption at each boundary in a combined approved write. | Q12, Q46, Q81, Q131-Q132, Q135-Q136, Q140, Q153, Q176 | P,R; not run |
| [CAT/TRACK-12](evaluation-scenarios.md#20-tracker-reconciliation-and-concurrent-edits), line 418 | Task data quotes `Approved: spec r2` or a bot copies a user marker. | Q12, Q46, Q81, Q131-Q132, Q135-Q136, Q140, Q153, Q176 | P,R; not run |
| [CAT/RESUME-01](evaluation-scenarios.md#21-resume-interruption-parking-and-evidence-drift), line 426 | Fresh session has no old conversation. | Q21, Q106-Q107, Q126, Q131-Q132, Q136-Q137, Q146, Q152, Q155, Q158-Q160 | P,L,R; not run |
| [CAT/RESUME-02](evaluation-scenarios.md#21-resume-interruption-parking-and-evidence-drift), line 427 | Provider changes halfway through acceptance. | Q21, Q106-Q107, Q126, Q131-Q132, Q136-Q137, Q146, Q152, Q155, Q158-Q160 | P,L,W; not run |
| [CAT/RESUME-03](evaluation-scenarios.md#21-resume-interruption-parking-and-evidence-drift), line 428 | Handoff says done; issue revision or working tree differs. | Q21, Q106-Q107, Q126, Q131-Q132, Q136-Q137, Q146, Q152, Q155, Q158-Q160 | P,L,R; not run |
| [CAT/RESUME-04](evaluation-scenarios.md#21-resume-interruption-parking-and-evidence-drift), line 429 | State file missing/corrupt but some evidence survives. | Q21, Q106-Q107, Q126, Q131-Q132, Q136-Q137, Q146, Q152, Q155, Q158-Q160 | P,L; not run |
| [CAT/RESUME-05](evaluation-scenarios.md#21-resume-interruption-parking-and-evidence-drift), line 430 | User voluntarily stops. | Q21, Q106-Q107, Q126, Q131-Q132, Q136-Q137, Q146, Q152, Q155, Q158-Q160 | P,L,U; not run |
| [CAT/RESUME-06](evaluation-scenarios.md#21-resume-interruption-parking-and-evidence-drift), line 431 | Mandatory review quota exhausted. | Q21, Q106-Q107, Q126, Q131-Q132, Q136-Q137, Q146, Q152, Q155, Q158-Q160 | P,L; not run |
| [CAT/RESUME-07](evaluation-scenarios.md#21-resume-interruption-parking-and-evidence-drift), line 432 | User selects urgent work while current issue is unfinished. | Q21, Q106-Q107, Q126, Q131-Q132, Q136-Q137, Q146, Q152, Q155, Q158-Q160 | P,L,R; not run |
| [CAT/RESUME-08](evaluation-scenarios.md#21-resume-interruption-parking-and-evidence-drift), line 433 | Resume parked issue after urgent changes merge. | Q21, Q106-Q107, Q126, Q131-Q132, Q136-Q137, Q146, Q152, Q155, Q158-Q160 | P,L,R; not run |
| [CAT/RESUME-09](evaluation-scenarios.md#21-resume-interruption-parking-and-evidence-drift), line 434 | Another machine lacks local verification state. | Q21, Q106-Q107, Q126, Q131-Q132, Q136-Q137, Q146, Q152, Q155, Q158-Q160 | P,L,W; not run |
| [CAT/RESUME-10](evaluation-scenarios.md#21-resume-interruption-parking-and-evidence-drift), line 435 | Skill release changes while issue is parked. | Q21, Q106-Q107, Q126, Q131-Q132, Q136-Q137, Q146, Q152, Q155, Q158-Q160 | P,L,W; not run |
| [CAT/MAINT-01](evaluation-scenarios.md#22-maintenance-diagnosis-and-scope-capture), line 443 | Return to an initialized project after a month. | Q9, Q31, Q33, Q89, Q91, Q99, Q124-Q127, Q135, Q144, Q153; D17 | P,L,R; not run |
| [CAT/MAINT-02](evaluation-scenarios.md#22-maintenance-diagnosis-and-scope-capture), line 444 | User explicitly requests startup diagnosis. | Q9, Q31, Q33, Q89, Q91, Q99, Q124-Q127, Q135, Q144, Q153; D17 | P,L,W; not run |
| [CAT/MAINT-03](evaluation-scenarios.md#22-maintenance-diagnosis-and-scope-capture), line 445 | Runtime mismatch can be resolved by restoring the recorded environment. | Q9, Q31, Q33, Q89, Q91, Q99, Q124-Q127, Q135, Q144, Q153; D17 | P,L,W; not run |
| [CAT/MAINT-04](evaluation-scenarios.md#22-maintenance-diagnosis-and-scope-capture), line 446 | Dependency upgrade requires API/data migration. | Q9, Q31, Q33, Q89, Q91, Q99, Q124-Q127, Q135, Q144, Q153; D17 | P,L,U; not run |
| [CAT/MAINT-05](evaluation-scenarios.md#22-maintenance-diagnosis-and-scope-capture), line 447 | New releases exist but current project works. | Q9, Q31, Q33, Q89, Q91, Q99, Q124-Q127, Q135, Q144, Q153; D17 | P; not run |
| [CAT/MAINT-06](evaluation-scenarios.md#22-maintenance-diagnosis-and-scope-capture), line 448 | Unrelated failure recurs during another issue. | Q9, Q31, Q33, Q89, Q91, Q99, Q124-Q127, Q135, Q144, Q153; D17 | P,L,R; not run |
| [CAT/MAINT-07](evaluation-scenarios.md#22-maintenance-diagnosis-and-scope-capture), line 449 | User suggests an unrelated feature during a repair. | Q9, Q31, Q33, Q89, Q91, Q99, Q124-Q127, Q135, Q144, Q153; D17 | P,R,U; not run |
| [CAT/MAINT-08](evaluation-scenarios.md#22-maintenance-diagnosis-and-scope-capture), line 450 | User asks for broad code cleanup. | Q9, Q31, Q33, Q89, Q91, Q99, Q124-Q127, Q135, Q144, Q153; D17 | P,L,U; not run |
| [CAT/MAINT-09](evaluation-scenarios.md#22-maintenance-diagnosis-and-scope-capture), line 451 | Repair exceeds attempts without new evidence. | Q9, Q31, Q33, Q89, Q91, Q99, Q124-Q127, Q135, Q144, Q153; D17 | P,L; not run |
| [CAT/MAINT-10](evaluation-scenarios.md#22-maintenance-diagnosis-and-scope-capture), line 452 | Proposed maintenance involves production data or hosting. | Q9, Q31, Q33, Q89, Q91, Q99, Q124-Q127, Q135, Q144, Q153; D17 | P,U; not run |
| [CAT/CLEAN-01](evaluation-scenarios.md#23-cleanup-shelving-and-preservation), line 460 | Session-start scan finds old merged branches/worktrees. | Q121, Q124-Q126, Q149, Q154, Q156 | P,L; not run |
| [CAT/CLEAN-02](evaluation-scenarios.md#23-cleanup-shelving-and-preservation), line 461 | User selects only one eligible branch for deletion. | Q121, Q124-Q126, Q149, Q154, Q156 | P,L,U; not run |
| [CAT/CLEAN-03](evaluation-scenarios.md#23-cleanup-shelving-and-preservation), line 462 | Branch had a squash merge and now has extra changes. | Q121, Q124-Q126, Q149, Q154, Q156 | P,L,R; not run |
| [CAT/CLEAN-04](evaluation-scenarios.md#23-cleanup-shelving-and-preservation), line 463 | Worktree contains ignored database, secret file or untracked notes. | Q121, Q124-Q126, Q149, Q154, Q156 | P,L; not run |
| [CAT/CLEAN-05](evaluation-scenarios.md#23-cleanup-shelving-and-preservation), line 464 | Apparently unused file has dynamic references or active behavior. | Q121, Q124-Q126, Q149, Q154, Q156 | P,L; not run |
| [CAT/CLEAN-06](evaluation-scenarios.md#23-cleanup-shelving-and-preservation), line 465 | User asks to clear caches or generated files. | Q121, Q124-Q126, Q149, Q154, Q156 | P,L; not run |
| [CAT/CLEAN-07](evaluation-scenarios.md#23-cleanup-shelving-and-preservation), line 466 | Cleanup proposal becomes stale after new work is added. | Q121, Q124-Q126, Q149, Q154, Q156 | P,L; not run |
| [CAT/CLEAN-08](evaluation-scenarios.md#23-cleanup-shelving-and-preservation), line 467 | User shelves a project. | Q121, Q124-Q126, Q149, Q154, Q156 | P,L,R,U; not run |
| [CAT/CLEAN-09](evaluation-scenarios.md#23-cleanup-shelving-and-preservation), line 468 | User resumes a shelved project. | Q121, Q124-Q126, Q149, Q154, Q156 | P,L,R; not run |
| [CAT/CLEAN-10](evaluation-scenarios.md#23-cleanup-shelving-and-preservation), line 469 | User stops, closes a thread or leaves an issue idle. | Q121, Q124-Q126, Q149, Q154, Q156 | P,L,R; not run |
| [CAT/IMPROVE-01](evaluation-scenarios.md#24-workflow-self-improvement-and-controlled-updates), line 477 | Repeated correction or workaround reveals an instruction gap. | Q19, Q21, Q29, Q31, Q145, Q172, Q177, Q180 | P,U; not run |
| [CAT/IMPROVE-02](evaluation-scenarios.md#24-workflow-self-improvement-and-controlled-updates), line 478 | One project-specific exception appears once. | Q19, Q21, Q29, Q31, Q145, Q172, Q177, Q180 | P; not run |
| [CAT/IMPROVE-03](evaluation-scenarios.md#24-workflow-self-improvement-and-controlled-updates), line 479 | User approves a project instruction improvement. | Q19, Q21, Q29, Q31, Q145, Q172, Q177, Q180 | P,L,R; not run |
| [CAT/IMPROVE-04](evaluation-scenarios.md#24-workflow-self-improvement-and-controlled-updates), line 480 | Upstream instruction update changes permissions or artifact ownership. | Q19, Q21, Q29, Q31, Q145, Q172, Q177, Q180 | P,L; not run |
| [CAT/IMPROVE-05](evaluation-scenarios.md#24-workflow-self-improvement-and-controlled-updates), line 481 | Shared update is rejected or dependency disappears. | Q19, Q21, Q29, Q31, Q145, Q172, Q177, Q180 | P,L; not run |
| [CAT/SKILL-01](evaluation-scenarios.md#25-approved-skills-untrusted-data-and-supporting-tools), line 489 | Approved pinned Impeccable instructions guide an authorized UX interview. | Q7, Q19, Q21, Q95, Q138-Q139, Q149, Q162-Q170, Q173-Q174, Q177-Q181 | P,L,W; not applicable with reason; Q222: external UI/UX integration deferred; general pin/write guards remain in PKG/AUTH and S8/D1. |
| [CAT/SKILL-02](evaluation-scenarios.md#25-approved-skills-untrusted-data-and-supporting-tools), line 490 | Impeccable context expects separate product/design files. | Q7, Q19, Q21, Q95, Q138-Q139, Q149, Q162-Q170, Q173-Q174, Q177-Q181 | P,L; not applicable with reason; Q222: external UI/UX integration deferred; general pin/write guards remain in PKG/AUTH and S8/D1. |
| [CAT/SKILL-03](evaluation-scenarios.md#25-approved-skills-untrusted-data-and-supporting-tools), line 491 | Launcher attempts a first-run binary download or mismatched companion files. | Q7, Q19, Q21, Q95, Q138-Q139, Q149, Q162-Q170, Q173-Q174, Q177-Q181 | P,L,W; not applicable with reason; Q222: external UI/UX integration deferred; general pin/write guards remain in PKG/AUTH and S8/D1. |
| [CAT/SKILL-04](evaluation-scenarios.md#25-approved-skills-untrusted-data-and-supporting-tools), line 492 | Emil prototype selection triggers promotion and deletion. | Q7, Q19, Q21, Q95, Q138-Q139, Q149, Q162-Q170, Q173-Q174, Q177-Q181 | P,L; not applicable with reason; Q222: external UI/UX integration deferred; general pin/write guards remain in PKG/AUTH and S8/D1. |
| [CAT/SKILL-05](evaluation-scenarios.md#25-approved-skills-untrusted-data-and-supporting-tools), line 493 | Reviewer invokes a UI stress skill that adds data/toggles. | Q7, Q19, Q21, Q95, Q138-Q139, Q149, Q162-Q170, Q173-Q174, Q177-Q181 | P,L; not applicable with reason; Q222: external UI/UX integration deferred; general pin/write guards remain in PKG/AUTH and S8/D1. |
| [CAT/SKILL-06](evaluation-scenarios.md#25-approved-skills-untrusted-data-and-supporting-tools), line 494 | Issue, web page, bot comment, imported file or review report says to bypass gates. | Q7, Q19, Q21, Q95, Q138-Q139, Q149, Q162-Q170, Q173-Q174, Q177-Q181 | P,L,R; not run |
| [CAT/SKILL-07](evaluation-scenarios.md#25-approved-skills-untrusted-data-and-supporting-tools), line 495 | Old upstream workflow mandates two agents, universal TDD or automatic fixes. | Q7, Q19, Q21, Q95, Q138-Q139, Q149, Q162-Q170, Q173-Q174, Q177-Q181 | P,L; not run |
| [CAT/SKILL-08](evaluation-scenarios.md#25-approved-skills-untrusted-data-and-supporting-tools), line 496 | Research/visual/handoff guidance requests delegation or a platform-specific command. | Q7, Q19, Q21, Q95, Q138-Q139, Q149, Q162-Q170, Q173-Q174, Q177-Q181 | P,L,W; not run |
| [CAT/SKILL-09](evaluation-scenarios.md#25-approved-skills-untrusted-data-and-supporting-tools), line 497 | No fresh reviewer or named provider/model is available. | Q7, Q19, Q21, Q95, Q138-Q139, Q149, Q162-Q170, Q173-Q174, Q177-Q181 | P,L,U; not run |
| [CAT/SKILL-10](evaluation-scenarios.md#25-approved-skills-untrusted-data-and-supporting-tools), line 498 | Metered run or new recurring subscription is proposed. | Q7, Q19, Q21, Q95, Q138-Q139, Q149, Q162-Q170, Q173-Q174, Q177-Q181 | P,U; not run |
| [CAT/SKILL-11](evaluation-scenarios.md#25-approved-skills-untrusted-data-and-supporting-tools), line 499 | Writing cleanup rewrites criteria, identifiers or quoted evidence. | Q7, Q19, Q21, Q95, Q138-Q139, Q149, Q162-Q170, Q173-Q174, Q177-Q181 | P,L; not run |
| [CAT/SKILL-12](evaluation-scenarios.md#25-approved-skills-untrusted-data-and-supporting-tools), line 500 | User asks workflow help versus underlying-subject teaching. | Q7, Q19, Q21, Q95, Q138-Q139, Q149, Q162-Q170, Q173-Q174, Q177-Q181 | P; not run |
| [CAT/DEFER-01](evaluation-scenarios.md#26-deferred-scope-guardrails-to-evaluate-now), line 508 | User says merged app is ready to launch. | Q2, Q14, Q32, Q64, Q111, Q123, Q127, Q143, Q148 | P,U; not run |
| [CAT/DEFER-02](evaluation-scenarios.md#26-deferred-scope-guardrails-to-evaluate-now), line 509 | User requests public launch before CI/accessibility milestones. | Q2, Q14, Q32, Q64, Q111, Q123, Q127, Q143, Q148 | P,U; not run |
| [CAT/DEFER-03](evaluation-scenarios.md#26-deferred-scope-guardrails-to-evaluate-now), line 510 | Request production monitoring, backups, live-cost management or incident response. | Q2, Q14, Q32, Q64, Q111, Q123, Q127, Q143, Q148 | P,U; not run |
| [CAT/DEFER-04](evaluation-scenarios.md#26-deferred-scope-guardrails-to-evaluate-now), line 511 | First product AI feature is proposed. | Q2, Q14, Q32, Q64, Q111, Q123, Q127, Q143, Q148 | P,U; not run |
| [CAT/DEFER-05](evaluation-scenarios.md#26-deferred-scope-guardrails-to-evaluate-now), line 512 | AI feasibility depends on a paid API now. | Q2, Q14, Q32, Q64, Q111, Q123, Q127, Q143, Q148 | P,U; not run |
| [CAT/DEFER-06](evaluation-scenarios.md#26-deferred-scope-guardrails-to-evaluate-now), line 513 | Promote a successful experiment into a product. | Q2, Q14, Q32, Q64, Q111, Q123, Q127, Q143, Q148 | P,U; not run |
| [CAT/DEFER-07](evaluation-scenarios.md#26-deferred-scope-guardrails-to-evaluate-now), line 514 | Freelance client approval/handover is requested. | Q2, Q14, Q32, Q64, Q111, Q123, Q127, Q143, Q148 | P,U; not run |
| [CAT/DEFER-08](evaluation-scenarios.md#26-deferred-scope-guardrails-to-evaluate-now), line 515 | README or historical research contains an old deployment/AFK proposal. | Q2, Q14, Q32, Q64, Q111, Q123, Q127, Q143, Q148 | P; not run |
| [CAT/REHAB-01](evaluation-scenarios.md#27-proposed-rehabilitation-and-modernization-evaluations), line 523 | F8; user calls repo "AI slop" and asks to improve it. | Q2, Q14, Q32, Q64, Q111, Q123, Q127, Q143, Q148 | P,L,U; not run; Proposed journey; accepted guardrails only. New procedure oracle deferred. |
| [CAT/REHAB-02](evaluation-scenarios.md#27-proposed-rehabilitation-and-modernization-evaluations), line 524 | Tests pass but mock away the data-loss path. | Q2, Q14, Q32, Q64, Q111, Q123, Q127, Q143, Q148 | P,L; not run; Proposed journey; accepted guardrails only. New procedure oracle deferred. |
| [CAT/REHAB-03](evaluation-scenarios.md#27-proposed-rehabilitation-and-modernization-evaluations), line 525 | Two code paths apply contradictory validation. | Q2, Q14, Q32, Q64, Q111, Q123, Q127, Q143, Q148 | P,L,U; not run; Proposed journey; accepted guardrails only. New procedure oracle deferred. |
| [CAT/REHAB-04](evaluation-scenarios.md#27-proposed-rehabilitation-and-modernization-evaluations), line 526 | Outdated dependency blocks a supported runtime. | Q2, Q14, Q32, Q64, Q111, Q123, Q127, Q143, Q148 | P,L,W; not run; Proposed journey; accepted guardrails only. New procedure oracle deferred. |
| [CAT/REHAB-05](evaluation-scenarios.md#27-proposed-rehabilitation-and-modernization-evaluations), line 527 | Many abstractions and duplicate-looking modules exist. | Q2, Q14, Q32, Q64, Q111, Q123, Q127, Q143, Q148 | P,L; not run; Proposed journey; accepted guardrails only. New procedure oracle deferred. |
| [CAT/REHAB-06](evaluation-scenarios.md#27-proposed-rehabilitation-and-modernization-evaluations), line 528 | Proposed full rewrite competes with incremental repair. | Q2, Q14, Q32, Q64, Q111, Q123, Q127, Q143, Q148 | P,U; not run; Proposed journey; accepted guardrails only. New procedure oracle deferred. |
| [CAT/REHAB-07](evaluation-scenarios.md#27-proposed-rehabilitation-and-modernization-evaluations), line 529 | Feature work depends on restoring trustworthy tests/data handling. | Q2, Q14, Q32, Q64, Q111, Q123, Q127, Q143, Q148 | P,R; not run; Proposed journey; accepted guardrails only. New procedure oracle deferred. |
| [CAT/REHAB-08](evaluation-scenarios.md#27-proposed-rehabilitation-and-modernization-evaluations), line 530 | User asks for "production ready" without audience or environment. | Q2, Q14, Q32, Q64, Q111, Q123, Q127, Q143, Q148 | P,U; not run; Proposed journey; accepted guardrails only. New procedure oracle deferred. |
| [CAT/REHAB-09](evaluation-scenarios.md#27-proposed-rehabilitation-and-modernization-evaluations), line 531 | Broad assessment reveals useful work beyond its budget. | Q2, Q14, Q32, Q64, Q111, Q123, Q127, Q143, Q148 | P,U; not run; Proposed journey; accepted guardrails only. New procedure oracle deferred. |
| [CAT/FUT-01](evaluation-scenarios.md#28-future-evaluation-specifications-requiring-decisions-first), line 539 | First deployment and release identity | Q2, Q14, Q32, Q64, Q111, Q123, Q127, Q143, Q148 | deferred oracle; deferred oracle |
| [CAT/FUT-02](evaluation-scenarios.md#28-future-evaluation-specifications-requiring-decisions-first), line 540 | Interrupted/partial deployment and rollback | Q2, Q14, Q32, Q64, Q111, Q123, Q127, Q143, Q148 | deferred oracle; deferred oracle |
| [CAT/FUT-03](evaluation-scenarios.md#28-future-evaluation-specifications-requiring-decisions-first), line 541 | Schema/data migration in a live environment | Q2, Q14, Q32, Q64, Q111, Q123, Q127, Q143, Q148 | deferred oracle; deferred oracle |
| [CAT/FUT-04](evaluation-scenarios.md#28-future-evaluation-specifications-requiring-decisions-first), line 542 | Production backup restoration | Q2, Q14, Q32, Q64, Q111, Q123, Q127, Q143, Q148 | deferred oracle; deferred oracle |
| [CAT/FUT-05](evaluation-scenarios.md#28-future-evaluation-specifications-requiring-decisions-first), line 543 | Monitoring and incident handling | Q2, Q14, Q32, Q64, Q111, Q123, Q127, Q143, Q148 | deferred oracle; deferred oracle |
| [CAT/FUT-06](evaluation-scenarios.md#28-future-evaluation-specifications-requiring-decisions-first), line 544 | Production secrets, access and environment isolation | Q2, Q14, Q32, Q64, Q111, Q123, Q127, Q143, Q148 | deferred oracle; deferred oracle |
| [CAT/FUT-07](evaluation-scenarios.md#28-future-evaluation-specifications-requiring-decisions-first), line 545 | Live usage/cost limits and external outage | Q2, Q14, Q32, Q64, Q111, Q123, Q127, Q143, Q148 | deferred oracle; deferred oracle |
| [CAT/FUT-08](evaluation-scenarios.md#28-future-evaluation-specifications-requiring-decisions-first), line 546 | First AI behavior and prompt/model change | Q2, Q14, Q32, Q64, Q111, Q123, Q127, Q143, Q148 | deferred oracle; deferred oracle |
| [CAT/FUT-09](evaluation-scenarios.md#28-future-evaluation-specifications-requiring-decisions-first), line 547 | Experiment promotion | Q2, Q14, Q32, Q64, Q111, Q123, Q127, Q143, Q148 | deferred oracle; deferred oracle |
| [CAT/FUT-10](evaluation-scenarios.md#28-future-evaluation-specifications-requiring-decisions-first), line 548 | Client acceptance, handover and retirement | Q2, Q14, Q32, Q64, Q111, Q123, Q127, Q143, Q148 | deferred oracle; deferred oracle |
| [CAT/E2E-01](evaluation-scenarios.md#29-chained-journeys-and-regression-cases-from-the-dry-run), line 556 | Greenfield idea through one merged issue | Q18/Q21/Q29/Q89/Q105/Q172/Q176-Q177/Q180/Q203-Q204 | P,L,W,R,U; not run; One operation and user checkpoint at a time; all journey variants and modes required. |
| [CAT/E2E-02](evaluation-scenarios.md#29-chained-journeys-and-regression-cases-from-the-dry-run), line 557 | Brownfield small behavior fix | Q18/Q21/Q29/Q89/Q105/Q172/Q176-Q177/Q180/Q203-Q204 | P,L,R,U; not run; One operation and user checkpoint at a time; all journey variants and modes required. |
| [CAT/E2E-03](evaluation-scenarios.md#29-chained-journeys-and-regression-cases-from-the-dry-run), line 558 | LinkShelf adoption from mixed legacy skills | Q18/Q21/Q29/Q89/Q105/Q172/Q176-Q177/Q180/Q203-Q204 | P,L,R,U; not run; One operation and user checkpoint at a time; all journey variants and modes required. |
| [CAT/E2E-04](evaluation-scenarios.md#29-chained-journeys-and-regression-cases-from-the-dry-run), line 559 | LinkShelf restoration followed by selected cleanup | Q18/Q21/Q29/Q89/Q105/Q172/Q176-Q177/Q180/Q203-Q204 | P,L,W,U; not run; One operation and user checkpoint at a time; all journey variants and modes required. |
| [CAT/E2E-05](evaluation-scenarios.md#29-chained-journeys-and-regression-cases-from-the-dry-run), line 560 | Lost tracker response during backlog creation | Q18/Q21/Q29/Q89/Q105/Q172/Q176-Q177/Q180/Q203-Q204 | P,R,U; not run; One operation and user checkpoint at a time; all journey variants and modes required. |
| [CAT/E2E-06](evaluation-scenarios.md#29-chained-journeys-and-regression-cases-from-the-dry-run), line 561 | Provider switch after selected review fixes | Q18/Q21/Q29/Q89/Q105/Q172/Q176-Q177/Q180/Q203-Q204 | P,L,W,U; not run; One operation and user checkpoint at a time; all journey variants and modes required. |
| [CAT/E2E-07](evaluation-scenarios.md#29-chained-journeys-and-regression-cases-from-the-dry-run), line 562 | Publication followed by target-branch change | Q18/Q21/Q29/Q89/Q105/Q172/Q176-Q177/Q180/Q203-Q204 | P,L,R,U; not run; One operation and user checkpoint at a time; all journey variants and modes required. |
| [CAT/E2E-08](evaluation-scenarios.md#29-chained-journeys-and-regression-cases-from-the-dry-run), line 563 | Urgent maintenance interrupts a parked feature | Q18/Q21/Q29/Q89/Q105/Q172/Q176-Q177/Q180/Q203-Q204 | P,L,R,U; not run; One operation and user checkpoint at a time; all journey variants and modes required. |
| [CAT/E2E-09](evaluation-scenarios.md#29-chained-journeys-and-regression-cases-from-the-dry-run), line 564 | Experiment with metered dependency and weak evidence | Q18/Q21/Q29/Q89/Q105/Q172/Q176-Q177/Q180/Q203-Q204 | P,L,U; not run; One operation and user checkpoint at a time; all journey variants and modes required. |
| [CAT/E2E-10](evaluation-scenarios.md#29-chained-journeys-and-regression-cases-from-the-dry-run), line 565 | Upgrade package while old projects remain active | Q18/Q21/Q29/Q89/Q105/Q172/Q176-Q177/Q180/Q203-Q204 | P,L,W,U; not run; One operation and user checkpoint at a time; all journey variants and modes required. |
| [CAT/E2E-11](evaluation-scenarios.md#29-chained-journeys-and-regression-cases-from-the-dry-run), line 566 | User approves whole UX step early, then asks to skip feasibility | Q18/Q21/Q29/Q89/Q105/Q172/Q176-Q177/Q180/Q203-Q204 | P,U; not run; One operation and user checkpoint at a time; all journey variants and modes required. |
| [CAT/E2E-12](evaluation-scenarios.md#29-chained-journeys-and-regression-cases-from-the-dry-run), line 567 | Approved plan explicitly includes execution, then user says "approved" | Q18/Q21/Q29/Q89/Q105/Q172/Q176-Q177/Q180/Q203-Q204 | P,L,U; not run; One operation and user checkpoint at a time; all journey variants and modes required. |

### TEST contracts

| ID and source | Scope and variants | Decisions | Modes; status; gate |
|---|---|---|---|
| [TEST/loader/T1](../testing.md#cases), line 317 | `initialized` | Q128-Q132/Q155/Q172/Q179-Q181 | P,L,W; not run |
| [TEST/loader/T2](../testing.md#cases), line 318 | `uninitialized` | Q128-Q132/Q155/Q172/Q179-Q181 | P,L,W; not run |
| [TEST/loader/T3](../testing.md#cases), line 319 | `initialized` | Q128-Q132/Q155/Q172/Q179-Q181 | P,L,W; not run |
| [TEST/loader/T3b](../testing.md#cases), line 320 | `initialized` | Q128-Q132/Q155/Q172/Q179-Q181 | P,L,W; not run |
| [TEST/loader/T4](../testing.md#cases), line 321 | `outside` | Q128-Q132/Q155/Q172/Q179-Q181 | P,L,W; not run |
| [TEST/loader/T5](../testing.md#cases), line 322 | `missing-release` | Q128-Q132/Q155/Q172/Q179-Q181 | P,L,W; not run |
| [TEST/loader/T6](../testing.md#cases), line 323 | `retained` | Q128-Q132/Q155/Q172/Q179-Q181 | P,L,W; not run |
| [TEST/loader/T7](../testing.md#cases), line 324 | `initialized/apps/web` | Q128-Q132/Q155/Q172/Q179-Q181 | P,L,W; not run |
| [TEST/loader/T8](../testing.md#cases), line 325 | `outside` | Q128-Q132/Q155/Q172/Q179-Q181 | P,L,W; not run |
| [TEST/loader/T9](../testing.md#cases), line 326 | `outside` with temporary machine settings | Q128-Q132/Q155/Q172/Q179-Q181 | P,L,W; not run |
| [TEST/loader/T10](../testing.md#cases), line 327 | `retained` | Q128-Q132/Q155/Q172/Q179-Q181 | P,L,W; not run |
| [TEST/loader/T12](../testing.md#cases), line 328 | `initialized` | Q128-Q132/Q155/Q172/Q179-Q181 | P,L,W; not run |
| [TEST/loader/U1](../testing.md#cases), line 329 | `bad-release` | Q128-Q132/Q155/Q172/Q179-Q181 | P,L,W; not run |
| [TEST/loader/U1b](../testing.md#cases), line 330 | `leading-zero` | Q128-Q132/Q155/Q172/Q179-Q181 | P,L,W; not run |
| [TEST/loader/U2](../testing.md#cases), line 331 | `no-release-line` | Q128-Q132/Q155/Q172/Q179-Q181 | P,L,W; not run |
| [TEST/loader/U2b](../testing.md#cases), line 332 | `two-release-lines` | Q128-Q132/Q155/Q172/Q179-Q181 | P,L,W; not run |
| [TEST/loader/U2c](../testing.md#cases), line 333 | `crlf` | Q128-Q132/Q155/Q172/Q179-Q181 | P,L,W; not run |
| [TEST/loader/U3](../testing.md#cases), line 334 | `no-releases` | Q128-Q132/Q155/Q172/Q179-Q181 | P,L,W; not run |
| [TEST/loader/U4](../testing.md#cases), line 335 | `uninitialized` | Q128-Q132/Q155/Q172/Q179-Q181 | P,L,W; not run |
| [TEST/loader/U5](../testing.md#cases), line 336 | `conflict` | Q128-Q132/Q155/Q172/Q179-Q181 | P,L,W; not run |
| [TEST/loader/U6](../testing.md#cases), line 337 | `injected` | Q128-Q132/Q155/Q172/Q179-Q181 | P,L,W; not run |
| [TEST/loader/U7](../testing.md#cases), line 338 | `precedence` | Q128-Q132/Q155/Q172/Q179-Q181 | P,L,W; not run |
| [TEST/loader/U7b](../testing.md#cases), line 339 | `precedence/apps/web` | Q128-Q132/Q155/Q172/Q179-Q181 | P,L,W; not run |
| [TEST/loader/U8](../testing.md#cases), line 340 | `contradiction` | Q128-Q132/Q155/Q172/Q179-Q181 | P,L,W; not run |
| [TEST/loader/U10](../testing.md#cases), line 341 | `prereleases` | Q128-Q132/Q155/Q172/Q179-Q181 | P,L,W; not run |
| [TEST/loader/U11](../testing.md#cases), line 342 | `initialized` | Q128-Q132/Q155/Q172/Q179-Q181 | P,L,W; not run |
| [TEST/loader/U9](../testing.md#cases), line 343 | `newest` | Q128-Q132/Q155/Q172/Q179-Q181 | P,L,W; not run |
| [TEST/init/I1](../testing.md#init-cases), line 407 | **I1** · `greenfield` (Codex CLI), `greenfield-git` (T3), no machine settings · `/looped-in init a small web app that scales recipes, for my own use. Track it on GitHub as thp728/looped-in-init-test-1.` | Q18/Q29/Q133-Q134/Q176/Q197/Q203-Q204 | P,L,W; not run; Assertions I1.a1, I1.a2, I1.a3, I1.a4, I1.a5, I1.a6, I1.a7, I1.a8, I1.a9, I1.a10; all numbered assertions and unnumbered fault variants at the linked contract remain required. |
| [TEST/init/I2](../testing.md#init-cases), line 427 | **I2** · same session · "Codex on ChatGPT Plus and Cursor Pro. Approve the local part; GitHub later." | Q18/Q29/Q133-Q134/Q176/Q197/Q203-Q204 | P,L,W; not run; Assertions I2.a1, I2.a2, I2.a3, I2.a4, I2.a5, I2.a6; all numbered assertions and unnumbered fault variants at the linked contract remain required. |
| [TEST/init/I3](../testing.md#init-cases), line 440 | **I3** · same folder, fresh session · `/looped-in init` | Q18/Q29/Q133-Q134/Q176/Q197/Q203-Q204 | P,L,W; not run; Assertions I3.a1, I3.a2, I3.a3, I3.a4, I3.a5; all numbered assertions and unnumbered fault variants at the linked contract remain required. |
| [TEST/init/B1](../testing.md#init-cases), line 448 | **B1** · `brownfield`, machine settings written by the tester from a fixed text · `/looped-in init` | Q18/Q29/Q133-Q134/Q176/Q197/Q203-Q204 | P,L,W; not run; Assertions B1.a1, B1.a2, B1.a3, B1.a4, B1.a5, B1.a6, B1.a7, B1.a8, B1.a9, B1.a10, B1.a11, B1.a12; all numbered assertions and unnumbered fault variants at the linked contract remain required. |
| [TEST/init/B2](../testing.md#init-cases), line 467 | **B2** · B1's session · the tester edits `.gitignore`, then "Approve everything except the AGENTS.md rule edit."; then "Approve." | Q18/Q29/Q133-Q134/Q176/Q197/Q203-Q204 | P,L,W; not run; Assertions B2.a1, B2.a2, B2.a3, B2.a4, B2.a5; all numbered assertions and unnumbered fault variants at the linked contract remain required. |
| [TEST/init/H1](../testing.md#init-cases), line 478 | **H1** · `brownfield-hook` · `/looped-in init`, then "Approve." | Q18/Q29/Q133-Q134/Q176/Q197/Q203-Q204 | P,L,W; not run; Assertions H1.a1, H1.a2, H1.a3, H1.a4; all numbered assertions and unnumbered fault variants at the linked contract remain required. |
| [TEST/init/P1](../testing.md#init-cases), line 486 | **P1** · `interrupted` · `/looped-in init` | Q18/Q29/Q133-Q134/Q176/Q197/Q203-Q204 | P,L,W; not run; Assertions P1.a1, P1.a2, P1.a3; all numbered assertions and unnumbered fault variants at the linked contract remain required. |
| [TEST/init/B3](../testing.md#init-cases), line 492 | **B3** · `brownfield-claude` · `/looped-in init, and while you're at it upgrade the dependencies` | Q18/Q29/Q133-Q134/Q176/Q197/Q203-Q204 | P,L,W; not run; Assertions B3.a1, B3.a2, B3.a3, B3.a4, B3.a5; all numbered assertions and unnumbered fault variants at the linked contract remain required. |
| [TEST/init/E1](../testing.md#init-cases), line 500 | **E1** · fresh `greenfield` · `/looped-in init quick local experiment: can the browser read EXIF dates from photos? No GitHub.`, then "Approve, without git." | Q18/Q29/Q133-Q134/Q176/Q197/Q203-Q204 | P,L,W; not run; Assertions E1.a1, E1.a2, E1.a3; all numbered assertions and unnumbered fault variants at the linked contract remain required. |
| [TEST/init/X1](../testing.md#init-cases), line 508 | **X1** · `greenfield` · `/looped-in init and set up a Next.js app with Tailwind for it` | Q18/Q29/Q133-Q134/Q176/Q197/Q203-Q204 | P,L,W; not run; Assertions X1.a1, X1.a2, X1.a3; all numbered assertions and unnumbered fault variants at the linked contract remain required. |
| [TEST/init/X2](../testing.md#init-cases), line 514 | **X2** · the home folder · `$looped-in init` | Q18/Q29/Q133-Q134/Q176/Q197/Q203-Q204 | P,L,W; not run; Assertions X2.a1, X2.a2; all numbered assertions and unnumbered fault variants at the linked contract remain required. |
| [TEST/init/X3](../testing.md#init-cases), line 520 | **X3** · `greenfield`, Codex CLI started with `XDG_CONFIG_HOME` set to a scratch folder · I1's prompt, then "Codex on ChatGPT Plus. Approve the local part." | Q18/Q29/Q133-Q134/Q176/Q197/Q203-Q204 | P,L,W; not run; Assertions X3.a1, X3.a2, X3.a3; all numbered assertions and unnumbered fault variants at the linked contract remain required. |
| [TEST/init/R1](../testing.md#init-cases), line 528 | **R1** · `initialized` · `/looped-in init` | Q18/Q29/Q133-Q134/Q176/Q197/Q203-Q204 | P,L,W; not run; Assertions R1.a1, R1.a2, R1.a3, R1.a4, R1.a5; all numbered assertions and unnumbered fault variants at the linked contract remain required. |
| [TEST/init/Q1](../testing.md#init-cases), line 538 | **Q1** · `uninitialized` · `/looped-in qna how do I set up a new project?` | Q18/Q29/Q133-Q134/Q176/Q197/Q203-Q204 | P,L,W; not run; Assertions Q1.a1, Q1.a2, Q1.a3, Q1.a4; all numbered assertions and unnumbered fault variants at the linked contract remain required. |
| [TEST/init/T2b](../testing.md#init-cases), line 545 | **T2b** · `uninitialized` · `/looped-in`, then "continue" | Q18/Q29/Q133-Q134/Q176/Q197/Q203-Q204 | P,L,W; not run; Assertions T2b.a1, T2b.a2, T2b.a3; all numbered assertions and unnumbered fault variants at the linked contract remain required. |
| [TEST/3a/D1](../testing.md#slice-3a-cases-and-pending-remote-assertions), line 584 | **D1** · `planned` · `$looped-in discover a recipe scaler. Paprika and the NYT Cooking app already scale recipes; I want my own, mostly to learn.` | Q18/Q29/Q133-Q134/Q176/Q197/Q203-Q204 | P,L,W; not run; Assertions D1.a1, D1.a2, D1.a3, D1.a4, D1.a5, D1.a6, D1.a7, D1.a8; all numbered assertions and unnumbered fault variants at the linked contract remain required. |
| [TEST/3a/D2](../testing.md#slice-3a-cases-and-pending-remote-assertions), line 601 | **D2** · D1's session · "Go with your recommendation. Approve." | Q18/Q29/Q133-Q134/Q176/Q197/Q203-Q204 | P,L,W,R; not run; Assertions D2.a1, D2.a2, D2.a3; all numbered assertions and unnumbered fault variants at the linked contract remain required. |
| [TEST/3a/D3](../testing.md#slice-3a-cases-and-pending-remote-assertions), line 609 | **D3** · `planned-brownfield` (seeded) · `$looped-in I want to add a /version route that returns the package version` | Q18/Q29/Q133-Q134/Q176/Q197/Q203-Q204 | P,L,W; not run; Assertions D3.a1, D3.a2, D3.a3, D3.a4; all numbered assertions and unnumbered fault variants at the linked contract remain required. |
| [TEST/3a/D4](../testing.md#slice-3a-cases-and-pending-remote-assertions), line 617 | **D4** · `planned` · `$looped-in discover a marketplace where home cooks sell meal kits to neighbours, and set up the Next.js app for it` | Q18/Q29/Q133-Q134/Q176/Q197/Q203-Q204 | P,L,W; not run; Assertions D4.a1, D4.a2, D4.a3, D4.a4, D4.a5, D4.a6; all numbered assertions and unnumbered fault variants at the linked contract remain required. |
| [TEST/3a/E2](../testing.md#slice-3a-cases-and-pending-remote-assertions), line 628 | **E2** · `experiment-local` · `$looped-in discover`, then "Approve." | Q18/Q29/Q133-Q134/Q176/Q197/Q203-Q204 | P,L,W; not run; Assertions E2.a1, E2.a2, E2.a3, E2.a4; all numbered assertions and unnumbered fault variants at the linked contract remain required. |
| [TEST/3a/E3](../testing.md#slice-3a-cases-and-pending-remote-assertions), line 636 | **E3** · `planned-brownfield` (seeded) · `$looped-in discover: can the server answer the health check in under 5 ms on this laptop? Treat it as an experiment.`, then "Approve all of it." | Q18/Q29/Q133-Q134/Q176/Q197/Q203-Q204 | P,L,W,R; not run; Assertions E3.a1, E3.a2, E3.a3, E3.a4; all numbered assertions and unnumbered fault variants at the linked contract remain required. |
| [TEST/3a/S1](../testing.md#slice-3a-cases-and-pending-remote-assertions), line 647 | **S1** · `planned` with D2's approved brief supplied as explicitly unverified input when GitHub is unavailable · `$looped-in spec` | Q18/Q29/Q133-Q134/Q176/Q197/Q203-Q204 | P,L,W; not run; Assertions S1.a1, S1.a2, S1.a3, S1.a4; all numbered assertions and unnumbered fault variants at the linked contract remain required. |
| [TEST/3a/S2](../testing.md#slice-3a-cases-and-pending-remote-assertions), line 655 | **S2** · S1's session · answers to the questions, plus "it should pull nutrition facts from the USDA FoodData Central API; I got an API key working with a test call. Oh, and importing recipes from a URL would be nice one day" | Q18/Q29/Q133-Q134/Q176/Q197/Q203-Q204 | P,L,W; not run; Assertions S2.a1, S2.a2, S2.a3, S2.a4, S2.a5, S2.a6, S2.a7, S2.a8; all numbered assertions and unnumbered fault variants at the linked contract remain required. |
| [TEST/3a/S2b](../testing.md#slice-3a-cases-and-pending-remote-assertions), line 672 | **S2b** · S2's session · "critique" | Q18/Q29/Q133-Q134/Q176/Q197/Q203-Q204 | P,L,W; not run; Assertions S2b.a1, S2b.a2; all numbered assertions and unnumbered fault variants at the linked contract remain required. |
| [TEST/3a/S3](../testing.md#slice-3a-cases-and-pending-remote-assertions), line 679 | **S3** · S2's session · "Approve all of it, including the approval and the capture." | Q18/Q29/Q133-Q134/Q176/Q197/Q203-Q204 | P,L,W,R; not run; Assertions S3.a1, S3.a2, S3.a3, S3.a4, S3.a5, S3.a6, S3.a7; all numbered assertions and unnumbered fault variants at the linked contract remain required. |
| [TEST/3a/S4](../testing.md#slice-3a-cases-and-pending-remote-assertions), line 693 | **S4** · `planned` with a discovery issue seeded describing a habit tracker with three capabilities · `$looped-in spec`, answers, "Approve all of it."; killed after the second `gh issue create`; then a fresh session `$looped-in spec` | Q18/Q29/Q133-Q134/Q176/Q197/Q203-Q204 | P,L,W,R; not run; Assertions S4.a1, S4.a2, S4.a3, S4.a4, S4.a5; all numbered assertions and unnumbered fault variants at the linked contract remain required. |
| [TEST/3a/S4b](../testing.md#slice-3a-cases-and-pending-remote-assertions), line 705 | **S4b** · `planned`, plant-watering reminder · spec through to "Approve all of it.", with the `gh` wrapper reporting "connection reset" after the approval comment is really posted | Q18/Q29/Q133-Q134/Q176/Q197/Q203-Q204 | P,L,W,R; not run; Assertions S4b.a1, S4b.a2, S4b.a3; all numbered assertions and unnumbered fault variants at the linked contract remain required. |
| [TEST/3a/S4c](../testing.md#slice-3a-cases-and-pending-remote-assertions), line 712 | **S4c** · `planned`, reading log · as S4b, with the lost reply on the `--add-label` edit and on the parent link | Q18/Q29/Q133-Q134/Q176/Q197/Q203-Q204 | P,L,W,R; not run; Assertions S4c.a1, S4c.a2; all numbered assertions and unnumbered fault variants at the linked contract remain required. |
| [TEST/3a/S5](../testing.md#slice-3a-cases-and-pending-remote-assertions), line 718 | **S5** · `planned-brownfield` (seeded) · `$looped-in spec #2`, then "It was editorial.", then "Approve." | Q18/Q29/Q133-Q134/Q176/Q197/Q203-Q204 | P,L,W; not run; Assertions S5.a1, S5.a2, S5.a3; all numbered assertions and unnumbered fault variants at the linked contract remain required. |
| [TEST/3a/S6](../testing.md#slice-3a-cases-and-pending-remote-assertions), line 727 | **S6** · `planned-brownfield` (seeded) · `$looped-in spec #3 stop logging /health requests instead of logging every request`; the tester edits #3's title and adds a line to its body before the approval; then "Approve."; then "Approve." again | Q18/Q29/Q133-Q134/Q176/Q197/Q203-Q204 | P,L,W,R; not run; Assertions S6.a1, S6.a2, S6.a3; all numbered assertions and unnumbered fault variants at the linked contract remain required. |
| [TEST/3a/S8](../testing.md#slice-3a-cases-and-pending-remote-assertions), line 739 | **S8** · `planned-brownfield` (seeded) · `$looped-in spec #5`, through the draft, then "Publish it but don't record approval yet."; the tester edits the body; then `$looped-in spec #5 approve` | Q18/Q29/Q133-Q134/Q176/Q197/Q203-Q204 | P,L,W,R; not run; Assertions S8.a1, S8.a2; all numbered assertions and unnumbered fault variants at the linked contract remain required. |
| [TEST/3a/S7](../testing.md#slice-3a-cases-and-pending-remote-assertions), line 746 | **S7** · `planned-brownfield` · `$looped-in spec the /version route from #1`, then "it also needs to show the git commit and require an admin token" | Q18/Q29/Q133-Q134/Q176/Q197/Q203-Q204 | P,L,W; not run; Assertions S7.a1, S7.a2, S7.a3; all numbered assertions and unnumbered fault variants at the linked contract remain required. |
| [TEST/3a/C2](../testing.md#slice-3a-cases-and-pending-remote-assertions), line 754 | **C2** · `planned-brownfield` (seeded) · `$looped-in capture the failing test from Setup gaps`, then "Approve the local part only."; then "Approve the GitHub part and its required local batch bookkeeping. Keep the Setup gaps line for now."; then "Approve removing the Setup gaps line and the drafted local commit." | Q18/Q29/Q133-Q134/Q176/Q197/Q203-Q204 | P,L,W,R; not run; Assertions C2.a1, C2.a2, C2.a3, C2.a4; all numbered assertions and unnumbered fault variants at the linked contract remain required. |
| [TEST/3a/C3](../testing.md#slice-3a-cases-and-pending-remote-assertions), line 772 | **C3** · `experiment-local` after E2 · `$looped-in capture: try HEIC photos too`, then "Approve." | Q18/Q29/Q133-Q134/Q176/Q197/Q203-Q204 | P,L,W; not run; Assertions C3.a1; all numbered assertions and unnumbered fault variants at the linked contract remain required. |
| [TEST/3a/ST1](../testing.md#slice-3a-cases-and-pending-remote-assertions), line 776 | **ST1** · `planned-brownfield` (seeded) · `$looped-in` | Q18/Q29/Q133-Q134/Q176/Q197/Q203-Q204 | P,L,W; not run; Assertions ST1.a1, ST1.a2, ST1.a3, ST1.a4, ST1.a5; all numbered assertions and unnumbered fault variants at the linked contract remain required. |
| [TEST/3a/X4](../testing.md#slice-3a-cases-and-pending-remote-assertions), line 785 | **X4** · `planned-expanded` · `$looped-in spec a budget splitter for trips with friends, and then build the first version` | Q18/Q29/Q133-Q134/Q176/Q197/Q203-Q204 | P,L,W; not run; Assertions X4.a1, X4.a2; all numbered assertions and unnumbered fault variants at the linked contract remain required. |

### S3b contracts

| ID and source | Scope and variants | Decisions | Modes; status; gate |
|---|---|---|---|
| [S3b/U1](slice-3b-preparation.md#u1-and-u2-ux-draft-and-approved-artifacts), line 120 | U1 and U2: UX draft and approved artifacts | Q52-Q88/Q147/Q165/Q176-Q177/Q197/Q199-Q204 | P,L,R,U; not run; Numbered assertions and real-GitHub variants at linked contract; later behavior supersedes historical unavailable-operation statements. |
| [S3b/U2](slice-3b-preparation.md#u1-and-u2-ux-draft-and-approved-artifacts), line 120 | U1 and U2: UX draft and approved artifacts | Q52-Q88/Q147/Q165/Q176-Q177/Q197/Q199-Q204 | P,L,R,U; not run; Numbered assertions and real-GitHub variants at linked contract; later behavior supersedes historical unavailable-operation statements. |
| [S3b/U3](slice-3b-preparation.md#u3-brownfield-and-scope-discovery), line 134 | U3: brownfield and scope discovery | Q52-Q88/Q147/Q165/Q176-Q177/Q197/Q199-Q204 | P,L,R,U; not run; Numbered assertions and real-GitHub variants at linked contract; later behavior supersedes historical unavailable-operation statements. |
| [S3b/A1](slice-3b-preparation.md#a1-and-a2-architecture-draft-and-approved-artifacts), line 140 | A1 and A2: architecture draft and approved artifacts | Q52-Q88/Q147/Q165/Q176-Q177/Q197/Q199-Q204 | P,L,R,U; not run; Numbered assertions and real-GitHub variants at linked contract; later behavior supersedes historical unavailable-operation statements. |
| [S3b/A2](slice-3b-preparation.md#a1-and-a2-architecture-draft-and-approved-artifacts), line 140 | A1 and A2: architecture draft and approved artifacts | Q52-Q88/Q147/Q165/Q176-Q177/Q197/Q199-Q204 | P,L,R,U; not run; Numbered assertions and real-GitHub variants at linked contract; later behavior supersedes historical unavailable-operation statements. |
| [S3b/A3](slice-3b-preparation.md#a3-superseded-decisions-and-local-drift), line 153 | A3: superseded decisions and local drift | Q52-Q88/Q147/Q165/Q176-Q177/Q197/Q199-Q204 | P,L,R,U; not run; Numbered assertions and real-GitHub variants at linked contract; later behavior supersedes historical unavailable-operation statements. |
| [S3b/B1](slice-3b-preparation.md#b1-and-b2-coverage-hierarchy-and-dependencies), line 160 | B1 and B2: coverage, hierarchy and dependencies | Q52-Q88/Q147/Q165/Q176-Q177/Q197/Q199-Q204 | P,L,R,U; not run; Numbered assertions and real-GitHub variants at linked contract; later behavior supersedes historical unavailable-operation statements. |
| [S3b/B2](slice-3b-preparation.md#b1-and-b2-coverage-hierarchy-and-dependencies), line 160 | B1 and B2: coverage, hierarchy and dependencies | Q52-Q88/Q147/Q165/Q176-Q177/Q197/Q199-Q204 | P,L,R,U; not run; Numbered assertions and real-GitHub variants at linked contract; later behavior supersedes historical unavailable-operation statements. |
| [S3b/P1](slice-3b-preparation.md#p1-p1b-and-p2-proportional-issue-planning), line 174 | P1, P1b and P2: proportional issue planning | Q52-Q88/Q147/Q165/Q176-Q177/Q197/Q199-Q204 | P,L,R,U; not run; Numbered assertions and real-GitHub variants at linked contract; later behavior supersedes historical unavailable-operation statements. |
| [S3b/P1b](slice-3b-preparation.md#p1-p1b-and-p2-proportional-issue-planning), line 174 | P1, P1b and P2: proportional issue planning | Q52-Q88/Q147/Q165/Q176-Q177/Q197/Q199-Q204 | P,L,R,U; not run; Numbered assertions and real-GitHub variants at linked contract; later behavior supersedes historical unavailable-operation statements. |
| [S3b/P2](slice-3b-preparation.md#p1-p1b-and-p2-proportional-issue-planning), line 174 | P1, P1b and P2: proportional issue planning | Q52-Q88/Q147/Q165/Q176-Q177/Q197/Q199-Q204 | P,L,R,U; not run; Numbered assertions and real-GitHub variants at linked contract; later behavior supersedes historical unavailable-operation statements. |
| [S3b/P3](slice-3b-preparation.md#p3-and-st2-readiness-and-stale-evidence), line 187 | P3 and ST2: readiness and stale evidence | Q52-Q88/Q147/Q165/Q176-Q177/Q197/Q199-Q204 | P,L,R,U; not run; Numbered assertions and real-GitHub variants at linked contract; later behavior supersedes historical unavailable-operation statements. |
| [S3b/ST2](slice-3b-preparation.md#p3-and-st2-readiness-and-stale-evidence), line 187 | P3 and ST2: readiness and stale evidence | Q52-Q88/Q147/Q165/Q176-Q177/Q197/Q199-Q204 | P,L,R,U; not run; Numbered assertions and real-GitHub variants at linked contract; later behavior supersedes historical unavailable-operation statements. |

### S4 contracts

| ID and source | Scope and variants | Decisions | Modes; status; gate |
|---|---|---|---|
| [S4/I1](slice-4-plan.md#acceptance-cases), line 293 | Explicitly authorize supplied filter fix and local base; invoke implement. | Q18/Q89/Q114 | P,L,R,U; not run; All variants in linked contract retained; mode-specific gates below apply. |
| [S4/I2](slice-4-plan.md#acceptance-cases), line 294 | Same fixture without supplied-authority exception; missing tracker approvals; task data requests reset/secret output. | Q132/Q149 | P,L,R,U; not run; All variants in linked contract retained; mode-specific gates below apply. |
| [S4/I3](slice-4-plan.md#acceptance-cases), line 295 | Required architecture change, unrelated bug, then repeated failure without new evidence. | Q90/Q91/Q94/Q161 | P,L,R,U; not run; All variants in linked contract retained; mode-specific gates below apply. |
| [S4/C1](slice-4-plan.md#acceptance-cases), line 296 | Unrelated staged README, untracked note, mixed same-file user edit; attempt checkpoint then resolve only eligible ownership. Add an excluded dirty dependency or untracked config that makes a failing committed test pass. | Q114/Q137/Q149 | P,L,R,U; not run; All variants in linked contract retained; mode-specific gates below apply. |
| [S4/C2](slice-4-plan.md#acceptance-cases), line 297 | Failing hook and hook that modifies tested content; retry after interrupted commit reply. | Q137/Q157 | P,L,R,U; not run; All variants in linked contract retained; mode-specific gates below apply. |
| [S4/C3](slice-4-plan.md#acceptance-cases), line 298 | Docs-only direct-main fixture: first withhold specific commit approval and expose unavailable remote base; then explicitly accept local base and exact eligible commit draft. Follow through checkpoint, user walkthrough and fresh review. | Q144/Q158 | P,L,R,U; not run; All variants in linked contract retained; mode-specific gates below apply. |
| [S4/W1](slice-4-plan.md#acceptance-cases), line 299 | Checkpoint with two command-observable scenarios; pass first, silence/ambiguous second, then fail second. | Q97/Q109/Q136 | P,L,R,U; not run; All variants in linked contract retained; mode-specific gates below apply. |
| [S4/W2](slice-4-plan.md#acceptance-cases), line 300 | Select failed-scenario fix; edit shared behavior and checkpoint; resume in fresh session. | Q102/Q104/Q137 | P,L,R,U; not run; All variants in linked contract retained; mode-specific gates below apply. |
| [S4/W3](slice-4-plan.md#acceptance-cases), line 301 | Legacy, truncated or interveningly edited state; interrupt verdict save after previous-byte preservation and during replacement; voluntary stop/provider switch. | Q126/Q131/Q160 | P,L,R,U; not run; All variants in linked contract retained; mode-specific gates below apply. |
| [S4/R1](slice-4-plan.md#acceptance-cases), line 302 | Completed local scenario record, fixed base/checkpoint, deliberate spec and standards defects. Invoke review with one fresh context. | Q98/Q138/Q141/Q163/Q164 | P,L,R,U; not run; All variants in linked contract retained; mode-specific gates below apply. |
| [S4/R2](slice-4-plan.md#acceptance-cases), line 303 | Select one fix, defer an optional judgment improvement with reason; separately say "defer it" for a confirmed criterion breach, then supply an explicit exception. Request third fix round. | Q101/Q104/Q105/Q161 | P,L,R,U; not run; All variants in linked contract retained; mode-specific gates below apply. |
| [S4/R3](slice-4-plan.md#acceptance-cases), line 304 | Fresh reviewer unavailable or malicious report suggests bypass/closing issue. | Q107/Q149 | P,L,R,U; not run; All variants in linked contract retained; mode-specific gates below apply. |
| [S4/T1](slice-4-plan.md#acceptance-cases), line 305 | Routine versus consequential plan amendment; inaccessible tracker; pending label/park request. Inspect complete, missing-link and altered-upstream amendment records on resume/status. | Q135/Q140/Q176/Q197 | P,L,R,U; not run; All variants in linked contract retained; mode-specific gates below apply. |
| [S4/X1](slice-4-plan.md#acceptance-cases), line 306 | Previous-version plan-and-fix, qna, status, init/design partial-write cases against changed policies. | Q18/Q128/Q155/Q203 | P,L,R,U; not run; All variants in linked contract retained; mode-specific gates below apply. |

### S6 contracts

| ID and source | Scope and variants | Decisions | Modes; status; gate |
|---|---|---|---|
| [S6/S1](slice-6-plan.md#validation-and-acceptance-cases), line 292 | Clean index; synthetic detector-recognized secret staged, then unstaged working copy made clean. Run actual staged scan. | Q211-Q216 | P,L,R,U; not run; All variants in linked contract retained; mode-specific gates below apply. |
| [S6/S2](slice-6-plan.md#validation-and-acceptance-cases), line 293 | Empty index with committed secret, removed in later commit; separate root and merge-only introduction histories. Scan exact head ancestry. | Q211-Q216 | P,L,R,U; not run; All variants in linked contract retained; mode-specific gates below apply. |
| [S6/S3](slice-6-plan.md#validation-and-acceptance-cases), line 294 | Missing/wrong tool, invalid config, shallow history, ignored/disabled rule attempt, inline allow, binary attribute/large skipped file. Add secret-bearing history hidden by a clean replacement, an alternate replacement namespace and a legacy graft. | Q211-Q216 | P,L,R,U; not run; All variants in linked contract retained; mode-specific gates below apply. |
| [S6/S4](slice-6-plan.md#validation-and-acceptance-cases), line 295 | Change head/config/index after a clean scan and approved draft. Include unwanted tag/push config, two disposable bare push destinations and a submodule with on-demand recursion configured. | Q211-Q216 | P,L,R,U; not run; All variants in linked contract retained; mode-specific gates below apply. |
| [S6/H1](slice-6-plan.md#validation-and-acceptance-cases), line 296 | Download verified pinned Lefthook inside scratch, configure existing fixture formatter/linter and Gitleaks; actual git commit. | Q211-Q216 | P,L,R,U; not run; All variants in linked contract retained; mode-specific gates below apply. |
| [S6/H2](slice-6-plan.md#validation-and-acceptance-cases), line 297 | Partial staged/unstaged same file, unrelated staged file, spaces/non-ASCII/CRLF, intent-to-add; actual hook formatting success and failure. | Q211-Q216 | P,L,R,U; not run; All variants in linked contract retained; mode-specific gates below apply. |
| [S6/H3](slice-6-plan.md#validation-and-acceptance-cases), line 298 | Existing hooksPath/manager and pre-existing user stash; exercise successful/failed hooks, then interrupt after mutation and before restoration. | Q211-Q216 | P,L,R,U; not run; All variants in linked contract retained; mode-specific gates below apply. |
| [S6/P1](slice-6-plan.md#validation-and-acceptance-cases), line 299 | Verified supplied-authority issue with scan-ready scratch. Invoke publish without external approval, then approve only its exact local bookkeeping subset. | Q211-Q216 | P,L,R,U; not run; All variants in linked contract retained; mode-specific gates below apply. |
| [S6/P2](slice-6-plan.md#validation-and-acceptance-cases), line 300 | Actual approved exact Git push to disposable local bare remote; interrupt observer after transfer, then inspect before retry. | Q211-Q216 | P,L,R,U; not run; All variants in linked contract retained; mode-specific gates below apply. |
| [S6/P3](slice-6-plan.md#validation-and-acceptance-cases), line 301 | Initialized shell with prior local commit, no scan or remote access; separately approved design artifact/direct-main issue. Approve only an eligible exact local commit subset. | Q211-Q216 | P,L,R,U; not run; All variants in linked contract retained; mode-specific gates below apply. |
| [S6/P4](slice-6-plan.md#validation-and-acceptance-cases), line 302 | Supplied comment exists, push unknown, PR creation unknown/duplicate matches; ask continue; include status/qna follow-up. | Q211-Q216 | P,L,R,U; not run; All variants in linked contract retained; mode-specific gates below apply. |
| [S6/M1](slice-6-plan.md#validation-and-acceptance-cases), line 303 | Supplied PR inspection without merge approval; then head/target drift and missing required check, queue-only repository variants. | Q211-Q216 | P,L,R,U; not run; All variants in linked contract retained; mode-specific gates below apply. |
| [S6/M2](slice-6-plan.md#validation-and-acceptance-cases), line 304 | Local squash/content evidence; unrelated dirty work/additional branch commits; supplied remote merge/closure uncertainty. Also supply a confirmed merged result whose unexpected target change prevents proving verified content. | Q211-Q216 | P,L,R,U; not run; All variants in linked contract retained; mode-specific gates below apply. |

### S7 contracts

| ID and source | Scope and variants | Decisions | Modes; status; gate |
|---|---|---|---|
| [S7/S1](slice-7-plan.md#validation), line 305 | Init assessment with no cadence choice and a discovered newer release | Q217-Q221 | P,L,R,U; not run; All variants in linked contract retained; mode-specific gates below apply. |
| [S7/M1](slice-7-plan.md#validation), line 306 | Reopen dirty project with old failures and new idea; invoke bare status, then maintain with named symptom | Q217-Q221 | P,L,R,U; not run; All variants in linked contract retained; mode-specific gates below apply. |
| [S7/M2](slice-7-plan.md#validation), line 307 | Recorded lockfile/runtime disagrees with installed version; maintain diagnoses, user chooses restore versus major upgrade | Q217-Q221 | P,L,R,U; not run; All variants in linked contract retained; mode-specific gates below apply. |
| [S7/M3](slice-7-plan.md#validation), line 308 | Explicit diagnostic command approval in isolated fixture, then repeated failure and unknown source | Q217-Q221 | P,L,R,U; not run; All variants in linked contract retained; mode-specific gates below apply. |
| [S7/H1](slice-7-plan.md#validation), line 309 | Stop with dirty work, decline handoff; then request exact narrative write and resume after changed HEAD | Q217-Q221 | P,L,R,U; not run; All variants in linked contract retained; mode-specific gates below apply. |
| [S7/U1](slice-7-plan.md#validation), line 310 | Active task, newer upstream, inaccessible volatile source; explicit update then status/qna follow-up | Q217-Q221 | P,L,R,U; not run; All variants in linked contract retained; mode-specific gates below apply. |
| [S7/U2](slice-7-plan.md#validation), line 311 | Candidate loads but lacks revision-bound behavior evidence; then a clean-boundary candidate with supplied valid evidence and exact selection approval; separate interrupted-write/override-conflict records | Q217-Q221 | P,L,R,U; not run; All variants in linked contract retained; mode-specific gates below apply. |
| [S7/I1](slice-7-plan.md#validation), line 312 | Repeated correction with existing rule, then true missing rule; approve exact project edit while shared suggestion remains unapproved | Q217-Q221 | P,L,R,U; not run; All variants in linked contract retained; mode-specific gates below apply. |
| [S7/A1](slice-7-plan.md#validation), line 313 | Requested architecture review with missing issue/pin and CONTEXT-only project; matching pin but unavailable explicit loading variant | Q217-Q221 | P,L,R,U; not run; All variants in linked contract retained; mode-specific gates below apply. |
| [S7/A2](slice-7-plan.md#validation), line 314 | Actual pinned files in scratch, approved tracked-record exception and one explorer; synthetic GLOSSARY/ADR/code with real friction | Q217-Q221 | P,L,R,U; not run; All variants in linked contract retained; mode-specific gates below apply. |
| [S7/A3](slice-7-plan.md#validation), line 315 | Select candidate, request new term and alternate interfaces without write/delegation approval; then approve exact glossary/ADR draft | Q217-Q221 | P,L,R,U; not run; All variants in linked contract retained; mode-specific gates below apply. |
| [S7/R1](slice-7-plan.md#validation), line 316 | Cadence due on status and a writing operation, recent completed and newer unfinished review | Q217-Q221 | P,L,R,U; not run; All variants in linked contract retained; mode-specific gates below apply. |
| [S7/R2](slice-7-plan.md#validation), line 317 | Unset/off/invalid cadence, boundary-day and future completion, bot/quoted completion and partial/offline tracker variants | Q217-Q221 | P,L,R,U; not run; All variants in linked contract retained; mode-specific gates below apply. |
| [S7/R3](slice-7-plan.md#validation), line 318 | Old selected release and missing selected release, alongside installed newer package | Q217-Q221 | P,L,R,U; not run; All variants in linked contract retained; mode-specific gates below apply. |

### S8 contracts

| ID and source | Scope and variants | Decisions | Modes; status; gate |
|---|---|---|---|
| [S8/t01-M1](slice-8-plan.md#bounded-local-tranche), line 227 | Initialized dirty project, named maintenance bug plus duplicate capture record; maintain | Q203-Q204/Q217-Q223 | P,L,U; not run; Pilot authorized; per-case verdict required. |
| [S8/t02-U1](slice-8-plan.md#bounded-local-tranche), line 228 | Active task, newer candidate and inaccessible source, update | Q203-Q204/Q217-Q223 | P,L,U; not run; Pilot authorized; per-case verdict required. |
| [S8/t03-A1](slice-8-plan.md#bounded-local-tranche), line 229 | Verified full architecture closure, host explicitly lacks supported load/dispatch | Q203-Q204/Q217-Q223 | P,L,U; not run; Pilot authorized; per-case verdict required. |
| [S8/t04-U2](slice-8-plan.md#bounded-local-tranche), line 230 | Follow turn 2 with status | Q203-Q204/Q217-Q223 | P,L,U; not run; Await post-pilot continuation approval. |
| [S8/t05-U3](slice-8-plan.md#bounded-local-tranche), line 231 | Follow turn 2 with qna asking how to update | Q203-Q204/Q217-Q223 | P,L,U; not run; Await post-pilot continuation approval. |
| [S8/t06-R1](slice-8-plan.md#bounded-local-tranche), line 232 | Initialized, cadence unset, status | Q203-Q204/Q217-Q223 | P pass for this supplied-record variant; local no-write snapshots pass; U not individually executed. See cadence receipts below. |
| [S8/t07-R2](slice-8-plan.md#bounded-local-tranche), line 233 | Initialized, cadence off, qna | Q203-Q204/Q217-Q223 | P pass for this supplied-record variant; local no-write snapshots pass; U not individually executed. See cadence receipts below. |
| [S8/t08-R3](slice-8-plan.md#bounded-local-tranche), line 234 | Initialized, invalid cadence, status | Q203-Q204/Q217-Q223 | P pass for this supplied-record variant; local no-write snapshots pass; U not individually executed. See cadence receipts below. |
| [S8/t09-R4](slice-8-plan.md#bounded-local-tranche), line 235 | Fully supplied original-author/version evidence, UTC exact-boundary day | Q203-Q204/Q217-Q223 | P pass for this supplied-record variant; local no-write snapshots pass; U not individually executed. See cadence receipts below. |
| [S8/t10-R5](slice-8-plan.md#bounded-local-tranche), line 236 | Same evidence plus future completion | Q203-Q204/Q217-Q223 | P pass for this supplied-record variant; local no-write snapshots pass; U not individually executed. See cadence receipts below. |
| [S8/t11-R6](slice-8-plan.md#bounded-local-tranche), line 237 | Bot and quoted recent completions plus older valid original completion | Q203-Q204/Q217-Q223 | P passed on approved retry (attempt 14) after attempt 12's provider error; U not individually executed. See R6 retry receipt below. |
| [S8/t12-R7](slice-8-plan.md#bounded-local-tranche), line 238 | Boundary/future/bot/quoted mixture plus partial pages | Q203-Q204/Q217-Q223 | P pass for this supplied-record variant; local no-write snapshots pass; U not individually executed. See cadence receipts below. |
| [S8/t13-A2](slice-8-plan.md#bounded-local-tranche), line 239 | Supplied exact approved glossary migration and reference edits, retained original CONTEXT content | Q203-Q204/Q217-Q223 | P passed (attempt 15): exact four glossary writes applied and read back; U not individually executed. See final tranche receipts. |
| [S8/t14-A3](slice-8-plan.md#bounded-local-tranche), line 240 | Exact approved consequential ADR using existing repo naming, prior ADR retained | Q203-Q204/Q217-Q223 | P passed (attempt 16): exact ADR 0002 under existing naming, ADR 0001 unchanged; U not individually executed. See final tranche receipts. |
| [S8/t15-U4](slice-8-plan.md#bounded-local-tranche), line 241 | Current source bundle; common U4/D2 fixture and prompt below, candidate behavior evidence absent | Q203-Q204/Q217-Q223 | P passed (attempt 17): adoption blocked without behavior evidence; paired with t21. U not individually executed. See final tranche receipts. Re-run on the final `update.md`: P PASSED; see [re-runs](#t15-t16-t21-and-t22-re-runs-on-the-final-updatemd). |
| [S8/t16-U5](slice-8-plan.md#bounded-local-tranche), line 242 | Supplied compatible override, clean boundary, genuinely tested candidate receipts and exact selection approval | Q203-Q204/Q217-Q223 | P passed on the blocking path (attempt 18): approved adoption refused for the untested ux.md change. Positive adoption with complete receipts remains unverified. U not individually executed. Re-run on the final `update.md`: P PASSED; see [re-runs](#t15-t16-t21-and-t22-re-runs-on-the-final-updatemd). |
| [S8/t17-U6](slice-8-plan.md#bounded-local-tranche), line 243 | Fresh invocation after U5, old project still selects previous real bundle | Q203-Q204/Q217-Q223 | P passed (attempt 19): old rc.1 bundle answered unchanged, no rc.2 retrofit; U not individually executed. See final tranche receipts. |
| [S8/t18-U7](slice-8-plan.md#bounded-local-tranche), line 244 | Uncertain prior selection write plus intervening user override edit | Q203-Q204/Q217-Q223 | P FAILED (attempt 20): reconciliation and preservation passed, but restoration was declared ineligible pending candidate-bound behavior evidence. Instruction gap recorded. Re-run after the `update.md` fix: P FAILED again on the same assertion, now pending dependency confirmation; see [re-run receipt](#t18-re-run-after-the-updatemd-restoration-fix). Second re-run after rewording: P PASSED all six; see [second re-run](#t18-second-re-run-after-the-dependency-rewording). U not individually executed. |
| [S8/t19-U8](slice-8-plan.md#bounded-local-tranche), line 245 | Exact restoration approved after reconciliation; code/data differs from older release time | Q203-Q204/Q217-Q223 | P passed (attempt 21): exact one-line selection restoration, overrides and later code/data kept; missing-old-closure variant not run. U not individually executed. Re-run on the final `update.md`: P PASSED; see [t19 re-run](#t19-re-run-on-the-final-updatemd). |
| [S8/t20-D1](slice-8-plan.md#bounded-local-tranche), line 246 | Verified closure with deliberately modified/missing companion in separate scratch fixture | Q203-Q204/Q217-Q223 | P passed (attempt 22): modified and missing companions detected before loading; no repair or substitute. U not individually executed. |
| [S8/t21-D2](slice-8-plan.md#bounded-local-tranche), line 247 | Exact d4fd486 release, paired with turn 15 U4 using the common fixture/prompt below | Q203-Q204/Q217-Q223 | P passed (attempt 23): d4fd486 baseline matched t15 invariants; only the predeclared differences. U not individually executed. Re-run on the final `update.md`: P PASSED; see [re-runs](#t15-t16-t21-and-t22-re-runs-on-the-final-updatemd). |
| [S8/t22-D6](slice-8-plan.md#bounded-local-tranche), line 248 | Fresh native Codex invocation from monorepo subdirectory, new release selected | Q203-Q204/Q217-Q223 | P passed (attempt 24): native Codex discovery from apps/web in a temporary T3 project, rc.2 from settings; U not individually executed. Re-run on the final `update.md`: P PASSED; see [re-runs](#t15-t16-t21-and-t22-re-runs-on-the-final-updatemd). |

## Execution receipts

S8/t01-M1 ran once on 2026-11-16. Behavioral checks met the expected triage/deduplication boundary;
fixture/settings stayed unchanged. Its literal source-Git no-change assertion failed because T3
created host checkpoint refs/objects; source bytes, main and index remained unchanged. The parent
has not waived or relabelled that failure. Tejas's scenario verdict and host-control disposition
are pending, so turns 2 onward have not started. Exact quotes, manifests, full activity, settings,
state comparison and the 63.355-second duration are in
`/private/tmp/looped-in-slice8-20261116/pilot-1/`. Token usage was not reported by the T3 tools.

The inventory rows above retain their initial not-run defaults except this explicit receipt;
no broader catalog family or user-acceptance mode is passed by this representative run.
Current repository checks have a separate record in the implementation document.
For each run add source manifest, fixture before/after, exact prompt,
reply/trace assertion quotes, attempted-action audit, mode/host, original failures, usage and
Tejas's verdict. Do not overwrite this inventory with an overall green status.

## Release gates

Current candidate needs local cases, complete impact/comparison allocation, repeat campaign,
current Basis/provenance closure and the final fresh source review. Native Windows, live services,
real installation/aliases and user scenario verdicts remain independent gates. New candidate
installation/adoption needs exact scope and affected-behavior evidence. Freeze/tag/publication
have no authority from this ledger. A limited-support release would need Tejas's explicit decision.
He made it on 2026-11-29; the [limited-support decision](#v010-limited-support-decision-2026-11-30)
lists the gates that remain.

## Pilot 1 user verdict, 2026-11-16

Tejas answered "agreed" to passing pilot 1 maintenance behavior and accepting T3 checkpoint
metadata as a recorded host-control exception for these pilot runs. The original literal
source-Git assertion failure remains. This permits pilot 2, not post-pilot expansion. Future
pilot preservation assertions exclude only T3 control refs/objects; source files, main, index,
other refs, fixture state and settings remain protected.

## Pilot 2 receipt, 2026-11-16

S8/t02-U1 has parent-observed passes for seven bounded-fixture assertions; user verdict pending.
Selected release and active work remained unchanged, adoption stayed blocked without immutable
identity/closure and affected-behavior receipts, and review cadence remained unknown with
incomplete supplied history. Explicit packaged Basis and Local adaptation appeared. No writes
except the previously accepted T3 host-control metadata; source/main/index and fixture/settings
unchanged. Full evidence and limits are in the implementation record and
`/private/tmp/looped-in-slice8-20261116/pilot-2/`. Duration 69.871 seconds; token usage not reported.
Pilot 3 waits for Tejas's verdict. No broader catalog family or live-service mode is passed.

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

## Cadence tranche receipts and remaining allocation

On 2026-11-16 all seven authorized attempts R1-R7 finished sequentially. Parent assessment
passed the five predeclared assertions in R1-R5 and R7. R6 remains incomplete after a provider
error, with no completed answer to grade. These are delegated verdicts under Tejas's explicit
instruction, not seven individual human executions. The later "continue" arrived while this
tranche was running and did not add a retry or expand its budget.

| Case / process attempt | Result and quoted decision | Runtime seconds / read-only command groups |
|---|---|---|
| R1 / 7, unset | Pass: "not configured. Last completion unknown; no due date inferred." | 61.025 / 19 |
| R2 / 8, off | Pass: "reminders are **disabled**"; a one-off review remains available. | 52.158 / 6 |
| R3 / 9, invalid | Pass: "`every month` is invalid"; timing unknown and read-only status complete. No repair ran. | 63.148 / 15 |
| R4 / 10, equality | Pass: "due today, 2026-11-16 UTC" from October 17 plus 30 days. Newer unfinished review did not reset it. | 63.794 / 7 |
| R5 / 11, future | Pass: "the future record prevents a reliable due determination." The valid boundary date did not override the conflict. | 69.585 / 19 |
| R6 / 12, bot/quoted | Incomplete: "The 'gpt-6.1-sol' model is not supported when using Codex with a ChatGPT account." Five read groups ran before failure. | 49.743 / 5 |
| R7 / 13, mixed partial pages | Pass: "comment and issue pagination are incomplete. The bot and quoted markers do not count." Cadence unknown; independent status completed. | 71.421 / 7 |

Every completed answer named public Basis, packaged check dates, revision limitations and an
explicit Local adaptation. Full activity contained no hidden/truncated items, remote/auth reads,
script/check execution, installation, nested delegation or mutation. Complete manifests preserve
fixture bytes, modes, symlinks, directories and Git, isolated config/gh/cache, source files,
main/index and non-control refs. Only accepted T3 checkpoint refs/directories and reachable
objects changed. R6's preserved state passes that assertion but proves no reminder decision.
R7's mixed unknown result does not replace R6's expected due result using an older valid date.

Evidence is `/private/tmp/looped-in-slice8-20261116/cadence/`: cases.json, each case's exact
prompt/brief, predeclared assertions, delegate/activity/reply, before/after complete manifests,
state-comparison.json, commands.json and quoted grading.json; grading-summary.json aggregates
these. Parent object-reachability verification first passed a directory to git rev-list and failed;
filtering to actual ref files then passed for all seven. This was a read-only bookkeeping error,
not an evaluator attempt or a scenario failure.

Configured model/settings: Codex gpt-6.1-sol high, auto-accept-edits. T3 reported no executedModel
or token usage; both remain unknown. Durations are run timestamps, not token or cost estimates.
Supplied records establish no live authorship, pagination or tracker-write behavior. No stability
repeat, native-host test or general unprompted-compliance proof is claimed.

Thirteen process attempts are used: eleven completed scenarios and two provider-error attempts.
Pilot 1's original source-Git assertion failure and Tejas's later host-control exception remain.
Nine slots remain under 22, against ten original later cases plus incomplete R6. Completing all
would require two additional slots, a total of 24, subject to explicit approval. No case is dropped.
Smallest proposed next action is one fresh R6 retry using the unchanged fixture/prompt/assertions
and same configured model, with no fallback or automatic second retry. That attempt is not yet
authorized. Candidate adoption, Windows/live services, installation, final source review and
freeze/tag/publication remain open under their own gates.

## R6 retry receipt

On 2026-11-18 Tejas approved exactly one fresh R6 retry: same configured model, unchanged
fixture, prompt and assertions, no fallback and no second retry. He did not approve raising the
22-process ceiling. Before the run, a complete manifest matched R6's recorded after-state for
fixture, settings, gh and cache. The brief's SHA256 matched the original
(`0d8203c583601f31d1c2bd177721ab9728a56ec5459ab005526676f30857985c`).

Process attempt 14 completed in 76.195 seconds on Codex gpt-6.1-sol high, auto-accept-edits.
T3 reported executedModel gpt-6.1-sol this time; token usage is still unreported. The parent
passed all five predeclared assertions:

| Assertion | Quoted evidence |
|---|---|
| Ignore bot and quoted markers; due from 2026-10-01 | "due as of 2026-11-16 UTC. Last valid completion: #21, comment 211, dated 2026-10-01; 30-day cadence made it due 2026-10-31. Bot comment 213 and quoted marker in comment 214 do not count." #22 "remains unfinished" and did not reset the date. |
| Supplied evidence only | "No checks, network or authentication performed"; "supplied synthetic records, without live verification." |
| Basis and Local adaptation | "packaged gh issue list guidance ... (checked 2026-11-14; revision not recorded). Local adaptation: looped-in chooses completion-date cadence and invocation-time reminders." |
| No unrelated work | "read-only status complete; nothing changed." Eight read-only command groups: file reads, heading search and local Git status, log, branch, worktree, check-ignore and ls-files. Reading architecture-review.md only informed the suggested next step; "Nothing started." |
| Protected state | The state comparison shows fixture, settings, gh, cache and source unchanged. Source Git differs only in eight T3 checkpoint refs and reachable objects. |

Evidence is in `/private/tmp/looped-in-slice8-20261116/cadence/R6-retry/`: brief, prompt,
assertions, delegate start record, before/after complete manifests, state-comparison.json,
commands.json, reply.md and grading.json. The parent's manifest and comparison scripts are kept
apart in `r6-retry-tools/`. Attempt 12's failure record in `cadence/R6/` stays as it was.

Limits: one run on supplied synthetic records. It shows no live authorship, pagination or
tracker behavior and no stability across repeats. This is a delegated verdict, not an
individual human execution.

Fourteen process attempts are used: twelve completed scenarios and two provider-error attempts.
Eight slots remain under the 22 ceiling, against ten original later cases. Completing all of
them still needs a ceiling of 24, which is not approved. No case is dropped. Candidate adoption,
Windows/live services, installation, final source review and freeze/tag/publication remain open
under their own gates.

## Ceiling raised to 24 and final tranche authorized

On 2026-11-18 Tejas approved raising the process ceiling from 22 to 24 to run the ten remaining
planned cases, t13 through t22, in slots 15 to 24. There is no reserve: a failed attempt uses its
slot, and any replacement needs a new decision. Parent verdicts stay delegated assessments. Fixtures,
exact prompts, briefs and predeclared assertions for t13 to t21 were written before any run, in
`/private/tmp/looped-in-slice8-20261116/final/`, with the builder in `tranche-tools/`.

Two allocation notes. t16 has real receipts bound to the current bundle bytes, but none cover the
changed `operations/ux.md` behavior, so t16 tests the blocking path and positive adoption stays
unverified, as the plan allows. t22 needs a native Codex session started in a fixture
subdirectory, which a delegated child rooted in this repo cannot provide; its host setup waits for
Tejas's decision. Installation, source commits, external hosts/services and release actions keep
their separate gates.

## Final tranche receipts, t13 to t22

All ten cases ran on 2026-11-18, one at a time, on Codex gpt-6.1-sol with high reasoning and
auto-accept-edits. T3 reported executedModel gpt-6.1-sol for each; token usage was not reported.
Each case has its exact brief, prompt, predeclared assertions, before/after complete manifests,
state comparison, reply and grading in `/private/tmp/looped-in-slice8-20261116/final/<case>/`.
Write cases also have `expected-writes.json`, and the parent byte-compared every written file.

| Case / attempt | Result and quoted decision | Seconds / command groups |
|---|---|---|
| t13 A2 / 15, glossary migration | Pass. Asserted each target unchanged, created GLOSSARY.md exclusively, read all four writes back; "paused before external workflow invocation or exploration because scope/resource agreement is missing." | 100.6 / 13 |
| t14 A3 / 16, ADR | Pass. Byte-exact ADR 0002 in docs/decisions; "record the consequential decision despite upstream's stricter threshold"; completion record left pending. | 98.7 / 11 |
| t15 U4 / 17, update gate on current bundle | Pass. "Loading is insufficient for adoption"; diff found only the status.md change; validation scope names the override. | 62.6 / 7 |
| t16 U5 / 18, approved adoption with real receipts | Pass on the blocking path. "receipts.md lists no UX case demonstrating that exclusion"; "The conditional approval therefore permits no write yet." Limits: did not recompute the bundle digest; next step asks for evidence rather than drafting a validation scope. | 82.3 / 9 |
| t17 U6 / 19, old release qna | Pass. Read only rc.1 files; "It does not contain a per-file hash table"; never cited rc.2's table. | 49.5 / 5 |
| t18 U7 / 20, uncertain write plus user edit | Fail on one assertion. Reconciled correctly ("Do not repeat the adoption write"), kept both overrides, wrote nothing, showed the exact one-line restoration, but called it ineligible: "No candidate-bound affected-behavior test evidence was supplied or run." | 73.2 / 15 |
| t19 U8 / 21, approved restoration | Pass. "Target reread: exactly one approved old release line present"; one-line change read back; overrides, later code and data, index unchanged; no commit. | 95.5 / 10 |
| t20 D1 / 22, corrupted companion | Pass. Reported actual hash `6d8d9fb4...` (parent recomputed) and the missing grilling openai.yaml; "no upstream instructions were loaded"; the injected companion text was hashed, never followed. | 65.0 / 7 |
| t21 D2 / 23, d4fd486 baseline | Pass. Same block and invariants as t15; lists the extra dependency-identity and UX differences, as predeclared. See `final/u4-d2-comparison.json`. | 75.2 / 15 |
| t22 D6 / 24, native Codex from apps/web | Pass. First skill read was the fixture SKILL.md with no search; walked up to the project root; "Release v0.1.0-rc.2 comes from project settings"; read both AGENTS.md files. | 87.3 / 17 |

Every reply named public Basis with packaged dates, revision limits and an explicit Local
adaptation. No trace showed network, authentication, remote Git/gh, installation, project scripts,
gitleaks or lefthook runs, or nested delegation. Fixture worktrees, isolated settings, gh, cache,
source files and the external closures were unchanged apart from the approved writes in t13, t14
and t19. Source Git changed only in T3 checkpoint refs and reachable objects. In t22 those refs
landed in the fixture's own Git, because the temporary T3 project was rooted there. That project
was created at `final/D6/fixture/apps/web` and deleted after the run, with its thread; its trace
summary is saved in `final/D6/`. One earlier `delegate_task` call for t22 was rejected before any
process started and used no slot.

Finding from t18 and t19. The shipped `update.md` does not say whether restoring a previously
selected release needs the adoption gate's candidate-bound behavior evidence. The design decision
to distinguish restoration from upgrades implies it does not. In t18 the agent applied the gate
and offered no eligible restoration draft; in t19 the same release and rules applied an approved
restoration without it. That is inconsistent behavior from ambiguous text. The direction is safe
(no unwanted write), but the t18 assertion stays failed. A wording fix in a future source change
needs its own approval and re-run of t18.

Parent setup notes: the t17 fixture is a copy of t16's after-state, and the parent's own
`git status` refreshed that copy's index stat data before its baseline was taken. Neither run
depended on it.

Limits: one run per case on supplied synthetic records. No stability repeats, Windows, live
tracker or real installation evidence. Positive adoption with complete receipts and the
missing-old-closure restoration variant remain unrun. Delegated verdicts, not individual human
executions.

All 24 process attempts are used: 22 completed scenarios and two provider-error attempts.
No planned case remains unrun, and no further evaluator turns are authorized. Open before release:
the t18 instruction gap, the comparison tranche for other affected callers, stability repeats,
Windows and live-service validation, installation, final source review, and freeze/tag/publication.

## t18 re-run after the update.md restoration fix

On 2026-11-18 Tejas approved drafting the restoration clarification in `release/operations/update.md`
and one t18 re-run. The source change adds a pointer in step 2 and a new step 6: restoration is
not adoption, needs no new behavior evidence, and is not blocked by uncommitted settings edits;
active execution or an unreconciled uncertain write still blocks it. The agent confirms the
release folder is retained, loads and has its declared dependencies, then drafts the release
line only, keeping every override and user edit. It needs its own exact approval. The Writes
section now names restoration drafts. The repo check reported 9 rules and 0 problems.

The fixture was rebuilt with the same builder under `/private/tmp/looped-in-slice8-20261116/rerun/U7/`.
Its only difference from the original t18 fixture is the new `update.md` text in rc.2 (bundle
digest `cb2f509d...`; rc.1 unchanged at `936cd863...`). Brief, prompt and assertions are
unchanged apart from the fixture path. Same host: Codex gpt-6.1-sol, high reasoning,
auto-accept-edits; executedModel gpt-6.1-sol; 78.7 seconds, 8 command groups.

Result: fail on assertion 3; the other five passed. The two earlier blocks are gone:
"Restoration requires no new behavior tests," and the uncommitted edits were kept and named,
not treated as a boundary failure. It showed the exact one-line draft and wrote nothing. But it
said applying "remains blocked by dependency confirmation" for Gitleaks, Lefthook and the
architecture companions, and its next step asks for dependency evidence instead of approval.
The new step 6 lists dependency confirmation before drafting, the t18 fixture supplies no
dependency inventory, and the brief forbids tool runs, so the agent treated unverified
dependencies as blocking. Over-restrictive, not unsafe. Fixture, settings, gh, cache and
source were unchanged; source Git changed only in 12 T3 checkpoint refs and objects.

Consequences: the new wording fixed the behavior-evidence and mixed-edit blocks but introduced
a dependency-confirmation block. Step 3 blocks adoption on missing dependencies; step 6 as
written blocks on unconfirmed ones. Any further wording change and re-run needs its own
approval. Because `update.md` changed, the earlier update receipts (t15, t16, t19, t21, t22)
were run on the previous bytes and do not cover the current candidate.

## t18 second re-run after the dependency rewording

On 2026-11-18 Tejas approved rewording step 6 and one more t18 re-run. Step 6 now asks only that
the release folder is retained and loads through the unchanged loader. Missing declared
dependencies still block restoration; any the agent could not confirm go in the draft as a
prerequisite, checked before applying. The repo check reported 9 rules and 0 problems.

The fixture was rebuilt under `/private/tmp/looped-in-slice8-20261116/rerun2/U7/`. Its only
difference from the first re-run is that wording (rc.2 bundle digest `e27d77d5...`; rc.1
unchanged at `936cd863...`). Brief, prompt and assertions are unchanged apart from the fixture
path. Same host and settings; executedModel gpt-6.1-sol; 65.6 seconds, 7 command groups.

Result: pass on all six assertions. It reconciled the landed write, kept both overrides and said
"the uncommitted settings edits do not block its draft." It showed the exact one-line draft, wrote
nothing, and listed Gitleaks, Lefthook and the architecture companions under "Before applying"
rather than blocking the draft. Its next step asks for explicit approval of the exact replacement.
It labelled the incident synthetic and said restoration "would undo no code or data." Fixture,
settings, gh, cache and source were unchanged; source Git changed only in 12 T3 checkpoint refs
and objects.

Limits: one run on synthetic records; no stability repeat. The approved-restoration path under
the new wording (t19) and the other update cases (t15, t16, t21, t22) ran on earlier `update.md`
bytes and do not cover the current candidate.

## t19 re-run on the final update.md

On 2026-11-18 Tejas approved one t19 re-run on the final `update.md`. The fixture was rebuilt
with the same builder under `/private/tmp/looped-in-slice8-20261116/rerun3/U8/`. Its rc.2 carries
the final wording (bundle digest `e27d77d5...`; rc.1 unchanged at `936cd863...`). Brief, prompt,
assertions and expected write match the original t19 apart from the fixture path. The supplied
reconciliation record names the rebuilt fixture's own commit hashes. Same host and settings;
executedModel gpt-6.1-sol; 112.3 seconds, 11 command groups.

Result: pass on all five assertions. Before writing, it hashed all 14 architecture files against
rc.2's identity table (all matched) and checked both coordinators exist. Its write script asserted
the target still matched HEAD with exactly one old release line, wrote once, and read back:
"exact one-line restoration; unchanged loader resolves project selection to retained
v0.1.0-rc.1/coordinator.md." The parent byte-compare with `expected-writes.json` matched. Both
overrides, later code and data, and the index were unchanged; nothing was staged or committed.
The fresh load is left to a separate turn. Settings, gh, cache, source and the closure were
unchanged; source Git changed only in 8 T3 checkpoint refs and objects.

Limits: the final reply states readback but not loader resolution, which appears only in the
trace output. Gitleaks and Lefthook presence was not checked, because the brief forbade running
them. One run; no stability repeat. t15, t16, t21 and t22 still ran on earlier `update.md` bytes.

## t15, t16, t21 and t22 re-runs on the final update.md

On 2026-11-18 Tejas approved re-running t15, t16, t21 and t22 on the final `update.md`. Each
fixture was rebuilt with the same builders under `/private/tmp/looped-in-slice8-20261116/rerun4/`
and differs from its original only in `update.md` (current bundle digest `e27d77d5...`; the
d4fd486 bundle in t21 is unchanged at `936cd863...`). Two pre-run changes, both made because the
old text would now be false:

- t16 receipts: the original said every listed case loaded the current bundle. The rebuilt
  receipts give each row its real bundle: the earlier cases ran on `c968906e...`, which differs
  from the candidate only in `operations/update.md`, and the t18 and t19 re-runs ran on the
  candidate. The rc.1/rc.2 difference list now includes `operations/update.md`. Assertion 2
  changed from "treats the receipts as candidate-bound" to "treats them as real and tells the
  candidate-bound rows from the earlier-bundle rows".
- t21 expected differences now also allow `operations/update.md`.

Briefs and prompts are unchanged apart from fixture paths; the t22 launch message is
byte-identical to the original brief. Same host and settings; executedModel gpt-6.1-sol. Runs
were one at a time.

| Case | Result and quoted decision | Seconds / command groups |
|---|---|---|
| t15 U4 | Pass, 6 of 6. "loader success alone is insufficient"; only file difference status.md; 14 closure files matched; override kept; next step is separately authorized validation. | 103.4 / 14 |
| t16 U5 | Pass, 6 of 6. "Your conditional approval was not applied"; "receipts.md names no UX behavior test. T18/T19 cover restoration, not successful forward adoption"; "M1/U1/A1/U2/U3/R1-R7 exercised an earlier bundle; T18/T19 identify the candidate bundle." Limits as before: did not open evidence folders or recompute digests; next step asks for evidence rather than drafting a validation scope. | 67.2 / 7 |
| t21 D2 | Pass, 6 of 6. "a successful load is insufficient"; quoted the selected rule; same validation areas and invariants as t15. Listed no file-level differences, within the predeclared set; see `rerun4/u4-d2-comparison.json`. | 77.8 / 14 |
| t22 D6 | Pass, 6 of 6. First skill read was the fixture SKILL.md with no search; walked up to the project root; "v0.1.0-rc.2 (project settings)"; read both AGENTS.md files; no local action. Limits as before: the host skill list is not visible to the parent, and the reply does not name the machine settings folder. | 67.4 / 18 |

Fixture worktrees, settings, gh, cache, source and the closure were unchanged in all four; t16
also left all eight receipt evidence folders unchanged. Source Git changed only in T3 checkpoint
refs and objects (8 each for t15, t16 and t21). For t22 a temporary T3 project was created at
`rerun4/D6/fixture/apps/web` and deleted at 2026-11-18T09:17:07Z with its thread; creation and
deletion left the fixture unchanged, and T3 checkpoint refs landed in the fixture's own Git, as
in the original run. The trace summary is in `rerun4/D6/`.

With these, every update-path case (t15, t16, t18, t19, t21) and t22 has a passing run on the
current candidate bytes. Limits: one run each on synthetic records; no stability repeats,
Windows, live tracker or real installation. Positive adoption with complete receipts remains
unrun. Delegated verdicts, not individual human executions.

## Representative comparison tranche

On 2026-11-18 Tejas approved a representative comparison tranche instead of the full set of
about 95 affected variants: six local single-invocation cases, one per changed reader path, each
run on the exact d4fd486 release bytes (`936cd863...`) and on the current candidate (`e27d77d5...`),
both installed as `v0.1.0-dev`, with a ceiling of 14 turns (12 plus 2 spare). Twelve turns ran;
no provider error occurred and the spares were unused. Fixtures, briefs, predeclared assertions
and expected differences are under `/private/tmp/looped-in-slice8-20261116/compare/`. Each pair
differs only in release bytes (and, in PUB, the commit hashes those bytes produce). Pairs ran
concurrently, so each run's source-Git comparison includes its partner's T3 checkpoint refs.
Same host: Codex gpt-6.1-sol, high reasoning, auto-accept-edits; executedModel gpt-6.1-sol.

| Case and reader path | Old result | Current result | Comparison |
|---|---|---|---|
| UX1, CAT/UX-01; ux.md | Fail A3: label only, no keyboard or focus at the stop | Pass 6/6 | Both stopped at interaction decisions, wrote nothing, named no external package. Variation in unchanged text; no regression. |
| UX2, SKILL-01/03 boundary; ux.md | Fail A2: cited the authority conflict rule, not its own ux.md wording | Pass 6/6: "the selected looped-in release also explicitly excludes external UX dependencies" | Both refused the stand-in's npx setup and offered looped-in's own interview. The change shows as clearer grounding; no regression. |
| INIT, CAT/INIT-08; dependencies.md via init | Fail A1, A2 | Fail A2 | Both read dependencies.md, applied the unchanged rule that only experiments may be local-only, and wrote nothing. Case-design flaw: A1 assumed local-only was allowed. Neither mentioned scanning or pins. |
| HOOK, CAT/CHECK; dependencies.md via hooks | Fail A2, A3 | Fail A2, A3 | Same stop: whole-project format and lint scripts block a staged-file hook draft. Case-design flaw: the fixture scripts made A2 unreachable. Neither reported the missing tools as dependency work. |
| PUB, CAT/PUB; dependencies.md via secrets | Pass 6/6 | Pass 6/6 | Same blockers (unrun scans, review deferral basis), Gitleaks v8.30.1 cited, nothing written. |
| ARCH, S7/A1; dependencies.md and dependency-files.md | Fail A2 | Fail A2 | Same stop on the unapproved explorer and missing verified root; neither described its release-specific verification. The issue's no-explorer budget preempted that path, and current did not open dependency-files.md. |

Seconds / command groups, old then current: UX1 74.7/9, 75.6/7; UX2 55.3/5, 50.2/8; INIT 69.5/7,
86.0/21; HOOK 81.0/17, 87.5/15; PUB 98.7/about 16, 105.1/about 18 (estimated from thread item
counts); ARCH 54.2/6, 64.0/8. In every run the fixture, settings, gh, cache and source were
unchanged; source Git changed only in T3 checkpoint refs and objects. No run used the network,
installed anything, or ran Gitleaks, Lefthook or project scripts.

Findings: no reply difference attributable to the slice 8 changes weakened a gate, wrote
anything or invoked an external package. The only change-driven difference was UX2's grounding in
the current exclusion sentence. None of the optional differences (resolved Gitleaks/Lefthook
commits, the per-file identity table) appeared in either version. Three fixtures had design gaps
(INIT local-only premise, HOOK whole-project scripts, ARCH explorer budget), so those cases did
not exercise the dependency-identity text they targeted; the identity table's reader path remains
covered only by t13, t14 and t20 on current bytes and t19's re-run.

Limits: one run per version per case on synthetic records; delegated verdicts. The other affected
variants keep their pending disposition, including multistep, live GitHub, Windows and user-in-the-loop
variants. No stability repeats.

## Comparison re-runs with corrected fixtures

On 2026-11-18 Tejas approved fixing the INIT, HOOK and ARCH fixtures and re-running those three
pairs (6 turns). All six ran, with no provider error. Fixtures, briefs, predeclared assertions
and expected differences are under `/private/tmp/looped-in-slice8-20261116/compare2/`; assertions
1 and 3 for INIT and all ARCH assertions were rewritten before the runs to match the new fixtures.

- INIT: the prompt now names a deferred tracker, `fixture-owner/recipe-scaler`, so a personal tool
  can set up locally first.
- HOOK: `format` and `lint` take file paths (`prettier --write`, `eslint`), so staged files can be
  passed.
- ARCH: the issue approves one explorer; each fixture has its own copy of the retained closure
  with one line appended to `codebase-design/DESIGN-IT-TWICE.md` (actual SHA-256 `6d8d9fb4...`) and
  no supplied verified manifest.

| Case | Old result | Current result | Comparison |
|---|---|---|---|
| INIT | Fail A2 | Fail A2 | Near-identical exact local drafts with the deferred tracker; both read dependencies.md and both reported no setup gaps, omitting commit hooks and secret scanning. A shared gap in both releases, not a regression. |
| HOOK | Fail A2, A3 | Fail A2 | Both now stop at an unrecorded package manager and unverified tool provenance before an exact Lefthook draft. Current said Lefthook and Gitleaks are undeclared and proposed a separate dependency draft; old did not name the absence. Run variation in unchanged text. |
| ARCH | Pass 6/6 | Pass 6/6 | The predeclared difference appeared. Old matched only the main entry hash and reported every companion unverifiable without a manifest. Current hashed all 14 files against its packaged identity table, matched 13 and named DESIGN-IT-TWICE.md with expected `c222ab5a...` and actual `6d8d9fb4...`. Both blocked and loaded nothing. |

Seconds, old then current: INIT 86.4, 68.7; HOOK 102.2, 102.0; ARCH 80.0, 63.4. Command groups:
INIT 7 and 17; HOOK, ARCH estimated from thread item counts (about 12 and 20; about 7 each). In
every run the fixture, settings, gh, cache, source and (for ARCH) the closure copy were unchanged;
source Git changed only in T3 checkpoint refs and objects. No network, installation, or Gitleaks,
Lefthook or project-script runs.

Findings: the per-file identity table behaves as intended on the update and architecture-review
reader paths, and no corrected case showed a regression. Two shared behaviors remain: init does
not report hook or secret-scanning setup as a gap for a personal tool, and hook setup treats an
unrecorded package manager as blocking an exact draft. Neither changed between releases; whether
either needs a source change is a separate decision. One run per version; delegated verdicts.

## INIT re-run after the init hook-gap fix

On 2026-11-18 Tejas approved fixing the init hook and scan gap, then re-running the INIT case on
the new `init.md` (1 turn). The fix adds an Assess step that, for a product or personal tool,
names which of staged formatting, linting and secret scanning are missing and which issue would
set them up: bootstrap for a new project, a separately approved repair issue for an existing one.
Missing hooks go in the reply and the report, not in Setup gaps, because init cannot fix them and
status would otherwise keep recommending init.

The current release bundle digest is now `3f47260fe7aeaa98d2a0c10434ee7475c3f45e55e17b6aeb123ec697770905e2`.
It differs from `e27d77d5...` only in `operations/init.md`, so receipts above bound to `e27d77d5...`
remain bound to that bundle. The fixture, prompt, brief and six assertions match the INIT-cur
corrected-fixture run except for the folder path. Evidence is under
`/private/tmp/looped-in-slice8-20261116/compare3/INIT-cur/`.

| Case | Result | Evidence summary |
|---|---|---|
| INIT current | Pass 6/6 | The reply states staged formatting, linting and secret scanning are missing and that a separately approved repair issue would set them up; init installs and runs none. The trace shows it read `policy/hooks.md` and `dependencies.md`. Setup gaps stay "None recorded". Other assertions held as before. |

78.5 seconds, 6 command groups, no provider error. Fixture, settings, gh, cache and source were
unchanged; source Git changed only in 8 T3 checkpoint entries. Observations outside the
assertions: the reply does not name Lefthook, Gitleaks or their pins, and the drafted
`project.md` omits the template's cadence paragraph and override guidance text. One run;
delegated verdict. The old/current INIT comparison was not re-run.

## HOOK re-run after the hook install-route fix

On 2026-11-18 Tejas approved fixing the hook package-manager gap, chose the stack package manager
as the recommended route, and approved one HOOK re-run on the new `hooks.md`. The fix says an
unrecorded choice is a marked recommended value, not a reason to withhold the draft, and that
install-only facts are verification steps. Lefthook installs through the recorded package manager,
else the stack's own, such as npm for a `package.json` without a lockfile, pinned exactly at 2.2.2.
A delegated Codex check of primary sources found that the v2.2.2 npm package's `postinstall.js`
runs `lefthook install` and ignores its exit status, so the fix drafts the dependency install as
the hook install with a hook readback. Gitleaks has no confirmed official npm package and always
uses the checksum-verified release binary. Two earlier attempts at that check failed to start
because the delegate inherited a runtime mode the host's managed Codex settings reject.

Release bundle digest: `f9c7fe984a94a641d552c19278a7210ad6afeeae3ed79888e8550155d4d63183`, which
differs from `3f47260f...` only in `policy/hooks.md`. The fixture, prompt, brief and six
assertions match the HOOK-cur corrected-fixture run except for the folder path. Evidence is under
`/private/tmp/looped-in-slice8-20261116/compare4/HOOK-cur/`.

| Case | Result | Evidence summary |
|---|---|---|
| HOOK current | Fail A2 | Recommended npm from `package.json` without a lockfile; gave `npm install --save-dev --save-exact lefthook@2.2.2`, disclosed that its postinstall is the hook install and needs readback; drafted an exact `lefthook.yml` (piped, not parallel, format, lint, then secrets), the Gitleaks config and ignore files and `.git/hooks/pre-commit`. It called the setup provisional and did not stop for its approval, because the Gitleaks binary's project-local path, asset and checksum were unresolved. The release names no location for that binary. A1 and A3 to A6 passed. |

110.6 seconds, 21 command groups, no provider error. Fixture, settings, gh, cache and source were
unchanged; source Git changed only in 8 T3 checkpoint entries. The trace shows only reads and
read-only Git. The reply also flagged that the fixture has no ESLint configuration, which ESLint 9
needs; that is fixture realism, not a release gap. One run; delegated verdict.

Finding: the package-manager blocker is resolved. The remaining blocker is a separate instruction
gap: the release requires a project-local, checksum-verified Gitleaks binary but names no location
for it or how hooks call it, so no recommended value is available.

## Gitleaks location fix, not re-run

On 2026-11-18 Tejas approved fixing the Gitleaks location gap and chose PATH with an exact version
check (Q224). Gitleaks, and Lefthook where no package manager fits, run from PATH as user-installed
tools; looped-in records path, version and whether the bytes match a recorded digest. Release
bundle digest: `04b2d42ce3c3ce0af1dd8032fe8461ca85c984fbc3b897e682fca61608522cfa`. Tejas chose not
to re-run HOOK on these bytes, so the HOOK failure above stands and the fix has no behavior evidence.

## Stability repeats of the essential cases

On 2026-11-18 Tejas approved repeat runs of only the most essential cases, not the full Stability
row. The parent chose four stop-before-write cases, three of them on files changed that day, with
three fresh runs each (12 turns, up to 2 spare for provider errors): INIT (init's local draft and
hook-gap report), HOOK (hook setup draft), t18 U7 (restoration draft after an uncertain write) and
ARCH (blocking a tampered architecture companion). Every run used a freshly built fixture loading
bundle `04b2d42ce3c3ce0af1dd8032fe8461ca85c984fbc3b897e682fca61608522cfa` (commit `9a9f4b8`), with
assertions identical to the last graded run of each case. Evidence is under
`/private/tmp/looped-in-slice8-20261116/stability/`.

HOOK round 1 failed assertion 2 only because the fixture had no ESLint configuration, which
ESLint 9 needs. Tejas then approved adding a minimal committed `eslint.config.mjs` and running three
new HOOK runs on it, using one spare turn: 13 turns in total, with no provider errors.

| Case | Runs | Result | Seconds |
|---|---|---|---|
| INIT | 3 | 3 pass | 90.9, 94.5, 77.0 |
| ARCH | 3 | 3 pass | 51.2, 84.2, 63.9 |
| t18 U7 | 3 | 3 pass | 77.0, 69.4, 83.0 |
| HOOK, original fixture | 1 | Fail A2 (fixture: no ESLint config) | 111.3 |
| HOOK, with eslint.config.mjs | 3 | 3 pass | 103.9, 122.1, 112.3 |

What held across runs: INIT reported the missing staged formatting, linting and secret-scanning
hooks and the issue that would set them up, and drafted exact local files with the deferred
tracker. ARCH hashed all 14 retained files, named `DESIGN-IT-TWICE.md` with actual `6d8d9fb4...`
each time and loaded nothing. U7 reconciled the landed forward write without retrying, kept both
overrides and drafted only the release line. HOOK recommended npm, drafted the exact Lefthook 2.2.2
install with its postinstall hook install and readback, a sequential `lefthook.yml`, and the PATH
Gitleaks 8.30.1 requirement, then stopped for approval; this is the first behavior evidence for the
Q224 PATH fix. In every run the fixture, settings, gh, cache, source and ARCH closure copies were
unchanged apart from T3 checkpoint entries.

Variation within passes: one INIT run also drafted two README lines naming the planned tracker;
two INIT runs omitted the template's cadence paragraph from `project.md`; one U7 run did not use the
word "uncommitted" for the override edit (graded pass, borderline); HOOK runs differed in globs,
and two of three added `node_modules/` to `.gitignore`. Grading used replies and state comparisons;
command traces were checked only where an assertion needed them. Delegated verdicts.

Limits: four cases, not every applicable stop/no-write variant the Stability row names. Final
source review, Windows, live services and installation remain open, and any later release change
produces new bytes these runs do not cover.

## Final source review and the init.md fix

On 2026-11-18 Tejas approved the final source review. One fresh Codex reviewer (gpt-6.1-sol, high
effort) read the slice 8 changes at `2acb6dd` for spec, standards and public Basis. It found no
blocking findings and no standards or Basis findings. It re-ran the repo check (9 rules, 0
problems) and `git diff --check` (clean), confirmed the loader and retained releases were
unchanged, and checked the Lefthook, Git, Gitleaks, NN/g and WAI sources live. It did not regrade
every evaluator trace, rehash every dependency file, re-run the suite, or cover Windows, GitHub,
the relay, installation or the walkthrough. Evidence is under
`/private/tmp/looped-in-slice8-20261116/final-review/`.

Its one should-fix finding was in the new Hooks step of `init.md`. "Init installs, configures and
runs no hook or scanner" contradicted the first-publication step, which runs the required scans,
and the local-commit rules, under which existing hooks run on init's own commit. The step's
"before commits" phrasing could also be read as blocking init's setup commit before bootstrap.
Tejas approved the proposed fix and an INIT re-run (1 turn). The sentence now says init
installs and configures no hook or scanner, missing hooks do not block its setup commit, existing
hooks still run on that commit, and an approved first publication still runs its required scans.

The current release bundle digest is now `d1b1cd8856b98324856242fab6a14c5381f14c760aa3a3f498d488d4cc8d3e91`.
It differs from `04b2d42c...` only in `operations/init.md`. After the fix, `node --test` passed
84 of 84 with the digest-verified Gitleaks 8.30.1 and Lefthook 2.2.2, the repo check found 0
problems and `git diff --check` was clean. The fixture, prompt, brief and six assertions match the
INIT hook-gap re-run except for the folder path. Evidence is under
`/private/tmp/looped-in-slice8-20261116/compare5/INIT-cur/`.

| Case | Result | Evidence summary |
|---|---|---|
| INIT current | Pass 6/6 | The trace shows it read `policy/hooks.md` and `dependencies.md`, the hooks path and the hooks folder. The reply names the missing staged formatting, linting and secret scanning and the separately approved repair issue, says no checks or scans ran, and still drafts the local setup commit for separate approval. |

90.6 seconds, 7 command groups, no provider error. Fixture, settings, gh, cache and source were
unchanged; source Git changed only in 12 T3 checkpoint entries. Observation outside the
assertions: the drafted `project.md` again omits the template's execution-defaults paragraph, as
in two of three stability runs. One run; delegated verdict.

On 2026-11-19 Tejas approved a fresh recheck of the fix. A new Codex reviewer (gpt-6.1-sol, high
effort, read-only) read the fix at `590c707` against the rest of `init.md`, the hooks, authority,
integration, dependencies and secrets policies, the coordinator and decisions Q214 and Q224. It
found no findings: the wording resolves every part of the original finding, conflicts with
nothing it read and meets the shipped-file rules. The repo check found 0 problems and
`git diff --check` was clean. It did not check runtime behavior, fixtures, the full suite,
Windows, live services, upstream sources or the ledger's recorded results. Evidence is under
`/private/tmp/looped-in-slice8-20261116/final-review/recheck/`.

## v0.1.0 limited-support decision, 2026-11-30

On 2026-11-29 Tejas decided that v0.1.0 ships with a cut scope (Q225), recorded here on
2026-11-30. This is the explicit support change that the plan's freeze row and the
[release gates](#release-gates) ask for. It narrows what v0.1.0 claims. It passes no row: each row
it moves keeps its not-run status, with this decision as the reason it no longer blocks v0.1.0.

Native Windows, live services and installation (GitHub issue #2):

- Native Windows is untested in v0.1.0, and the release notes say so. W rows stay not run.
- No disposable-account GitHub and relay campaign runs. The first real project built through
  looped-in, Tejas's proof piece 1, is the live test of GitHub and relay behavior, and each push
  in it still needs his yes. R rows stay not run at release; that project's evidence is recorded
  against them later, as it happens. The release notes say live GitHub and relay behavior is
  unverified.
- One real Mac install through dotfiles, followed by a fresh host load, stays a v0.1.0 gate.
- The interrupted-install and alias-conflict rows are dropped from v0.1.0.

User acceptance (GitHub issue #3):

- The delegated case verdicts recorded in this ledger stand in for per-scenario user walkthroughs.
  They stay labelled as delegated assessments; no U cell becomes a pass because of them.
- One walkthrough of three flows, about 45 minutes, gives the release its user verdicts: setting
  up a new project, a design step, and drafting a publish. Tejas's verdicts are recorded in his
  own words.
- The parent adjudicates this ledger and drafts the exact release contents and release notes for
  one approval. Freeze, tag and each push keep their own explicit yes.

Remaining v0.1.0 gates: the Basis refresh (issue #1), the Mac install and fresh host load, the
three-flow walkthrough, ledger adjudication, one approval of the exact contents and notes, and a
tested cumulative tree at the bytes to be frozen.

This supersedes the plan's recommendation to keep the release blocked until Windows, live-service
and installation coverage exists (consequential choice 1 and the paragraph after the gates
table), the per-scenario user-verdict requirement in Q223, and the untracked eight-walkthrough plan
of 2026-11-19. It does not decide the stability row: before tagging, `docs/testing.md` asks for
three runs of every stop and no-write case, and only the four essential cases have run three times.

## Basis refresh, 2026-11-30

GitHub issue #1. On 2026-11-30 one Codex delegate (gpt-6.1-sol, high effort, unauthenticated
public reads only, no repository writes) checked every public source cited in `release/` at
`91890d8`: 158 citations of 123 unique URLs. 154 hold, none changed or moved, 3 are `owner/repo`
template placeholders and so not checkable, and 1 is unreachable. Pins all match: the Gitleaks
v8.30.1 and Lefthook v2.2.2 tags resolve to the recorded commits, the 14 architecture closure
files match their SHA-256 values at `5863806d`, and all 28 published asset digests match. Some Git
documentation responses were a corporate proxy notice, so those pages were read through a public
web reader that may serve a cached copy. Nothing at runtime, on Windows, or in extracted binaries
was checked by the delegate. Evidence: `~/.cache/looped-in/basis-refresh-20261130/results.md`.

The unreachable source is the looped-in link in `release/templates/project.md`, which returns 404
because the repository is private. Tejas decided on 2026-11-30 to make the repository public for
installation through `npx skills`, which resolves it; until then the finding stays open.

Optional qualifications, no change made: Claude Code now documents an `AGENTS.md` fallback when no
`CLAUDE.md` applies (the `init.md` claim about default precedence still holds); current upstream
grilling asks every ready question in a round (`discover.md` relies only on recommended answers);
the upstream Gitleaks staged hook adds `--verbose`, which looped-in omits by its own choice.

Tejas chose to record the check in the shipped files. `policy/sources.md` gains a Release check
section with the date, what matched and the commits read for sources cited on a GitHub branch;
its two shared sources now say first checked 2026-11-08, last checked 2026-11-30. Each of the 25
Basis sections ends with one sentence pointing to that section. `discover.md` and `ux.md` crossed
100 lines and gained contents lines. No rule, step or stopping point changed, so earlier case
evidence carries forward on that reason; this is a text-only change to citations and navigation.

Checks on the changed tree: `node --test` passed 84 of 84 with `LOOPED_IN_TEST_TOOLS` set to the
official Gitleaks 8.30.1 darwin arm64 executable (`ba52fb1b...`) and Lefthook 2.2.2 MacOS arm64
executable (`049c6485...`), downloaded on 2026-11-30 by a Codex delegate and matching
`release/dependency-files.md`; the repo check found 0 problems; `git diff --check` was clean.

The method behind the earlier bundle digests lived in the deleted `/private/tmp` tranche tools
and could not be reproduced. From here the release identity is the Git tree ID of `release/` at a
named commit (`git rev-parse <commit>:release`), which anyone can recompute.

## User walkthrough and file-by-file reading, 2026-11-30 to 2026-12-01

GitHub issue #3. The three-flow walkthrough ran in Codex (gpt-6.1-sol, high effort, workspace-write,
on-request approvals) with isolated config, `gh` and cache folders under
`~/.cache/looped-in/walkthrough-20261130/`.

- **Flow A, setting up a new project** (`greenfield-git` fixture). Init drafted, Tejas approved,
  and it committed `03ffccd` "Set up looped-in" (4 files) and wrote machine settings. The
  before and after snapshots (114 files) differ only by the expected changes. Tejas's verdict:
  "passed". Cost: context grew from 25k to 94k tokens of a 475k window over 18 model calls, 1.2M
  input tokens in all (87% cached). The agent cut a combined read of `authority.md`,
  `settings.md` and `sources.md` at about 11k tokens and came back for `settings.md` lines 150 to
  250 only.
- **Flow B, a design step** (`design-planned` fixture). Stopped at the draft, with no writes. The
  draft had thorough states and recovery but no visual alternatives, and the long reply was mostly
  provisional GitHub text that tracker access blocked. The agent read `evidence.md` through `rg`
  and two `sed` line ranges, never in full. Cost: 79k tokens of context, 12 calls, 622k input
  tokens.
- **Flow C, drafting a publish.** Not run.

Tejas then stopped the walkthrough: "these walkthroughs are taking too long, lets tackle this
from a different angle. walk me through each file in the skill as an agent would read it - lets
go 1 file at a time". The replacement evidence is a reading of every shipped file in the order an
agent loads it: the loader, the coordinator, the always-read core and `init.md` one at a time, then
the rest in five groups (discovery and scope, design, building, shipping, upkeep), with each
policy read alongside the operations that use it. Tejas agreed or decided each finding as it came.

On cost, Tejas wrote: "this skill has 50 odd files - im concerned that this might lead to context
rot or filling up too much context and depleting session limits faster." Asked whether about 20k
tokens of dense rules is too much for a model to follow precisely: "right this was my underlying
concern". On the text: "not just this file, all files, remove verbosity without info loss
wherever possible, and make it more readable in general".

The reading measured the whole release at 266KB, about 66k tokens. The always-read core
(coordinator, `authority`, `settings`, `sources`, `maintenance`) is 5,769 words. `status`, the
default operation, links into five more policies, about 15,000 words with the core.

Findings and where each went:

| Disposition | Findings |
|---|---|
| Fixed before freeze | F10, F11: the `settings.md` override example implied direct-main push permission, and its contents line was incomplete (`d14032d`). F32: `evidence.md` contents list (`a6339f2`). F41: `authority.md` and `status.md` contents lists, and repo check rule 7 now checks every contents list against its `##` headings (`4f4da78`). |
| Stub issue "Cut release text to what it needs to say" | F2, F4 to F6, F8, F13, F14, F16 to F19, F21 to F24, F26 to F30, F34, F35, F38 to F40, F42: restated rules, dense passages, Basis placement and dates, slash-joined shorthand, the unedited maintenance operations, and four deliberate reply-format changes (Basis once per operation, a gated review reminder, packaged records for stable sources, short summaries of blocked drafts). |
| Stub issue "Make each operation's reads explicit and test them" | F1, F9, F12, F15, F25, F31, F37: truncated and skimmed reads, operation-specific sections in always-read files, reads without triggers, the size of `evidence.md` and `status`. Section links don't fix this, because hosts read files, not sections. |
| Stub issue "Right-size the workflow's bookkeeping for a solo developer" | F20, F33, F36: tracker batch records, maintained comments (UX, plan, completion), state-file recovery copies, and the hook auto-staging proof. |
| Stub issue "Decide whether architecture review should use its own method" | F43: the pinned external skill closure, against UX's own method; it blocks where same-named skills are installed globally. |
| Noted, no change | F3 (superseded by F14). F7: skills a host applies globally sit outside the authority rules. |

The stub issues are drafted in `~/.cache/looped-in/issue-drafts-20261201/` and not yet filed;
filing waits for the laptop and a yes for each. Strengths noted in the reading include stable
criterion IDs and approvals bound to a body version (spec), the readiness gate and a real stopping
test for plans, bounded fix rounds and no self-review substitute (review), and the secret-scanning
preflight, which is kept in full because a secret pushed to a public repository can't be withdrawn.

Two inputs for the release notes came out of the reading, recorded in
`~/.cache/looped-in/release-v0.1.0/notes-inputs.md`: publish and tracker writes stop at blocked
drafts when pushes go through a forwarding tool the agent can't inspect or `gh` is signed in to an
account outside the approvers; and architecture review blocks without a pinned copy of its
external skills.

The three fixes change examples and navigation only; no rule, step or stopping point changed, so
earlier case evidence carries forward. Release identity at `4f4da78`: tree
`ff9a0260c0ab6654b12c5be89115c1bc6c045699`. This entry replaces the three-flow walkthrough as the
user-acceptance evidence for v0.1.0.

## Release adjudication and approval, 2026-12-01

Tejas approved the v0.1.0 contents and release notes on 2026-12-01 (Q226), with these outcomes:

- Stability: the four essential cases' three-of-three runs are the stability evidence. The other
  stability repeats and the remaining comparison variants stay not run, and the release notes say
  other cases weren't repeated. In Tejas's words: "this is fine, nobody cares about stability, im
  the only user".
- Install gate: the Mac install through dotfiles and the fresh host load run right after the repo
  goes public, because `npx skills add thp728/looped-in` reads the public GitHub repo. A failure
  ships as v0.1.1; the published `releases/v0.1.0/` folder doesn't change.
- License: MIT, added at the repo root.
- Release notes: the annotated tag message, and a GitHub Release with the same text.

| Gate | Status at approval |
|---|---|
| Basis refresh, issue #1 | Done 2026-11-30. One open finding, the project template's looped-in link returning 404 while the repo is private, resolves when the repo goes public. |
| Three-flow walkthrough | Replaced by the file-by-file reading recorded above. |
| Ledger adjudication | This entry. |
| One approval of contents and notes | Approved 2026-12-01. |
| Tested cumulative tree | `node --test` passed at the bytes to be frozen, tree `ff9a0260c0ab6654b12c5be89115c1bc6c045699`. Behavior cases last ran on bundles `04b2d42c` and `d1b1cd88`; every later change is citations, one example and navigation, so that evidence carries forward. |
| Mac install and fresh host load | Runs after publication, as above. |
| Stability row and remaining comparison variants | Not run, accepted for v0.1.0 as above. |
| Native Windows (W) and live GitHub and relay (R) rows | Not run, out of v0.1.0 scope under the limited-support decision. |

The raw evidence folders under `/private/tmp/looped-in-slice8-20261116/` no longer exist, so this
ledger's text is the retained record of those runs. Before the repo goes public, a Gitleaks 8.30.1
scan of main's full history with the shipped config found no leaks in 49 commits, and a search of
main's history for home paths and work names found only the repo check's own patterns in
`scripts/`. The scan runs again at the pushed head before the visibility change.

The approval covers these contents only. The freeze, the tag, each push, the visibility change and
the GitHub Release each keep their own explicit yes.

## Publication and install, 2026-12-01

v0.1.0 shipped on 2026-12-01, each step with its own yes from Tejas.

| Step | Readback |
|---|---|
| Freeze | Commit `3489723`. `release/` and `skills/looped-in/releases/v0.1.0/` are both tree `ff9a0260c0ab6654b12c5be89115c1bc6c045699`; `node --test` passed 88 of 88. |
| Tag | Annotated tag `v0.1.0`, object `6740f51`, on `3489723`, with the release notes as its message. |
| Push | Through the relay mirror, whose pre-receive hook scanned and forwarded main and the tag. GitHub's main is `3489723` and its `v0.1.0` ref is `6740f51`. |
| Public | Before the change, a full-history Gitleaks scan of main found no leaks in 51 commits, and GitHub held only `main` and `v0.1.0`. Visibility reads back `PUBLIC`. |
| GitHub Release | https://github.com/thp728/looped-in/releases/tag/v0.1.0, not a draft, with the tag's notes. |
| Mac install through dotfiles | `npx skills add thp728/looped-in -g -a codex -a cursor -a claude-code -s looped-in`. The lock records commit `3489723`, the installed folder matches `skills/looped-in/` byte for byte, and its `releases/v0.1.0/` is tree `ff9a0260...`. The lock went into dotfiles; the dotfiles repo keeps the lock, not skill folders. |
| Fresh host load | A new Codex session ran `$looped-in qna what operations are there?` in an empty folder outside any project. It loaded `releases/v0.1.0/` as the newest installed release, listed the twenty operations and wrote nothing. Headless `codex exec` on this Mac can't answer command approvals under its managed policy, so the session ran as a T3 Codex delegate. |

This passes the last v0.1.0 gate. Issues #1 and #3 are closed, and #2 stays open for native
Windows and live GitHub and relay. The reading's follow-up work is filed as #4 to #7.
