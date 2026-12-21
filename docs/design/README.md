# looped-in design

Designing a development workflow for a solo developer who owns product management, UI/UX, system design, and delivery.

- [Implementation handoff](implementation-handoff.md): start here in the new implementation thread; read the authoritative design before coding.
- [Standalone teach toolkit](../teach-design.md): optional learning companion, independently invoked and packaged; not a required development stage.
- [Working flow and decisions](flow.md): confirmed requirements, proposed lifecycle, and unresolved decisions. Updated through the grilling session.
- [v0.2 direction: a skills repo and workflows](v0.2-skills-and-workflows.md): adopted 2026-12-12 and settled 2026-12-21 (Q227 to Q245). Skills move to `thp728/skills` as edited copies of their sources; looped-in keeps six workflows and a next-step guide.
- [v0.2 issue drafts](v0.2-issue-drafts.md): the sixteen build issues and the tracker clean-up, not filed yet.
- [Invocation boundaries and routing](execution-policy.md): accepted operation scope, status-only invocation, guided transitions, proportional routes, and evidence recovery.
- [Step 1: initialization interview](step-01-initialize.md): agreed core policies and deferred promotion draft; accepted pre-stack guidance, repository contents, and repository creation/publication policy.
  - [Environment guidance as a project grows](step-01-initialize.md#when-project-growth-changes-the-development-environment).
  - [Promoting a local experiment](step-01-initialize.md#local-experiment-to-standalone-project).
- [Step 2: discovery interview](step-02-discover.md): agreed purpose, differentiation, research depth, and uncertainty policies.
- [Step 3: specification interview](step-03-specify.md): accepted specification, scope, and readiness policies; remaining operational cases.
- [Step 4: UX design interview](step-04-design-ux.md): agreed design coverage, review, artifacts, and responsive/accessibility sequencing.
- [Step 5: system-design interview](step-05-design-system.md): agreed HLD, stack evaluation, bootstrap, architecture records, and review policies.
- [Step 6: work-breakdown interview](step-06-break-down-work.md): agreed issue scope, readiness, ordering, native dependencies, and coverage review.
- [Step 7: issue-design interview](step-07-design-task.md): accepted proportional LLD, critique, and issue-based plan storage.
- [Step 8: implementation interview](step-08-implement.md): accepted test mix/sequence, scope handling, isolation, and usage-aware execution policies.
- [Step 9: verification interview](step-09-verify-review.md): accepted verification policies, manual walkthroughs, and consolidated review. AI evaluation research reopens for the first AI capability.
- [Step 10: integration interview](step-10-integrate.md): accepted commit, push, PR, merge, closure, and recovery policies.
- [Step 11: release interview](step-11-release.md): explicitly deferred research and grilling until the first real release.
- [Step 12: operate and learn](step-12-operate-learn.md): accepted local maintenance, optional handoffs on stopping, and deferred production operations.
- [AGENTS.md best-practices research](agents-md-best-practices-research.md): provider behavior, repository examples, empirical limitations, and research informing the accepted Q133 pre-stack guidance.
- [PR description template research](pr-description-template-research.md): six community templates and the accepted concise format under Q116.
- [Hello Interview LLD research](hello-interview-lld-research.md): public-material coverage and adaptations informing the accepted Q85 synthesis.
- [Production LLD research](production-lld-research.md): primary-source guidance on maintainable changes, code inspection, state, interfaces, testing, and proportional planning.
- [Testing strategy research](testing-strategy-research.md): current and historical testing arguments, layer tradeoffs, AI-specific checks, and research informing the accepted Q89 policy.
- [Research snapshot](solo-dev-loop-research-2026.md): community skills, tools, software factory ideas, and candidate approaches researched on 2026-11-02.
- [Independent design review](design-review-2026-11-05.md): two accepted policy corrections under Q176/Q177; scope and validation limits.
- [T3 comparison and packaging](t3-loop-packaging-comparison.md): inspected dotfiles conventions, deliberate T3 workflow differences, and packaging alternatives considered.
- [Community tool mapping](community-tool-mapping.md): lifecycle candidates, inspected skill behavior, Windows evidence, adaptations, and pending tool choices researched on 2026-11-05. Nothing adopted by the report.
- [Packaging and specification storage](packaging-and-spec-storage-research.md): Impeccable's packaging, issue-based specs, and proposed assurance for routine agent decisions.
- [Greenfield initialization research](greenfield-initialization-research.md): how established workflows separate project setup, discovery, and application scaffolding.

Status: design confirmed under Q175; both review findings resolved under Q176/Q177. Final name: `looped-in` under Q180, with `dev-loop` kept as an alias. Recommendations in the research are not adopted unless confirmed in the flow document. No workflow skill has been implemented or installed as part of this design session.

The lifecycle walkthrough, community mapping and comparison with the existing T3 workflow are complete. Implementation must validate selected dependencies and runtime behavior; dated research is evidence, not current instructions.

Related resources: [[04_Resources/impeccable-tool-guide]], [[04_Resources/design-engineering-in-modern-software]], [[04_Resources/github-cloud-agents-guide]].

Current activity: design and review are complete. Both review corrections are accepted. Q179 selects one public skill with modular operation files and external skill references. Q180 names it `looped-in`, sources it from a `thp728/looped-in` repository, and sets the per-project `.looped-in/` folder. Implementation, installation and project initialization await a separate request. Q181 adds read-only `/looped-in qna <question>` usage help. Both side-chat outcomes are reconciled: Q180 naming/distribution and the independent teach design. Explicit deferrals and compatibility validation remain recorded in flow.md.
