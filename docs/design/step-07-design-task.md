# Step 7: design the task

Status: current planning-mode practice captured. Fresh critique and issue-based plan storage accepted. Hello Interview and production-source research are complete. The synthesized proportional LLD process under Q85 is accepted.

Current authority: [flow.md](flow.md), through Q181, supersedes historical interview wording below. The scenario pass, tool mapping and design review are complete. Remaining schema, dependency and runtime work is listed in the [implementation handoff](implementation-handoff.md); explicitly deferred procedures remain unapproved.

Related: [working flow](flow.md), [work breakdown](step-06-break-down-work.md), [HLD](step-05-design-system.md).

Review frequency and delegation are subject to the later [usage-aware review policy](flow.md#review-and-research-budget); an accepted review purpose does not require a fresh agent at every stage.

## Purpose and settled boundaries

Resolve implementation details for the selected issue before writing the affected code. Reuse approved scope, UX, HLD, ADRs, and the current codebase; do not reconstruct or duplicate those records.

- Check issue readiness and actual prerequisites first. Known critical v0 blockers still apply.
- Agents own routine internal choices within approved constraints; the user owns consequential product and architecture decisions.
- Consequential UX behavior is settled before affected code. Visual polish may evolve within approved constraints.
- Design only the current issue to the necessary depth. Do not require LLD for all future work or force unaffected layers into a change.
- Link authoritative information and record only new issue-specific detail. New improvements/bugs/future ideas follow the capture rule.
- Q18 and Q128 set invocation boundaries and plan-to-code transitions. Q136 sets how a plan approval is recorded. This document does not authorize execution.

## Current practice

The user enters planning mode and asks the agent to produce a plan for implementing the selected issue. LLD remains within issue implementation. Specific sources of implementation rework have not been reported.

## Accepted decisions

- Q86: use fresh agent critique for substantial or uncertain implementation plans against the issue and actual code. Check unsupported assumptions, unnecessary changes, missed failure behavior, and testability. Keep routine changes lightweight. Q18 and Q128 set transitions; Q136 records approval.
- Q87: maintain one issue-specific implementation-plan section in the issue. Link specifications, UX, architecture, and relevant code. Put lasting architectural decisions in repository ADRs and link them instead of duplicating their rationale.

## Accepted LLD process

Q85: the user accepted the following synthesis. Evidence is in [Hello Interview research](hello-interview-lld-research.md) and [production LLD research](production-lld-research.md). These notes record source coverage and limits; the process below is our adaptation for this workflow.

### Issue-level LLD process

1. Inspect relevant code and tests before planning: entry points, callers, state/schema, external boundaries, and existing conventions. Link approved scope, UX, HLD, and ADRs; ask only about consequential gaps. For greenfield work inspect the selected foundation rather than inventing an existing implementation.
2. Identify the affected responsibilities and behavior: who owns each rule and mutable fact, inputs/outputs/errors at changed boundaries, relevant states and transitions, and conditions that must remain true. Trace the important flow through the affected layers. Reuse existing boundaries where suitable; do not mandate classes or patterns.
3. Resolve applicable risks: failures, permissions, persistence/compatibility, partial writes, retries, cancellation, or competing operations. Expand only the concerns the issue actually introduces or touches. Verify uncertain framework contracts against the chosen versions; bounded feasibility experiments remain governed by the existing policy.
4. Define coherent implementation increments and verification: what changes first, which behavior checks establish the outcome, and which external boundaries require real integration evidence. Describe how relevant dependencies such as time or providers can be controlled in tests. Do not select a universal test-first or testing-library policy here.
5. Apply the already accepted fresh critique for substantial/uncertain work, resolve blocking findings, and keep the same issue plan current when evidence invalidates assumptions. User owns substantive changes; routine internal choices stay agent-owned. Q18 and Q128 set execution transitions.

### Depth and stopping rule

- Small, understood change: a few bullets naming affected code, intended behavior, and verification.
- Normal feature: enough detail to trace ownership, state, contracts, main flow, relevant failures, and checks across its actual scope.
- Consequential or uncertain change: focused deeper treatment of the specific uncertainty, such as a transition table, request/response example, sequence sketch, concurrency rule, migration check, or feasibility result. More risk need not mean a longer document everywhere.

Stop when the implementer can identify where the behavior belongs, trace important success/failure outcomes, explain what must remain true, and state how it will be checked without inventing an unresolved product or architecture decision. This is a planning sufficiency criterion, not a new approval or execution permission.

Keep one maintained plan section in the issue, linking existing facts instead of copying them. No mandatory class diagrams, exhaustive pseudocode, design-pattern checklist, interview time budget, or upfront design of all future issues. AI-specific quality evaluation and tool-effect safety require tailored checks; interview examples alone do not establish them.

## Later implementation branches

Implementation and recovery follow step 8 and Q18/Q128/Q131/Q136-Q137/Q145-Q161. These cover plan drift, missing context, checkpoints and interruptions. Use those accepted policies when validating task-design transitions; do not reopen the completed authority discussion.

## Research progress

[Hello Interview research](hello-interview-lld-research.md) is complete, with explicit public/preview coverage and proposed adaptations. [Production LLD research](production-lld-research.md) is also complete. The accepted process above combines both. User agreement applies to the synthesized process, not every suggestion in the research notes. The Hello Interview pass checked 18 pages: nine readable article bodies and nine previews; inaccessible detailed solutions were not inferred. Production sources provide complementary context on maintainable change, testing, state integrity, and external effects; they do not establish this exact agent workflow.
