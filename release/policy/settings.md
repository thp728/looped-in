# Settings

Where looped-in's settings live, how they combine, and what to do when they're missing or disagree.

Contents: [three layers](#three-layers) · [finding each layer](#finding-each-layer) ·
[project settings fields](#project-settings-fields) · [execution defaults](#execution-defaults) ·
[review profiles](#review-profiles) · [machine settings fields](#machine-settings-fields) ·
[precedence and conflicts](#precedence-and-conflicts) · [missing settings](#missing-settings) ·
[examples](#examples) · [integration defaults](#integration-defaults) ·
[changing releases](#changing-releases) · [maintenance settings](#maintenance-settings) ·
[improving the instructions](#improving-the-instructions)

## Three layers

| Layer | Where | Holds |
|---|---|---|
| Package defaults | this release's files | how looped-in works for every project |
| Project settings | `.looped-in/project.md` in the project, tracked with its code | the release the project uses, project facts, deliberate overrides of the defaults, links to authoritative records, known setup gaps |
| Machine settings | the machine settings folder on this computer | personal preferences, the subscriptions you use, the default release outside projects, an optional index of projects |

Project settings record only what differs from the defaults or is specific to the project. They
never hold personal account facts (subscriptions, tokens, machine paths) or task status, which
lives in the tracker and in state files.

A state file, `.looped-in/state/<issue>.md`, holds one issue's progress through verification. It is
gitignored and machine-local. It is evidence, not settings: see [evidence.md](evidence.md).

## Finding each layer

- **Project settings.** The loader looks for `.looped-in/project.md` from the working directory up
  to the git top level. Outside a git repo it looks up to the home folder, or to the filesystem root
  when the working directory isn't inside the home folder. The folder that holds it is the project
  root.
- **Machine settings.** The loader works out the machine settings folder and hands it over:
  `<XDG_CONFIG_HOME>/looped-in/` when the `XDG_CONFIG_HOME` environment variable holds an absolute
  path, otherwise `~/.config/looped-in/` (on Windows `%USERPROFILE%\.config\looped-in\`). It holds
  `settings.md` and `projects.md`. Both files are optional. Use the folder the loader handed over;
  don't work it out again.
- **Package defaults.** The files in this release folder.

Also read the project's `AGENTS.md` files: every one from the project root down to the working
directory, such as `AGENTS.md`, `apps/AGENTS.md` and `apps/web/AGENTS.md`. Where they disagree,
the one nearer the working directory wins for work in its folder. Together they sit between the
task instruction and project settings in precedence.

## Project settings fields

Markdown, with settings as `- key: value` list items under headings. The file starts with an HTML
comment naming looped-in and linking its repository, so anyone opening the project can tell what
the folder is. The template is [templates/project.md](../templates/project.md).

| Field | Section | Meaning |
|---|---|---|
| `release` | top | The release tag this project uses, such as `v0.1.0`. Exactly one line. |
| `purpose` | Project | One line on what the project is for. For an experiment, the question it tries to answer. |
| `kind` | Project | `product`, `personal tool` or `experiment`. |
| `tracker` | Project | The GitHub repository URL whose issues track the work, or `none (local-only experiment)`. |
| `default branch` | Project | The branch work merges into, usually `main`. |
| `approvers` | Project | Optional comma-separated human GitHub logins. Personal repository owner also counts; organizations require the list. Read current values for every approval check. |
| `review profile` | Project | `lean` or `expanded`: how much independent review the project gets. See [review profiles](#review-profiles). |
| overrides | Overrides | One item per deliberate change to a default: what it changes, the default it replaces, why, and the release it was written for. |
| links | Links | Authoritative records the project's work points to. |
| gaps | Setup gaps | Known setup gaps, until fixed. One line each: the gap, then what it blocks. |

For local-only experiments, discovery appends `## Experiment`: success evidence, effort/cost/time
limits, workflow exceptions, how to run, stopping point, next action and a `captured` list. The
question remains in `purpose`. This section plays the issue's part; it is the deliberate exception
to keeping task scope out of settings. Later execution adds attempts, results and known limits.
Tracked experiments keep the record in their issue, not a duplicate here.

Later releases add fields together with the operations that read them. Init writes the file from
the template; see [templates/project.md](../templates/project.md).

## Execution defaults

- `direct-main categories`: docs, comments, config without runtime effect, restore fixes.
  Project settings may narrow or deliberately override the candidate list. Categories grant no
  permission: recommend an issue branch by default, confirm scope and deployment consequences,
  then require an exact local commit draft for an explicitly selected direct-main route.
  Pushing requires the separate [publication approval](integration.md).
- `attempt limit`: three attempts at the same failure without new evidence.
- `review-fix round limit`: two selected-fix rounds before further consent. Every round needs
  user selection and scenario gates. Ask before a third with remaining findings and prior results.

These are package defaults, optionally recorded as deliberate project overrides with reason and
release. Apply the existing precedence/conflict rules; an override cannot silently widen authority.

## Review profiles

Init recommends one and records it as `review profile`. A bigger subscription never means more work
starts on its own, and a subscription is not a reading of how much allowance is left.

- **lean**, the default: one lead agent; one fresh review of every issue; no other independent review
  unless a decision is costly to reverse; specialist reviews skipped, and named when skipped.
- **expanded**: adds specialist reviews and earlier independent reviews where they help. Offer it
  only when the user's subscriptions have room and the project has consequences: real users, stored
  data, paid services.

## Machine settings fields

`settings.md` in the machine settings folder:

```markdown
# looped-in machine settings

- subscriptions: Codex on ChatGPT Plus ($20/month); Cursor Pro
- default-release: v0.1.0
```

| Field | Meaning |
|---|---|
| `subscriptions` | The coding-agent subscriptions you use, in your own words. Init asks for it, or confirms it in one line, and writes it after you approve. It guides the review profile it recommends. |
| `default-release` | The release used outside a project and in a project not yet set up. Without it, looped-in uses the newest installed release and says so. Init doesn't write it. |

Keep other lines in the file when changing one.

`projects.md` in the machine settings folder, the optional project index:

```markdown
# looped-in projects on this machine

- /home/me/code/notes-app
- C:/Users/me/code/budget-tool
```

One absolute path per project, with forward slashes. The index points at projects and copies none of
their state. Init adds a project after you approve it, and skips a path already listed: compare with
slashes unified and no trailing slash, and on Windows ignore case. Status reads it outside a project.

## Precedence and conflicts

Highest first:

1. The user's instruction for the current task
2. `AGENTS.md`
3. Project settings
4. Machine settings
5. Package defaults

When two layers disagree:

- If the difference changes scope, approvals or safety, it stops every action it affects until the
  user decides. Name both sources and their values, and ask which applies. If it affects the
  operation as a whole, stop before starting it. Init still runs its read-only assessment, since
  finding such conflicts is part of setting up; a rule the user keeps is recorded under Setup gaps.
- Otherwise follow the higher layer and mention the difference at the end of the reply.

No layer overrides the host's own permissions. A setting can't grant what the host doesn't allow.

## Missing settings

- A project without `release`, or with a malformed one: the loader stops and reports it.
- A missing optional field: use the package default, and say so when it matters to the answer.
- A field that points at something missing (a tracker that can't be reached, a link that's gone):
  report it. Don't guess the value it would have given.

## Examples

- **One-off instruction.** "For this status, skip the branch list." Applies to this reply only. No
  file changes.
- **Project override.** The project's `Overrides` section says "Direct-main candidates are docs
  only, replacing the default list of docs, comments, config without runtime effect and restore
  fixes, because this repo deploys its config files. Written for v0.1.0." It applies to every task
  in this project until someone removes it. Each direct-main commit and push still needs its own
  approval.
- **Machine preference.** The machine settings file sets `default-release: v0.1.0`. It applies on
  this computer only, and only where no project setting decides.

## Integration defaults

[Dependencies](../dependencies.md) pins new scanner/hook setups. Read [hooks](hooks.md) during
approved bootstrap or repair; keep viable existing managers. Concrete formatter/linter commands
belong in project configuration. No default grants installation permission.

Publication uses full selected-head scans and one approved destination under [secrets](secrets.md).
Use the project's required transport; no automatic authentication or substitution. Squash is the
default merge method, with separately approved closure/cleanup. Overrides must identify their
changed default and reason; consequential permission/safety conflicts still stop affected work.

## Changing releases

- A project keeps its release until the user moves it on purpose. Updating the installed package
  doesn't change any project's release.
- Older releases stay installed beside newer ones, so a project on an older release keeps working.
- Each override records the release it was written for. When a project moves to a release where an
  override no longer fits, report the conflict instead of dropping the override.
- Moving releases never changes project data, code or tracker records. Rolling back a release
  doesn't undo work done under the newer one.

## Maintenance settings

Optional project fields, recorded only after approval:

- `architecture review cadence`: positive integer followed by `days`, or `off`. Unset means
  not configured, not a package-selected interval. See [reminders](maintenance.md#review-reminders).
- `architecture glossary`: agreed authoritative glossary path. For upstream architecture review,
  GLOSSARY.md conventions apply; existing CONTEXT.md needs an approved migration or blocks review.
  This field cannot silently rename or duplicate content.

The expected dependency revision lives in the release [manifest](../dependencies.md). A project
may record that same expected revision as `architecture dependency revision`; a disagreement is
an incompatibility, not an override authorizing another version.
Machine settings may name `architecture dependency <revision>: <absolute external package root>`.
Use that exact revision-bound root, never a same-named ambient skill. An explicit task may supply
verified scratch paths without saving a machine setting. Keep machine paths out of project files.
Missing paths/pins block review, not unrelated operations. Precedence and host permissions still apply.

## Improving the instructions

When looped-in sees a way to improve its own instructions (a correction the user gave twice, a
repeated workaround), it proposes the exact edit at a natural handback and names the layer it
belongs in:

- Package: behavior every project should get. Goes into a future release.
- Project: a choice specific to this project. Goes into its project settings.
- Machine: a personal preference. Goes into machine settings.

Nothing changes until the user agrees. A one-off exception is not a rule.
Read [improve-instructions](../operations/improve-instructions.md) for exact proposals and readback;
read [update](../operations/update.md) before changing a selected release.
