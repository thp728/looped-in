# Step 6: break down work

Status: current ticketing practice captured; issue scope, splitting criteria, and planning horizon accepted. Issue content, readiness, ordering, and breakdown review are accepted, including native GitHub dependency relationships and the workflow-wide no-duplication rule.

Current authority: [flow.md](flow.md), through Q181, supersedes historical interview wording below. The scenario pass, tool mapping and design review are complete. Remaining schema, dependency and runtime work is listed in the [implementation handoff](implementation-handoff.md); explicitly deferred procedures remain unapproved.

Related: [working flow](flow.md), [specification](step-03-specify.md), [system design](step-05-design-system.md).

Review frequency and delegation are subject to the later [usage-aware review policy](flow.md#review-and-research-budget); an accepted review purpose does not require a fresh agent at every stage.

## Purpose and settled inputs

Convert agreed scope and design into bounded, verifiable work with clear relationships and dependencies. Planning does not authorize implementation or selecting another ticket automatically.

- Epics represent broader outcomes spanning features; features represent capabilities with acceptance criteria; issues represent bounded implementation, investigation, or repair work. Higher levels are optional; tracked projects use issues. Local-only experiments retain their exception.
- Product specs remain authoritative in issues. Work items reference relevant scope/criteria, UX decisions, and repository architecture records instead of duplicating them.
- Preserve v0 boundaries and future-release ideas. Capture incidental discoveries without expanding current work.
- Bootstrap work is explicitly tracked after relevant design decisions. Brownfield setup changes are targeted.
- Resolve identified critical v0 blockers before feature implementation. Detailed issue-specific readiness cannot override that gate.
- LLD happens within issue implementation, before the affected code; do not predesign every task in detail during breakdown.
- The separate responsive/accessibility pass is planned after core functionality and before external release, with the accepted personal-experiment flexibility.
- Q18 sets invocation boundaries and Q135 sets tracker write approval. Q162 selects adapted ticket guidance.
- Q140: the [decisions table](flow.md#confirmed-decisions) defines nested hierarchy with retained `epic` and `feature` labels, separate from status labels.

## Current practice

The user currently uses Matt Pocock's "to tickets" skill and is open to alternatives. The mapping inspected upstream `to-tickets`; Q162 selects adapted guidance. Exact reproducible revision pins remain to verify before packaging.

Brand-new functionality is built in full-stack slices. Improvements or changes to existing functionality may affect frontend only, backend only, or both, according to the actual scope. Do not add work in unaffected layers merely to make an issue full-stack. Current prioritization habits and specific pain points have not been established.

## Accepted decomposition decisions

- Q77: organize new functionality around coherent, verifiable full-stack outcomes. Existing functionality changes touch only the necessary layers. Setup, investigation, migration, and shared infrastructure issues may stand alone when justified.
- Q78: split independently useful outcomes, changes too difficult to verify/review coherently, or substantial unresolved investigation from implementation. Do not impose arbitrary file-count or session-duration limits. Multiple issues can deliver one feature.
- Q79: map all committed v0 scope and major dependencies upfront, detail near-term issues, and refine later issues when their turn approaches. Future versions stay outside the active implementation queue. Brief later issues must not hide a critical v0 feasibility blocker.

## Accepted issue preparation decisions

| ID | Question | Accepted direction |
|---|---|---|
| Q80 | What should an implementation issue contain? | Outcome, bounded scope/exclusions, observable acceptance criteria including relevant failures, dependencies, links to authoritative spec/design, and intended verification. Keep it short; defer LLD. Link existing authoritative criteria and design rather than restating them; write issue-specific additions only where necessary. |
| Q81 | How should the agent recommend execution order? | Respect actual dependencies, then explain a recommended order based on useful outcomes and risk. After required setup, favor a thin end-to-end path where suitable. User can change priorities; no automatic ticket selection or execution. Use GitHub native blocked-by/blocking relationships for actual prerequisites. |
| Q82 | When is an issue ready to enter implementation work? | Required product/UX/HLD decisions and prerequisites are available, critical blockers are resolved, and acceptance is testable. LLD is completed within issue implementation before affected code; readiness does not require LLD for all future issues. |
| Q83 | Should the breakdown receive a coverage and dependency review? | Check committed v0 criteria against planned work, cross-feature behavior, duplication, missing integration/release work, and dependency cycles. For substantial plans use fresh critique; user decides scope/ordering changes. |

## Dependency records and authoritative information

Use native GitHub blocked-by/blocking relationships for the implementation dependency graph. Keep scope hierarchy distinct from dependencies: a parent describes grouping; a blocker describes a prerequisite. Suggested priority is not itself a blocking relationship. Any future graph/status display should derive from tracker records instead of creating a second manually maintained dependency list.

Readiness still checks the required outcome and evidence. A dependency issue closed without the required result does not by itself satisfy a prerequisite. Exact completion-state and graph refresh behavior remains for integration/recovery design.

GitHub documents blocked-by/blocking relationships and blocked indicators in issue lists and project boards. [Creating issue dependencies](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/creating-issue-dependencies), checked 2026-11-03. The selected integration's write/read support still needs verification during tool selection; no issue dependencies have been created in this design session.

## Remaining detailed scenarios

Core work-breakdown policy is agreed. Carry draft versus published work items, revision drift, abandoned or reopened dependencies, blocked tasks, tracker failures, and setup/release completion semantics into the later execution-authority, integration, and final scenario discussions. Preserve user ownership of scope and priority decisions.
