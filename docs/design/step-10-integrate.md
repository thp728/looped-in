# Step 10: integrate

Status: Q112 current practice recorded; Q113-Q115 agreed with separate publication and merge approval. Q117-Q119 are agreed. Q116 adopts the concise researched PR format. Q121-Q122 accept cleanup and remote-state reconciliation with a user-check fallback.

Current authority: [flow.md](flow.md), through Q181, supersedes historical interview wording below. The scenario pass, tool mapping and design review are complete. Remaining schema, dependency and runtime work is listed in the [implementation handoff](implementation-handoff.md); explicitly deferred procedures remain unapproved.

Related: [working flow](flow.md), [verification](step-09-verify-review.md).

## Accepted inputs

- Use a branch and PR for substantive features, behavior changes, migrations, and significant refactoring. Permit project-configured direct-main handling for small low-risk changes, respecting repository rules and deployment consequences.
- Current work is sequential, normally in one checkout. Worktrees remain optional.
- Preserve existing uncommitted work. No blanket authority to commit unrelated changes, push, merge, or release follows from verification.
- Local automated checks, user walkthrough, mandatory spec/standards review, and resolution of user-selected findings precede the agreed verification completion comment. Post-review fixes receive affected checks, manual scenarios, and focused reviewer rechecks.
- Completion evidence must identify the code version verified. Q137: verify a checkpoint commit and cite its commit ID; a later change means a new ID and Q104 or Q118 reverification.
- Avoid duplicating specifications and verification evidence across the issue and PR; link the authoritative records.

## Current practice and delegation preference

Q112: After testing and review pass, the user currently asks the agent to push changes directly to main. The user is open to agent-operated pushing and merging with approval for sensitive actions. This does not replace the accepted branch/PR default for substantive work. Q113 now establishes separate publication and merge approval; Q115 establishes issue closure. Current deployment triggers remain unknown.

An agent can perform the Git delivery operations. GitHub documents CLI support for its branch/PR/merge workflow and enforcement of configured branch protections. [GitHub flow](https://docs.github.com/en/get-started/using-github/github-flow), checked 2026-11-03. The approval policy below is a user-selected workflow policy, not a GitHub requirement.

## Accepted integration policies

- Q113: Use two approvals. The first authorizes committing the verified changes, pushing the branch, and creating the PR. The user then checks the actual PR. Merge only after the user's separate confirmation. Publication approval does not imply merge approval. This replaces the proposed single approval for the whole sequence. Q118-Q119 establish changed-version handling and direct-main approval.
- Q114: The agent may make focused local checkpoint commits during approved implementation without separate prompts, excluding unrelated work. Before publication, confirm the final commit contains the verified changes. Local commits do not authorize a push.
- Q115: Close an implementation issue only after confirming that its accepted changes reached the intended main branch through successful push or merge. Link the existing verification comment. Deployment stays separate unless it is explicitly part of that issue's scope.

- Q117: Default to squash merging for a PR representing one coherent issue, subject to project overrides where retaining separate commits matters. Checkpoint and fix commits become one commit on main.
- Q118: When the PR code or target branch changes after verification, reassess the combined result, rerun affected verification, and show what changed before merge confirmation. Bring ambiguous conflicts or changes to intended behavior to the user. Approval applies to the reviewed version, not subsequent changes.
- Q119: For the configured small-change direct-main exception, show exact changes, verification results, and deployment consequences, then obtain explicit approval to commit/push to main. Separate PR inspection and merge confirmation apply only to the PR route.

## Accepted PR format

Q116 is accepted. [PR description template research](pr-description-template-research.md) inspected six primary-source templates from Next.js, React, VS Code, GitHub CLI, Vite, and Ruff. This is a representative sample, not a popularity ranking.

Accepted format: a short problem/result summary, an issue link, and a direct link to the single issue verification comment. Include UI evidence, migration/deployment effects, and meaningful risks or review focus only when relevant. Surface material exceptions in the PR rather than hiding them behind an unqualified verification link. Omit unused headings and repeated contributor checklists. Detailed local check results stay in the issue comment; no hosted CI link is assumed. No executable template has been installed; this remains workflow design documentation.

Squash merging combines a PR's commits into one base-branch commit; separate intermediate commits do not remain on main. [GitHub merge methods](https://docs.github.com/en/pull-requests/reference/pull-request-merges), checked 2026-11-03.

## Accepted cleanup and recovery

- Q121: After confirming a successful merge, return to main and update it without overwriting local changes. Remove only the completed issue branch after checking that it contains no additional unmerged work. Check actual content when squash merging makes ancestry insufficient. Preserve unrelated branches and work. Report completion without starting another issue.
- Q122: When push/merge results are unclear, check remote branch/PR state before retrying and confirm whether the intended changes already landed. If the agent cannot reach the remote, ask the user to check, specifying the branch/PR and expected change. Until the result is established, report uncertainty and preserve a handoff; do not blindly retry, force-push main, or bypass repository rules.

Q176 extends reconciliation to all tracker writes, including partial batches and intervening edits. See the [authoritative decision](flow.md#confirmed-decisions).

## Remaining cross-step details

Core integration policies are agreed. Q136 sets the issue branch name (`<issue>-<slug>`) and Q137 sets verification identity. Q158 sets up-to-date main as the new-issue branch base unless stacking is explicitly requested. Invocation boundaries are accepted under Q18. The user explicitly deferred [release research and grilling](step-11-release.md) until a real release is needed.
