# Step 5: design the system

Status: fresh stack evaluation per project, proportional HLD coverage, and reuse of constraints accepted. LLD belongs at the start of issue implementation. Stack comparison and tracked bootstrap work are accepted. Repository HLD/diagrams/ADRs, concise significant-decision records, and fresh HLD critique are accepted. Remaining project-specific scenarios are implementation inputs, subject to the explicit deferrals.

Current authority: [flow.md](flow.md), through Q181, supersedes historical interview wording below. The scenario pass, tool mapping and design review are complete. Remaining schema, dependency and runtime work is listed in the [implementation handoff](implementation-handoff.md); explicitly deferred procedures remain unapproved.

Related: [working flow](flow.md), [UX design](step-04-design-ux.md), [specification](step-03-specify.md).

Review frequency and delegation are subject to the later [usage-aware review policy](flow.md#review-and-research-budget); an accepted review purpose does not require a fresh agent at every stage.

## Purpose and settled inputs

Translate agreed product behavior and UX into a high-level technical design sufficient to break down the work. The user owns consequential architecture choices; agents investigate, compare alternatives, explain tradeoffs, and recommend for the project constraints. LLD is performed within each issue's implementation work, before the affected code. Step 7 remains a logical design activity rather than a required separate command or project-wide LLD phase. Q18 sets invocation boundaries.

- Reuse agreed v0 scope, journeys, state requirements, and relevant project baseline.
- Brownfield work starts from existing architecture and targeted changes. Do not silently replace working conventions or expand scope into cleanup.
- Investigate critical dependencies and resolve identified blockers before feature implementation. Bounded feasibility experiments and pricing checks follow Q45 and Q48-Q50.
- Keep broader vision visible without implementing future scope automatically.
- UX and system design may iterate. Material changes to required behavior or scope return for agreement and update affected artifacts.
- Capture incidental improvements, bugs, and future ideas as tracked work; preserve the active task.
- The user has selected a monorepo for each project, with boundaries intended to support later service extraction. No stack, provider, tool, or deployment topology is selected by this interview document. Q165 selects HumanLayer design methods and selective proyecto26 references.

## Current practice

The user has no repeatable system-design process today. They have worked with .NET, FastAPI, LangGraph, Angular, and Next.js, but prefer evaluating the stack afresh for each project. Familiarity is context, not a mandated default. They are considering proyecto26/system-design-skills for HLD. They explicitly require tech-stack, repository-layout, and stack-specific-tooling decisions here; LLD belongs in issue implementation.

## Accepted decisions

- Q68: evaluate the stack afresh per project. This replaces the proposed familiar-default policy. Existing project architecture still supplies the brownfield baseline; fresh evaluation does not authorize a rewrite.
- Q69: HLD covers major components and responsibilities, data ownership, external services, critical flows, and consequential choices/tradeoffs. Use a diagram with explanation for substantial projects and a brief sketch for small work.
- Q70: reuse established constraints, ask only about consequential gaps, and propose explicit assumptions with their design implications where needed. Do not invent hypothetical scale targets.
- Q71: compare a short list of coherent stack combinations against requirements, cost, maintenance, deployment options, ecosystem fit, and learning goals. Investigate uncertain compatibility and recommend a fit; no exhaustive framework survey.
- Q72: create a small tracked bootstrap task after relevant design approval, split only when needed, to establish a runnable app and working checks. Implement the agreed standards baseline here. Brownfield projects receive targeted setup changes; bounded feasibility experiments remain allowed earlier.
- Q157: the [decisions table](flow.md#confirmed-decisions) sets bootstrap timing and project applicability for pre-commit hooks; Q167 selects Lefthook provisionally, subject to runtime validation.
- LLD clarification: resolve detailed implementation design when working on an issue, before the affected code. Do not produce all issue-level LLD during project HLD. Routine details remain agent-owned within the agreed design.

## Monorepo and future service extraction

User clarification: every project will use a monorepo, designed so that parts can be extracted into microservices if future needs justify it. This settles repository organization; actual deployment boundaries and tooling remain project decisions. It does not authorize restructuring existing projects without agreed scope.

Q120 accepted: start with a modular application in the monorepo. Define capability responsibilities, narrow interfaces, explicit data ownership, and allowed dependencies. Other modules should use those interfaces rather than reach into private implementation or write directly to another module's owned data. Use stack-appropriate dependency checks and review to maintain boundaries. Do not add network APIs, separate databases, or distributed infrastructure solely for hypothetical extraction. The design can include separate frontend/backend or workers where current requirements need them.

Describe this as reducing extraction cost, not guaranteeing an easy split. Data migration, transaction boundaries, failure handling, and deployment still require design when a service is extracted. Consider extraction based on demonstrated needs such as independent scaling, deployment, or isolation, rather than size alone. Fowler's historical analysis supports gradual decomposition and emphasizes that module and data dependencies can make extraction difficult; it is not evidence of effortless migration. [Monolith First](https://martinfowler.com/bliki/MonolithFirst.html), published 2015, checked 2026-11-03.

## Proposed additional HLD and setup coverage

This supplements Q69 and answers the user's question about what else to decide. It is a menu of applicable decisions, not a mandatory set of documents or infrastructure components:

- Stack and compatibility: languages/runtimes, frontend/backend approach, major libraries, and external-service fit.
- Repository/build boundaries: repositories, apps/packages, shared code, allowed dependencies, and independently deployable parts where justified. Leave individual files/helpers to issue LLD.
- Data and contracts: core entities/relationships, ownership, retention, important API/event contracts, and consistency needs. Detail only enough to establish feasibility and divide work safely.
- Access and trust: identity, authorization, data separation, secrets/configuration, and where untrusted data enters the system.
- Runtime and delivery: local execution, supporting services, target hosting/environment boundaries, and high-level deployment/recovery approach. Do not mandate containers; reuse step 1's guidance.
- Reliability and visibility: relevant failures, timeout/retry behavior, acceptable degradation, logging, health signals, and backup/recovery needs.
- Stack tooling and checks: package/runtime versions, formatting, linting, type checking, tests, builds, migrations, and CI checks where applicable. Establish the approved standards baseline under Q20 after stack selection.
- AI-specific design when applicable: model/provider role, data/tool access, state and retrieval needs, quality evaluation approach, cost/latency constraints, and fallback behavior. Do not assume an agent framework is needed.

HLD proposes these decisions; creating the application and configuring executable tooling remain tracked setup work after the relevant choices are approved. Exact release operations, test suites, and function-level designs belong in their later steps.

## Accepted architecture records and review

| ID | Question | Accepted direction |
|---|---|---|
| Q73, revised | How should architecture records be divided between the repository and issues? | Keep ADRs, a concise current HLD, and editable diagrams in the repository; use issues for proposed work, discussion, and tracking, linking authoritative architecture files. Use existing repository conventions and avoid duplicating architecture content in issues. |
| Q74 | Which choices deserve an ADR? | Record consequential structural, dependency, data, interface, or operational decisions; routine internal choices stay in issue LLD or code. Preserve replaced decisions with a superseding link. Keep ADRs concise and readable; the user explicitly rejects 600-word essays. |
| Q75 | How should HLD be reviewed before work breakdown? | For substantial work, obtain fresh critique against agreed requirements, UX, feasibility evidence, and constraints; resolve blocking findings and present consequential tradeoffs for the user's decision. Keep small changes lightweight. |

## Remaining detailed scenarios

Core HLD policies are agreed. The additional HLD coverage menu remains a proposal rather than blanket approval of every item. Carry data/contract changes, authentication/authorization, AI quality and permissions, environment/deployment choices, security and recovery, growth triggers, and brownfield migration examples into the relevant project implementation and verification work; AI and release research retain their explicit deferrals. Project-specific architecture choices must be made when the actual requirements and evidence are available.

## HLD reference inspection and later selection

User-suggested candidate: [proyecto26/system-design-skills](https://github.com/proyecto26/system-design-skills). The repository documents composable architecture skills and a requirements, estimation, design, tradeoff, failure-analysis, and iteration process. Q165 later selects it for concrete questions needing deeper guidance, with HumanLayer as the default design explanation method. No installation is authorized here.

The [system-design skill](https://github.com/proyecto26/system-design-skills/blob/main/skills/system-design/SKILL.md) requires explicit reasoning, diagrams, tradeoffs, and revision when assumptions change. It also suggests saving design documents under `docs/design/`. Adaptation would need to reuse our settled requirements, preserve user scope authority, keep estimates proportional, and follow our eventual HLD storage decision rather than duplicate issue specifications. Its scoring is critique, not proof that an integration or architecture works.

The [service-decomposition skill](https://github.com/proyecto26/system-design-skills/blob/main/skills/service-decomposition/SKILL.md) explicitly recommends starting small/new products with a monolith or modular monolith and adding services only for concrete reasons. Its distributed-systems catalogue is not a requirement to add those components.

Assessment: useful HLD candidate; repository layout, local developer experience, stack-specific checks, and our issue-implementation LLD handoff still need explicit workflow coverage. Only README and the two linked skill files were inspected, not the full package, installation behavior, or evaluations. Checked 2026-11-03.

## ADR storage clarification

The earlier Q73 recommendation grouped durable architecture rationale with issue discussion too broadly. Product specs can remain authoritative in issues while durable technical decisions live beside the code. Accepted split: repository ADRs for decision history, a concise repository HLD for the current system, editable diagrams alongside it, and issues linking those records for work tracking. Do not copy the full rationale into both places. Use existing repository conventions where present; proposed paths such as `docs/adr/` and `docs/architecture.md` are examples, not required filenames.

Michael Nygard's original ADR description places short records in the project repository, records context/decision/status/consequences, and retains superseded decisions. [Documenting Architecture Decisions](https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions), checked 2026-11-03. Our accepted HLD/issue split is a workflow choice rather than a requirement of that source. Q65's accepted UX storage remains unchanged unless explicitly revisited.

## Concise ADR requirement

ADRs must be short and readable, not essays. Record one significant decision with enough context to understand it: status, decision, essential reason, material tradeoff or rejected alternative, and links to supporting evidence. Link longer research rather than copying it. Preserve superseded decisions and reference their replacements. A compact template is an implementation detail to finalize later; no rigid word count or mandatory long narrative has been adopted.
