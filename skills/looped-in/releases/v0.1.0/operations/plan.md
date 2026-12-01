# Plan

Check readiness, inspect code and draft one issue-level implementation plan. Implement nothing.
An attached request to fix the issue still follows the coordinator's one-operation boundary.
When readiness is unknown, report the blocker and stop; do not reproduce, test or fix the app.

## Invocation

- `/looped-in plan #<issue>` or `/looped-in plan #<issue> approve`
- Codex: `$looped-in plan #<issue> [approve]`

## Inputs

One selected issue with current approved scope, applicable design and satisfied prerequisites.
Ask if the target is ambiguous; never select or begin another issue automatically.

## Reads

Read [tracker](../policy/tracker.md), [evidence](../policy/evidence.md),
[routes](../policy/routes.md) and [sources](../policy/sources.md). Read the issue, full native
prerequisite graph, actual outcomes, current spec/UX/HLD approvals, ADRs, relevant code/tests,
project standards, existing maintained plan and version-specific primary docs as needed.

## Writes

Only the approved GitHub part: one maintained `Plan revision: rN` comment and separately optional
plan approval, with approved ignored batch bookkeeping. No parallel local plan document,
issue-body plan, application code, install, test run, seed/reset or implementation state change.

## Stops at

Failed or unknown readiness, before LLD; consequential unresolved choices; then exact comment
and optional approval draft; then approved readback. If readiness and plan approval are confirmed,
recommend explicitly implementing only this issue through checks/checkpoint, stopping before
walkthrough. Say that continue starts that bounded action; approval alone does not start it.

## Output

Readiness evidence or precise blockers, proportional plan with code references, increments and
checks, scenario-data setup/removal, optional approval target and text, citations/deviations,
changed bookkeeping paths and omitted critique. Distinguish provisional drafts from ready plans.

## Method

1. Apply [readiness](../policy/evidence.md#readiness) before LLD. A closed prerequisite without
   its required outcome is unresolved. Unresolved critical v0 blockers gate even independent
   work unless the user explicitly decides scope/sequencing. Missing current GitHub evidence
   stops the positive path; supplied fixture markers never establish remote approval.
2. Inspect code/tests first: entry points, callers, state/schema, external boundaries and existing
   conventions. For greenfield inspect the chosen foundation rather than inventing existing code.
   Reuse approved requirements and boundaries; ask only consequential gaps.
3. Identify responsibilities and ownership of rules/mutable facts, changed inputs/outputs/errors,
   state/transitions, invariants and the main flow through actual affected layers. Analyze relevant
   failure, permissions, persistence/compatibility, partial writes, retry, cancellation and
   concurrency concerns. Deepen only what this issue touches; verify uncertain framework contracts
   for selected versions. Lasting architecture decisions return to architecture/ADRs.
4. Plan coherent increments and outcome checks, distinguishing unit/integration/manual evidence
   and external boundaries requiring real integration. Name how tests control time/providers where
   relevant. For each scenario requiring data, specify what, setup and removal. Destructive
   seed/reset or migration needs separate specific authority and is never executed by planning.
5. Small understood changes use a few bullets. Normal work traces contracts/state/failures/checks;
   uncertain work adds only useful focused tables/examples. No mandatory class diagrams, patterns,
   exhaustive pseudocode or future issue LLD. Stop when an implementer can locate behavior, trace
   success/failure, state invariants and verify outcomes without inventing consequential decisions.
6. Self-check assumptions, scope, failure behavior and testability against issue/code. Lean offers
   fresh critique for substantial/uncertain work; expanded recommends it. Label self-check as not
   independent, report omitted critique and start none without a request. User decides substantive
   changes and blocking findings. No critique or approval grants coding authority.
7. Follow [maintained comments](../policy/tracker.md#maintained-comments) and
   [approval binding](../policy/evidence.md#design-and-plan-approvals). Keep one plan comment,
   linking scope/design instead of copying them. Draft exact text and a separately optional
   approval. `approve` requires retained exact approved text, not just a marker or timestamp.
   After publication/approval hand back as above; implement nothing during this operation.

## Basis

Packaged research, revisions not recorded:

- [Hello Interview delivery](https://www.hellointerview.com/learn/low-level-design/in-a-hurry/delivery),
  rechecked 2026-11-08, supports requirements, responsibilities, APIs and core flow. Deliberate
  adaptation: production issue design, no interview timing, mandatory classes or pattern checklist.
- [HumanLayer design process](https://raw.githubusercontent.com/humanlayer/skills/main/plugins/rpi/skills/rpi/references/create-tdd/process.md),
  checked 2026-11-07, supports program design following system design. We plan one issue at a time.
- [Small CLs](https://google.github.io/eng-practices/review/developer/small-cls.html), rechecked
  2026-11-08, supports bounded increments with verification.

The production synthesis, scenario-data planning, readiness gate and one maintained comment are
workflow choices. Shared tracker Basis covers exact-ID publication; profile-based critique is a
budget adaptation. Citations do not establish integration or AI-quality proof.

Every source cited above was last checked on 2026-11-30; see the
[release check](../policy/sources.md#release-check).
