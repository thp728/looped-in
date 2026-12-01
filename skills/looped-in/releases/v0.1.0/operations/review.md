# Review

Obtain one fresh report-only spec/standards review and return all findings to the user.

## Invocation

- `/looped-in review #<issue>`
- Codex: `$looped-in review #<issue>`

## Inputs

One named issue with checkpoint-bound checks and completed user walkthrough or explicit
exceptions. Fixed pre-change base and authoritative source contents are required.

## Reads

Read [verification](../policy/verification.md), [execution](../policy/execution.md),
[evidence](../policy/evidence.md), [review brief](../templates/review-brief.md), requirements,
standards, source diff, exact versions and check/manual evidence.
Read [sources](../policy/sources.md) before citing method provenance.

## Writes

Ignored brief/state with recovery protection; reviewer writes nothing. User-selected fixes alone
authorize affected edits/checks/checkpoint/scenarios/focused fresh recheck. Draft completion summary
only; posting, push, PR, closure and merge require the separate integration gates.

## Stops at

Unavailable separate context exports brief and pauses. Findings stop for user disposition;
new findings return for selection. Ask before a third fix round. No self-review substitute.

## Output

Separate specification/standards coverage, every stable finding with basis separate from impact,
location/evidence/smallest fix, unchecked areas, user dispositions and reviewed SHA. After valid
resolutions, local verification evidence and an unposted completion-summary draft.

## Method

Use [fresh review](../policy/verification.md#fresh-review) and its written brief without
implementer reasoning. Present all findings, then apply
[selected-fix sequencing](../policy/verification.md#findings-and-selected-fixes). Bare deferral
cannot resolve a mandatory breach. Preserve observed failures under explicit exceptions. Finish
only with valid dispositions and actual recheck evidence; distinguish local verification from
integration. After valid resolutions recommend [publish](publish.md), with its scan/draft stop;
never start it automatically. Do not install or invoke an unpinned upstream review skill.

## Basis

Packaged research checked 2026-11-09; revisions not recorded. Follow
[sources](../policy/sources.md) for visible citations and freshness. These sources give provenance,
not runtime proof.

[Google review checklist](https://google.github.io/eng-practices/review/reviewer/looking-for.html)
and [Matt code-review](https://raw.githubusercontent.com/mattpocock/skills/main/skills/engineering/code-review/SKILL.md)
support requirements, standards and tests. Adaptations: one separate context rather than two,
basis separate from impact, every fix user-selected. This is looped-in's own contract, not an
upstream skill invocation or compatibility claim.

[Agent Skills evaluations](https://agentskills.io/skill-creation/evaluating-skills) supports retained
behavior evidence. Local state/recovery and operation layout are workflow choices, not a database
protocol or a claim of atomic updates.

Every source cited above was last checked on 2026-11-30; see the
[release check](../policy/sources.md#release-check).
