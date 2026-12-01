# Sources and freshness

Every reply includes a short Basis line with relevant public links and what each supports,
then an explicit `Local adaptation:` sentence naming the deliberate differences from those
sources. If none applies, say so. A citation plus dates does not replace this sentence. Apply this
format to drafts, reports, interview rounds, blocked actions, status and qna, including outside a
project. Select sources for the actual step, not a repeated bibliography. For a review reminder,
explain that the CLI documents retrieval while looped-in chooses completion-date cadence and
invocation-time reminders. Citations give provenance, not proof of effectiveness.

Keep this line on approval follow-ups and blocked-write reports too. A local policy link explains
the rule but does not replace its public Basis citation. For example, an inspect-before-write
report can cite Terraform from [shared Basis](#shared-basis), with its packaged date and unknown
revision, while making clear that looped-in applies the method to files and tracker records.

## Packaged and checked-now evidence

Each cited source has a URL, revision where available, and last verification date. Use the source
records in the operation's Basis section. A branch URL is not an immutable revision. Say
"revision not recorded" when no revision was captured, and "verification date unknown" when
none was recorded. Never infer a check date from publication, invocation or file-loading time.

Label reused research as packaged evidence and identify its recorded check date. Loading a citation
does not check it live. Label a source checked during this run separately, recording what was
checked, its revision when available and the actual date. Keep research evidence in the operation's
approved artifact; read-only operations record it only in their reply.

Verify volatile claims against current primary sources when they affect the decision: API behavior,
provider limits, model capabilities and prices. Reuse established discovery and specification
methods between package maintenance passes. Inspect installed CLI help before relying on flags.
If verification is unavailable, disclose the uncertainty and pause only the dependent action.
Never invent a successful check, revision, price or capability.

## Release check

On 2026-11-30, before this release, the package maintainer checked every public source cited in
its Basis sections, in [dependencies](../dependencies.md) and in
[dependency files](../dependency-files.md). Each still supports what it is cited for. Pinned tags,
file hashes and published asset digests matched their records. This is the last verification date
for every cited source; an earlier date beside a source records when it was first checked.
Documentation pages expose no revision, so none was recorded for them. Sources cited on a GitHub
branch were read at these commits:

| Repository and branch | Commit read |
|---|---|
| `mattpocock/skills` main | `adadb05629fd2a12717e1db6b4aa698116b6c3c9` |
| `github/spec-kit` main | `f2010547121b3351e4923fe467205079e4593a32` |
| `humanlayer/skills` main | `4d69d20f6e9b57b4fcf0d501ccfb1be961f0f329` |
| `github/gitignore` main | `5e329a286aeb62cf9f7ffa6cf8721c4c3caae5b4` |
| `gitleaks/gitleaks` master | `5f6ec56cfa6f8c67648d863582c7ae2f206d5c1c` |

This is packaged evidence. Report it as checked 2026-11-30 by the package maintainer, never as
checked during the current run.

## Controlled updates

Before releasing a new package, and when incompatibilities emerge, revisit relevant sources.
Compare changed methods, tools, permissions and artifacts; test affected behavior before adopting
changes. Show the changes and evidence, obtain agreement and adopt at a clean boundary. Preserve
pinned releases unchanged. A source update never silently changes an active project's workflow.

## Shared Basis

- [Terraform plan](https://developer.hashicorp.com/terraform/cli/commands/plan) supports inspecting
  current state and previewing changes. It does not make tracker writes transactional. First checked
  2026-11-08 and last checked 2026-11-30 by the package maintainer; revision not recorded.
- [gh issue view](https://cli.github.com/manual/gh_issue_view) supports reading recorded issue data.
  First checked 2026-11-08 and last checked 2026-11-30 by the package maintainer; revision not
  recorded.

These are packaged checks for future invocations, not checks performed by the invoking agent.
Operation-specific records supplement these sources.
