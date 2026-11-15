# Execution and checkpoints

Preserve user work and bind local evidence to the inputs actually checked. Read
[authority](authority.md) before using these mechanics. Read [evidence](evidence.md) on every resume.

Contents: [start/resume](#start-and-resume) · [implementation](#implement-within-scope) ·
[checkpoint](#checkpoint) · [inputs](#input-correspondence) ·
[recovery](#interruption-and-state-replacement)

## Start and resume

Before mutation record the named issue, current authoritative scope/criteria/design/plan versions,
explicit execution instruction, accepted exceptions, branch and full pre-change base SHA in
[state](../templates/state.md). Freeze that SHA even on direct-main; symbolic main will advance.
Apply ordinary [readiness](evidence.md#readiness) for new work. Resume also validates
[active authority](evidence.md#active-execution-authority); missing evidence stops dependent work.

Inspect the full working tree, index and untracked paths before edits. Preserve staged, unstaged
and untracked user work. Unknown ownership or inseparable edits stop for a decision; never stash,
reset or guess. Resume an existing issue branch by evidence rather than creating another.

Default to `<issue>-<slug>` from up-to-date main, using the configured default branch if different.
Resolve actual base identity through configured transport before branch creation. Unavailable
fetch stops unless the user explicitly accepts a named local base, with freshness limits recorded.
Never claim that exception proves remote freshness. Stacking requires an explicit user request.

Direct-main candidates are in [settings](settings.md#execution-defaults). Confirm category, scope,
repository rules and deployment consequences with the user. Behavior fixes are not automatically
restore fixes. Exact local files/hunks, diff, message, identity and hooks need approval before
checkpoint; pushing requires the separate [publish](../operations/publish.md) approval. A branch remains the recommendation by default.

## Implement within scope

Run meaningful baseline checks. Reproduce a bug through its actual observable entry point and
establish a failing regression first where practical. Use focused rule tests, useful integration
boundaries and selected real-boundary checks; mocks cannot prove provider/database readiness.
Co-evolve checks for exploratory work; add no trivial tests or arbitrary coverage target.
Pre-existing failures are findings. Stop if they prevent meaningful verification; otherwise
report them and separately propose a [capture](../operations/capture.md) through its draft gate.
No mandatory remote capture write blocks otherwise meaningful local work.

For approved bootstrap/repair hook work, read [hooks](hooks.md) before configuration or install.
Preserve existing managers; prove partial-stage and recovery behavior before enabling auto-staging.

Implement coherent increments. Necessary local refactoring within agreed architecture is allowed.
Broad required restructuring pauses affected work: explain the blocker, investigate the smallest
alternatives and ask the user to choose prerequisite work, replan, narrow scope or stop. Draft
separable prerequisites and affected architecture records through existing gates. Resume only
with approved decisions and evidence of required outcomes, never issue closure alone.
Unrelated work is captured separately, not fixed. Apply [attempt limits](authority.md#repeated-failure).
No unapproved migration, destructive seed/reset or paid operation. Report unknown checks honestly.

## Checkpoint

1. Read execution authority and inspect HEAD/content first, especially after an interrupted commit
   reply. Identify exact eligible paths/hunks and inspect the entire index and working diff.
   Mixed user/agent edits in one file need an ownership decision. A path commit takes working-file
   content, not just selected index hunks. Stop if the chosen method cannot isolate eligible work.
2. Preserve unrelated index entries and working bytes. Stage only exact eligible paths/hunks,
   never an add-all. Inspect the resulting staged and working content before committing. Use
   path-limited commits only when whole working files are eligible. Do not make empty commits,
   amend history, rebase, merge or delete branches as checkpoint housekeeping.
3. Read [hook preservation/recovery](hooks.md#commit-and-recover) and run existing hooks normally. Failure stops; never bypass or silently undo hook changes.
   Read back actual commit, full committed diff and remaining index/working/untracked state.
   Check unrelated work is preserved; report any hook changes. A failed check may be retained in
   a WIP checkpoint but remains failed and blocks verification without an explicit exception.
4. Establish [input correspondence](#input-correspondence) before binding checks to the actual SHA.
   Hook modifications require renewed correspondence and affected checks. Record results, limits
   and next action in ignored state. A local checkpoint authorizes no publication.

## Input correspondence

Inspect working tree, index and committed content separately. Identify every relevant input to
checks: issue code, shared dependencies, tests, build/configuration files and relevant untracked
inputs. Include environment limitations without secrets. Passing with an excluded dirty dependency
or untracked configuration is not evidence for the committed tree. Rerunning in the same dirty
checkout does not repair this mismatch. A clean issue diff alone is insufficient.

Bind results to the checkpoint only when all relevant tested inputs correspond to that committed
version. If correspondence cannot be established safely, preserve excluded changes and stop
verification. Propose isolated verification or a user ownership decision. Never silently stash,
delete or include excluded work. No general input-hashing framework is required. A SHA identifies
committed bytes, not runtime effectiveness. Later input changes make affected evidence stale.

## Interruption and state replacement

Parking checkpoints only eligible work and saves ignored state; a parked-label draft is separate
and may remain pending offline. Never switch to urgent work automatically. Offer a narrative
handoff on voluntary stopping; mandatory progress persists independently of that offer.
Stopping alone authorizes no checkpoint, parked label, task switch, push, deletion or archive.
No answer or refusal writes no narrative. A requested handoff names current code state, completed
work, next action, decisions/blockers and authoritative links, without secrets. Draft its exact
ignored path/content first; verify ignored/untracked status and preserve existing bytes as below.
Without an issue use an explicitly named ignored path, never a fabricated issue number. Mandatory
quota-stop handoff when fresh review cannot finish remains distinct from a voluntary-stop offer.
Resume by rereading Git, issue revisions/approvals and progress. Stale narrative grants no execution.

Before any state write verify `.looped-in/state/` is ignored and all state paths are untracked,
including `.recovery/`. If not, stop and show an exact repair draft; never alter the index yourself.
Read the complete target, preserve unknown sections and intervening edits, and validate internal
consistency. Legacy minimal records are readable but missing approvals/verdicts stay unknown;
status never migrates them. Malformed, truncated, conflicted or interrupted records block advancement.

Before replacing an existing record, preserve its previous bytes in a unique ignored file under
`.looped-in/state/.recovery/`, and verify byte-for-byte equality. Never overwrite an existing copy
or clean copies silently. If preservation is unavailable, stop before overwrite or advancement.
Reread the target immediately before replacement; observed concurrent edits stop the write.
Use atomic replacement where supported; otherwise the verified recovery copy is the minimum
fallback. Write and read back the complete new record before advancing. This reduces loss risk;
it does not promise atomic compare-and-swap. On an uncertain write inspect target and copies first.

For damaged state preserve original bytes before proposing repair. Inspect actual code, approvals,
check outputs and recovery copies. Ask where intent is missing, show an exact repair and obtain
approval before replacement. A recovery copy supplies evidence, never rollback authority. Missing
verdicts stay unknown; never invent a pass or treat damage as an empty workflow.
