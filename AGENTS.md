# Working on looped-in

This repo is the source of the looped-in workflow skill. Its files are instructions that coding
agents read, plus a few development scripts.

## Layout

| Path | Ships | Holds |
|---|---|---|
| `skills/looped-in/` | yes, as installed | `SKILL.md` (the loader), `agents/openai.yaml`, `releases/<tag>/` frozen copies of published releases |
| `release/` | yes, copied to `releases/<tag>/` when tagged | the next release: `coordinator.md`, `operations/`, `policy/`, `templates/` |
| `scripts/` | no | the repo check and the fixture builder |
| `docs/design/` | no | the design record: decisions in `flow.md`, rationale and research |
| `docs/testing.md` | no | behavior cases and how to run them |

Read `docs/design/flow.md` before changing behavior. Its decisions table is authoritative, and later
rows supersede earlier ones. Cite decision IDs in commit messages, never in shipped files.

## Contracts that span releases

- One installed `SKILL.md` serves every release in `releases/`. Any change to it must keep every
  retained release loadable. What it hands over to a release: the skill root, the release tag and
  where it came from, the release folder, the project root or its absence, the machine settings
  folder, the working directory and the request text.
- Every release has `coordinator.md` at its root.
- A published `releases/<tag>/` folder never changes.
- No `SKILL.md` anywhere under `release/` or `skills/looped-in/releases/`. Cursor and Codex search
  skill folders recursively and would list it as a second skill.
- No file named `metadata.json` in shipped folders. `npx skills` drops it on install.

## Operation files

Each file in `release/operations/` opens with these sections, in order: Invocation (a `/looped-in`
and a `$looped-in` example), Inputs, Reads, Writes, Stops at, Output. An optional Basis section
cites the public sources the operation's method follows. `qna` answers usage questions from these
sections, so keep them accurate.

## Writing shipped files

- State each rule in plain words. No design IDs, no private paths, no links outside the shipped
  folder.
- Link other files with Markdown links, relative to the linking file. Tell the agent when to read a
  file ("Read X before Y"), rather than pointing it at a folder.
- Put standing rules near the top. Keep `coordinator.md` under about 5,000 tokens, and give any file
  over 100 lines a contents list that names every `##` section, in file order.
- Commands must work in PowerShell and in macOS and Linux shells. Use `git` and `gh`, plus pinned
  Gitleaks and Lefthook and already configured project check commands within their authorized
  operations. Tool pins and interfaces live in `release/dependencies.md`; installation needs its
  own approved scope. Reading an environment variable needs both forms: `$env:NAME` for PowerShell
  and `printenv NAME` for other shells. No Bash syntax, `open`, WSL or Unix-only paths. Write paths
  with forward slashes, and give the Windows form of home-folder paths
  (`%USERPROFILE%\.config\looped-in\`).
- Run prose through the `unslop` rules: plain words, active voice, no em dashes.

## Checks

`node --test` runs the repo check (`scripts/check.mjs`), its tests, and the official Agent Skills
validator, pinned in `scripts/check.test.mjs` and run through `uvx`. It needs Node 22 or later and
[uv](https://docs.astral.sh/uv/); the first run downloads the validator. `node scripts/check.mjs`
prints the repo check's rules on their own.

Behavior is tested in fixture folders outside this repo: see [docs/testing.md](docs/testing.md).

## Git

Commits use the repo-local personal identity. Inspect the actual configured remotes. Personal
GitHub transport uses `relay`, and every push needs explicit approval. Never authenticate or
push directly to GitHub from this Mac.
