# Step 9: verify and review

Status: Q97-Q109 policies agreed; Q96 and Q110 current practice recorded. Q111 accepts a provisional AI evaluation baseline and explicitly defers further research until the first AI capability. Integration-specific verification details carry into step 10.

Current authority: [flow.md](flow.md), through Q181, supersedes historical interview wording below. The scenario pass, tool mapping and design review are complete. Remaining schema, dependency and runtime work is listed in the [implementation handoff](implementation-handoff.md); explicitly deferred procedures remain unapproved.

Related: [working flow](flow.md), [implementation](step-08-implement.md), [testing research](testing-strategy-research.md).

## Purpose and settled inputs

Establish whether the implemented issue satisfies its agreed behavior and project standards, using actual check results, review findings, and user validation. Verification does not itself authorize integration or release.

- Follow the accepted test mix and selective test-first sequence under Q89. Keep the suite meaningful and maintainable; avoid duplicated tests and arbitrary coverage targets.
- Relevant tests/checks must pass before handoff. Report failures or unavailable checks rather than treating them as passed; Q105 permits explicit scope changes or accepted exceptions without relabeling a failed or unverified check as passed.
- Budget-aware review under Q95 supersedes automatic delegation at every stage. Q98 now requires spec plus standards review for every issue. Use the consolidated fresh review approach; specialty reviews may be deferred according to usage. This minimum is not optional merely because the profile is lean.
- Link authoritative specs, UX decisions, HLD, ADRs, and plans. Automated checks run locally; do not assume hosted check URLs exist. Do not duplicate these into separate manually maintained reports.
- Distinguish passed checks, review, user validation, and unverified behavior. Mocks do not establish live integration feasibility; browser success does not establish AI output quality.
- Preserve the existing baseline policy: pre-existing failures are findings, and block new work when they prevent meaningful verification of it. Existing failures are not silently accepted as new results.
- Unrelated bugs/improvements are captured as work items; failures of current acceptance require resolution or an explicit scope decision. Required broad restructuring follows Q91.
- Q18 sets execution authority and Q113 to Q115 set merge and closure. Q161 sets repeated-failure and review-fix limits. Release permissions remain deferred.

## Known current practice

After implementation and repository checks, the user executes browser scenarios guided by the agent. When a scenario fails, the user describes the failure and sends screenshots. The agent fixes the failure; the user retests scenarios affected by the fix, then continues the remaining scenarios. This records current practice under Q96. Q102 now establishes affected-scenario selection. Q103 requires one final issue comment after implementation, scenarios, and review pass; Q106 establishes session progress and a compact local handoff when needed.

## Accepted verification policies

- Q97: Present one scenario at a time, with setup, steps, and expected outcome linked to the issue's acceptance criteria. Include applicable failure and recovery paths. Wait for the user's explicit approval before proceeding to the next scenario. A failure, blocked result, or silence does not authorize advancement. Screenshots or recordings help explain failures but are not required for every passing case.
- Q98: Spec plus standards review is mandatory for every issue. Review depth remains proportional. Specialty reviews may be deferred depending on usage quotas; the mandatory review cannot silently disappear when allowance is low. Q107 requires a handoff and pause until allowance returns or the user selects another available reviewer/provider.
- Q138: A separate agent context with a written brief and none of the implementer's reasoning satisfies Q98's fresh review. A different provider is an expanded-profile option. Q141 sets the reviewer requirements, with Matt Pocock's `/code-review` as the leading candidate. Q153 records pre-existing failures as labelled capture issues that verification can cite.
- Q141's requirements and Q162-Q164's selected adaptations live in the [decisions table](flow.md#confirmed-decisions). Default to one fresh reviewer covering both axes with separate basis and impact fields. The upstream skill is not installed or accepted unchanged; exact pins and execution compatibility remain to verify.
- Q99: Diagnose flaky, unavailable, or failing checks. Fix the gap or establish equivalent evidence. Distinguish unrelated pre-existing failures. Never label unverified behavior as passed. Q105 requires explicit scope changes or accepted exceptions for unmet requirements, with accurate verification status retained.

- Q100: Sequence verification as local automated checks, user walkthrough, spec/standards review, then resolution of findings selected by the user. This replaces the proposed review-before-walkthrough order. Q104 requires affected checks, affected manual scenarios, and focused reviewer rechecks after fixes.
- Q157 separates fast hooks from the checks before the walkthrough; Q161's accepted review-fix limit and required report before a third round live in the [decisions table](flow.md#confirmed-decisions).
- Q101: Surface every review finding to the user. The user decides which findings are addressed, including apparently obvious defects or standards violations. Do not silently apply review fixes or discard findings. Agents may explain evidence, consequences, and recommendations. Scope or architecture changes still follow the agreed replanning procedure.
- Q102: After a fix, identify scenarios affected by changed behavior and shared dependencies, explain the rerun selection briefly, retest those scenarios, and continue remaining cases. Broaden verification when impact is uncertain. Preserve the one-scenario-at-a-time user approval rule.
- Q103: Add one completion comment to the issue only after implementation, test scenarios, and review pass. Do not maintain a running verification section or post per-scenario progress comments to GitHub. Automated checks run locally, so no hosted-check link is required. Q108 defines the accepted final-comment contents; Q105 governs unresolved findings and exceptions. Do not imply that terminal output has a durable URL.

- Q104: After selected review fixes, rerun affected local checks, guide affected manual scenarios, and obtain a focused reviewer recheck. Scale reruns to the impact; do not assume pre-fix acceptance covers changed behavior.
- Q105: Record the user's disposition and reason for findings. Optional improvements can become backlog items; incorrect findings can be dismissed with evidence. Unmet requirements or standards need an explicit scope change or accepted exception. Preserve the difference between passing verification and an accepted gap.
- Q106: Keep walkthrough progress in the active session. When needed, use a compact local handoff containing completed scenarios, the next scenario, pending findings, and code state. For a voluntary stop, Q126 requires asking whether the user wants it written; quota-exhaustion handling remains under Q107. Before resuming, check whether intervening changes invalidate earlier results. No GitHub progress-comment stream is required.
- Q107: If allowance runs out before mandatory review or recheck, save the handoff and pause until allowance returns or the user selects another available reviewer/provider. Do not silently omit review or replace independent review with the implementation agent's self-review.
- Q136 amends Q106: after each scenario verdict and finding decision, the agent updates a gitignored per-issue state file, so progress survives a lost session.

- Q108: The single completion comment includes outcome and code version verified, local check commands/results, manual scenario results, spec/standards review outcome, and accepted exceptions or deferred findings. Link existing details rather than duplicate specifications or paste full logs.
- Q109: For changes without browser-visible behavior, use the relevant API request, command, data, or configuration result. Keep setup, steps, expected outcome, and user approval per scenario. The agent may run commands and show evidence for user inspection where practical.

## AI evaluation experience and remaining decision

Q110: The user has not built an applied AI capability yet. No established evaluation practice or failure examples exist. Do not treat the earlier evaluation suggestion as accepted or impose a tool suite before an actual use case is known.

Q111 provisional baseline, accepted with an explicit research follow-up: for the first AI feature, have the agent help establish representative examples, observable quality criteria, unacceptable outcomes, and a bounded evaluation cost before implementation. Identify critical feasibility uncertainty in the existing pre-development checks. During verification, assess actual model outputs alongside ordinary application tests and disclose what the examples do not establish. Start small and grow the examples as real failures appear. Choose exact metrics, automation, and tools for the project rather than imposing a framework now.

## Handoff to remaining steps

Core verification policy is agreed. AI evaluation remains an open research question to revisit when the first AI capability is built; the baseline is provisional, not a finalized evaluation methodology. Q136/Q137 and [step 10](step-10-integrate.md) establish tested code-version identity, changed-version handling, commit timing, integration authority and issue closure. The responsive/accessibility milestone remains required before external release under Q64; its execution belongs in the release walkthrough. Keep user acceptance distinct from an agent's claim that code is complete.
