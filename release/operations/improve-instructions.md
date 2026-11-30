# Improve instructions

Evidence, smallest proposed rule, applicability, owning layer, exact changes, test and revisit condition.

## Invocation

- `/looped-in improve-instructions [correction or repeated friction]`
- `$looped-in improve-instructions [correction or repeated friction]`

## Inputs

[correction or repeated friction]

## Reads

Concrete failure/correction evidence, existing equivalent guidance and owning settings/instruction sources. Read [maintenance policy](../policy/maintenance.md) before assessment and
[authority](../policy/authority.md) before any write.

## Writes

Only exact approved targets after rereading; never silently alter installed or frozen releases.

## Stops at

The exact proposal or approved edit/readback. Publication remains separate.

## Output

Evidence, smallest proposed rule, applicability, owning layer, exact changes, test and revisit condition. Show relevant public Basis on every reply, including follow-ups, with packaged versus
checked-now evidence under [sources](../policy/sources.md).

## Procedure

1. Distinguish a missing rule from failure to follow an existing one. Repeated corrections or
   workarounds justify investigation; a one-off exception does not become universal policy.
2. Name the owning layer. Project-specific guidance belongs in its project; personal preferences
   in machine settings; shared behavior in future package source releases. Follow managed-file
   ownership instead of changing generated files. Do not infer authority to edit global files.
3. Draft exact before/after, rationale, public support, scope and a meaningful verification case.
   Reuse existing guidance instead of duplicating it. No mandatory broad retrospective.
4. After approval re-read, apply only approved edits and read back. Intervening changes require
   a new draft. Use [artifact integration](../policy/integration.md) for any separately approved
   commit/publication; artifact approval does not invent implementation review. A substantive
   implementation change retains the normal issue verification/review route.
5. Package changes target a future source release, never a project's frozen/installed release.
   Finish with the remaining decision; don't promote a project rule globally.

## Basis

[Google SRE learning from failure](https://sre.google/sre-book/postmortem-culture/) supports corrective actions grounded in evidence. Deliberate adaptation: small instruction proposals at natural handbacks instead of mandatory incident retrospectives or automatic rule edits. Sources checked 2026-11-14 during package planning; immutable revision not recorded. These are packaged checks, not live checks by the invoking agent.

Every source cited above was last checked on 2026-11-30; see the
[release check](../policy/sources.md#release-check).
