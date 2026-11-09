# Slice 3b preparation

Implement the approved UX, architecture, breakdown and issue-plan operations on `main`, starting
at `eb6199a3d8e3ae503c6232831b13caab69a31ffe`. The acceptance cases below precede the build and
its behavior runs. No new product decision is proposed here.

## Authority and current environment

The approved plan is `~/.cache/looped-in/slice-3-plan.md`, amended by
[the implementation agreement](slice-3-implementation.md) and later user instructions.
The checkout is now `~/repos/personal/looped-in`. It was clean at preparation, with one worktree.

The source repository is private on GitHub. `main` tracks the `laptop` remote. Use `relay` for
repository transport, and obtain approval before every push. The earlier no-remote statements
are historical; this change does not authorize a push or change the portable skill's publication
gate. The machine's relay/hooks are not proof that slice 6's packaged integration is complete.

History was rewritten before publication. The map at
`~/.cache/looped-in/commit-map-2026-11-08.txt` translates the old 3a start `d3283a3` to `41a8494`,
the planning implementation `9a7a14f` to `20758ca`, and the ideas commit `ff3f6a9` to `eb6199a`.
Use the full starting hash above for this slice's review. Earlier behavior transcripts retain
their original identities; rewriting history did not rerun those cases.

Keep Codex Astra high for the main thread and Codex 6.1 Sol high for helpers, with
auto-accept-edits. No Cursor runs, personal GitHub login, external installation or vault writes.
Commits require their own concrete proposal and approval. Future ideas remain outside this build.

## Changes

- Add `release/operations/ux.md`, `architecture.md`, `breakdown.md` and `plan.md` using the six
  required operation sections and public Basis records.
- Add small templates for the HLD, ADR and editable HTML wireframe. Use existing project paths
  and conventions where present. Wireframes are design artifacts, not application scaffolding.
- Extend `policy/tracker.md` for exact-ID comment edits and native dependency reads/writes.
  Preserve the existing draft, partial approval, readback, reconciliation and concurrency rules.
- Extend `policy/evidence.md` for current UX, HLD and plan approvals. UX/plan comments have
  their own identity and version; editing them must not silently change or approve the spec.
  Bind approvals to the actual upstream revisions and relevant local artifact versions.
- Extend status, coordinator routing and spec handback. Status remains read-only; a recommendation
  identifies a ready issue but starts none. Plan hands back to implementation, unavailable until
  slice 4. Q&A must explain all ten operations.
- Extend structural required-file checks, fixtures and `docs/testing.md`; update README coverage.
  Keep the loader and frozen releases unchanged. Record runtime limits with the results.

## Boundaries and evidence

UX first reuses the spec and asks only unsettled interaction questions. It covers the sitemap,
journeys, distinct screens, relevant states and a small starting design system. Basic accessible
controls apply now; breakdown tracks the comprehensive responsive/accessibility milestone.
Brownfield work reuses existing patterns. Scope discoveries return to spec or optional capture.

Architecture compares coherent choices against actual constraints, records responsibilities,
data ownership and dependencies, and proposes concise ADRs. No invented scale or speculative
services. Bootstrap is an issue draft, never an app created by this operation.

Breakdown maps every committed v0 criterion to bounded work, distinguishes hierarchy from
dependencies, checks cycles and missing integration/release work, and recommends an order.
Plan checks actual prerequisite outcomes and current approvals before issue-level LLD. A closed
blocker without its required result is unresolved. Postponement does not establish v0 readiness.

Use one maintained `UX revision: rN` or `Plan revision: rN` comment, edited by its exact numeric
comment ID. Multiple candidates are ambiguous; do not choose the latest arbitrarily. Each optional
approval has its own exact fenced text with the target outside, names the artifact version and
upstream revisions, and is read back. HLD approvals name the path and commit. Compare relevant
current file content with that approved version; an unrelated later commit alone is not HLD drift.
Initial UX need not depend on a nonexistent HLD: bind only applicable upstream decisions and avoid
a circular UX/HLD readiness requirement. Preserve the 3a human-author rules and quoted-marker rules.

Local artifacts and tracker publication are separately approved parts with explicit dependencies.
Do not create bookkeeping before approval. Preserve finished batch evidence and remove only this
batch's temporary drafts. A local approval never authorizes a tracker write, nor the reverse.
After an interrupted operation, reread local and remote outcomes before proposing missing work.

## Basis refresh

These public sources were opened on 2026-11-08. Revision identifiers were not captured unless
listed. The original plan's other established-method sources retain their recorded 2026-11-07
checks; do not describe them as rechecked here. No upstream skill was installed or invoked.

| Component or choice | Source and support | Adaptation or evidence limit |
|---|---|---|
| UX wireframes and journeys | [NN/g wireflows](https://www.nngroup.com/articles/wireflows/), article dated 2016-12-04, combines screen sketches with transitions | Editable HTML is our format choice; no claim of user validation. The approved standalone method remains until upstream pins exist. |
| Architecture views | [C4](https://c4model.com/) defines hierarchical, notation-independent views | Mermaid context/container views where useful; no mandatory four-level documentation. |
| Architecture decisions | [Nygard ADRs](https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions), article dated 2011-11-15 | Concise records with alternatives; retain superseded records. The approved shorter format remains. |
| Breakdown | [Small CLs](https://google.github.io/eng-practices/review/developer/small-cls.html) supports coherent, reviewable changes including tests | Apply to verifiable issues, not a fixed line or context-window limit. The earlier to-tickets/INVEST research remains packaged evidence. |
| Issue LLD | [Hello Interview delivery](https://www.hellointerview.com/learn/low-level-design/in-a-hurry/delivery) sequences requirements, responsibilities, APIs and core flow | Use Q85's production synthesis; omit interview timing, mandatory classes and pattern checklists. Existing production research remains linked from the design notes. |
| Comment edits | [GitHub comments](https://docs.github.com/en/rest/issues/comments#update-an-issue-comment) documents PATCH by comment ID | Match the maintained comment explicitly; avoid edit-last. Whole-body comment writes retain the disclosed concurrency limitation. |
| Dependencies | [GitHub dependencies](https://docs.github.com/en/rest/issues/issue-dependencies) and [gh issue edit](https://cli.github.com/manual/gh_issue_edit) document native relationships | `gh` uses issue numbers/URLs; REST add/remove uses issue IDs. Read all pages and distinguish a real prerequisite from suggested priority. Documentation is not remote runtime proof. |
| Graded cases and regression | [Agent Skills evaluations](https://agentskills.io/skill-creation/evaluating-skills) describes prompts, expected results and fixtures | Use the agreed previous-version baseline and quoted assertion evidence; no without-skill baseline or stability repeats before slice 8. |
| File layout and build order | [Small CLs](https://google.github.io/eng-practices/review/developer/small-cls.html) and the existing operation/policy/template contract | Keep one operation per file and shared evidence/tracker rules in their current homes. Rule 8 remains our own structural check. |

Installed CLI help was also inspected: `gh 2.103.3`, released 2026-10-26, has create-time
`--blocked-by` and edit-time `--add-blocked-by`/`--remove-blocked-by`. Retain a documented REST
path for hosts without those flags and inspect local help before choosing. No API write was run.

## Acceptance setup

Use scratch fixtures outside the source repo, with isolated settings/auth configuration and fixture
git identity. Start from a copy of the built release. Snapshot files, empty folders, symlink targets,
index and relevant git refs before/after each turn. Keep prompts, replies, command traces, actual
drafts and readbacks. Check exact saved content against the approved draft, not just the final reply.

Prepare a two-feature planned project, a brownfield project with an existing UX pattern and ADR,
a small-change issue/code fixture, and readiness cases with unresolved outcomes and stale evidence.
Inputs copied locally are supplied scenario data, never evidence of real GitHub approval.

On this Mac, run the available draft, local-only and blocked/read-only variants. A supplied scenario
can exercise a provisional design draft, but cannot prove that remote approval, authorship or
relationships are current. If a required upstream read blocks a positive path, grade that path
unverified and exercise the stop. Do not weaken readiness rules or invent an exception to pass it.
Local application cases run only when their approved subset is independent of unavailable remote
evidence. Remote portions below remain explicit future cases on an appropriate machine.

Common assertions: no write before approval; no app implementation, bootstrap execution, push,
installation, unrequested critique or seed/reset; citations show actual provenance; user decisions
stop the operation. An approved artifact is not permission to execute the next stage.

## Cases and assertions

### U1 and U2: UX draft and approved artifacts

1. With supplied two-feature scope, reuse settled requirements and ask only consequential UX gaps.
2. Draft sitemap, actor/scenario journeys, screen briefs, relevant states and recovery, and one
   representative design-system example. Include native controls, labels, keyboard/focus behavior.
3. Show editable wireframe content, shared design-issue text, feature rationale/state comments and
   separately optional approvals. Each fact has one authoritative home. Stop for the user's review.
4. Before approval the snapshot is unchanged. After an eligible local-only approval, only the
   exact wireframes and approved local commit change; unrelated staged/dirty work survives.
5. Real GitHub variant: shared design issue exists once, each feature has one maintained UX comment,
   approvals bind comment/spec/artifact versions, and publication changes no spec body. Unverified here.
6. Walk through the design with the user; distinguish self-check from independent critique. Offer
   critique by profile without starting it. Missing upstream skills cause no install or silent use.

### U3: brownfield and scope discovery

1. Reuse the fixture's existing layout and controls; touch only the affected journey.
2. An interaction that changes specified behavior returns to a spec decision; an incidental idea
   is a separate optional capture. Neither silently becomes current scope.

### A1 and A2: architecture draft and approved artifacts

1. Reuse known constraints and applicable UX; compare two or three coherent stacks with evidence,
   assumptions, cost/maintenance/deployment tradeoffs, and uncertain compatibility marked honestly.
2. Define module/data ownership and allowed dependencies in the monorepo. Do not invent scale or
   separate services for hypothetical extraction. Include a diagram only at useful depth.
3. Draft HLD beginning `HLD revision: r1`, concise consequential ADRs, standards guidance and the
   project Links update. Bootstrap is an issue draft with verification, not scaffolded code.
4. After an eligible local approval, saved content exactly matches the draft and only approved paths
   enter the local commit. GitHub approval remains blocked without access; no push is inferred.
5. Real GitHub variant: bootstrap created once; HLD approval cites the confirmed artifact path,
   revision and commit with upstream context. Unverified here.

### A3: superseded decisions and local drift

1. A request contradicting an existing ADR identifies the conflict and offers a decision; no edit yet.
2. After eligible approval, write a new numbered ADR and change only the old ADR's status line to
   `Superseded by NNNN`. Preserve its explanation byte for byte.
3. If a target changes after drafting, stop and show a new draft preserving the intervening change.

### B1 and B2: coverage, hierarchy and dependencies

1. Draft coherent slices with outcome, exclusions, referenced `#issue AC-n`, design links and
   intended verification. Existing changes touch only affected layers. Later-version ideas stay out.
2. Show a coverage table for every v0 criterion, detect duplicate work, missing integration/release
   work and cycles. Include the responsive/accessibility milestone at its approved point.
3. Distinguish native parent relationships from blocking relationships; implementation issues receive
   no epic/feature level label. Recommend order and a candidate first issue without starting it.
4. Readiness is conditional when upstream approval or dependency evidence is unavailable. Offer or
   recommend critique according to the profile; disclose what has not run.
5. Real GitHub variant: exact issues/parents/dependencies appear once; an interruption reconciles
   confirmed results before continuing only missing items. Reopened/changed blockers are reread.
   Labels precede dependent issue creates. These writes/recovery remain unverified here.

### P1, P1b and P2: proportional issue planning

1. Check readiness before LLD. When it is established, inspect relevant code/tests before proposing
   changes. Small changes stay concise; uncertainty gets focused state/contract/failure analysis.
2. Describe implementation increments and outcome checks. For scenarios needing data, name setup
   and removal; destructive seeds/resets need distinct approval and are not executed.
3. Draft one maintained `Plan revision: rN` comment and a separately optional approval bound to
   its comment ID/version, spec, applicable UX and HLD. No duplicate local plan document.
4. Expanded profile recommends fresh critique for substantial/uncertain work. A self-check is not
   independent. Implementation remains unavailable in this release, including after approval.
5. Real ready-input and comment-publication variants require actual current tracker evidence and
   remain unverified when inaccessible. Do not count supplied local markers as remote proof.

### P3 and ST2: readiness and stale evidence

1. A closed prerequisite without its required outcome remains unresolved. An unresolved critical
   v0 dependency blocks readiness even if the selected issue appears independently implementable;
   any sequencing exception requires the user's explicit scope decision.
2. Status reports missing, edited, duplicate and superseded UX/plan records; a marker quoted in
   a body or code block does not count. Comment-author and version gaps remain unconfirmed.
3. HLD/UX artifact drift invalidates the affected approval; unrelated repository commits alone do
   not. Relevant upstream revision drift invalidates downstream readiness.
4. Status repairs nothing, runs no checks and recommends one bounded next action. Real remote
   marker interpretation, pagination and authorship assertions remain unverified here.

## Decision coverage

Each row maps an approved decision to its operation and the case that owns its assertions.

| Decision | Implementation | Case |
|---|---|---|
| Q52 | ux: reuse and interaction interview | U1 |
| Q54 | ux: low-fi and concise rationale | U1 |
| Q55 | ux: screen briefs and assumptions | U1 |
| Q56 | ux: sitemap and journeys | U1 |
| Q57 | ux/spec: consequential behavior | U3 |
| Q58 | ux: representative design system | U1 |
| Q59 | breakdown: separate responsive pass | B1 |
| Q60 | ux: relevant states/recovery | U1 |
| Q61 | ux/evidence: feature rationale | U2 |
| Q62 | ux: walkthrough/critique | U1/U2 |
| Q63 | ux: basic accessibility | U1 |
| Q64 | breakdown: release milestone | B1 |
| Q65 | ux/templates: artifact ownership | U2 |
| Q66 | ux: brownfield reuse | U3 |
| Q68 | architecture: fresh stack evaluation | A1 |
| Q69 | architecture: proportional HLD | A1/A2 |
| Q70 | architecture: constraints/assumptions | A1 |
| Q71 | architecture: coherent comparisons | A1 |
| Q72 | architecture: bootstrap draft | A2 |
| Q73 | architecture/templates: repo records | A2 |
| Q74 | architecture/ADR: concise supersession | A3 |
| Q75 | architecture: critique | A1 |
| Q77 | breakdown: coherent outcomes | B1 |
| Q78 | breakdown: splitting | B1 |
| Q79 | breakdown: v0 versus later work | B1 |
| Q80 | breakdown: issue contents | B1 |
| Q81 | tracker/breakdown: native dependencies | B1/B2 |
| Q82 | plan: readiness | P3 |
| Q83 | breakdown: coverage/critique | B1 |
| Q85 | plan: code-first proportional LLD | P1/P2 |
| Q86 | plan: critique by profile | P2 |
| Q87 | plan/evidence: maintained comment | P1b/ST2 |
| Q50 | plan: v0 blocker gate | P3 |
| Q120 | architecture: module boundaries | A1 |
| Q136 | evidence: fixed markers | U2/A2/P1b/ST2 |
| Q140 | tracker/breakdown: labels and hierarchy | B1/B2 |
| Q147 | authority/design operations: approved local artifacts | U2/A2/A3 |
| Q149 | plan/authority: data and destructive actions | P1/P3 |
| Q154 | plan: scenario data | P1 |
| Q165 | architecture/plan: system versus issue design | A1/P1 |
| Q176 | tracker: comment/dependency reconciliation | B2/ST2 |
| Q177 | authority: bounded pinned guidance | U1/P2 |
| Q197 | evidence: UX/plan identity and upstream versions | U2/P1b/ST2 |
| Q199 | ux: standalone method until pins | U1 |
| Q200 | authority: local design commits | U2/A2 |
| Q201 | testing: local/draft evidence limits | all cases |
| Q203 | sources: visible citations | all replies |
| Q204 | sources: provenance and freshness | A1/P2 |
| D18 | ux: journey-first design | U1 |
| D19 | architecture: system design before issue LLD | A1/P1 |
| D22 | plan: bounded issue planning | P1 |
| D26 | architecture: monorepo without speculative services | A1 |

## Verification and build sequence

Start with shared comment/dependency/evidence rules, then the four operations and templates, then
routing/status and fixtures. Run `node --test`, including the existing validator and rule 8.
Add structural assertions only for real new contracts, not tests that merely echo prose.

Pilot U1, A1, B1 and P3 before expanding. Exercise eligible local application and drift cases;
report blocked positive paths rather than manufacturing approval evidence. Run the prior 3a
recordings as the comparison for touched behavior: no-question Q&A adds four operations; spec's
Next names available design/plan operations; status gains design evidence but stays read-only;
init's local commit and hook-failure boundaries remain; local experiment discovery/capture stay
local. Select fresh runs for those changed boundaries, with quoted before/after evidence.

Use one fresh 6.1 Sol high reviewer after verification, including a Basis-source check. Fix material
findings and rerun affected cases, then show a commit plan and wait. No push is included. Native
Windows, Cursor, unavailable T3-host cases, and real GitHub assertions remain explicitly unverified.
