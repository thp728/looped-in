# Maintain

A focused catch-up, evidence versus hypotheses, restore/upgrade alternatives and one smallest suitable next action.

## Invocation

- `/looped-in maintain [symptom or maintenance question]`
- `$looped-in maintain [symptom or maintenance question]`

## Inputs

[symptom or maintenance question]

## Reads

Existing Git/progress, relevant issues, safe supplied logs, affected code, manifests/lockfiles and configured checks. Read [maintenance policy](../policy/maintenance.md) before assessment and
[authority](../policy/authority.md) before any write.

## Writes

Nothing during assessment. Only exact approved diagnostic effects or capture drafts; no implicit repair.

## Stops at

The diagnosis/proposal, missing dependent evidence or the next scope/approval decision.

## Output

A focused catch-up, evidence versus hypotheses, restore/upgrade alternatives and one smallest suitable next action. Show relevant public Basis on every reply, including follow-ups, with packaged versus
checked-now evidence under [sources](../policy/sources.md).

## Procedure

1. Establish symptom, expected behavior, current state and last working state. Use existing
   [status evidence](status.md); reopening alone runs no audit, checks or upgrades.
2. Search existing issues and baseline failures before proposing a new capture. A feature idea
   goes to discover/spec only when the user selects that next action. Preserve current work.
3. Inspect relevant configuration and code. If reproduction needs a command, draft its exact
   inputs, writes, network effects and stopping point for approval. Project scripts are not
   inherently read-only. Substantial investigation needs its own tracked plan.
4. Within approved diagnostic scope, reproduce and test hypotheses. Record attempts and actual
   results; apply the existing repeated-failure limit. Follow [hook recovery](../policy/hooks.md)
   for hook failures, preserving recovery material and existing work.
5. Distinguish restoration of recorded behavior/environment from an upgrade. Explain migration,
   compatibility, verification and deployment consequences. A lockfile reinstall can delete
   installed files and execute scripts. No automatic version bump or installation.
6. Draft capture through [tracker](../policy/tracker.md) if requested. Recommend plan/implement
   for the selected repair; proposal approval alone does not execute it. A restore category
   may qualify for direct-main but grants no commit/push authority. Production operations remain
   deferred until the first deployment.

## Basis

[Google SRE troubleshooting](https://sre.google/sre-book/effective-troubleshooting/) supports evidence-driven diagnosis. [npm ci](https://docs.npmjs.com/cli/v11/commands/npm-ci/) illustrates locked restoration and its side effects. Local adaptation: focused local assessment, approved diagnostics and separate repair scope, not a production incident process. Sources checked 2026-11-14 during package planning; immutable revision not recorded. These are packaged checks, not live checks by the invoking agent.

Every source cited above was last checked on 2026-11-30; see the
[release check](../policy/sources.md#release-check).
