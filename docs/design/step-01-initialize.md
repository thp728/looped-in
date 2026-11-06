# Step 1: initialize

Updated: 2026-11-06
Status: core policies and cross-step operational scenarios agreed. Experiment promotion is explicitly deferred. See [working flow](flow.md) for accepted decisions.

Current authority: [flow.md](flow.md), through Q181, supersedes historical interview wording below. The scenario pass, tool mapping and design review are complete. Remaining schema, dependency and runtime work is listed in the [implementation handoff](implementation-handoff.md); explicitly deferred procedures remain unapproved.

## Already settled

- Initialize workflow context before application scaffolding.
- Greenfield initialization connects the project/tracker and configures workflow context, then recommends discovery. It does not silently choose a stack or generate the app.
- Brownfield initialization inspects the baseline and proposes targeted adoption changes, retaining working conventions and separating unrelated cleanup.
- The workflow runs on the personal device. This vault is only the current design workspace.
- Use one guided entry point. The user does not need to remember stage commands or their order.
- Standards receive one project review and later review only for meaningful changes. Stack-specific greenfield standards follow stack selection.
- Q28 accepted: quick setup is the default; deeper assessment needs a concrete reason or an explicit request. Reopening an initialized project produces a catch-up report rather than repeating setup.
- Q30 accepted: local-only experiments are allowed without GitHub issues or a standalone repository. The workflow must support promoting a useful experiment into a standalone project.
- Q31 accepted: propose evidence-backed instruction improvements at a natural handback, with the exact edit and project/shared scope; apply after user agreement. No compulsory retrospective for trivial work.
- Q29 accepted: keep reusable defaults in the workflow package, project-specific settings in the project folder, and machine-specific preferences in local user configuration. Document this division in the eventual skill files.
- Q33 accepted: finish the assessment before repairs. Preserve existing work, report gaps, and separate repair tasks from initialization. A gap blocks an action only when that action depends on it.
- Q140: see the [decisions table](flow.md#confirmed-decisions) for initialization of both hierarchy and status labels.
- Q159 and Q160: see the [decisions table](flow.md#confirmed-decisions) for safe initialization retries and resuming after a provider switch; provider loading remains for implementation validation under Q169.

## Current practice known so far

The user keeps a list of ideas in their personal vault on their personal device. That vault is a Git repository. This does not establish that it is hosted on GitHub or that ideas are already issues. The user is also comfortable creating dedicated project repositories early, subject to any relevant GitHub limits.

- New projects: user generally gives an agent the idea and lets it set everything up. There is no repeatable setup process today.
- Returning to an existing project: user asks an agent to explain the latest project state. There is no repeatable catch-up process today.
- Personal environment: Windows laptop, VS Code editor, code runs locally, no existing starter scripts. User reports a Codex subscription costing $20/month; exact plan name and entitlements are not inferred or verified.
- Container choice: user wants guidance on when containers help. Q139 later establishes native Windows as the required workflow runtime; WSL remains an optional project environment.
- Projects include experiments, fullstack products, UI overhauls, small personal developer tools, and other work. A fixed full lifecycle must not be imposed on every project.
- User explicitly requires project overrides/custom workflows and self-improving instructions, inspired by `t3-dev-loop`.
- Initialization must be brief by default and allow deeper work for ambitious projects without imposing it on small work.
- Idea promotion timing is flexible. There is no existing fixed trigger; the user is comfortable exploring before or after creating the project repo.

## GitHub repository-count check

Checked 2026-11-03. GitHub Free advertises unlimited public and private repositories, while GitHub documents an overall account/organization ceiling of 100,000 repositories. Repository count therefore should not drive this user's choice between an idea note and a dedicated project repo. See [GitHub plans](https://docs.github.com/en/get-started/learning-about-github/githubs-plans) and [account and organization repository limits](https://docs.github.com/en/repositories/creating-and-managing-repositories/repository-limits#organization-and-account-limits).

Repository visibility, protection features, and usage billing are separate choices to address when relevant; the count check does not settle them.

## Accepted lightweight initialization

The user accepted quick initialization under Q28, settings ownership under Q29, and assessment before repairs under Q33. Recovery follows Q122/Q132/Q159/Q176; promotion is deferred under Q32.

Default to one short setup conversation, aiming for a few minutes of user attention. This is a design target, not a guarantee for repository scanning or external setup operations.

1. Read the provided idea or inspect the existing project. Infer existing choices; ask only for missing information that changes the next action.
2. Establish the immediate outcome, whether the work is exploratory or intended for continued use, and relevant consequences such as real users, stored data, paid services, or destructive operations. Do not equate a small codebase with low consequences.
3. Ask which coding-agent provider and subscription tier the user currently uses, briefly confirming existing local preferences when available. Recommend review checkpoints from the accepted lean/expanded profiles, project risk, and stated usage budget. Recommend a compact effective workflow and any project-specific exceptions. The user can shorten, combine, replace, or add steps. A UI overhaul and a throwaway CLI need different routes.
4. Connect the tracker where required by the agreed policy, preserve existing conventions, and save only needed context and overrides. Missing prerequisites are reported explicitly rather than triggering unrequested installations or an open-ended repair session.
5. Finish with the goal, selected route, known baseline, unverified gaps, and next action. Initialization complete means ready to begin that action, not that the app has passed all checks.

Quick initialization does not require a complete requirements interview, system design, full repository audit, Docker setup, CI, exhaustive standards research, or a full test run. Those belong at the relevant later step or in an explicitly selected deeper assessment.

Offer deeper initialization when requested or when inspection exposes uncertainty affecting the next action. Explain what it would resolve before expanding the work. For a new ambitious project, substantial product/design work still belongs to discovery and design rather than being hidden inside initialization.

Re-entering an initialized project should read existing settings, reconstruct current state from evidence, and report relevant changes. It should not repeat the setup interview unless a meaningful setting is missing or changed.

## Before stack selection: accepted repository contents

Q133 is accepted. The [AGENTS.md research](agents-md-best-practices-research.md) informs the guidance below. This specifies the lightweight greenfield setup already agreed; it does not authorize creation of a real project during this design session. Q180 sets the workflow folder and file names.

```text
project/
  README.md
  AGENTS.md
  .gitignore              # includes .looped-in/state/
  .looped-in/
    project.md            # tracked
    state/                # gitignored; created when the first issue needs it
      <issue>.md
```

- `README.md`: a short project introduction, its pre-implementation state, and links to the tracker or originating idea when available. Add actual run/setup instructions after bootstrap. Link the authoritative specification instead of copying it. A title/one-line idea is sufficient before discovery settles product direction.
- `AGENTS.md`: concise project-wide guidance and conditional pointers to the workflow settings and authoritative decisions. Identify where scope and decisions live, state that the stack/app layout is not selected yet, and direct work to approved task scope. Reference the shared workflow for its full sequence and gates. Include established project constraints and useful conventions or command-selection rules; do not fabricate commands, framework rules, or architecture decisions. Discoverable information can still earn inclusion when it prevents repeated mistakes. Describe the self-improvement policy through a pointer to its authoritative instructions rather than embed the whole procedure.
- `.looped-in/project.md`: portable project facts and deviations from shared workflow defaults. Include workflow version, applicable route/review profile, tracker/spec links when available, known project choices, and unresolved setup gaps. Record only needed facts/overrides, not the full workflow, duplicate task status, or subscription/account details. The first line is a comment naming looped-in and linking `https://github.com/thp728/looped-in`, so a stranger opening a public project can find out what the folder is. Exact schema remains a packaging decision; Markdown keeps the example reviewable without assuming a runtime parser.
- `.looped-in/state/<issue>.md`: the Q136 per-issue progress file. Machine-local and never committed.
- `.gitignore`: ignore `.looped-in/state/` and known local/generated/private files. Extend for the chosen stack during bootstrap. Ignore rules are not a substitute for checking what is staged before publication.

The root `AGENTS.md` and settings file have different jobs: guidance tells an agent when and where to look; project settings hold the authoritative configuration and pointers. Keep settings unique and avoid maintaining copies in provider-specific guidance. If an execution environment later requires another entry file, its adapter should point to shared guidance where supported. Verify provider loading behavior during implementation; do not assume every provider automatically reads the same file.

### Documents appear when useful

- Discovery and product specifications use the agreed authoritative issues, or the existing local experiment/idea record before a tracker is adopted. Do not create duplicate repo PRDs merely to populate a docs folder.
- UX creates actual editable wireframe sources as needed; shared/feature rationale remains in the agreed design/feature issues.
- HLD creates the concise architecture document, diagrams, and significant ADRs in the repo once those decisions exist. Link from guidance; avoid empty ADRs and speculative scaffolds.
- After HLD/stack approval, the tracked bootstrap task creates apps/packages, dependency manifests and lockfiles, stack-specific tooling/checks, and executable configuration. Update guidance with verified conventions and links to commands in their actual configuration. Add nested guidance only for real module-specific differences.
- The accepted PR template can be added when configuring the PR route; it is stack-independent. It is not needed just to begin ideation.

No `apps/`, `packages/`, infrastructure, CI, provider config, or installed skill copies are required solely to mark init complete. Monorepo is the repository strategy; component layout follows approved design. Large projects may request deeper setup without making this the small-project default.

### Brownfield and local-only cases

Read existing guidance and configuration first. Reuse existing paths and conventions, then propose minimal additions or reconciliation; never replace a working `AGENTS.md` wholesale. Create neither duplicate configuration nor competing sources of task scope. Local-only experiments may use an existing note plus minimal project guidance/settings rather than requiring the four-file repo shell or a GitHub resource. This does not change the explicitly deferred promotion policy.

Init's tangible result is a reviewable diff of the small guidance/configuration shell, the selected effective workflow and gaps, and a recommendation to begin discovery. It establishes where future decisions belong without pretending those decisions have already been made. It does not choose a stack or build the app.

## Subscription intake and usage visibility

Accepted addition: new-project initialization asks the user's coding-agent subscription tier, then recommends the review checkpoints that fit the available allowance and project risk. Use the [shared resource policy](flow.md#review-and-research-budget). Keep this a short part of setup; the current user's reported tier is already known, but future initialization should confirm that it is still current.

Store personal provider/tier/resource preferences in local user configuration under Q29; store the selected project review policy and overrides with the project. Do not duplicate account facts or save live quota readings as permanent project settings. Revisit checkpoint recommendations when the user changes tier or budget, or when project consequences change.

Capability evidence checked 2026-11-03:

- T3's public documentation describes a Usage → Limits view and `/usage-limits` composer command. The latter displays the same cached snapshot without invoking the agent or refreshing it. [T3 usage documentation](https://github.com/pingdotgg/t3code/blob/main/docs/user/usage.md).
- The active agent tool catalogue exposes no subscription-quota read tool; a direct attempt to call the proposed `provider_usage` tool returned unavailable. This establishes the limitation of this session, not every T3 build or possible integration.
- Agent-facing quota access is discussed upstream in [discussion 15137](https://github.com/pingdotgg/t3code/discussions/15137). The discussion alone does not establish that a proposed implementation shipped. No live account quota was read here.

Workflow behavior: capability-detect a supported read-only usage interface at setup/use time. When available, distinguish remaining allowance, reset windows, and observation time from token/context counters. If unavailable or stale, say so and use the selected conservative profile plus the user's stated budget; ask for a user-visible reading only when it would affect a consequential choice. Do not scrape credentials or infer current capacity from subscription price. Detailed automatic refresh thresholds remain undecided.

## Accepted settings ownership and project customization

The three-location split is accepted under Q29. Q180 sets paths and Q145 sets precedence/conflict handling. Lookup mechanics and schema remain implementation details; the actual skill files must document the split.

- Package defaults supply the usual behavior; project settings record only deviations and project facts.
- A one-off request can change the current run without becoming a permanent project or package rule.
- Project settings can change applicable steps, outputs, check commands, reviewers, tracker behavior, and integration/release process. Exact supported fields follow the detailed step design.
- Read applicable repository guidance as well as project settings. Surface contradictions rather than silently disregarding either. Workflow customization does not override the execution environment's permissions.
- Display the resulting route concisely, including consequential omissions, so a short workflow is understandable.
- A change in project intent or risk prompts a proposed adjustment, not a silent upgrade or retroactive demand to recreate every skipped document.
- Accepted storage: project-specific settings stay in the project folder, tracked with code when it has a repository. Local-only experiments can use the same small settings file without creating Git or GitHub resources. Shared defaults, reusable step instructions, and dependency versions belong to the workflow package. Machine-specific paths and preferences stay in local user configuration under `~/.config/looped-in/`. Q180 sets the filenames; the schema is undecided.
- This division keeps project behavior portable and independently versioned while a package update changes only shared defaults. Installed skill directories should not be the sole store of project facts. A central index may point to project locations, but it is not a second authoritative copy of their settings.
- A project override should reference the shared workflow version it expects. If an update makes the override incompatible, report the conflict and handle it under the agreed update policy rather than silently discarding it.

The inspected T3 dev loop source is local at `~/.agents/skills/t3-dev-loop/SKILL.md`; its Ground rules use a project file to replace defaults, with repository AGENTS.md taking precedence. Its project template records scripts, step additions, standing choices, and open gaps. This is evidence for the customization pattern, not a decision to copy its central file location or enterprise approval gates.

## Required documentation in the eventual skill files

Q29 includes an explicit requirement to document the settings split in the skill itself, not only in this design record.

- The skill entry file must identify the three owners: workflow package defaults, project settings, and local machine preferences, and point to the configuration reference.
- The configuration reference must explain where each layer is stored and discovered, what belongs there, how project overrides interact with defaults and repository guidance, and how conflicts or missing settings are handled.
- Examples must distinguish a permanent project override from a one-off instruction and a machine-specific preference.
- Upgrade instructions must preserve project settings and describe compatibility with the selected workflow release.
- Self-improvement instructions must route a proposed edit to the correct layer and apply the accepted approval policy.

These are requirements for the later skill-authoring phase. No installed or executable skill has been edited during this design session.

## Accepted self-improvement loop

The user accepted this policy under Q31.

- Notice repeated corrections, manual workarounds, missing commands, stale guidance, and recurring review failures.
- At a natural handback, explain the observed problem and propose one small edit, with its target and exact wording.
- Project-specific lessons belong in project settings, guidance, or checks. Reusable lessons may justify a change to the shared workflow package after considering other project types.
- Apply instruction changes after user agreement. Do not silently rewrite shared behavior, mutate upstream dependencies, or turn a temporary exception into a global rule.
- Verify the affected behavior where practical, retain provenance, and use the agreed version/update process for shared changes.
- Do not force a retrospective after every trivial task. Capture useful lessons when there is evidence to act on.

This adapts the installed T3 skill's `Refining this skill` section, which proposes a scoped edit from an observed gap and applies it after approval.

## Local experiment to standalone project

The capability is required under Q30. Q32 is explicitly left open at the user's request because they have not yet promoted an experiment into a standalone project. The following procedure is a retained draft, not an accepted policy. Revisit it when a real example exists or when the user chooses to settle it.

Accepted under Q151, separately from the deferred promotion procedure: a local experiment should retain a small resumable record: the question, chosen workflow exceptions, how to run it, what was tried, results, known limitations, and next action. Use existing notes or the project settings where practical rather than creating several empty documents. This is the local source of task context until a tracker is adopted; it is not a duplicate GitHub spec.

When the user chooses to promote it:

1. Inspect the actual experiment and its evidence. Summarize what is demonstrated, what remains uncertain, what the user wants to keep, and the intended next outcome.
2. Agree on the destination, repository identity/visibility, and desired workflow. Reuse an existing suitable repository rather than automatically creating another one. Keep the original experiment available until the extraction is verified.
3. Carry forward only relevant code and context. Preserve useful history where practical; do not carry generated dependencies, local credentials, or unrelated workspace content into a new repository. Do not fabricate a clean verification history for prototype code.
4. Create an initial issue with the experiment's question, findings, links, accepted next scope, and known gaps. Add further issues only for actual next work. Link the local experiment record to its new home so the authoritative location is clear.
5. Treat the carried code as an existing baseline. Run relevant checks and identify which shortcuts need attention before the next intended use. Record shortcomings honestly instead of requiring a rewrite or every skipped lifecycle artifact.
6. Reconsider only workflow and environment choices affected by the new ambition. A useful local tool need not become a fully hosted product. Containers, production deployment, or a deep audit are not automatic consequences of promotion.
7. Verify the standalone checkout can reproduce the demonstrated behavior, or record a specific blocker. Resume at the next unresolved workflow step. Further feature implementation remains separate work.

If promotion is interrupted, inspect which destination, remote, files, and issues already exist before retrying. Do not duplicate a repository or issue simply because the previous tool response was lost. Exact authorization for remote actions remains part of the unresolved execution policy.

## When project growth changes the development environment

Saved at the user's request for future reuse. These are reasons to revisit the environment, not mandatory size thresholds:

- Continue with local development while it is reproducible enough for the project's needs.
- If supporting services become cumbersome to install or reset, consider running those services in containers while keeping the app local.
- If Linux-specific tools or runtime behavior become relevant, assess WSL rather than assuming a full container is necessary.
- If toolchains conflict or setup needs to be repeatable across machines, consider a development container.
- When changing environments, first record the existing run/check behavior, preserve data needed by the project, establish a working replacement, and verify the same behavior there before retiring the old setup.
- Reassess because of a concrete problem or new requirement. Growing code size alone does not establish a need for containers, and development containerization does not settle production deployment design.

The primary references for these options are in the following section. This guidance was saved without installing or configuring any environment.

## Windows and container guidance

Proposed choice rule: preserve a working local environment until the project has a concrete reason to change it.

- Native local development is the initial candidate for small tools and experiments when their toolchain works there.
- WSL supplies a Linux development environment on Windows; it is an option when Linux tools are needed, not a prerequisite imposed by this workflow. [VS Code WSL documentation](https://code.visualstudio.com/docs/remote/wsl).
- Containers can run supporting services independently. Docker Compose describes services and their configuration together. The app and editor do not have to move into a development container merely because a database uses one. This hybrid recommendation is our design choice. [Docker multi-container documentation](https://docs.docker.com/get-started/docker-concepts/running-containers/multi-container-applications/).
- A full development container defines the development tools and runtime together. Consider it when reproducibility, conflicting toolchains, or setup across machines justifies the additional setup. [VS Code Dev Containers documentation](https://code.visualstudio.com/docs/devcontainers/containers).
- Agent sandboxing and application environment reproducibility are separate concerns. Choosing a dev container does not by itself define the agent's permissions.

No hardware inventory or plan change is needed to settle initialization's shape. Shell, Git/authentication, runtimes, and available tooling can be detected on the personal device when setup is actually performed. This session is not authorization to connect to that device or install anything.

## Decision status and deferred work

- Q29: accepted settings ownership, with an explicit requirement to document it in the future skill files.
- Q33: accepted assessment first, preserving existing work and keeping repairs separate.
- Q32: deferred by the user; keep the promotion draft for a future concrete case. Do not treat it as a blocker to designing the rest of the workflow or as approved execution instructions.
- The topics below are a retained scenario index. Q133/Q134 settle repository contents and publication; Q145 settings conflicts; Q159 repeatability; Q176 tracker reconciliation.

## Later initialization decisions

Use the following topics for implementation validation under the accepted policies, not as independent approval to act:

- Entry from a vault note, empty folder, existing local repository, or remote repository.
- Minimal project identity and context, what to infer, and what to ask the user.
- Repository creation, naming, location, visibility, account, and linking back to the originating idea.
- Minimum generated files and configuration, preserving existing instructions and checks.
- Brownfield baseline evidence, unavailable dependencies, broken startup, and pre-existing failures.
- Existing uncommitted work, ambiguous repository roots, multiple apps, and partial adoption.
- Repeated initialization, interrupted setup, and duplicate resources are settled under Q159; uncertain remote writes follow Q122/Q132.
- Clear initialization completion criteria and the handoff to discovery.

## Sources

- User's answers through Q29/Q32/Q33, including required skill documentation and explicit deferral of promotion policy, 2026-11-03.
- User's Q180 answers on naming, folder layout and local configuration, 2026-11-06.
- Local `~/.agents/skills/t3-dev-loop/SKILL.md` and `projects/TEMPLATE.md`, read 2026-11-03 as reference material, not invoked as an execution workflow.
- [Greenfield initialization research](greenfield-initialization-research.md).
- GitHub documentation linked above, checked 2026-11-03.

## Agent guidance research findings

[AGENTS.md best-practices research](agents-md-best-practices-research.md) is complete. It inspected official provider documentation, four repository examples, and three empirical papers. Q133 subsequently accepted the four-file starting point, reuse of existing equivalents, and lighter local experiments. No real project shell or live guidance file has been created during this design session.

Research-informed guidance:

- Before stack selection, root guidance contains known constraints, authoritative context pointers, and the current boundary. Remove transitional pre-stack instructions during the approved bootstrap task.
- After bootstrap, add verified command selection, prerequisites, non-obvious traps, and relevant architecture pointers. Keep command implementations in scripts/configuration; include a command or selector in guidance when it prevents a likely error. Avoid both exhaustive copied inventories and a blanket rule against discoverable facts.
- Nested guidance is for actual module-specific differences, not one file per folder by default. Providers differ in loading; verify adapters and descendant guidance behavior for the selected personal-device tooling during packaging.
- Root guidance and project settings remain distinct, with one maintained home per setting/decision. Conditional links must say when and why to read the target; a bare Markdown link is not evidence that a provider automatically loads it.
- Usefulness is assessed through observed behavior and relevant outcomes. The research does not establish a universal optimal length or that all instruction files help/hurt. Consider scoped evaluation within the selected usage budget rather than mandatory benchmark runs for every small edit.
- Preserve Q31's evidence, exact proposed edit, and user agreement for maintenance. The writing-for-agents skill supplies heuristics, not proof of effectiveness or a provider loading specification.

The reported Codex size-limit documentation discrepancy and provider-specific details remain research findings to verify when packaging. They do not change the accepted minimal initial project contents.

## Q134: repository creation and first publication

Accepted under Q134. For a greenfield project that needs GitHub tracking, propose the local location, owner/account, repository name, and visibility, reusing supplied choices and inspecting existing resources first. Recommend private visibility unless the user chooses public. Prepare the initial files for review, then obtain one explicit setup approval covering creation of the named remote and publication of those files. Avoid repeating approval for individual commands already included in that scope.

Reuse an existing repository or remote rather than create a duplicate. Local-only experiments retain their existing exception and need no remote. If remote creation or first push has an uncertain result, apply Q122/Q132: inspect the actual state before retrying and ask the user to check if the agent cannot reach it. This is the accepted future initialization policy, not authorization to create a repository in this design session.
