# Update

Current/candidate revisions, compatibility and test evidence, unknowns, migration needs and rollback limits.

## Invocation

- `/looped-in update [candidate release or dependency]`
- `$looped-in update [candidate release or dependency]`

## Inputs

[candidate release or dependency]

## Reads

Selected release, dependency manifest, verified installed inventory, overrides, active work and uncertain batches, plus relevant current primary sources. Read [maintenance policy](../policy/maintenance.md) before assessment and
[authority](../policy/authority.md) before any write.

## Writes

Discovery writes nothing. After an exact approved adoption or restoration draft, only the selected release and named overrides; no installs or project migrations.

## Stops at

The comparison/draft, unavailable required evidence, or approved selection readback.

## Output

Current/candidate revisions, compatibility and test evidence, unknowns, migration needs and rollback limits. Show relevant public Basis on every reply, including follow-ups, with packaged versus
checked-now evidence under [sources](../policy/sources.md).

## Procedure

1. Compare sources, revisions, required companions/tools, permissions, artifacts and behavior.
   Apply [canonical freshness](../policy/sources.md#controlled-updates). Detection is not adoption.
   A failed volatile check pauses only the decision relying on it; finish independent assessment.
2. Before drafting adoption, require affected-behavior tests bound to the candidate release,
   dependencies and relevant host/configuration. Name cases, results and evidence locations.
   Loading or structural checks alone are insufficient. Missing/stale evidence blocks selection
   changes; propose separately approved validation rather than inventing successful tests.
   Returning to a release this project selected before is restoration: step 6 replaces this step and step 3.
3. Require a clean boundary with no active execution, uncertain batch, mixed settings edits or
   unaccounted user work in affected targets. Retain the old release and compatible dependencies.
   Missing new or old dependencies block adoption; propose installation as separate scope.
4. Draft exact old/new release and override lines, files, prerequisites, validation and rollback
   limits. Re-read targets before applying the approved subset. Read back and resolve through the
   unchanged loader. An override conflict stops affected adoption instead of dropping the override.
5. On failure, preserve observed state and draft restoration of selection only. Release rollback
   does not undo code/data changes. Reconcile uncertain writes by reading actual bytes before any
   retry. Stop; no installation, migration, publication or second operation begins.
6. Restoration is not adoption. It needs no new behavior evidence, and uncommitted settings edits
   do not block it; active execution or an unreconciled uncertain write still does. Confirm the
   release folder is retained and loads through the unchanged loader. Missing declared
   dependencies block it; name any you could not confirm as a prerequisite in the draft, checked
   before applying. Draft the release line only, old and new. Keep every override and uncommitted
   user edit as found, and name them. An earlier approval of the forward change does not cover
   the restoration; it needs its own exact approval. It never undoes code or data changes.

## Basis

[Terraform dependency locks](https://developer.hashicorp.com/terraform/language/files/dependency-lock) support recorded selections and deliberate upgrades; [Terraform plan](https://developer.hashicorp.com/terraform/cli/commands/plan) supports preview before applying. Adaptation: instruction releases, retained dependencies and exact approved settings edits, without a Terraform integration or atomic-write guarantee. Sources checked 2026-11-14 during package planning; immutable revision not recorded. These are packaged checks, not live checks by the invoking agent.

Every source cited above was last checked on 2026-11-30; see the
[release check](../policy/sources.md#release-check).
