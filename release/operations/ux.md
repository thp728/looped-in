# UX

Draft the interaction design for approved scope. Stop for the user's choices and walkthrough.

Contents: [invocation](#invocation) · [inputs](#inputs) · [reads](#reads) · [writes](#writes) ·
[stops at](#stops-at) · [output](#output) · [method](#method) · [basis](#basis)

## Invocation

- `/looped-in ux [#<feature>]`
- Codex: `$looped-in ux [#<feature>]`

## Inputs

Approved spec and criteria, affected features, existing patterns and unresolved interactions.
Ask for the target when ambiguous. Nonvisual work needs only applicable interaction decisions.

## Reads

Read [tracker](../policy/tracker.md), [evidence](../policy/evidence.md),
[routes](../policy/routes.md) and [sources](../policy/sources.md) first. Read the current spec,
counted approval, shared design issue, maintained UX comments, applicable architecture and local
wireframes. Inspect the existing app's patterns for brownfield work. Use supplied scope only as
provisional input when current upstream evidence is unavailable; dependent publication waits.

## Writes

After approval only: editable HTML in `design/wireframes/` or the existing project folder,
one shared project design issue, one maintained UX comment per feature and separately optional
approval comments. Approved local artifacts may include a local commit under
[authority](../policy/authority.md#local-commits). Local files and GitHub writes are independent
parts with explicit dependencies; publication remains gated. No app code, spec-body edit or install.

## Stops at

An unsettled interaction decision; then the combined draft and user walkthrough; then approved
readbacks. Walkthrough feedback needing consequential changes returns to a revised draft.
Approval starts no architecture, breakdown or implementation.

## Output

Sitemap, journeys, screen briefs, state/recovery lists, representative design-system example,
editable wireframes, shared and feature rationale drafts, optional approvals and next action.
Show exact local files and remote text with dependency order. Report changed absolute paths,
counted/unconfirmed approvals, citations, assumptions and omitted critique.

## Method

1. Reuse settled requirements. Ask only consequential interaction gaps in one numbered round with
   recommendations and tradeoffs. Route changed behavior or scope back to [spec](spec.md);
   incidental ideas become separately optional [capture](capture.md) drafts.
2. Map the v0 sitemap and key journeys, one actor and scenario per journey, with entry, phases,
   actions, completion and recovery across screens. For each materially distinct screen describe
   user, task, entry context, required information, decisions/actions and completion signal.
   Separate evidence from assumptions; do not claim external user validation.
3. Sketch low-fidelity screens linked in journey order. Reuse shared layouts. Feature state lists
   name what the user sees, can do and how to recover in relevant empty, loading, error, success,
   unsaved-input or interrupted states. Settle action meaning, persistence, failure and degradation
   before affected code. Leave visual polish and animation tuning within agreed constraints.
4. Propose a compact design system: references, typography, colors, spacing, shared layouts and
   component behavior on one representative screen. Compare alternatives only where uncertain.
   Specify native controls, labels, keyboard behavior and visible focus. The comprehensive
   responsive/accessibility pass is tracked by [breakdown](breakdown.md).
5. In brownfield work reuse existing patterns and examine affected journeys. A broader redesign
   needs explicit scope and migration choices. Use [wireframe.html](../templates/wireframe.html)
   as an editable starting point, never application scaffolding or a production UI claim.
6. Keep shared direction in the project design issue, created once after duplicate checks.
   Feature rationale, meaningful alternatives, reasoning, tradeoffs and state lists live in its
   maintained `UX revision: rN` comment and link wireframes. Link the spec rather than copy it.
   The shared issue links those feature comments; do not copy their state inventories or
   feature-specific rationale into the shared body. Keep only shared decisions, cross-feature
   journeys and common patterns there. A derived summary must identify its authoritative links.
   Follow [comment identity](../policy/tracker.md#maintained-comments) and
   [design approvals](../policy/evidence.md#design-and-plan-approvals).
7. Walk the user through key journeys, transitions and recovery. Label the consistency/state
   check as self-check, not independent review. Lean offers fresh critique for costly choices;
   expanded recommends it for substantial work. Offer a brief focused on confusing actions,
   missing information, inconsistent patterns and recovery; start none without a request.
   Report what ran and resolve consequential findings with the user.

Use looped-in's own method. External UI/UX dependencies, including Impeccable and Emil, are
outside this release. Package selection and integration belong to a later release; mentioning
an installed package grants no invocation or integration authority through this operation.

## Basis

Packaged checks, revisions not recorded:

- [NN/g journey mapping](https://www.nngroup.com/articles/journey-mapping-101/), checked
  2026-11-07, supports one actor/scenario. Deviation: phases/actions without a researchless emotion curve.
- [Wireflows](https://www.nngroup.com/articles/wireflows/), rechecked 2026-11-08, supports linked
  low-fi screens and transitions. Editable HTML is our format choice, not user-validation evidence.
- [Empty states](https://www.nngroup.com/articles/empty-state-interface-design/) and
  [design systems](https://www.nngroup.com/articles/design-systems-101/), checked 2026-11-07,
  support actionable states and a compact starting system.
- [WAI interim repairs](https://www.w3.org/WAI/planning/interim-repairs/), checked 2026-11-03,
  supports phased accessibility work. Our basic-now/comprehensive-later milestone is a deliberate
  sequencing choice; the source does not establish that release policy.

Standalone guidance without external UI/UX dependencies, profile-based critique and the artifact ownership split
are deliberate workflow adaptations. Show relevant citations under the shared freshness policy.

Every source cited above was last checked on 2026-11-30; see the
[release check](../policy/sources.md#release-check).
