# Step 4: design UX

Status: current practice captured. Journey-first exploration and low-fidelity wireframes with concise design rationale accepted. V0 design coverage, screen briefs, feature behavior before coding, a compact starting design system, state lists, issue-based rationale, and substantial-work UX reviews are accepted. Basic accessibility applies during implementation; a dedicated responsive/accessibility pass follows core v0 and precedes external release, with personal experiments allowed a later milestone. Artifact storage and brownfield scope are accepted.

Current authority: [flow.md](flow.md), through Q181, supersedes historical interview wording below. The scenario pass, tool mapping and design review are complete. Remaining schema, dependency and runtime work is listed in the [implementation handoff](implementation-handoff.md); explicitly deferred procedures remain unapproved.

Related: [working flow](flow.md), [specification](step-03-specify.md).

Review frequency and delegation are subject to the later [usage-aware review policy](flow.md#review-and-research-budget); an accepted review purpose does not require a fresh agent at every stage.

## Purpose and settled boundaries

Work out how users accomplish the specified outcomes and how the interface communicates its behavior. Reuse discovery and specification decisions. The user owns consequential UX choices; the agent investigates, offers alternatives, and explains tradeoffs.

- Scale design work to the project and change. Detailed visual design is unnecessary when no visual interface is involved.
- Preserve v0 scope and the broader vision. Capture new improvements, bugs, and future ideas using the cross-step capture rule; do not silently add them to current work.
- UX findings may require a specification revision. Material behavior or scope changes require agreement and updates to affected work.
- System design follows and may require iteration with UX. A design prototype does not implicitly authorize production implementation or select the stack.
- Q166/Q173/Q174 select separately installed, unchanged Impeccable and Emil packages, referenced by looped-in. Invocation boundaries are set by Q18.

## Current practice

The user's current loop:

1. Create a sitemap of the v0 app to identify screens needing design.
2. Research each screen's user needs and required information.
3. Explore information presentation through low-fidelity wireframes, brainstorming with an agent.
4. Implement a feature as a full-stack slice, with frontend and backend changes in the issue. Full-fidelity design, interaction details, animations, empty states, edge cases, failure handling, and graceful degradation happen at this stage.

The user collects references to develop the app's design system and currently uses Impeccable and Emil Kowalski's skills. Q166/Q173/Q174 settle their future role; exact pins and integration behavior remain unverified. Mentioning them here does not invoke or install them.

The user currently has no explicit state list and no established home for wireframes or design decisions.

Main reported cause of rework: ambiguity about what the user is trying to achieve. Current habits inform the design but are not automatically mandatory workflow rules. Q57 now establishes that consequential feature behavior is settled before the affected code, while visual polish and animation tuning may evolve during implementation.

## Accepted interaction and review preferences

- Q52: reuse settled requirements, interview about remaining interaction decisions, and make key user journeys concrete before detailed visual styling. Q56 combines the sitemap with key journeys and a walkthrough across screens.
- Q54: review low-fidelity wireframes accompanied by a concise written explanation, similar to a UI design decision record. This replaces the earlier generic artifact recommendation as the user's preferred initial review format; it does not establish that a prototype is mandatory.
- Q53/Q58: compare alternatives where the visual direction is uncertain; no fixed number of alternatives is mandated. Selected UX tools are recorded under Q166/Q173/Q174.
- Q55: use a short brief for each meaningful screen covering the user, task, entry context, required information, decisions/actions, and completion signal. Distinguish evidence from assumptions. Current research primarily uses agent discussion, comparable products, and the user's own experience; do not claim validation by other users.
- Q56: establish the v0 sitemap and key journeys, with low-fidelity coverage of materially distinct screens before implementation. Shared layouts may reuse an example. Walk through transitions and recovery paths across screens.
- Q57: settle consequential behavior before the affected code, including action meaning, persistence, failures, recovery, and acceptable degradation. Visual polish and animation tuning may evolve within agreed constraints. New scope follows the cross-step capture/change policy.
- Q58: establish a compact starting design system with references, typography, colors, spacing, shared layouts, and common component behavior, illustrated on a representative screen. Extend it as features require more patterns rather than designing an unused component catalogue.

## Latest decisions and qualifications

- Q59, qualified: the user wants device/responsive and accessibility work in a separate pass once the core v0 app is built. Do not record the earlier proposal to finish this work before detailed design as accepted. Q63-Q64 establish basic implementation practices from the start and the dedicated pass before external release, with a later milestone permitted for personal experiments.
- Q60: adopt a compact per-feature state list covering what the user sees, available actions, and recovery, with only relevant states included. The preceding recommendation included AI waiting, interruption, partial output, retries, and input preservation where applicable; detailed AI cases still need scenario review.
- Q61: feature-specific rationale belongs in its authoritative issue, linking wireframes. Include problem, chosen layout, meaningful alternatives, reasoning, and tradeoffs. Shared design decisions have one project-level home. Q65 establishes a project-level design issue for shared rationale, feature issues for specific rationale/state lists, and a small project folder for editable wireframes linked from the issues.
- Q62: for substantial work, walk through key journeys with the user and obtain a fresh critique for confusing actions, missing information, inconsistent patterns, and incomplete recovery. Resolve consequential ambiguity and identify deferred detail; keep small changes lightweight.

## Accepted follow-up decisions

| ID | Question | Accepted direction |
|---|---|---|
| Q63 | Should basic accessible component behavior be built in during core v0 despite the later dedicated pass? | Keep native controls, labels, keyboard behavior, and focus as implementation defaults; defer the comprehensive audit and responsive refinement. Accepted; this does not replace the later dedicated evaluation. |
| Q64 | Does the dedicated responsive/accessibility pass happen before external release or in a later release? | Track it as explicit work after core functionality and before release to intended external users; personal experiments may choose a later milestone. Accepted; exact checks and release evidence remain for verification/release design. |
| Q65 | Where should shared design rationale and editable wireframe artifacts live? | Use a project-level design issue for shared rationale, feature issues for their rationale/state lists, and a small project folder for editable wireframe sources linked from those issues. Exact filenames/formats follow later tool selection. |
| Q66 | How should UX work apply to an existing app or targeted overhaul? | Reuse established design and examine affected journeys; broader redesign requires explicit scope. An overhaul may revise shared patterns deliberately and stage migration. |

## Remaining detailed scenarios

Core UX policies are agreed. Detailed AI interaction research remains deferred under Q148. Apply Q136/Q137 for approval/evidence identity and the accepted scope-change rules for conflicting feedback or implementation discoveries. Exact wireframe formats, upstream context ownership and runtime compatibility remain implementation details. Apply app-wide requirements proportionately for small changes and project overrides; do not repeat a full v0 design exercise for every change.

## Research informing the accessibility split

W3C WAI describes phased repairs, prioritizing complete key tasks, shared high-impact areas, and low-effort improvements, while recommending integration into future development. This informs the accepted split between basic implementation practices and a dedicated later pass; it does not override the user's chosen sequencing or establish a release requirement. [WAI interim repairs](https://www.w3.org/WAI/planning/interim-repairs/), checked 2026-11-03.
