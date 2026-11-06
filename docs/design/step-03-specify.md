# Step 3: specify

Updated: 2026-11-03
Status: interview-first specification, v0 scoping, multiple specs, revision tracking, and fresh critique accepted. Pre-development readiness evidence, bounded feasibility experiments, and the v0-wide critical-dependency gate are accepted.

Current authority: [flow.md](flow.md), through Q181, supersedes historical interview wording below. The scenario pass, tool mapping and design review are complete. Remaining schema, dependency and runtime work is listed in the [implementation handoff](implementation-handoff.md); explicitly deferred procedures remain unapproved.

Related: [working flow](flow.md), [discovery](step-02-discover.md).

Review frequency and delegation are subject to the later [usage-aware review policy](flow.md#review-and-research-budget); an accepted review purpose does not require a fresh agent at every stage.

## Purpose

From the product-management perspective, define outcomes and required behavior in plain language rather than prescribing technical implementation. Turn the chosen direction into the specifications needed for the next outcome or release: what it must accomplish, what it excludes, and how the user will know it worked. One specification step can produce multiple related specs, epics, or features. Preserve enough context for design, task breakdown, implementation, and review without requiring unnecessary documents.

## Already settled

- Feature specifications live in parent issues; small changes can use a single issue. Local-only experiments may use local context.
- The user owns substantive scope decisions. Agents help by researching, presenting alternatives, and recommending a fit for the scenario.
- Specifications should carry scope decisions and acceptance criteria. Material changes need renewed agreement; Q136 sets revision and approval markers; silent-edit detection remains an implementation requirement.
- Use a proportionate process and project overrides. A small experiment does not need the same specification as a fullstack product.
- Discovery identifies purpose, relevant alternatives, the chosen differentiation direction when applicable, material uncertainty, and a next action. Reuse those answers rather than asking for them again.
- Detailed UX, high-level design, and low-level design have dedicated steps in the accepted lifecycle. Their findings may revise the specification; this step does not settle implementation details prematurely.
- Invocation authority is set by Q18 and Q128. Drafting a specification is not approval to implement it.

## Current practice

The user generally creates a PRD/spec. Their discovery habits include agent discussion, researching existing solutions, and collecting references. Exact current templates and approval practices have not been specified; do not infer them.

## Accepted specification interaction

Q42: interview first, then draft the necessary PRD/specifications. This explicitly replaces the earlier draft-first recommendation. The user clarified that the output need not be a single spec, epic, or feature.

1. Read settled discovery decisions, existing specifications, and relevant project context.
2. Identify requirements questions that remain open. Do not repeat questions already finalized during discovery or reopen settled decisions without new relevant evidence.
3. Interview the user about those gaps, presenting credible options and recommendations where helpful. Keep the depth proportional to the project and change.
4. Draft the required PRD/specifications and their scope relationships from the answers and prior decisions. Make remaining design-owned questions explicit instead of silently inventing answers.
5. For substantial work, obtain fresh critique for contradictions, missing behavior, scope creep, and verifiability. The user retains product decisions. Review and revise the specifications, using the accepted pre-development readiness policy below.

The interview step can be brief when little is unresolved. A long second discovery ceremony is not implied by interview-first ordering.

## Accepted scope and review decisions

- Q44: help scope v0 while retaining the broader project vision for future versions. Detail the next useful outcome; explicitly separate later work.
- Multiple outputs: specification may produce multiple related epics, features, or specs. Do not force all v0 behavior into one issue or document.
- Q45: identify risks and potential blockers and resolve them before development starts. Third-party integrations are a particular concern. Q48-Q50 establish bounded feasibility experiments, explicit blocker resolutions, and v0-wide critical-dependency checks before feature implementation.
- Q46: use numbered specification revisions and stable acceptance-criterion identifiers where useful, record scope approval in the issue, and reference it from tasks/PRs. Explain the impact of material edits; editorial corrections do not need a new product decision.
- Q47: use fresh agent critique for substantial specifications, checking contradictions, omissions, scope creep, and verifiability. Keep small work lightweight. Critique does not replace the user's approval. Q162 selects adapted interview/spec guidance; exact upstream pins remain to verify.

## Accepted readiness decisions

| ID | Question | Accepted direction |
|---|---|---|
| Q48 | May a small feasibility code experiment run before feature development to resolve an integration blocker? | Yes, as explicitly scoped investigative work with a question, bounded effort/cost, and evidence result. It is not authorization to start building the feature. |
| Q49 | What counts as resolving a dependency risk when the intended integration cannot be validated? | Demonstrate the required behavior, validate an acceptable alternative, remove the dependency from the agreed scope, or postpone. A mock or unchecked assumption is not proof that the service will work. |
| Q50 | Does the readiness gate apply to all of v0 or only the next feature? | Check v0-wide feasibility and critical dependencies before feature implementation begins. Later feature-specific checks cannot override a known blocker to the agreed v0 outcome. Independent work while another feature is blocked would require an explicit scope/sequence decision. |

## Accepted minimum specification direction

Q43 accepts plain language and proportionate detail, with detailed UX and architecture following and any resulting scope changes reflected in the spec. The working content outline is:

- Intended user and outcome, linked to discovery rather than copying a research report.
- Behavior the change must support.
- Included scope and explicit exclusions that could otherwise be assumed.
- Observable acceptance examples for the core behavior and relevant failure cases.
- Constraints that affect the result, such as data handling, compatibility, latency, cost, or accessibility, only when applicable. Quantified targets must have a reason rather than being invented.
- Consequential decisions still open, who needs to decide, and whether they block the next step.

Use plain language by default. A small task might fit this in a few bullets; a larger capability can use sections in its parent issue. The revision and criterion-identifier approach is accepted under Q46. Q136 sets revision, criterion and approval markers. Exact templates and stale-content detection remain implementation details.

## V0 across multiple specifications

The user requires broader vision plus scoped v0, which may span multiple epics/features/specs. The following organization is a proposed expression of that requirement, not a mandatory new hierarchy level:

- A concise v0 scope overview states the intended outcome, included capabilities, release-wide success criteria, and exclusions, and links the relevant specs instead of copying them.
- Each capability keeps its own specification and acceptance criteria where separate review is useful. Optional epic groupings follow the already agreed hierarchy policy.
- Record cross-feature assumptions and dependencies so independently acceptable specs do not hide an impossible end-to-end flow.
- Future-version ideas remain visibly outside v0. They can inform design without becoming implementation tasks automatically.
- Detailed task creation and execution sequencing remain in the work-breakdown step. Identifying multiple feature specs here does not authorize implementation.
- A product release label such as v0 is distinct from the revision of an individual spec. Qualify acceptance criteria by their spec identity when referencing several specs, so repeated labels such as AC1 are not ambiguous.
- Approval of one feature spec does not imply approval of the entire release scope. Exact release grouping and approval mechanics remain to be finalized without assuming a particular tracker feature.

## Scope and change handling

V0 scoping, material-change tracking, fresh critique, and the readiness policy below are accepted.

- Describe the broader purpose briefly, but distinguish the next committed outcome from future possibilities. The spec's task breakdown must not quietly include the future list.
- At the specification-to-design handoff, distinguish questions that block meaningful design from questions assigned to UX or system design. Not every technical detail belongs in the requirements interview.
- Before feature implementation, satisfy the agreed readiness gate for identified risks and potential blockers. The user has not accepted a policy that simply defers a known v0 blocker while unrelated development starts. Do not convert a design uncertainty into an undocumented product decision.
- For material edits, show the old and proposed behavior, reason, and affected design/tasks/tests. Obtain the user's decision, record the new scope revision, and update affected downstream work. Leave unrelated completed work alone.
- An approval comment should identify the approved scope or preserve the relevant text. A revision label alone cannot detect silent edits to an issue. Exact content identity and stale-approval detection are still implementation-design questions.
- Use stable acceptance-criterion identifiers where they help link requirements to tasks and checks. Do not renumber an existing criterion to mean a different behavior; retire or revise it explicitly.
- Grammar, formatting, or clarifications that do not change required behavior can be treated as editorial. If a clarification actually chooses previously ambiguous behavior, it is substantive.
- Fresh critique can reveal missing requirements but cannot authorize scope expansion, choose product tradeoffs, or certify requirements as correct. The user remains the decision owner.

## Accepted pre-development readiness evidence

The user's requirement is to identify and resolve risks/blockers before development. The user accepted the following evidence checks where relevant, including pricing checks when required. It cannot promise discovery of every future failure.

Start identifying dependencies and risks during specification; refine them during system design. Check v0-wide feasibility and critical dependencies before any feature implementation, followed by detailed feature-specific checks. Starting independent work while another capability remains blocked requires an explicit scope or sequencing decision. A bounded feasibility experiment may precede feature implementation: define its question, expected evidence, effort/cost limit, and stopping point first. This authorizes investigative work only. Resolve blockers by validating the required behavior or an alternative, changing the requirement to something demonstrably achievable, removing the affected capability from v0, or postponing development. Before feature implementation, review the evidence for every identified blocker in the agreed scope. For small work with no external dependencies, a short finding may be enough. Record findings in the relevant issue or local experiment context rather than creating a separate risk document by default.

For a third-party service, investigate the concerns that affect the actual intended use:

- Required capability and access: actual operation/data, account eligibility, permissions/scopes, review or approval requirements, and production availability.
- Limits and affordability: relevant quotas, current pricing checked against official sources when cost affects viability, expected usage and cost assumptions, latency/throughput constraints, and development versus production differences. Record the pricing source and check date; distinguish subscription fees, metered charges, and free-tier limits where relevant. Checking pricing does not authorize spending.
- Integration behavior: authentication, representative request/response, required callbacks or events, and material failure cases such as timeout, rejection, or duplicate delivery where applicable.
- Data constraints: whether the provider's documented data handling and allowed use fit the project's requirements.
- Recovery or alternative: what can be done if the service fails or cannot meet the requirement, and whether that alternative has been validated enough to resolve the risk.

A successful generic authentication call is not evidence that a specific API operation is accessible. A mock is useful for development but cannot establish provider access or production feasibility. Record exactly what an official-document check, sandbox experiment, or limited permitted integration test establishes, and what remains unverified. Any service onboarding, metered test, or external write follows the agreed authority and budget policies.

Suggested risk record: affected outcome/specs, assumption or blocker, source/test evidence with context, proposed resolution, and status. Distinguish a verified resolution from an untested mitigation plan. No silent risk acceptance is authorized by this design.

Other relevant blockers can include unavailable datasets, hardware/runtime limitations, uncertain AI quality, difficult migrations, or a latency target that cannot be met. Apply the same evidence-first approach proportionately rather than forcing a generic checklist on every project.

### Primary-source grounding

Microsoft's reliability guidance recommends identifying internal/external dependencies, relating their failures to critical flows, and prioritizing dependency testing by criticality, including degraded behavior rather than only total outages. This supports dependency mapping and focused failure checks; our accepted pre-development readiness gate is a workflow design choice. [Failure analysis](https://learn.microsoft.com/en-us/azure/well-architected/reliability/failure-mode-analysis), [reliability testing](https://learn.microsoft.com/en-us/azure/well-architected/reliability/Testing-strategy).

As a concrete example of provider-specific evidence, Stripe's testing documentation offers sandbox scenarios for successful payments, errors, and authentication, and distinguishes test credentials from live processing. This illustrates why a feasibility test must follow the provider's documented testing path. It is not a recommendation to select Stripe. [Stripe testing](https://docs.stripe.com/testing).

## Later specification cases

- First useful release versus long-term ambition, feature scope, and optional roadmap notes.
- Vague requirements, contradictory criteria, and missing user decisions.
- Happy paths, failure paths, empty states, accessibility, and other relevant constraints without an exhaustive generic checklist.
- AI behavior that cannot be captured as one exact output; representative examples, acceptable variation, and later evaluation design.
- Prototype results or design work that change the agreed scope.
- Material versus editorial issue edits, identifying approved scope, and stale downstream plans or reviews.
- Referencing existing specifications and avoiding conflicting duplicated requirements.
- Drafting versus publishing an issue and the relation to the later execution-authority policy.
- Knowing when the spec is ready for UX/system design and when unresolved uncertainty requires more discovery.
- Agent critique of the draft, the user's product decision, and handling disagreement.

## Sources

- User answers through Q50, multiple-spec clarification, pricing checks, and pre-development risk/blocker requirement, 2026-11-03.
- Primary documentation linked in the readiness section, checked 2026-11-03.
