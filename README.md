# looped-in

A development workflow for a solo developer who owns the product, the design and the code. You
invoke one skill, `/looped-in`, in Cursor, Codex or T3 Code. It reports where a project stands,
explains how to use the workflow, and runs one bounded step at a time, stopping whenever a decision
is yours.

Status: pre-release. This working version has twenty operations:

- `/looped-in` reports the project's status. It runs no checks and writes nothing.
- `/looped-in qna <question>` explains how to use looped-in. It never runs what it recommends.
- `/looped-in init` sets a project up for the workflow: a short README, `AGENTS.md`, `.gitignore`
  and `.looped-in/project.md`, and optionally a private GitHub repository with the workflow's
  labels. It looks first, shows a draft of every write, and writes only what you approve. It
  chooses no stack or app scaffold. Initial publication requires its approved subset and secret scans.

- `/looped-in discover <idea>` compares directions and drafts a brief and route.
- `/looped-in spec [#<n>]` interviews remaining requirements and drafts observable criteria.
- `/looped-in capture <finding>` preserves a finding and returns to the current task.
- `/looped-in ux [#<n>]` drafts journeys, states and editable HTML wireframes.
- `/looped-in architecture [#<n>]` compares stacks and drafts HLD, ADRs and bootstrap work.
- `/looped-in breakdown [#<n>]` maps committed criteria to issues and native prerequisites.
- `/looped-in plan #<n>` checks readiness and drafts one maintained issue-plan comment.

- `/looped-in implement #<n>` builds one explicitly authorized issue through checks/checkpoint.
- `/looped-in checkpoint #<n>` saves eligible local work with retained authority.
- `/looped-in walkthrough #<n>` presents one scenario for an explicit user verdict.
- `/looped-in review #<n>` obtains one fresh spec/standards review; you select every fix.

- `/looped-in publish #<n>` scans and drafts exact publication, then applies only approved writes.
- `/looped-in merge <PR>` separately drafts integration and conditional completion.

Slice 6 has local tool and agent evidence. Both fresh-review findings were selected and fixed, with affected tool tests passing.
User acceptance and source commits remain pending.
Slice 4 has retained local behavior evidence.
Planning writes require an exact draft and approval. Every invoked step is required to show relevant method
citations and distinguishes packaged evidence from sources checked now. Local-only experiment
planning needs no GitHub. Experiment execution remains unavailable. GitHub write,
reconciliation and approval-author behavior remain unverified on this Mac; drafts and local-only
behavior are the established behavioral test scope. Slice 6 adds real-tool/local-transport cases
without claiming live GitHub or relay acceptance. See [slice 6 verification](docs/testing.md#slice-6-verification).
Codex CLI sessions exercised planning, bounded implementation, checkpoints, walkthrough and fresh
review. Three follow-up replies omitted required citations; the coverage record retains those
misses. See [the coverage record](docs/testing.md#slice-4-behavioral-verification) for results and limits.
Local design artifacts can be separately approved and committed;
bootstrap remains a drafted issue until explicitly authorized implementation.

Codex uses `$looped-in` in place of `/looped-in`.

Status and qna are read-only: looped-in's instructions forbid writes, and the tests check that none
happen. For a guarantee the agent can't break, run the host in a read-only mode, such as Codex's
`--sandbox read-only`.

## How it's installed

```text
~/.agents/skills/looped-in/
  SKILL.md              small loader, the same for every release
  agents/openai.yaml    tells Codex to load it only when invoked
  releases/
    v0.1.0/             one folder per release, old ones kept
    v0.2.0/
```

Each project records the release it uses in `.looped-in/project.md`, so an update never changes a
project's instructions mid-flight. If that release isn't installed, looped-in stops and says so.

Installation from a pinned release isn't set up yet. To try it now, build the test fixtures as
[docs/testing.md](docs/testing.md) describes.

## Repository

- `skills/looped-in/` is exactly what gets installed.
- `release/` is the next release's working copy.
- `scripts/` holds development tools that never ship.
- `docs/design/` is the design record. `docs/testing.md` lists the behavior cases.

[AGENTS.md](AGENTS.md) covers working on looped-in itself.

## Maintenance

- `/looped-in maintain <symptom>` diagnoses and proposes the smallest suitable repair.
- `/looped-in update` compares sources/dependencies; tested adoption needs separate approval.
- `/looped-in improve-instructions <friction>` proposes an exact edit in its owning layer.
- `/looped-in architecture-review [#issue] [area]` offers scoped improvement candidates through
  unchanged pinned external skills. Missing pins, glossary migration or host support block it.

Project-selected cadence reminders run only on invocations, including status. They start no review.
Stopping offers an optional handoff and preserves work. Production operations remain deferred.
Full release acceptance remains pending; dependency provenance is not host compatibility proof.
Slice 8's [plan](docs/design/slice-8-plan.md) covers dependency verification and staged acceptance.
External UI/UX packages are deferred beyond the initial version pending user selection;
the existing UX operation uses looped-in's own method.
