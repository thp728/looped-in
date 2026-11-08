# Slice 3 implementation agreement

Build slice 3a on `main` from `d3283a363ea78d9ffe6c60aa663d957d0056d6a0`, then verify and review it before proposing commits. Slice 3b follows as a separate build and review.

## Approved scope

Tejas approved the slice 3 plan on 2026-11-08, with the amendments below. The working plan is `~/.cache/looped-in/slice-3-plan.md`; this development record does not ship with the skill.

- 3a covers the shared GitHub write path, routes, capture, discovery, specification and status's planning view. 3b covers UX, architecture, breakdown and issue planning.
- Accept the plan's deviations and decisions, except the proposal to use personal GitHub credentials on this Mac. Test local-only behavior and GitHub drafts here. Real GitHub writes, reconciliation and approval-author behavior remain unverified until tested on an appropriate machine. Mock results cannot establish real tracker behavior.
- Preserve the pre-existing uncommitted additions in `flow.md` about token optimisation, deterministic scripts and a companion UI. Those ideas remain outside this build.
- Add `spike` alongside `baseline-failure` in the label set. Use `spike` for bounded investigation or feasibility work. A label alone grants no approval and changes no route.
- Use looped-in's own UX method in 3b until upstream skills are pinned. Defer the discovery research delegate to the usage-policy work in slice 5.
- Count a personal repository's owner and explicitly configured human approvers; organization repositories need the configured list. Retain the plan's approval-version and interrupted-batch safeguards.
- Use Codex Astra at high effort for the main thread and Codex 6.1 Sol at high effort for helpers. Tejas approved auto-accept-edits for helpers after T3 rejected auto as broader than the parent thread. Do not use Cursor allowance for this build or its evaluation. Report missing host coverage explicitly.
- Show the commit plan and wait for approval before committing. No publication, installation outside fixtures, dotfiles changes or vault writes.

## Basis citations and freshness

Tejas explicitly approved these rules on 2026-11-08:

- Every invoked step shows citations supporting its method or recommendation, briefly states what they support, and identifies deliberate deviations. Select relevant citations rather than reproducing the entire bibliography.
- Distinguish evidence checked for the packaged release from sources checked during the current run. Record each source's revision where available and its last verification date. Never invent a verification date or imply that loading a packaged citation checked it live.
- Verify volatile claims against current primary sources when they affect a decision, including model capabilities, pricing, provider limits and API behavior. Review established discovery and specification methods during package maintenance instead of researching them again on every invocation.
- Revisit relevant sources before release and when incompatibilities emerge. Test changed methods before adopting them in a new release. Retain pinned releases unchanged.
- If live verification is unavailable, disclose the uncertainty and pause only actions that depend on it. Citations establish provenance, not proof of effectiveness.

These rules extend the existing package-level Basis research and controlled-update decisions. Public source links are necessary for this approved behavior; shipped internal references still stay within their release folder.

## Verification changes

Replace the plan's personal-token setup and Cursor runs with Codex-only local and draft cases. Keep the plan's GitHub write assertions listed as unverified, not silently dropped or marked passed. Exercise visible citations, packaged versus live evidence, unavailable verification and the `spike` label in relevant cases. Native Windows remains unverified.
