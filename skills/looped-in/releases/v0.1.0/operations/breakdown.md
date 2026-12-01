# Breakdown

Map committed v0 criteria to bounded, verifiable issues and recommend an order. Start no issue.

## Invocation

- `/looped-in breakdown [#<epic-or-feature>]`
- Codex: `$looped-in breakdown [#<epic-or-feature>]`

## Inputs

Committed v0 scope, approved spec and applicable UX/HLD, existing issues and prerequisite outcomes.
Ask when scope is ambiguous. Missing upstream evidence makes the draft provisional.

## Reads

Read [tracker](../policy/tracker.md), [evidence](../policy/evidence.md),
[routes](../policy/routes.md) and [sources](../policy/sources.md). Read current scope, design
approvals/artifacts, all relevant issues and the complete native hierarchy/dependency graph.
Inspect existing implementation boundaries enough to name actual affected layers.

## Writes

Only the approved GitHub batch: implementation/investigation/setup issues, native parent and
blocked-by relationships, approved labels, and ignored batch bookkeeping. No local duplicate
backlog, app files, issue plans or implementation. Labels precede dependent issue creates.

## Stops at

Missing consequential scope/design decision; then combined draft and coverage/self-check;
then approved readback with a recommended first ready issue. A recommendation starts nothing.

## Output

Exact issue drafts and relationships, criterion coverage table, dependency order, gaps/cycles,
readiness limits and at most one first ready issue. Show optional captures separately, citations,
deliberate deviations, omitted critique, confirmed/unknown writes and bookkeeping paths.

## Method

1. Reuse authoritative specs/design links. For new functionality choose coherent, verifiable
   full-stack outcomes. Changes to existing behavior touch only affected layers. Separate setup,
   migration, shared infrastructure or bounded investigation when justified. Split independently
   useful outcomes and work too broad to review/verify coherently, without file or context limits.
2. Map every committed v0 criterion now; detail near-term issues and refine later work in turn.
   Keep later-version ideas outside the active queue. Each issue names outcome, scope/exclusions,
   references such as `#12 AC-3`, issue-specific acceptance/failures, design links, prerequisites
   and intended verification. Do not copy the spec or predesign all issue LLD.
3. Keep native hierarchy distinct from prerequisites. Implementation issues are children of their
   existing feature, with no epic/feature level label. Preserve authoritative specification owners;
   never create a feature solely to group integration or release work. Keep that work in bounded
   issues referencing existing criteria. If the approved hierarchy leaves their parent unresolved,
   stop for that ownership decision before assigning it. A parent groups scope; blocked-by denotes a real
   required outcome. Suggested priority alone never creates a dependency. Follow
   [native relationships](../policy/tracker.md#native-dependencies) for full reads and safe writes.
4. Show a derived coverage table: each criterion, proposed/existing issue, verification and gaps.
   Check duplicate work, cross-feature behavior, missing integration/release work and dependency
   cycles across the graph. Repair the draft before publication; consequential scope changes
   need the user. Include a separate responsive/accessibility pass after core functionality and
   before intended external release, or the user's explicit later personal-experiment milestone.
5. Recommend order from actual prerequisites, then useful outcomes and risk; after setup prefer
   a thin end-to-end path where suitable. Recommend the first ready issue using
   [readiness](../policy/evidence.md#readiness). If evidence is unavailable, state conditions and
   recommend resolving them rather than claiming readiness. Postponed critical blockers remain gates.
6. Label the coverage/dependency self-check honestly. For substantial work lean offers fresh
   critique; expanded recommends it. Focus on coverage, duplication, integration/release gaps and
   cycles. Report omitted review; start none without a request. User owns scope and ordering.
7. Draft one batch, with issue/label/relationship dependencies, optional captures and explicit
   substitutions for newly created issue numbers/IDs. Apply/reconcile only through tracker policy.
   After readbacks name one candidate to plan, never start it automatically.

## Basis

Packaged research, revisions not recorded:

- [Matt Pocock to-tickets](https://raw.githubusercontent.com/mattpocock/skills/main/skills/engineering/to-tickets/SKILL.md)
  and [INVEST](https://xp123.com/invest-in-good-stories-and-smart-tasks/), checked 2026-11-07,
  support small testable slices. Deviations: affected layers only, no context-window sizing,
  looped-in's evidence rules instead of upstream readiness labels. No upstream skill invocation.
- [Small CLs](https://google.github.io/eng-practices/review/developer/small-cls.html), rechecked
  2026-11-08, supports coherent reviewable changes including tests, not a fixed size threshold.
- [GitHub dependencies](https://docs.github.com/en/rest/issues/issue-dependencies), checked
  2026-11-08, supports native prerequisites. Documentation is not remote runtime proof.

The coverage table, milestone and profile-based critique are workflow choices. Use shared
source freshness rules and tracker Basis for API decisions.

Every source cited above was last checked on 2026-11-30; see the
[release check](../policy/sources.md#release-check).
