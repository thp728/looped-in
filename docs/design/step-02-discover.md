# Step 2: discover

Updated: 2026-11-03
Status: core discovery policies agreed through Q40. Limits and transitions follow Q18/Q95/Q128/Q161.

Current authority: [flow.md](flow.md), through Q181, supersedes historical interview wording below. The scenario pass, tool mapping and design review are complete. Remaining schema, dependency and runtime work is listed in the [implementation handoff](implementation-handoff.md); explicitly deferred procedures remain unapproved.

Related: [working flow](flow.md), [initialization](step-01-initialize.md).

## Purpose

Clarify why this idea deserves further effort and what the smallest useful next investment would be. Discovery may result in proceeding, investigating an uncertainty, changing the idea, or shelving it.

This step must fit experiments, personal tools, UI overhauls, learning projects, and possible products. It must not require commercial validation for a project whose purpose is learning or personal use.

## Existing constraints

- The user owns substantive product decisions; agents research and compare credible alternatives with evidence and recommendations.
- Depth is proportional to uncertainty and consequences. Project-specific workflows can shorten, combine, replace, or skip steps.
- Existing knowledge and decisions should be reused instead of re-interviewing the user.
- Issue-based projects keep authoritative specifications in issues. Local-only experiments are allowed and can retain local context.
- Local experiments may eventually be promoted, but the promotion procedure is explicitly deferred under Q32.
- No automatic implementation merely because an idea sounds promising. Invocation authority is set by Q18 and Q128.

## Current practice known so far

Ideas are listed in the personal vault. Before building, the user generally discusses the idea with an agent, researches existing solutions, and collects references. Starting the implementation then usually means giving an agent the idea and asking it to set things up. There is no repeatable setup process.

These habits describe current practice, not a requirement to preserve the same process. The user explicitly welcomes improvements. No current sketching or prototyping habit has been established in this interview. Do not infer that the absence of a formal process means the user never validates ideas.

## Accepted discovery principles

| ID | Decision | Consequence |
|---|---|---|
| Q35 | Establish the project's primary purpose early and judge success accordingly. | Learning, personal usefulness, experimentation, UX improvement, and product opportunity need different evidence. |
| Q36 | Expect overlap with existing solutions; help the user find their differentiator. | Research should identify what could be meaningfully different for the intended user. Existing solutions are evidence and reference points, not a reason by themselves to reject the idea. Learning remains a valid purpose even without a distinct market offering. |
| Q37 | Stop discovery when there is enough information to choose the next action. | Default to a short brief; expand research only for material uncertainty. Do not turn discovery into a compulsory exhaustive report. |
| Q38 | Compare a few relevant alternatives and offer two or three differentiation directions with evidence, benefits, tradeoffs, and small tests. | User chooses the direction; do not combine all alternatives into a larger scope automatically. |
| Q39 | State uncertainty when a convincing advantage is not established and propose a small experiment or narrower direction. | User can test, proceed for learning/personal use, research further, or shelve. No fabricated selling points or automatic veto. |
| Q40 | For an existing project, focus discovery on the current friction and desired improvement. | Reuse settled purpose and decisions. Reopen broader choices only when the change or evidence affects them, explaining why. |

## Accepted differentiation method

The user accepted the comparison method under Q38: present a few meaningful directions with benefits, evidence, tradeoffs, and a small validation approach; the user chooses the direction.

1. Reuse the user's existing references and discussion, checking facts relevant to the decision rather than starting over.
2. Select a few relevant alternatives, including the user's current manual workaround when it matters. Compare against the intended user's task and constraints rather than a generic feature checklist.
3. Identify what the alternatives do well, where they fit poorly for this scenario, and which observations are supported by evidence. Do not invent competitor weaknesses or claim an exhaustive market search.
4. Offer a small number of plausible differentiation directions. For each, explain the intended user benefit, evidence, tradeoffs, and the smallest way to test the uncertain part.
5. Let the user choose the direction worth pursuing. Avoid automatically growing scope to combine every attractive difference.

Differences can concern a specific audience or workflow, fewer steps, integration, control of data, accessibility, a different interaction model, or a technical capability. These are illustrative directions, not claims of novelty. For a personal tool, a meaningful difference may simply be a closer fit to the user's needs. For learning, a market differentiator is optional.

A concise framing may be: "For this user doing this task, this difference matters because it produces this outcome."

## Evidence and unresolved uncertainty

Accepted under Q39:

- Separate directly observed behavior, source-backed claims, and hypotheses needing validation.
- A plausible differentiator is not automatically a verified advantage or evidence of demand.
- If evidence is weak, report the uncertainty and suggest the smallest useful test, narrowing of scope, further research, or proceeding with an explicit learning goal.
- The user chooses whether the investment is worthwhile. Lack of demonstrated uniqueness does not automatically cancel a project, and the agent must not manufacture a differentiator to justify continuing.
- A proposed test can be a workflow walkthrough, mockup, technical spike, or feedback from an intended user, depending on the uncertainty. Actual execution stays within the authority set by Q18.

## Accepted treatment of changes to existing projects

Accepted under Q40:

- Start with the current behavior and the concrete friction or desired improvement, reusing existing product purpose and decisions.
- Research alternatives only where they inform that improvement. For example, a UI overhaul may need focused interaction references rather than a complete new-product market assessment.
- Reopen the product's broader direction only when the requested change or new evidence actually affects it, and explain why.
- A small change may reduce discovery to a short clarification and acceptance outcome; it does not need the full new-project conversation.

## Working discovery brief

The accepted short-brief direction under Q37 can be recorded in the relevant issue or local experiment context. Proposed contents:

- Purpose and intended user.
- Problem, task, or learning question.
- Desired outcome and relevant constraints.
- Relevant alternatives and references, with only the insights that affected the decision.
- Chosen differentiation direction when applicable, with evidence distinguished from assumptions.
- Material unresolved uncertainty and recommended next action.

No separate repository document is required by this outline. The brief should be proportionate to the chosen workflow.

## Suggested discovery sequence

This is a practical synthesis of the accepted principles, not a mandatory ceremony or a new approval policy. It improves on open-ended discussion and reference gathering by giving research a specific decision to support:

1. Frame the purpose and the concrete user situation or learning question.
2. Identify the few unknowns whose answers could change the direction, scope, or next action.
3. Research those questions using relevant existing references and a few credible alternatives. Preserve supporting evidence and distinguish it from inference.
4. Present plausible differentiation directions and tradeoffs, then let the user choose what to pursue.
5. If an important assumption remains unsupported, recommend the smallest useful test or narrower next step rather than continuing an indefinite research pass.
6. Capture the short brief, the decision and reason, and the next action. Reuse this context in specification rather than restarting the interview.

For a small personal project, these may be a few sentences in one exchange. A product opportunity with substantial uncertainty may need multiple rounds. The agent may suggest changing the current process when it saves effort or improves the decision; current habits are not a constraint.

## Discussion status

The first discovery decisions are settled. The cases below are retained as an implementation scenario reference. Q95 sets research budgets, Q6 and Q18 set execution limits, and Q48 sets feasibility experiments.

## Later discovery cases

- A clear small request versus a vague ambitious idea.
- Existing tools already solve the practical problem, but the user still wants to learn by building.
- Contradictory goals, uncertain feasibility, missing evidence, and unavailable research sources.
- A prototype is the cheapest way to resolve uncertainty before a full specification.
- Research time and spending limits; detecting diminishing returns.
- Existing project features, UI overhauls, and discovery that reopens earlier product assumptions.
- How to record discarded options and reasons without producing unnecessary documentation.
- Proceed, pause, abandon, or revisit triggers, including how new evidence changes the decision.
- Entry and exit evidence, and transition to specification or an experiment under the selected project workflow.

## Sources

- User's answers through Q38-Q40 and clarification that current habits may be improved, in the ongoing grilling conversation, 2026-11-03.
