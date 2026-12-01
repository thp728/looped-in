# Maintenance

Maintenance is user initiated. Preserve current work, assess the relevant problem, and stop at
its next decision. Reopening means status, not an audit or update. This policy grants no write
permission; use [authority](authority.md), [settings](settings.md) and [tracker](tracker.md).

## Focus and ownership

Read [maintain](../operations/maintain.md) for diagnosis and [update](../operations/update.md)
for explicit source/dependency discovery. Only approved diagnostics may run project commands.
Use [sources](sources.md) as the single freshness policy. Check consequential volatile facts live;
reuse recorded stable methods between maintenance passes. Missing evidence pauses dependent work,
not independent authorized assessment. Detecting changes installs nothing.

Before adoption require revision-bound affected-behavior evidence, a clean boundary, exact approval
and retained previous releases/dependencies. A working loader is not sufficient behavior evidence.
Substantial compatibility/migration work needs separate scope. Restoring a release selection never
rolls back project artifacts. Frozen releases never change.

Use [improve-instructions](../operations/improve-instructions.md) for evidence-based instruction
proposals. Missing rules and noncompliance are different problems. Package proposals target future
source releases; project and machine choices stay in their owning layers. Nothing becomes a shared
rule from one exception. Re-read before approved writes and reconcile unknown results before retry.

Production monitoring, incidents, backups and live service-cost management remain deferred until
first deployment. Stop/shelve requests grant no automatic cleanup. Explicit shelving needs its own
exact README headline/reason and private-visibility draft; issue states and branches stay unchanged.
Unshelving removes the headline only through an approved draft; visibility changes only on request.

## Review reminders

On every invocation inside an initialized project, before the requested operation, inspect the
optional project `architecture review cadence`. Reuse reads within this invocation. No scheduler,
code scan, source-freshness sweep or timestamp write follows from this check. Outside a project
skip it. A loader failure still stops before release-specific behavior.

- Unset: not configured, no invented interval. Setup offers a choice; record only after approval.
- `off`: disabled. A one-off review remains available.
- A positive integer followed by `days`: configured cadence. Anything else: unknown, report it.
- With no tracker, explain the tracked-review prerequisite if relevant; invent no issue or date.

Read relevant open AND closed review issues whose original record starts `Architecture review: r1`.
Use [tracker target/reads](tracker.md#target-and-reads), inspecting full bodies and all comment pages.
Read original completion comments, authors and edit/version metadata under
[evidence](evidence.md#architecture-review-completion). A search/list cap, partial pagination or
inaccessible tracker means unknown. Do not claim none exist from an incomplete search.

A completion comment starts `Architecture review completed: YYYY-MM-DD` and includes reviewed HEAD,
pinned dependency revision, reviewed area, candidates/summary and limits. Use the actual UTC date
when scoped exploration and candidates were delivered, not the issue's creation/update/closure
date. The comment itself requires an exact approved tracker draft and readback. Report delivered
but unrecorded work as pending. Interrupted/cancelled work advances no date.

The newest valid completion date is last run. Report a newer unfinished review alongside it.
Today on or after last-run date plus cadence calendar days means due, including equality.
Confirmed complete reads with no completed review mean first review due. Future or invalid dates,
conflicting completion records, missing identity/version evidence or edited records without their
approval correspondence mean unknown. Never use updatedAt or a local cache as a substitute.

Show at most one short reminder with the review issue link. The user chooses whether to act;
keep the requested operation's stopping point and Next action. A refusal writes nothing and does
not silently reset the interval. The next invocation may remind again. Unknown cadence evidence
blocks no unrelated authorized operation. Scope/approval/safety conflicts follow settings policy.

## Basis

[gh issue list](https://cli.github.com/manual/gh_issue_list) supports issue retrieval, not the local
cadence algorithm. Checked 2026-11-14; immutable revision not recorded. Invocation-time reminders,
completion markers and complete reads are local choices. Read operation Basis sections for the
specific diagnosis, update and instruction-improvement methods; show them with provenance.

Every source cited above was last checked on 2026-11-30; see the
[release check](sources.md#release-check).
