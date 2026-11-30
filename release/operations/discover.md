# Discover

Turn an idea or existing friction into a brief and a recommended route. Build nothing.

Contents: [invocation](#invocation) · [inputs](#inputs) · [reads](#reads) · [writes](#writes) ·
[stops at](#stops-at) · [output](#output) · [method](#method) · [basis](#basis)

## Invocation

- `/looped-in discover <idea>` or `/looped-in discover #<n>`
- Codex: `$looped-in discover <idea>`
- Plain language: "I have an idea for ..."

## Inputs

Idea or change, references the user has, optionally an issue. Reuse project purpose.

## Reads

Project settings, applicable `AGENTS.md`, existing specs, named references and public sources for
material unknowns. Before drafting tracked work read [tracker](../policy/tracker.md) and check
open and closed issues. Read [routes](../policy/routes.md) before recommending a route and
[sources](../policy/sources.md) before presenting evidence.

## Writes

Only after approval: one new or matching issue with `Route:` then `## Discovery`; for a tracked
experiment, `## Experiment` and a separately optional `Approved: experiment rN` comment. Captures
are separate optional items. Shelving an existing idea may close its issue as not planned, only
when drafted and approved. Local-only experiments edit only `## Experiment` in project settings,
with a local commit only when included in the approved draft and allowed by
[authority](../policy/authority.md#local-commits). Nothing runs or scaffolds an app.

## Stops at

1. Framing, directions and the draft brief together, with marked choices for the user.
2. Report after the approved writes. No next stage starts.

## Output

Purpose, evidence and assumptions, alternatives, two or three directions with benefit, tradeoff and
smallest useful test, a recommendation to build, investigate, narrow or shelve, and the route.
Show relevant Basis citations and deviations. Show the exact combined draft under
[approved writes](../policy/authority.md#approved-writes). After applying, report readback,
changed absolute paths, missing evidence and one next action.

## Method

1. Reuse settled purpose: learning, personal use, experiment, UX improvement or product. Start an
   existing project's discovery from current friction. A clear small change needs only a few lines
   and a recommendation to go to spec, not a market assessment.
2. Name only unknowns that could change direction or next action. Research those in this session,
   using primary sources, within the user's limits. Start no research delegate. Separate checked
   claims, user reports and hypotheses; disclose inaccessible sources. Verify volatile facts as
   [sources](../policy/sources.md) requires.
3. Compare relevant alternatives, including the current workaround. Say what each does well, with
   evidence; invent no weaknesses or differentiator. Offer two or three directions, each with its
   benefit, evidence, tradeoff and smallest test. A learning goal needs no market novelty.
4. Recommend one direction and route, marking the direction as a choice in the draft so the user
   can choose another. Stop once the next action is clear. Use [issue.md](../templates/issue.md)
   for the brief: purpose/user, problem or question, outcome/constraints, sourced alternatives,
   chosen direction with evidence apart from assumptions, uncertainty, decision and next action.
5. For an experiment, draft the record: question, success evidence, effort/cost/time limits,
   workflow exceptions, how to run, stopping point and next action. For local-only work append
   `## Experiment` to project settings, reuse `purpose` as the question, and include a `captured`
   list. The approved exact draft is its scope approval. For tracked work put the question in the
   issue section with `Experiment revision: r1`; draft its approval as a separate optional item
   with the body version resolved under [evidence](../policy/evidence.md#stale-approvals).
   For tracked bounded investigations, include the `spike` label and this separate optional
   approval comment in the draft, even when GitHub access blocks publication:

   ```text
   Approved: experiment r1
   Body as of <time resolved after exact body readback>
   <!-- looped-in: <batch-id>/<approval-item-number> -->
   ```

   Missing tracker access leaves these items blocked, not omitted. Show label creation only as
   conditional on its absence until the labels can be read. Publishing the issue without the
   optional approval records no scope approval.
6. Apply approved tracked items through [tracker](../policy/tracker.md). Local-only work uses no
   GitHub, no state folder and no git initialization. Reread project settings, preserve unrelated
   sections, apply only approved lines and read back. Keep the experiment question in one place.

Next: spec, stopping at its interview or draft; "continue" starts it. For experiments, next is
running the bounded experiment, which this release cannot do. Stack choice belongs to architecture
and scaffolding belongs to a later bootstrap issue; draft neither here.

## Basis

Packaged research checked 2026-11-07; source revisions not recorded:

- [SVPG four risks](https://www.svpg.com/four-big-risks/) supports purpose and risk framing.
- [Shape Up shaping](https://basecamp.com/shapeup/1.1-chapter-02) supports bounded outcomes.
  Deviation: the brief lives in the issue, not a separate pitch.
- [Matt Pocock grilling](https://raw.githubusercontent.com/mattpocock/skills/main/skills/productivity/grilling/SKILL.md)
  supports recommended answers to open questions. Deviation: show directions and draft together.
- [Matt Pocock research](https://raw.githubusercontent.com/mattpocock/skills/main/skills/engineering/research/SKILL.md)
  supports primary sources. Deviations: research in-session and keep sources in the brief.
- [Spike solution](http://www.extremeprogramming.org/rules/spike.html) supports bounded feasibility
  investigation. Drafting a spike neither runs it nor approves feature implementation.

These method references are not installed or executable dependencies.

Every source cited above was last checked on 2026-11-30; see the
[release check](../policy/sources.md#release-check).
