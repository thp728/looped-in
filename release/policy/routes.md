# Routes

Recommend a route from scope, uncertainty, consequences and project settings. Explain skipped
steps. Diff size alone cannot justify a shorter route, especially for sensitive behavior.

| Route | Planning | Scope approval | Record |
|---|---|---|---|
| experiment | Discovery defines the question, success evidence, effort/cost/time limits, workflow exceptions, how to run and stopping point. No spec stage. | Experiment record; tracked: `Approved: experiment rN`; local-only: approval of the exact project-settings draft. | One issue when tracked; otherwise `## Experiment` in `.looped-in/project.md`. |
| small change | Short spec, then issue plan; reuse settled UX and architecture. | Spec, then plan. | One issue. |
| planned feature | Discovery, spec, applicable UX and architecture, breakdown, plan per issue. | Spec, UX and HLD where needed, then each issue plan. | Feature issue or epic with feature sub-issues. |

This release runs discovery, spec, capture, UX, architecture, breakdown, issue planning,
implementation, checkpoint, walkthrough and fresh review. Experiment execution remains unavailable;
report that boundary rather than inventing a checkpoint model for a no-Git experiment.
[Publish](../operations/publish.md) and [merge](../operations/merge.md) are separate approved
steps. Initial/design-artifact routes use their producing approvals under
[integration](integration.md); direct-main issue work retains mandatory verification. Small changes
reuse applicable design; planned features use the design they need.

Tracked work always needs an issue. Every route keeps applicable fresh implementation review,
manual scenario decisions, publication approval and separate merge approval. A route changes no
write authority. `spike` means bounded investigation or feasibility; the label grants no approval
and changes no route. Use it on a bounded investigation issue when the draft includes it.

If the route proves wrong, stop at the next handback. Explain why, propose the new route, retain
existing work and evidence, and obtain agreement. Change `Route:` only through an approved draft.
Experiment promotion is deferred; recording an experiment does not define that procedure.

Maintenance diagnosis and update discovery stop at their proposals. Selected repairs use the
existing issue plan/implementation route; substantive migrations/refactors keep their own scope.
Instruction artifacts follow their producing-step approval and integration route. An architectural
improvement review is not the mandatory fresh specification/standards review of implementation.
