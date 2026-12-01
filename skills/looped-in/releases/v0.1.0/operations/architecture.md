# Architecture

Draft a proportional system design for approved behavior and actual constraints, then ask for approval.

## Invocation

- `/looped-in architecture [#<epic-or-feature>]`
- Codex: `$looped-in architecture [#<epic-or-feature>]`

## Inputs

Approved specs, applicable UX, project constraints, existing architecture and consequential gaps.
Clarify ambiguous targets. Missing remote evidence leaves drafts provisional, not approved.

## Reads

Read [tracker](../policy/tracker.md), [evidence](../policy/evidence.md),
[routes](../policy/routes.md) and [sources](../policy/sources.md). Inspect current architecture,
ADRs, code/build layout, standards, spec and UX versions, and current primary compatibility docs.
Read project Links before proposing its update. Reuse known constraints; ask only consequential gaps.

## Writes

Only approved parts: `docs/architecture.md` or the existing HLD path, editable diagrams,
`docs/adr/NNNN-<slug>.md`, proposed standards lines in `AGENTS.md`, project-settings Links,
and eligible local commits under [authority](../policy/authority.md#local-commits).
Separately approved GitHub parts: bootstrap issue and optional HLD approval on the epic or
scope issue naming the confirmed local artifact version. No scaffolding, install or push.

## Stops at

Unresolved consequential choices or ADR conflict; then exact combined draft; then approved
artifact readbacks. A design approval does not authorize bootstrap execution or breakdown.

## Output

Two or three coherent stack comparisons, recommendation and assumptions, proportional HLD,
concise ADRs, standards proposal, project Links update, bootstrap issue draft and optional approval.
Show exact paths/text/commands and dependencies between local and remote parts. Report citations,
compatibility evidence limits, changed absolute paths, local-only links and omitted critique.

## Method

1. Reuse scope, UX and constraints. Compare two or three coherent combinations against required
   behavior, cost, maintenance, deployment, ecosystem and learning goals. Evaluate afresh for each
   project; brownfield starts from its working architecture and does not imply a rewrite.
   Check uncertain compatibility and consequential volatile claims in official docs for chosen
   versions, recording actual dates/revisions and unknowns. Never invent scale, prices or checks.
2. Describe components, responsibilities, interfaces, data ownership, external services, critical
   flows and tradeoffs. Use one monorepo; a small app may start as one package with internal
   modules. This does not require multiple packages or services. Define allowed dependencies and how stack tooling/review
   will enforce them. Modules use owners' interfaces, not private data writes. Start modular;
   separate services, network APIs or databases need concrete current requirements. Extraction
   remains future work with migration costs, not a guarantee.
3. Use [HLD](../templates/hld.md) starting `HLD revision: rN`, with a Mermaid diagram and explanation
   for substantial work. Context/container views usually suffice; add depth only to settle a
   question. Cover relevant trust boundaries, persistence, failure/degradation and delivery needs
   proportionately. Issue-level program design belongs to [plan](plan.md), not every future task.
4. Use [ADR](../templates/adr.md) for consequential decisions, under a page, linking longer evidence.
   Number records without reuse. A conflict with an accepted ADR stops for the user's decision.
   After approval write the new record and change only the old status line to
   `Superseded by NNNN`; preserve its explanation byte for byte. Update affected current HLD links.
5. Propose stack-specific standards and practical checks after stack selection. Bootstrap is a
   bounded issue draft establishing a runnable app and working checks, with verification and
   relevant design prerequisites. Brownfield setup stays targeted. Configure no tooling here.
6. Draft local and remote parts separately with explicit order: approved local content and commit,
   then any dependent bootstrap publication and HLD approval. Resolve the commit placeholder only
   from readback. Follow [design approvals](../policy/evidence.md#design-and-plan-approvals).
   Include the separately optional HLD approval text even when its artifact commit or upstream
   versions are unknown. Mark those substitutions and block posting until confirmed; missing
   evidence is a reason to block the draft item, not omit it. Include any proposed commit's exact
   paths, command, message and identity, separately selectable from file writes.
   Explain that local artifact links remain unavailable remotely until separately approved
   [publication](publish.md) passes its scans and confirmed push.
7. Self-check against product/UX, constraints and dependency evidence, unnecessary complexity,
   missing responsibilities and failures. Lean offers fresh critique for costly choices; expanded
   recommends it for substantial HLD. Label self-check honestly and report omitted independent
   review. Findings requiring choices return to the user; start no critique without a request.

## Basis

Packaged research, revisions not recorded:

- [HumanLayer design process](https://raw.githubusercontent.com/humanlayer/skills/main/plugins/rpi/skills/rpi/references/create-tdd/process.md),
  checked 2026-11-07, supports system then program design. Deviations: one open-decision round,
  issue-level program design, no upstream workflow invocation or delegation defaults.
- [Design docs at Google](https://www.industrialempathy.com/posts/design-docs-at-google/), checked
  2026-11-07, supports context, exclusions and alternatives.
- [C4](https://c4model.com/), rechecked 2026-11-08, supports notation-independent hierarchical views.
  We use only useful depth and Mermaid, not mandatory four-level documentation.
- [Nygard ADRs](https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions),
  rechecked 2026-11-08, supports concise retained decision records. Deviation: under a page plus alternatives.
- [Monolith first](https://martinfowler.com/bliki/MonolithFirst.html), checked 2026-11-03,
  supports gradual decomposition, not effortless service extraction.

Local commits before publication and profile-based critique are deliberate workflow choices.

Every source cited above was last checked on 2026-11-30; see the
[release check](../policy/sources.md#release-check).
