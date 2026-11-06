# Step 8: implement

Status: current coding/manual-validation practice captured. Local necessary refactoring policy accepted; the resolution path for broad required restructuring is accepted under Q91. Q89 test mix is accepted with a lean-suite requirement. Review/research effort must adapt to available usage; current issue execution is sequential. Selective test-first ordering is now accepted under Q89.

Current authority: [flow.md](flow.md), through Q181, supersedes historical interview wording below. The scenario pass, tool mapping and design review are complete. Remaining schema, dependency and runtime work is listed in the [implementation handoff](implementation-handoff.md); explicitly deferred procedures remain unapproved.

Related: [working flow](flow.md), [issue LLD](step-07-design-task.md), [work breakdown](step-06-break-down-work.md).

## Purpose and settled boundaries

Build the selected issue within approved scope, design, and the project standards baseline, with relevant checks during implementation. LLD is the opening activity of this issue workflow; the logical step numbering does not mandate separate commands.

- The user starts bounded work; no unattended ticket selection or scope expansion. Q18 and Q128 set invocation and transition rules.
- Agents own routine internal implementation choices. Consequential product, UX, and architecture choices remain user-owned.
- New functionality uses full-stack slices; existing changes affect only the required layers.
- Follow the maintained issue plan and update it when evidence changes assumptions. Link authoritative requirements/design instead of copying them.
- Consequential behavior is settled before affected code. Visual polish/animation tuning can evolve within approved constraints; basic accessible controls, labels, keyboard behavior, and focus apply from the start.
- Capture unrelated bugs, improvements, and future ideas as tracked work and return to the selected task. A blocking finding needs an explicit scope or sequencing decision.
- Critical readiness checks and dependency feasibility cannot be replaced by mocks or assumed from issue closure.
- Verification/review, integration, and release have later stages; coding completion does not by itself establish those outcomes.

## Current practice

After planning, the user lets the agent implement the whole issue, interrupting for required user input. Once implementation is complete and repository checks pass, the agent walks the user through test cases and the user executes them manually in the browser to check expected behavior. This is observed current practice, not a decision on Q18 invocation authority. The exact automated test mix and current test-writing sequence remain unestablished.

## Accepted refactoring boundary

Q90: small local restructuring necessary for the approved change is allowed within the agreed architecture, with meaningful plan adjustments recorded. Broad restructuring or architecture changes return to the user before expansion. Unrelated cleanup becomes separate tracked work. Q91 accepts the procedure below for the broad-but-required case.

## Remaining implementation details

- Core implementation policies are agreed. Q18 sets invocation boundaries. Q161 sets repeated-failure and review-fix limits, with package defaults and Q145 overrides. Q7 already requires limits before metered runs.

## Accepted isolation and resource policy

- Q92: use branches/PRs for substantive features, behavior changes, migrations, and significant refactoring. Permit a configured direct-main exception for small low-risk changes when repository rules and deployment consequences allow it. Current issues are sequential and normally use one checkout; worktrees are optional rather than routine. Step 10 records accepted commit/push/merge authority.
- Q95: lean/expanded review profiles are accepted under the [shared policy](flow.md#review-and-research-budget), which governs earlier review-stage recommendations too. Initialization asks the subscription tier and recommends checkpoints. A higher allowance does not itself authorize parallel issues, added spending, or self-started work.
- Q158 and Q160: see the [decisions table](flow.md#confirmed-decisions) for new issue branch bases and resuming after a provider switch.
- Q157: see the [decisions table](flow.md#confirmed-decisions) for hook scope, failures, and the prohibition on bypassing hooks.

## Accepted stalled-attempt policy

Q94: stop repeating attempts that produce no new evidence. Explain the failure, attempted approaches, current changed state, and viable options. Bounded diagnosis within scope is allowed; do not disable checks, weaken acceptance criteria, or broaden the task just to finish.

Q161 sets the numerical attempt cap in the [decisions table](flow.md#confirmed-decisions).

## Accepted resolution for required broad restructuring

1. Pause affected implementation and preserve existing work. Explain the concrete blocker and which planned behavior cannot be delivered safely within the current design. Distinguish a requirement from an aesthetic preference for cleanup.
2. Investigate the smallest viable alternatives: a narrower implementation within the current design, a targeted prerequisite refactor, or a larger architectural change. Show impacts on scope, effort, dependencies, data/compatibility, and verification. A bounded investigation may be needed; it is not permission to start the rewrite.
3. Let the user choose: approve prerequisite work, agree a material expansion/replan of the current issue when inseparable, narrow or defer the feature, or stop. If nothing viable is approved, keep the feature blocked rather than accumulating unsafe workarounds.
4. For separable prerequisite work, create the appropriately scoped issue/feature and connect the original issue with a native blocked-by relationship. Update HLD and a concise ADR only if architecture changes; update specs/UX only if required behavior changes. Link all records without duplicating rationale. Issue splitting does not dictate PR/branch strategy; apply Q92/Q158 and step 10.
5. Re-enter only the affected design/readiness steps, obtain the existing required critique, implement and verify the approved prerequisite, then recheck the original issue and revise its maintained plan before resuming. Issue closure alone is not evidence that the blocker is resolved.

Unrelated discovery capture remains separate from this necessary-prerequisite route. This accepted procedure neither automatically starts a new issue nor removes the existing user decision boundary.

## Subsequent branches

Resolve implementation feedback, local checks, visual/full-fidelity feature work, agent roles and parallelism, branches/worktrees, existing user edits, stalled attempts, missing tools/environment, test failures, plan drift, checkpoints, interruption/recovery, and implementation handoff. Apply step 9 verification policy and Q18/Q128 invocation authority.

## Testing research and accepted mix

[Testing strategy research](testing-strategy-research.md) records primary sources, dates, competing arguments, and limits. Recent evidence emphasizes executable feedback for coding agents and meaningful assertions, but does not establish an industry-wide shift to E2E-only testing. Historical pyramid/trophy arguments should not be presented as new adoption data.

Accepted Q89 test mix, adjusted to project/change and the lean-suite requirement below:

- Feature/API/component integration tests exercise collaborating parts at useful boundaries.
- Focused unit/module tests cover substantial rules, calculations, state transitions, and relevant edge cases.
- Selected browser E2E tests cover important journeys and real application wiring. Name which dependencies are real or replaced.
- Real database/provider checks are added where their actual behavior is the uncertainty; mocks do not establish live integration readiness.
- Preserve the user's agent-guided manual browser walkthrough for acceptance and exploration. Automate valuable repeatable regressions; do not duplicate every case at every test layer.
- AI applications combine deterministic application tests with representative model-quality evaluation when applicable. Displaying generated text is not evidence of task correctness.
- Derive expected results from authoritative requirements and domain rules. Review generated assertions for missing behavior, over-mocking, and tests that merely confirm the implementation's assumptions.
- Use existing checks during implementation and before handoff. No new tests solely to satisfy a count or coverage percentage, especially for trivial reversible edits.

Q89 is accepted as the tailored test mix, not an industry consensus or a tool choice. The user requires a compact, maintainable suite and does not want tests dominating the repository. Avoid tests for trivial wrappers/private helpers, redundant cases across layers, and unnecessary fixture/mock scaffolding. Each added test should catch a meaningful plausible failure; no arbitrary coverage target or test-to-source line ratio has been adopted. Keep necessary regression protection. Detailed verification gates belong to step 9. Selective testing order is accepted below.

## Accepted selective test-first sequence

Q89 follow-up: for reproducible bugs, establish a failing regression check first where practical. Use test-first development for well-defined complex rules; allow implementation and tests to evolve together during exploratory integrations or visual work. Relevant tests and checks must pass before handoff. This does not require TDD for every change or tests for trivial implementation details. Report unavailable or failing checks honestly; step 9 records exception and acceptance handling.
