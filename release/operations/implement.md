# Implement

Implement one explicitly authorized issue plan and hand back before user walkthrough.

## Invocation

- `/looped-in implement #<issue>`
- Codex: `$looped-in implement #<issue>`

## Inputs

One named issue, current approved scope/design/plan and explicit implementation instruction.
Approval of a plan alone is insufficient. Missing scope or prerequisites stop dependent work.

## Reads

Read [tracker](../policy/tracker.md), [evidence](../policy/evidence.md),
[execution](../policy/execution.md), [verification](../policy/verification.md), current requirements,
standards, settings, code/tests and retained authorization. Before bootstrap/repair hook work read
[hooks](../policy/hooks.md). Resolve actual base before mutation.
Read [sources](../policy/sources.md) before citing method provenance.

## Writes

Routine scoped code/tests, local checks, eligible checkpoints and required ignored state under
[authority](../policy/authority.md#bounded-implementation). Routine plan amendments follow the
complete tracker/evidence chain. Captures, labels and material changes still need exact drafts.

## Stops at

Missing authority/readiness, ambiguous ownership, consequential choices, stalled attempts or
unknown input correspondence. Otherwise finish checks/checkpoint and recommend the first
walkthrough action; present no automatic scenario and start no next issue.

## Output

Baseline and regression evidence, changed files, actual checkpoint/input scope, failures/limits,
pending amendments, citations and one recommended walkthrough action with its stop.

## Method

Follow [execution](../policy/execution.md) in order: validate readiness/authority, freeze base,
preserve user work, baseline, coherent increments and focused tests, eligible checkpoint, handback.
On resume inspect current upstream/code/state, including complete amendment links; never infer
permission from a branch name. Experiments remain unavailable.

## Basis

Packaged research checked 2026-11-09; revisions not recorded. Follow
[sources](../policy/sources.md) for visible citations and freshness. These sources give provenance,
not runtime proof.

- [Small CLs](https://google.github.io/eng-practices/review/developer/small-cls.html) supports coherent increments.
- [Testing Library principles](https://testing-library.com/docs/guiding-principles/) and
  [Playwright practices](https://playwright.dev/docs/best-practices) support observable, isolated checks.
Workflow choices: selective regression-first, proportional layers, bounded refactoring and user gates;
no mandatory Playwright, universal TDD or coverage target.

[Agent Skills evaluations](https://agentskills.io/skill-creation/evaluating-skills) supports retained
behavior evidence. Local state/recovery and operation layout are workflow choices, not a database
protocol or a claim of atomic updates.

Every source cited above was last checked on 2026-11-30; see the
[release check](../policy/sources.md#release-check).
