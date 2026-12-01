# looped-in

A development workflow for a solo developer who owns the product, the design and the code. You
invoke one skill, `/looped-in` (`$looped-in` in Codex). It reports where a project stands, explains
how to use the workflow, and runs one bounded step at a time, stopping whenever a decision is
yours.

Current release: [v0.1.0](https://github.com/thp728/looped-in/releases/tag/v0.1.0). Tested with
Codex on macOS. Native Windows is untested and Cursor is unverified; the release notes list the
limits.

## Install

```text
npx skills add thp728/looped-in
```

This installs:

```text
~/.agents/skills/looped-in/
  SKILL.md              small loader, the same for every release
  agents/openai.yaml    tells Codex to load it only when invoked
  releases/
    v0.1.0/             one folder per release, old ones kept
```

Then run `/looped-in init` in a project. Each project records the release it uses in
`.looped-in/project.md`, so an update never changes a project's instructions mid-flight. If that
release isn't installed, looped-in stops and says so.

## Operations

- `/looped-in` reports the project's status. It runs no checks and writes nothing.
- `/looped-in qna <question>` explains how to use looped-in. It never runs what it recommends.
- `/looped-in init` sets a project up: a short README, `AGENTS.md`, `.gitignore` and
  `.looped-in/project.md`, and optionally a private GitHub repository with the workflow's labels.
- `discover`, `spec` and `capture` turn an idea into a brief, observable criteria and saved
  findings.
- `ux`, `architecture`, `breakdown` and `plan` draft journeys and wireframes, a system design,
  issues with their prerequisites, and one issue-level plan.
- `implement`, `checkpoint`, `walkthrough` and `review` build one approved issue, save it, walk you
  through one scenario at a time, and get one fresh review whose fixes you select.
- `publish` and `merge` scan for secrets, draft the exact push and PR, and merge only after a
  separate approval.
- `maintain`, `update`, `improve-instructions` and `architecture-review` diagnose problems, compare
  releases and dependencies, propose instruction fixes and offer architecture improvements.

Every write is shown as an exact draft first and happens only after you approve it. Status and qna
are read-only by instruction. For a guarantee the agent can't break, run the host in a read-only
mode, such as Codex's `--sandbox read-only`.

## Repository

- `skills/looped-in/` is exactly what gets installed.
- `release/` is the next release's working copy.
- `scripts/` holds development tools that never ship.
- `docs/design/` is the design record. `docs/testing.md` lists the behavior cases.

[AGENTS.md](AGENTS.md) covers working on looped-in itself.

## License

[MIT](LICENSE).
