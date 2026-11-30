# Capture

Preserve a finding without expanding current work, then return to the interrupted step.

## Invocation

- `/looped-in capture <finding>`
- Codex: `$looped-in capture <finding>`
- Any operation may offer capture as separate optional items in its draft.

## Inputs

Bug, idea, bounded investigation or known failure; evidence and current-task relationship when known.

## Reads

Project settings, applicable guidance, relevant evidence and open/closed issues for duplicates.
Read [tracker](../policy/tracker.md) for tracked work, [routes](../policy/routes.md) for labels and
[sources](../policy/sources.md) before reporting evidence.

## Writes

After approval: one issue or comment on an existing match, optional existing parent relationship,
`baseline-failure` for a failure predating this work, or `spike` for bounded investigation. Create
missing labels only if drafted. A local-only experiment adds a line under its `## Experiment`
`captured` list in `.looped-in/project.md`; no GitHub or git initialization.

Moving a Setup gaps failure to an issue also drafts removal of that exact local line. The removal
depends on issue creation and successful readback. A local-only approval before confirmation writes
nothing; the failure must always have a durable record. An approved local commit follows
[authority](../policy/authority.md#local-commits) and its message names the confirmed issue.

## Stops at

1. Combined draft with separate optional items and dependencies, before writes.
2. Readback report, ending with "back to" the interrupted step when there was one.

## Output

Use [capture.md](../templates/capture.md): problem or idea, evidence/reproduction, expected behavior
or benefit, current-task relationship and future-release intent when known. Keep uncertainty visible;
this is tentative capture, not a complete spec. Show relevant Basis citations and deviations.
Report what was preserved, confirmed links, changed absolute paths and the return point.

## Method

Check duplicates first and enrich a match rather than create another issue. Show any parent as a
marked choice. Use one issue for bounded work, a feature for a capability, an epic for a broader
outcome; do not require all levels. Capture does not commit work to v0 or authorize research,
implementation or reprioritization. If the finding blocks current work, stop for a scope or
sequencing decision instead. Apply tracked writes through [tracker](../policy/tracker.md);
for local-only work reread settings, preserve other lines, write the approved addition and read back.

## Basis

Packaged research checked 2026-11-07; revisions not recorded:

- [GTD](https://gettingthingsdone.com/what-is-gtd/) supports trusted capture before later organizing.
- [Fowler on nondeterminism](https://martinfowler.com/articles/nonDeterminism.html) supports keeping
  known failures visible. Deviation: record an issue rather than change the test suite.
- [Spike solution](http://www.extremeprogramming.org/rules/spike.html) supports bounded investigation.
  Own choice: `spike` grants no authority and changes no route.
- [AWS retries](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/)
  supports reconciliation. Deviation: client lookup keys cannot make GitHub writes idempotent.

Every source cited above was last checked on 2026-11-30; see the
[release check](../policy/sources.md#release-check).
