# Production guidance for issue-level LLD

Researched and source contents verified: 2026-11-03.
Status: evidence and proposed answer to Q85; not an accepted workflow decision.
Scope: production software design. Interview guidance and Hello Interview research are excluded.

## Recommendation

Use LLD to settle the implementation decisions that could cause a wrong or costly change. Begin by inspecting the relevant code, then maintain one issue plan covering the affected responsibilities, contracts, behavior, and verification. Expand detail where uncertainty, failure impact, or reversal cost warrants it. Stop planning when the next slice is implementable and testable without unresolved consequential decisions.

This is our workflow synthesis. The sources support individual principles; none establishes this exact issue-planning process or validates it for autonomous agents.

## What the sources actually support

1. **Design evolves, but needs supporting engineering practices.** Fowler describes design as continuing during implementation, supported by tests, integration, and refactoring. He allows an initial architecture and short design sessions; sketches should change when coding reveals mistakes. Diagrams should communicate selected concerns rather than reproduce code. Scope: an XP-centered practitioner essay, not experimental proof or a required ceremony. [Is Design Dead?, May 2004](https://martinfowler.com/articles/designDead.html)

2. **Avoid speculative capability without abandoning maintainability.** Fowler's YAGNI discussion includes unused flexibility and abstractions. It explicitly exempts work that keeps code changeable, including refactoring and self-testing code. Scope: a decision principle about anticipated requirements, not permission to ignore current security, correctness, or recovery needs. [Yagni, 26 May 2015](https://martinfowler.com/bliki/Yagni.html)

3. **Assess changes in their actual system context.** Google's review guidance examines interactions, system fit, complexity, surrounding code, useful tests, and documentation. Parallel code warrants explicit reasoning because execution alone can miss races and deadlocks. Scope: human code review at Google; using these questions before implementation is our adaptation. [What to look for in a code review](https://google.github.io/eng-practices/review/reviewer/looking-for.html)

4. **Prefer coherent, working increments.** Google's small-change guidance defines size conceptually, includes related tests, keeps the system working after submission, and usually separates substantial refactoring from behavior changes. It describes both horizontal and vertical splitting. Scope: team changelists, not a universal line limit or a requirement that every commit span every layer. [Small CLs](https://google.github.io/eng-practices/review/developer/small-cls.html)

5. **Assign responsibilities around hidden design decisions.** Parnas contrasts processing-step decomposition with modules that conceal decisions from other modules. Interfaces can expose unnecessary constraints, such as ordering, that make later changes harder. Scope: a 1972 paper using a small indexing system; its module criterion does not prescribe classes, services, or today's deployment architecture. [On the Criteria To Be Used in Decomposing Systems into Modules, original paper hosted by University of Mississippi](https://john.cs.olemiss.edu/~hcc/csci555/notes/localcopy/Parnas_Criteria_Decomposing.pdf)

6. **Make application behavior accessible to tests.** Cockburn separates application behavior from external UI, database, and device interactions. Alternate adapters allow tests to drive the application without those runtime dependencies. Scope: the original ports-and-adapters pattern, not evidence that every application needs a hexagonal rewrite or an interface for every function. [Hexagonal architecture, original 2005 article](https://alistair.cockburn.us/hexagonal-architecture)

7. **Define valid state and protect transitions.** Microsoft's domain validation guidance treats invariants as rules that remain true through state changes. Its partial-update example shows why throwing halfway through mutation can leave invalid state. Input validation alone does not replace domain validation. Scope: .NET DDD and microservices guidance; adopt the state reasoning without importing aggregates, patterns, or microservices universally. [Design validations in the domain model layer, updated 21 September 2022](https://learn.microsoft.com/en-us/dotnet/architecture/microservices/microservice-ddd-cqrs-patterns/domain-model-layer-validations)

8. **A timeout can leave the result unknown.** Malcolm Featonby explains how retries can duplicate side effects. AWS uses caller-provided request identity and atomic coordination of deduplication records with mutations for suitable operations. Scope: distributed API operations; relevant to remote writes and retried jobs, not a reason to add deduplication to ordinary local reads. [Making retries safe with idempotent APIs](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/)

## Proposed process within issue implementation

The following is a local adaptation to the supplied workflow constraints, not additional source claims.

1. **Establish the baseline.** Link the approved issue/spec, acceptance criteria, UX, and applicable repo HLD/ADRs. Record the inspected revision when useful. Read repo instructions, dependency versions, relevant entry points, callers, implementations, schemas, tests, and an analogous feature. Trace the affected behavior far enough to identify integration and compatibility constraints. Distinguish observed facts from assumptions. An empty repo has conventions and dependencies to inspect, but no existing implementation to invent.
2. **Choose the depth.** A routine, local change needs a few bullets: where, what behavior changes, what must remain true, and how to check it. A feature or contract change needs the relevant detail below. High uncertainty or costly failure needs focused investigation and fresh critique. A one-line change to authorization or persistence can need more analysis than a large cosmetic change. Do not use file count as the sole trigger.
3. **Resolve the implementation questions.** Describe enough of the affected behavior to expose missing decisions. Verify uncertain framework behavior against the project's actual versions and official docs. Use a bounded experiment only when reading cannot settle a consequential technical uncertainty; record its question and result in the same plan.
4. **Review at the appropriate boundary.** Agents choose routine internal details within approved constraints. Surface product changes, architecture departures, new consequential dependencies, data-loss risks, and material cost/security tradeoffs to the user. Apply the approved fresh-critique step to substantial or uncertain plans. Resolve findings in the maintained plan before changing affected code. Small changes do not inherit that ceremony automatically.
5. **Implement and revise incrementally.** Start with the smallest useful, verifiable slice. Keep necessary preparatory refactoring distinguishable from behavior changes. When inspection or implementation invalidates an assumption, update the plan before dependent work. Capture unrelated discoveries as proposed follow-ups rather than silently expanding scope.
6. **Close with evidence.** Record implemented behavior, checks actually run, results, and remaining limitations in the same plan. Update authoritative contracts or repo documentation when they changed. A green test suite is evidence for its covered behavior, not proof that all failure modes are handled.

## Proportional plan content

Use the items that affect the issue. Omit empty sections and mechanical “not applicable” checklists.

- **Scope and evidence:** authoritative links, affected files/modules, current behavior, assumptions, and explicit exclusions. Reference acceptance criteria by identifier rather than copying the spec.
- **Responsibilities and interfaces:** which part owns each rule; which existing code is reused or changed; inputs, outputs, errors, dependencies, and side effects at changed boundaries. Add a signature or payload example when ambiguity matters. Function/module boundaries are sufficient when they solve the problem.
- **Data and state:** fields or schema changes, ownership and lifetime, allowed transitions, and invariants. For example, identify which operation prevents an approved record from being edited. Explain persistence and compatibility implications where relevant.
- **Failures and recovery:** validation, authorization, unavailable dependencies, partial writes, cancellation, and user-visible outcomes for the affected path. For remote writes, distinguish confirmed failure from unknown completion; state whether retry is safe and how completion is reconciled. Include only applicable cases.
- **Concurrency, conditionally:** investigate shared mutable state, overlapping requests, duplicate delivery, background workers, or resume/retry paths. Name the competing operations, the invariant at risk, and the mechanism preserving it. “Async” alone neither proves a race nor makes one impossible.
- **Verification and seams:** map changed behavior and important risks to checks. Identify controllable boundaries such as time, model calls, storage, or network services. Use isolated logic tests where useful, real integration checks for boundary assumptions, and an end-to-end check for an important user path. A fake database or provider cannot establish the real adapter's behavior. No universal TDD requirement or test-count target.
- **Implementation order and unresolved decisions:** small coherent steps, relevant test commands, blockers, and conditional migration/rollout/rollback work. Add a compact state or sequence sketch only if it resolves an ambiguity better than text. Avoid designing every helper before coding.

## New features, existing changes, and AI-specific adaptation

For **new functionality**, trace a thin full-stack slice from the approved interaction through application behavior to required persistence or integrations and back. Reuse existing conventions. In a greenfield project, consult the selected stack and HLD; this step should not restart stack selection without evidence of a blocker. Defer abstractions for hypothetical later features.

For **existing-code changes**, state the intended behavioral difference and preserved contracts. Inspect callers, data already stored, current error handling, and nearby tests. Add a focused regression or characterization check when existing coverage cannot protect the behavior being changed. Characterization records current behavior; it does not make an existing bug a requirement. Touch only affected layers and necessary integration points.

For **AI applications**, our extension is to distinguish model output from trusted application state. When relevant, specify output validation, tool permissions, persisted workflow state, resume behavior, and retry side effects. Check deterministic orchestration with controlled provider responses; assess model quality separately with representative cases and an explicit success criterion. These sources do not establish AI evaluation methods or guarantee nondeterministic output quality.

Keep one maintained issue plan linking the authoritative spec and repo decisions. Preserve brief reasons for consequential implementation choices; create or amend an ADR only when an actual architecture decision requires it. The plan's storage, agent decision rights, critique threshold, and scope-discovery policy come from this workflow's requirements. They are not mandates from Fowler, Google, or the other authors.

The proposed stopping rule for Q85 is: an implementer can identify the next affected slice, explain its contracts and important failure behavior, verify it, and proceed without making an unresolved product or architecture decision. More documentation is justified only when it resolves a remaining material uncertainty.
