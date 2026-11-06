# PR description template research

Checked: 2026-11-03. Status: Q116 recommendation accepted by the user.

## Recommendation

Use a short summary, an issue link, and a direct link to the single issue verification comment. Add UI evidence, migration, deployment, or risk notes only when they affect inspection or merging. Keep specifications, standing standards, and detailed verification results in their existing homes.

This adapts the concise descriptions and evidence prompts found in the six templates below. Linking an issue verification comment is a recommendation for this user's established workflow, not a convention demonstrated by this sample.

## Actual repository templates

The sample covers frameworks, an editor, a CLI, a build tool, and a Python developer tool. These are inspected repository files, not popularity rankings or an audit of how consistently individual PRs follow them. Links identify the exact files on named branches; their contents can change. HTML comments are author guidance and do not render as visible PR sections.

| Project and exact template | Actual fields and prompts | Contributor requirements versus useful solo-dev content |
|---|---|---|
| [Next.js](https://raw.githubusercontent.com/vercel/next.js/canary/.github/pull_request_template.md) | Entire file is commented guidance. Separate contributor and maintainer instructions; maintainer outline suggests What, Why, How and issue links. Contributor paths cover documentation, bug fixes, features, and signed commits. | Contributor rules include formatting, tests, accepted feature proposals, documentation, telemetry, helpful error links, verified signatures, and human-written external PR descriptions. Keep the brief explanation and issue links; retain applicable engineering requirements in repo standards and verification, without copying the contribution intake checklist. |
| [React](https://raw.githubusercontent.com/facebook/react/main/.github/PULL_REQUEST_TEMPLATE.md) | Two visible sections: Summary and How did you test this change? Prompts ask for motivation and evidence such as commands, output, or UI captures. A hidden preamble says three mandatory fields, but the inspected file exposes only two headings. | Fork/setup instructions, test variants, formatting, lint, type checks, and the contributor license agreement serve contribution intake. Keep purpose and evidence discoverable; replace repeated test details with the verification-comment link. |
| [VS Code](https://raw.githubusercontent.com/microsoft/vscode/main/.github/pull_request_template.md) | Entire file is a short HTML comment. Requests contribution-guide reading, issue association, an up-to-date branch, a change description, and how to test it. No visible headings or checkbox list. | Guide and branch reminders belong in workflow instructions. The description, issue, and verification pointer are enough for the default PR body. This is evidence that a large project need not have a long visible form. |
| [GitHub CLI](https://raw.githubusercontent.com/cli/cli/trunk/.github/PULL_REQUEST_TEMPLATE.md) | Visible sections cover description, testing, key points, reviewer notes, and authorship/follow-up. Testing guidance asks for observed manual behavior and rejects pasted automated results already available in CI. Two checkbox groups identify authorship and who will answer review comments. | Security routing and contributor accountability address maintainer needs. Keep observed evidence, meaningful tradeoffs, and review pointers. Its CI-based rationale does not justify discarding this workflow's local command results; retain those in the issue comment. The authorship questionnaire need not become solo-dev PR boilerplate. |
| [Vite](https://raw.githubusercontent.com/vitejs/vite/main/.github/PULL_REQUEST_TEMPLATE.md) | Entire file is commented guidance. Asks what the change solves, related issues, explored alternatives, and areas needing reviewer attention. Also requests duplicate-PR checks, documentation, regression tests or an explanation, and compliance with its AI policy. | Duplicate-submission checks and contribution/AI-policy reminders serve external contribution handling. Keep a concise explanation and optional review focus. Record test results once; include alternatives only when they explain a consequential decision. |
| [Ruff](https://raw.githubusercontent.com/astral-sh/ruff/main/.github/PULL_REQUEST_TEMPLATE.md) | Two visible sections: Summary and Test Plan. Hidden guidance requests a descriptive title, relevant issue references, AI-policy compliance, and a title prefix for ty changes. | Title conventions and policy reminders belong in standing repo instructions. Purpose plus a link to completed verification supplies the useful core. Describe actual results, not merely intended testing. |

## Reusable PR body

```markdown
## Summary
<1–3 sentences: the problem and resulting behavior. Add implementation context only when it helps review.>

Issue: <issue URL>

## Verification
[Verification results](<direct URL of the issue verification comment>)
```

Use a concrete title that describes the change. A useful summary tells the reviewer what the diff achieves without copying acceptance criteria. For example: "Preserve the selected workspace when retrying a failed upload so the user can retry without choosing it again."

Use `Closes #123` instead of the neutral issue line only when this PR completes that issue and closure on merge is intended. GitHub interprets closing keywords for PRs targeting the default branch; a plain URL is a reference without automatic closure. [GitHub issue-linking documentation](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/linking-a-pull-request-to-an-issue)

Add only the sections needed for this change:

- **UI:** link to the existing screenshot or recording in the verification comment when visual inspection matters. Avoid uploading a second copy.
- **Migration:** state the compatibility impact and required action; link the versioned migration instructions.
- **Deployment:** state unusual configuration, rollout ordering, feature-flag, or rollback requirements; link the runbook.
- **Risk or review focus:** flag a consequential tradeoff, unresolved limitation, or area the user should inspect. Link the recorded exception or decision for detail. Do not hide a merge-affecting exception behind an unqualified verification link.

Omit unused headings and routine "N/A" answers. These conditional sections are this research's recommendation, not a shared requirement of all six projects.

## Fit with the verified lifecycle

The task brief establishes this sequence: local automated checks; manual walkthrough one scenario at a time; fresh spec and standards review; user selection of fixes; affected reruns and recheck; then one issue verification comment. That comment contains outcome, code version, local commands and results, manual results, review outcome, and exceptions.

Keep each record responsible for different information:

- The issue holds task scope and acceptance criteria, or links to their canonical specification.
- Repo documents hold reusable standards, durable design decisions, and operational instructions.
- The single issue verification comment holds the completed evidence and its code version.
- The PR introduces the resulting change and points to the issue, evidence, and any material merge considerations.

The verification link must resolve to the actual comment, not the top of a long issue. Its recorded code version must correspond to the proposed diff. Because verification precedes commit approval, identify the verified working-tree state precisely rather than claiming that its base commit alone contains the changes. If later edits change behavior, perform the affected reruns/recheck and refresh the same evidence record before relying on it for merge.

Keep authorization separate from the template. Approval to commit, push, and create the PR does not authorize merging. After creation, the user inspects the actual PR and gives a separate merge confirmation. A checked box or successful verification result does not substitute for either approval.

## Tradeoffs and limits

Large OSS projects use templates partly to coordinate unfamiliar contributors, enforce project policies, and reduce maintainer triage. This sample also includes very small templates. Copying every contribution reminder would add duplication to a solo workflow that already performs and records the work.

React and Ruff put testing directly in the PR. GitHub CLI explicitly asks for manual observations while avoiding automated results duplicated from CI. Linking the existing issue comment reduces duplicate upkeep here, at the cost of one extra click and dependence on that record remaining accessible and current. Keep the PR summary understandable on its own and make consequential exceptions visible.

If approved later, the body can live in `.github/pull_request_template.md`. GitHub fills the PR body from the template and makes templates available from the default branch. No template was installed by this research. [GitHub template documentation](https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/creating-a-pull-request-template-for-your-repository)

FastAPI and dotnet/runtime were considered during discovery but excluded from the six-file sample after the initially requested template paths did not resolve. This does not establish that those projects lack templates. No claim is made about adoption frequency, template effectiveness, or a community-wide standard.

Q116 was subsequently accepted. The research created only this note; no repository PR template was installed.
