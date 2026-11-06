# Step 11: release

Status: explicitly deferred by the user under Q123. Reopen research and grilling when the user needs to handle a real release.

Current authority: [flow.md](flow.md), through Q181, supersedes historical interview wording below. The scenario pass, tool mapping and design review are complete. Remaining schema, dependency and runtime work is listed in the [implementation handoff](implementation-handoff.md); explicitly deferred procedures remain unapproved.

Related: [working flow](flow.md), [integration](step-10-integrate.md), [verification](step-09-verify-review.md).

## Accepted inputs

- The workflow covers the full lifecycle. Merging does not itself establish that the change is deployed or works in its target environment.
- Implementation issues close after accepted work reaches main, unless deployment is explicitly part of their scope. Release work can be tracked separately.
- Before an integration action, identify relevant deployment consequences. Exact release approval and automation settings remain unsettled.
- Comprehensive accessibility review and responsive refinement form a tracked milestone after core v0 functionality and before external release, scoped to supported users/devices. Personal experiments can choose a later milestone.
- Respect the local-first, proportional workflow and existing subscriptions. No hosting provider, staging environment, or deployment platform has been selected.
- No personal-device inspection or deployment is authorized by this design session.
- Q143: hosted CI becomes required before a product's public launch. Until then, checks run locally.

## Current practice and deferral

Q123: The user has no deployed projects yet. Keep release research and grilling open until an actual release is needed. Do not select a hosting platform, deployment process, release approval policy, or rollback procedure in this session. The lifecycle retains this step as an explicit extension point; deferral is not completion or deployment authorization.

When the user first needs a release, resume with the concrete project, intended audience, runtime/data needs, budget, and existing deployment configuration. Research relevant current options then. The accepted pre-release accessibility/responsive milestone and other existing constraints still apply where relevant.

## Remaining branches

Release scope and version identity, hosting and environment choices, deployment approval and automation, audience readiness, configuration/secrets, migrations and backups, release notes/versioning, live smoke tests, failed or partial deployment, rollback, release completion evidence, and handoff to operation. Detailed AI evaluation research remains deferred until the first AI capability.
