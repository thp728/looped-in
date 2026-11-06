# Packaging and specification storage

Reviewed: 2026-11-03
Status: supporting research. Proposed choices require user decisions in [flow.md](flow.md).

## What Impeccable packages

Impeccable offers an installer, project or global installation, updates, and a shared skill installation path. Installation and project initialization are separate actions. The installer supplies integrations appropriate to the selected coding tool. See the [official installation section](https://impeccable.style/#install) and [documentation](https://impeccable.style/docs/).

The inspected entry skill defines a single namespace with focused commands. Its command table routes to individual reference documents. Calling the entry point without arguments presents a menu rather than running a command automatically. Shared setup loads project context. Supporting scripts supply context loading and integrations; hooks and a doctor command handle checks and setup drift. See the [entry skill source](https://github.com/pbakaus/impeccable/blob/main/.agents/skills/impeccable/SKILL.md).

Its repository also contains provider-specific directories, plugin packaging, a CLI, tests, and build scripts. The source skill directory separates the skill entry source, reference documents, scripts, and agent instructions. This is a maintained package with supporting software, rather than merely a long prompt. See the [repository](https://github.com/pbakaus/impeccable), [skill sources](https://github.com/pbakaus/impeccable/tree/main/skill), and [package manifest](https://github.com/pbakaus/impeccable/blob/main/package.json).

## Proposed adaptation

These are design recommendations, not claims about Impeccable's development lifecycle.

- Offer one installable workflow package and one user-facing namespace. A short entry document selects only the instructions needed for the requested step.
- Provide focused actions such as initialize, status, specify, design, plan, implement, review, release, and resume. Final names and boundaries remain undecided.
- Reuse shared project context and agreed decision rules across actions.
- Keep installation on a personal device separate from adopting the workflow in a particular project.
- Use T3 integrations when available, with explicit alternatives for other environments. Do not silently weaken checks or approvals when an integration is unavailable.
- Keep upstream skill ownership visible. Decide whether tested revisions are installed as dependencies, bundled with attribution, or adapted before implementing distribution.
- Build a small install and update experience first. A public website, marketplace listing, custom CLI, and universal provider support are separate scope choices.

A consistent package interface and a thin coordinator can coexist. The first describes what the user installs and invokes; the second describes how much custom implementation we maintain.

## Specifications in parent issues

GitHub documents issues as a place to plan, discuss, and track work, with hierarchical sub-issues, dependencies, and links to PRs. This supports the user's preference for parent specifications and child tasks. See [GitHub's issue documentation](https://docs.github.com/en/issues/tracking-your-work-with-issues/learning-about-issues/about-issues).

There is no inherent requirement to store feature specs in repository Markdown. The practical tradeoffs are access to GitHub, durable retrieval after a session ends, and connecting the scope approved at implementation time to the delivered code. An issue can change independently of a branch or commit. These are design considerations, not reasons to duplicate every spec.

Proposed policy:

1. Keep the authoritative feature spec and its scope decisions on the parent issue. Small tasks can use a single issue.
2. Link child issues and PRs to that spec rather than copying its full text.
3. Record a numbered approved scope and acceptance criteria in an approval comment. Include a content fingerprint if automated detection of edits is needed. Comments are editable, so this is a procedural record, not an immutable audit system.
4. Material scope edits require a new approval and impact check on existing tasks. Cosmetic edits do not automatically invalidate work.
5. Keep only project-wide code-facing guidance and executable configuration in the repo. Decide separately where long-lived architecture and product context belong.
6. If GitHub is unavailable, report the missing dependency. Do not invent current scope or silently promote cached notes to authoritative status.

The current vault is a design workspace. The eventual workflow must run on the personal device without access to this vault or its accounts.

## Assurance for routine implementation choices

Proposed mechanism, pending user agreement:

- During project adoption, derive a short standards baseline from project conventions and the selected stack's primary documentation. Identify outdated or conflicting conventions rather than copying them blindly.
- Turn enforceable standards into formatter, lint, type, build, or other relevant automated checks.
- Use behavior tests and demonstrations for acceptance criteria. Formatting success cannot establish behavioral correctness.
- Have a fresh review assess design, conventions, unintended behavior, and justified exceptions against the agreed baseline.
- Report which checks ran, their results, review findings, unresolved exceptions, and meaningful implementation choices.

This provides inspectable evidence. Neither a skill instruction nor a passing review guarantees correctness. The exact check set must follow the project's stack and risks.
