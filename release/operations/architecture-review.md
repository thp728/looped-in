# Architecture review

Scoped architectural friction and candidates, with before/after diagrams, evidence, ADR conflicts and one recommendation.

## Invocation

- `/looped-in architecture-review [#issue] [area]`
- `$looped-in architecture-review [#issue] [area]`

## Inputs

[#issue] [area]

## Reads

Tracked review issue, approved scope/resource budget, Git changes, glossary/ADRs and exact pinned dependency files. Read [dependencies](../dependencies.md#architecture-review-dependencies) before loading any upstream instruction. Read [maintenance policy](../policy/maintenance.md) before assessment and
[authority](../policy/authority.md) before any write.

## Writes

Only an exact approved temporary report or glossary/ADR draft, and separately approved tracker records. No refactoring.

## Stops at

Missing prerequisites, report approval, candidate selection or a consequential design/write/resource decision.

## Output

Scoped architectural friction and candidates, with before/after diagrams, evidence, ADR conflicts and one recommendation. Show relevant public Basis on every reply, including follow-ups, with packaged versus
checked-now evidence under [sources](../policy/sources.md).

## Procedure

1. Establish a tracked review issue. If absent, draft it with the original first line
   `Architecture review: r1` and reviewed area through [tracker](../policy/tracker.md), then stop
   for approval. Do not pretend an issue exists offline. This review is not implementation review.
2. Confirm exact dependency revisions and complete companion files, glossary ownership and host
   path-loading support. Existing CONTEXT.md requires separately approved glossary migration or
   this option stays blocked. If both glossary names exist, resolve authority first. Do not rename,
   duplicate or rewrite the installed local domain-modeling skill. New projects use GLOSSARY.md
   lazily, only through approved edits. Preserve existing ADR conventions.
3. Explain the [dependency execution constraints](../dependencies.md#execution-constraints),
   including the report's offline format. Obtain agreement before invocation. Explicitly read the
   verified entry and companions by their revision-bound paths; keep upstream flags and bytes.
   If the host cannot do that, stop instead of using a same-named unpinned skill.
4. Explore the named area or agreed recent-change focus. Start one fresh report-only explorer only
   within the approved review/resource scope. No automatic additional explorers, parallel interface
   designs or descendants. If fresh context is unavailable, pause rather than claim self-review is
   fresh. The user must separately choose further resource/scope changes.
5. Draft an exact temporary HTML report with candidate files, problems, solutions, benefits,
   before/after visuals, strength, ADR conflicts and recommendation. Escape untrusted text; use
   inline CSS/SVG without external resources or raw sensitive snippets. Wrap long paths and revisions
   within their containers. Check the exact draft at desktop and narrow mobile widths before approval;
   disclose unavailable rendering instead of claiming a visual pass. Write only after approval.
   Use an available approved host display; otherwise disclose display unavailable and retain the
   artifact. No server, CDN, OS-specific opener or companion application.
6. Stop for candidate choice. Discussion may draft glossary/ADR changes but never apply them
   inline. A consequential decision can warrant an ADR even if upstream's stricter bar would omit
   it. Each exact approved artifact follows the existing artifact route; refactoring is separate
   tracked plan/implementation. Never invoke optional parallel designs without a new decision.
7. Once scoped exploration and candidates are delivered, draft the completion record under
   [review reminders](../policy/maintenance.md#review-reminders). Report delivery does not mean
   refactor acceptance, finished grilling, issue closure or code correctness. A missing/unapproved
   completion record stays pending; tracker writes reconcile through the existing batch policy.

## Basis

[Pinned Matt Pocock architecture review](https://github.com/mattpocock/skills/tree/5863806dd4e15c63174bee4e7515a4256792ecfa/skills/engineering/improve-codebase-architecture) supports recent-change focus, fresh exploration and candidate choice. Checked 2026-11-14, revision `5863806dd4e15c63174bee4e7515a4256792ecfa`. Unchanged external files run under the explicit constraints in [dependencies](../dependencies.md#execution-constraints): approved writes/delegation, offline report and separate implementation. Provenance does not prove host compatibility.

[CSS Text overflow wrapping](https://www.w3.org/TR/2026/CRD-css-text-3-20260814/#overflow-wrap-property)
supports wrapping otherwise unbreakable text. Packaged check 2026-11-15 against the dated
2026-08-14 Candidate Recommendation Draft, not a final standard or host compatibility proof.
Local adaptation: verify the actual offline report at desktop and narrow mobile widths.

Every source cited above was last checked on 2026-11-30; see the
[release check](../policy/sources.md#release-check).
