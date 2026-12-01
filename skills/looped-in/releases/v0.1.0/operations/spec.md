# Spec

Define observable scope in the issue, interview first where requirements remain open, then draft.
Spec approval authorizes scope only; this release implements nothing.

Contents: [invocation](#invocation) · [inputs](#inputs) · [reads](#reads) · [writes](#writes) ·
[stops at](#stops-at) · [output](#output) · [draft](#interview-and-draft) ·
[revisions](#revisions-and-approval) · [critique](#self-check-and-critique) · [Basis](#basis)

## Invocation

- `/looped-in spec`, `/looped-in spec #<n>`, `/looped-in spec #<n> <change>`
- `/looped-in spec <small change>` or `/looped-in spec #<n> approve`
- Codex: `$looped-in spec [#<n>] [change|approve]`

## Inputs

A discovery issue, selected from clear project evidence when omitted, or a described small change.
Ask when the target is ambiguous. Experiments use their record and have no spec stage.

## Reads

Project settings, applicable `AGENTS.md`, issue/discovery, related open specs, existing revisions,
criteria, approval versions and relevant primary documentation. Read
[tracker](../policy/tracker.md), [routes](../policy/routes.md), [evidence](../policy/evidence.md)
and [sources](../policy/sources.md) before drafting or judging approval.

## Writes

Only the approved GitHub part through tracker policy: the preserved issue body, feature sub-issues
for a multi-capability scope, epic/feature labels, bounded feasibility issues, optional captures,
and separately optional scope approval comments and `spec-approved`. Local writes are limited to
approved ignored batch bookkeeping. No implementation, scaffold, stack choice or dependency test.

## Stops at

1. One interview round if requirements are open, before drafting.
2. The combined draft and labelled self-check.
3. The readback report. No later stage starts.

## Output

Interview: only unsettled questions that change behavior, numbered, each with a recommended answer.
Draft: old/new body, hierarchy, stable criteria, risks, captures and optional approvals, with relevant
Basis citations and deviations. Report: readback, approvals counted or unconfirmed, omitted reviews,
changed absolute paths and next action. Artifact publication and scope approval are separate choices.

## Interview and draft

1. Reuse discovery and settled requirements. Ask all answerable open questions in one numbered
   round; "yes" accepts the recommendations. Layout and stack questions belong to UX or
   architecture. If nothing is open, proceed straight to the draft.
2. Use [issue.md](../templates/issue.md): body first line `Spec revision: r1`, second `Route:`;
   preserve the discovery section. Link the outcome to discovery instead of copying it. Describe
   behavior, observable `AC-n` criteria and relevant failure cases, exclusions, applicable
   constraints, risks/blockers, and open decisions with owner and what they block. Use Given/When/
   Then where useful. Numbers need reasons. A small change is a few bullets and two or three criteria.
3. A multi-capability v0 has an epic with outcome, included capabilities, release-wide criteria
   and later-version scope, and feature sub-issues with their own revisions and criteria. Each
   approval names its issue and criteria; one feature approval cannot approve the release scope.
4. Identify v0-critical dependencies across all specs. Risk rows name assumption, evidence with
   source/revision/check date, proposed resolution and status: verified, unverified or mitigation
   planned. Put these rows and their source records inside the authoritative issue-body draft,
   not only in the surrounding reply. Shared v0 evidence belongs in the epic; feature issues
   link that evidence rather than duplicate it. A generic auth call or mock does not prove required API behavior. Check current
   official capability, access, limits, pricing and terms where they affect the decision; disclose
   unchecked claims. Checking a price authorizes no spending.
5. Where proof is needed, draft an experiment-route feasibility issue with `spike`, question,
   evidence needed, effort/cost limit and stopping point. Link it from the risk using an explicit
   marked reference resolved from the batch. Run no experiment. For critical blockers, offer
   proof, a validated alternative, agreed scope removal/change or postponement.
   Postponement leaves the dependent scope blocked; it is not proof or readiness. Independent feature
   work while v0 remains blocked needs a scope/sequencing decision, not an inferred exception.
6. Incidental findings go through [capture](capture.md), as separate optional draft items, never
   new criteria. If one blocks this spec, ask for a scope or sequencing decision.

## Revisions and approval

Reassess the route when requested scope changes. Adding authentication, sensitive data or a new
external dependency can invalidate a small-change route even when the code change looks small.
Name the risk and propose the suitable route under [routes](../policy/routes.md); ask for agreement
at this handback before changing `Route:` or drafting against the new route. Clarifying questions
may accompany that decision, but must not hide it.

Read current text and approval evidence before revising. Material changes show old/new behavior,
reason and affected issues, increment to `r(N+1)` and require new approval. Editorial edits retain
`rN` but require a fresh approval naming the new body version. If a silent edit is found, show the
available edit history and ask whether editorial or material before choosing a revision.

Keep unchanged criterion IDs. Never reuse a retired ID. Strike through the old criterion, name its
retiring revision and reason, and give new behavior a new number above the highest used number.

Draft each approval as a separate optional item. Put its target issue outside the comment's
fenced block. Inside that block, the first line is `Approved: spec rN (AC-1..AC-n)`, followed by
`Body as of <time resolved after exact readback>` and its item key. Never combine multiple comments
in one block or put a target heading inside the comment. Draft a `spec-approved` label edit removing
other status labels. List retired criteria separately so the approved criterion set is unambiguous.
Use [tracker](../policy/tracker.md) for exact-body comparison, body-version binding and recovery.
Publishing without the approval item posts no approval comment or status label.

For `spec #<n> approve`, retrieve the exact approved published text/version from the session or
finished batch record. Compare with the current full body. A change needs a new draft and decision;
show what changed and stop. Missing exact approved evidence cannot be replaced by a label or time.

## Self-check and critique

Check contradictions, missing failure behavior, scope beyond discovery and unverifiable criteria.
Label this "self-check, not an independent review". Lean offers independent critique for a
multi-feature v0 or reliance on an external service; expanded recommends it for any substantial
spec. State when no independent review ran. Start none unless the user asks for critique.

On "critique", give one fresh context only the spec, discovery and those four questions, report
only. If the host cannot provide it, give the brief for a new session and disclose that limit.
Findings return to the user for decisions; critique changes nothing and grants no approval.

Next: recommend [UX](ux.md) or [architecture](architecture.md) for planned features as applicable,
or [plan](plan.md) for a small change after readiness. Name one target and stopping point;
"continue" starts that operation only. If the next choice is ambiguous, ask instead.

## Basis

Packaged research checked 2026-11-07; revisions not recorded:

- [Spec Kit clarify](https://raw.githubusercontent.com/github/spec-kit/main/templates/commands/clarify.md)
  supports gap-driven interviews. Deviation: all open questions in one round, no fixed five-question cap.
- [Spec Kit template](https://raw.githubusercontent.com/github/spec-kit/main/templates/spec-template.md)
  and [Matt Pocock to-spec](https://raw.githubusercontent.com/mattpocock/skills/main/skills/engineering/to-spec/SKILL.md)
  support scoped specifications. Deviations: concise behavior and `AC-n`, no long story list or
  implementation decisions; looped-in approval markers/labels instead of upstream labels.
- [INVEST](https://xp123.com/invest-in-good-stories-and-smart-tasks/) supports testable criteria.
- [Design docs](https://www.industrialempathy.com/posts/design-docs-at-google/) supports exclusions.
- [GraphQL Issues](https://docs.github.com/en/graphql/reference/issues) supports edit-time evidence;
  rechecked 2026-11-08, revision not recorded. Version timestamps cannot guarantee atomic approval.

Own choices: stable criterion retirement and exact approval records. Lean review is a deliberate
budget choice; self-check never claims independence. No upstream skill is pinned or invoked here.

Every source cited above was last checked on 2026-11-30; see the
[release check](../policy/sources.md#release-check).
