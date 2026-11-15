# Step 12: operate and learn

Status: Q124-Q127 agreed, including asking before writing a handoff on a voluntary stop. Production operations are explicitly deferred until the first deployment.

Current authority: [flow.md](flow.md), through Q181, supersedes historical interview wording below. The scenario pass, tool mapping and design review are complete. Remaining schema, dependency and runtime work is listed in the [implementation handoff](implementation-handoff.md); explicitly deferred procedures remain unapproved.

Related: [working flow](flow.md), [initialization](step-01-initialize.md), [release](step-11-release.md).

## Accepted inputs

- User has no deployed projects yet. Do not assume a production monitoring or incident-response process exists.
- Reopening an initialized project produces a catch-up report rather than repeating setup. The user's current habit is asking an agent to explain the latest state.
- Bugs, improvements, and future ideas discovered anywhere become appropriately scoped tracked work rather than an automatic task switch.
- Self-improving instructions require evidence, the exact proposed edit, project/shared scope, and user agreement. No mandatory retrospective for trivial changes or automatic universal rule from one exception.
- No scheduled or self-started development. The agent cannot select the next issue without authorization.

## Current practice and accepted maintenance policy

Q124: The user mainly returns because of a bug encountered during use, a new feature idea, or broken dependencies/setup. Maintenance is user-initiated. The agent catches the user up, identifies relevant problems, and helps the user choose the next task. Reopening does not authorize a broad audit or dependency upgrade. Reuse the accepted capture rule for unrelated findings and the user-approved process for instruction improvements.

## Accepted repair, stopping, and deferral policies

- Q125: Diagnose dependency/environment failures before changing versions. Propose the smallest suitable repair, distinguish restoring the recorded environment from upgrades, and explain compatibility or migration consequences. Substantial upgrades become scoped work with relevant verification.
- Q126: When the user asks to stop midway, ask whether they want a handoff written. Write it only if requested, reusing Q106's compact format: current code state, completed work, next action, decisions, and blockers, with links to existing records. Preserve unfinished work whether or not a handoff is requested. Stopping does not authorize a push, deletion, or archive. Reconcile any handoff against actual state on return. This qualifies automatic handoff creation for voluntary stops; the previously agreed quota-exhaustion recovery remains under Q107.
- Q127: Defer hosted monitoring, incident handling, production backups, and live service-cost management alongside releases. Reopen these questions before the first deployment. Local maintenance and user-approved instruction improvement remain in scope now.

## Slice 7 implementation authority

Q217-Q220 and the [approved plan](slice-7-plan.md) settle maintenance operations, controlled adoption,
unchanged pinned architecture dependencies with explicit execution constraints, and invocation-time
reminders. Production scope remains deferred. Implementation/evaluation were approved 2026-11-15;
source commits and publication remain separate decisions.

## Remaining cross-step work

The first lifecycle walkthrough and current cross-step scenario pass through Q161 are complete, with release and production-operation decisions explicitly deferred. [Invocation boundaries and routing](execution-policy.md) are accepted. Community skill/tool mapping and the T3 comparison are complete. Q156 sets shelving: make the repository private and add a shelved headline to the README, leaving issue states as they are. Q31 covers self-improvement; Q170 selects supporting guidance; Q179/Q180 settle packaging structure and source ownership. Runtime and installer behavior remain implementation work. No unattended retirement or production runbook is authorized.
