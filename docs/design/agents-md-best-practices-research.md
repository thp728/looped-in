# AGENTS.md for a portable solo development workflow

Researched: 2026-11-03. Design input only. Q133 subsequently accepted the four-file initialization baseline; exact settings filename and final guidance wording remain packaging decisions.

## Recommendation

Use root `AGENTS.md` as a small entry point for repository-wide instructions that change agent behavior. Before stack selection, identify authoritative context, the current execution boundary, and established project constraints. After bootstrap, add verified command selection, consequential pitfalls, and conditional links to architecture and module guidance. Choose content by demonstrated usefulness, not a universal word count.

This is a synthesis of the sources below, not an empirically validated template. Neither repository popularity nor the presence of an instruction file proves effectiveness. The studies measure different outcomes and do not establish that all instruction files help or hurt.

The design context comes from the explicitly requested PARA sources, [initialization](step-01-initialize.md) and [execution policy](execution-policy.md). Their accepted policies govern this recommendation. Personal Windows, VS Code, Codex subscription, T3, monorepos, GitHub issue specifications, and portable skills are user constraints, not claims inferred from research. No personal-machine configuration or subscription entitlement was inspected.

## What the primary sources establish

### Format and provider behavior

The [AGENTS.md format site](https://agents.md/) defines ordinary Markdown with no required fields. It recommends commands, conventions, and nested instructions. Its closest-file and chat-precedence descriptions are format-level guidance, not a complete specification for every host's loading, permissions, or instruction hierarchy. Provider documentation is needed for those details. The page has no displayed publication date; checked 2026-11-03.

**Codex.** The [official discovery guide](https://learn.chatgpt.com/docs/agent-configuration/agents-md) documents discovery once per run, normally once per launched TUI session. It checks the Codex home directory, then the project-root-to-working-directory chain. At each project directory, priority is `AGENTS.override.md`, `AGENTS.md`, then configured fallback names, with at most one file selected. Global guidance likewise selects the first nonempty override/base file. Deeper guidance takes precedence. Without a project root, project discovery checks only the working directory. This startup mechanism does not recursively preload every descendant file.

The guide describes a default **32 KiB combined discovery cap**, controlled by `project_doc_max_bytes`. However, [Advanced Configuration](https://learn.chatgpt.com/docs/config-file/config-advanced#project-instructions-discovery) describes that setting as a per-file amount; the [configuration reference](https://learn.chatgpt.com/docs/config-file/config-reference) does not resolve the distinction. This is a documentation discrepancy, not a verified runtime result. Conservatively keep the discovered chain below 32 KiB and verify the installed version before relying on larger files. Nesting is not a proven way to bypass a combined cap. Bytes are neither words nor tokens.

**Claude Code.** Current [official memory documentation](https://code.claude.com/docs/en/memory#agentsmd) describes native `AGENTS.md` support from v2.1.277, subject to plugin/settings/version conditions. By default, project/ancestor `CLAUDE.md`, `.claude/CLAUDE.md`, or `CLAUDE.local.md` suppress this fallback; user `~/.claude/CLAUDE.md` does not. Ancestor instructions load at launch; descendant guidance loads on relevant Read-tool access. `AGENTS.override.md` is unsupported. When needed, a `CLAUDE.md` containing `@AGENTS.md` shares content without copying; official guidance prefers imports over symlinks on Windows. Imports load content eagerly, not conditionally. User/project instructions can conflict without deterministic override.

The same documentation recommends under 200 lines per `CLAUDE.md`; this is advice, not its truncation limit. Launch-loaded `CLAUDE.md` files above 4 MiB are skipped entirely. On-demand descendant `CLAUDE.md` and scoped rules have per-file character limits: 40,000 for 200K context; 200,000 for 1M on Opus/Sonnet 4.6; 150,000 for 1M on later models. Auto-memory `MEMORY.md` separately loads at most 200 lines or 25KB, whichever comes first. Do not transfer those limits to Codex or assume they define native `AGENTS.md` limits.

**Cursor.** [Official rules documentation](https://cursor.com/docs/rules#agentsmd) supports root and nested `AGENTS.md`, combines ancestor instructions, and gives more specific guidance precedence. User Rules hold global preferences. `.cursor/rules/*.mdc` offers provider-specific activation and path scoping. Referenced files are read with tools when needed rather than automatically inlined. Its recommendation to keep rules below 500 lines is authoring advice, not a documented universal AGENTS.md loading limit. Rules apply to Agent, not Cursor Tab. The page does not establish a hard AGENTS.md byte cap.

These are documentation snapshots checked 2026-11-03, not tests of the user's T3 integrations. Do not repeat older claims that Claude never reads AGENTS.md or Cursor only supports a root file. Before packaging, verify the actual provider versions, launch directory, injected guidance, and nested-file behavior inside T3 and any separately used client. A model name alone does not identify the loader.

### Official recommendations versus evidence

OpenAI's [customization guide](https://learn.chatgpt.com/docs/customization/overview#agents-guidance) recommends small repository guidance, recurring-feedback updates, and local rules near the code they govern. It separates personal guidance, repository guidance, and reusable skills. These are vendor recommendations, not a controlled comparison of competing document structures.

Eric Provencher's [OpenAI article, 2026-09-11](https://developers.openai.com/blog/rethinking-skills-and-prompts-for-gpt-6-astra), recommends task-specific document pointers and reviewing accumulated instructions when models change. Its advice is explicitly motivated by GPT-6 Astra. It does not justify removing this user's accepted approval boundaries or assuming the same defaults across providers.

Hari Srikanth's [OpenAI Code Review article, 2026-07-20](https://developers.openai.com/blog/custom-code-review-rules-for-codex), reports an internal rule-following evaluation and recommends consequential invariants, narrow scope, and safe alternatives. Its suggested checks include a violating change, a valid exception, and an unrelated change. This is first-party evidence about custom review findings, not a public, independently reproduced benchmark of general implementation success. Mechanical enforcement remains the job of checks and permissions.

## Empirical findings and limitations

Read the versioned papers below, not only their abstracts or secondary headlines. Dates are arXiv submission/revision dates; they do not by themselves prove peer-reviewed publication.

### Task resolution: Gloaguen and colleagues

[Evaluating AGENTS.md, v3](https://arxiv.org/html/2602.11988v3), first submitted 2026-02-12, revised 2026-09-29, compares no file, initialization-generated files, and existing developer-committed files. It uses 300 SWE-bench Lite tasks and 138 CTXbench tasks from 12 repositories. Configurations include Claude Code/Sonnet 4.5, Codex/GPT-5.2, Codex/GPT-5.1 mini, and Qwen Code/Qwen3-30B; one completion per agent/task/condition.

Generated files reduced average resolution rates slightly, without statistically significant differences from no file. Developer files improved the average by 2.4 percentage points, also nonsignificantly versus no file, while outperforming generated files significantly. Generated-file inference costs increased approximately 20–23%; developer-file costs also increased. The authors recommend specific additional instructions and evaluation rather than repository summaries.

Limitations: Python issue resolution, particular older models, test-based success, and reconstructed tasks with generated/manually reviewed tests. Developer-committed does not prove wholly handwritten; the authors infer human writing or editing from content differences. The study does not evaluate pre-stack planning, user understanding, architectural longevity, or every safety outcome. Its length analysis does not establish a universally optimal file size. [Version history](https://arxiv.org/abs/2602.11988).

### Efficiency: Lulla and colleagues

[On the Impact of AGENTS.md Files on the Efficiency of AI Coding Agents, v2](https://arxiv.org/html/2601.20404v2), first submitted 2026-01-28, revised 2026-03-30, uses Codex with `gpt-5.2-codex`, 10 repositories, and 124 historical PR tasks. It compares the same repository/task with and without its existing root file. Files were selected for certain content categories; tasks changed at most 100 lines across five files.

Median runtime fell 28.64% and median output tokens fell 16.58%. Median total tokens did not fall. This is evidence for efficiency in that selected setting, not proof of a general correctness improvement.

Limitations: one agent/model configuration; small changes; repositories with a single qualifying root file; task descriptions generated from PR diffs. A manual sanity check of 50 tasks screened for nontrivial, relevant output, but comprehensive correctness evaluation was explicitly out of scope. The study reused repository files rather than experimentally generating them; purely human authorship was not established. The authors' explanation that guidance reduces exploration is a proposed mechanism, not a demonstrated trace-analysis result. [Version history](https://arxiv.org/abs/2601.20404).

### Duplication and generation: Shanto and colleagues

[Toward an Evidence-Based Template for Agent Instruction Files, v1](https://arxiv.org/html/2611.02383v1), submitted 2026-11-02, analyzes 3,387 files from 1,000 GitHub repositories across four formats. In 386 manually examined section pairs, 16.1% provided divergent guidance. Its generation experiment measures category coverage, text alignment, and preservation of developer intent.

This supports concern about maintaining multiple overlapping formats. It does **not** demonstrate that adopting all categories in its proposed template improves coding outcomes. The authors explicitly distinguish structural coverage from operational correctness. Scope differences complicate comparisons; generic-intent normalization can remove actionable commands and constraints. Existing repository files are treated as reference material, without establishing universally handwritten provenance. This very recent preprint was read directly; no independent replication was verified. [Submission record](https://arxiv.org/abs/2611.02383).

**Synthesis:** retain useful instructions, test their consequences, and measure correctness separately from speed. These studies are not interchangeable experiments and should not be pooled into a single benefit or harm percentage.

## Four established repositories: patterns worth examining

These are source-file observations checked 2026-11-03. Links track mutable branches, not immutable historical snapshots. They demonstrate maintained practices, not controlled evidence that each practice works. Their instructions apply to their own projects and were not executed here.

| Repository and source | Observed pattern | Assessment for this workflow |
|---|---|---|
| [Apache Airflow](https://raw.githubusercontent.com/apache/airflow/main/AGENTS.md) | Explains environment restrictions, specific supported command routes, and what to do when Breeze is unavailable. A command section has generation markers; setup links to an ADR. | Good example of documenting an expensive-to-rediscover environment trap and keeping rationale elsewhere. Do not copy its Docker/Breeze requirements or extensive command inventory into an unselected stack. Generation markers alone do not prove synchronization works. |
| [Temporal Java SDK](https://raw.githubusercontent.com/temporalio/sdk-java/master/AGENTS.md) | Identifies the public/internal API distinction, Java compatibility, a particular test fixture, targeted Gradle commands, and a CONTRIBUTING pointer. | The compatibility boundary and fixture choice change implementation behavior. An exhaustive module list is less valuable when easily discovered. Its formatter instructions and review checklist distinguish applying formatting from checking it, a distinction portable guidance should make explicit. |
| [Microsoft Playwright](https://raw.githubusercontent.com/microsoft/playwright/main/AGENTS.md) | Maps test types to fixtures, names the authoritative source for generated types, and describes import boundaries checked through `DEPS.list`. | Strong examples of decision rules and enforceable dependencies. The assumption that watch is already running needs runtime verification elsewhere. These client/server boundaries are Playwright's requirements, not a reason to distribute a solo app. |
| [Sentry](https://raw.githubusercontent.com/getsentry/sentry/master/AGENTS.md) | Keeps agent instructions authoritative in AGENTS.md, routes backend/frontend/testing work to area files, and sends procedures to skills. It also requests broad permissions for Python commands. | Reuse the single-source and conditional-routing patterns. Do not copy its permission request, production-proxy assumptions, infrastructure, or organization-wide release practices. Repository text cannot grant host permission. |

## Proposed ownership and pre-stack outline

The following informed the accepted Q133 baseline; it does not authorize creating real project files during this design session. Keep the accepted three-way settings split from Q29.

| Owner | Content |
|---|---|
| Root `AGENTS.md` | Instructions that apply across the project, consequential invariants, and explicit triggers for finding authoritative context. |
| Project settings, provisionally `.dev-loop/project.md` | Project identity, tracker/spec location, expected workflow version, actual overrides, approved choices, and relevant unresolved setup gaps. |
| Shared workflow package | Reusable sequence, defaults, review/approval mechanics, self-improvement procedure, and provider adaptation. |
| Local user configuration | Personal response preferences, provider/subscription choices, machine paths, shell details, and credentials through the appropriate secure mechanism. |
| GitHub issues | Canonical product/feature scope, acceptance criteria, and issue plans. The accepted local-experiment exception retains its existing local source. |
| Repo HLD and ADRs | Actual module boundaries, data ownership, allowed dependencies, significant decisions, and rationale once agreed. |
| README and executable configuration | Human introduction/setup; actual scripts, dependency versions, and enforceable checks. Avoid another manually maintained command implementation. |

An initial root file needs only this outline, populated with known facts and resolvable references:

1. **Project context:** point to the short README and the agreed project settings location. Include a one-line description only if it helps identify the project.
2. **Scope and phase:** identify the authoritative task source. State the current pre-stack boundary: discovery and approved design work; framework selection, application layout, and executable commands remain unset. Remove or replace this transitional instruction at bootstrap.
3. **Workflow entry:** when the user invokes the workflow, load its project settings and shared instructions. A bare invocation reports status under the accepted policy. A pointer does not authorize the next stage.
4. **Established constraints:** apply the agreed monorepo strategy and modular application intent. Interfaces, data owners, and dependency direction must be explicit when designed. Later extraction is an option; distributed services, queues, containers, and deployment topology require an actual need and decision.
5. **Guidance changes:** route proposed instruction improvements to the shared maintenance policy. Keep exact wording/user agreement there as the authoritative procedure.

Do not fabricate placeholder commands, packages, empty ADRs, or planned paths as if they exist. A pre-stack file need not contain build/test sections at all. If the shared workflow cannot be resolved on a fresh machine, report that missing dependency; do not silently invent equivalent behavior. The README/settings/AGENTS split should survive a fresh clone without depending on this vault or an absolute skill-install path.

## Evolution after bootstrap

Replace transitional guidance during the approved bootstrap task. Add only facts verified against the actual repository and chosen execution environment:

- The supported command entry point, relevant working directory, prerequisites, and how to select affected tests. State which commands modify files, start services, or depend on external systems.
- Non-obvious traps, such as generated files whose source is elsewhere, a migration that needs compatibility sequencing, or tests that require a particular fixture.
- A conditional architecture pointer for changes to public interfaces, data ownership, or dependencies. Keep the HLD's module map and ADR rationale authoritative there.
- Nested `AGENTS.md` only when a real directory needs different instructions. State its local contract and exceptions; inherit common guidance instead of copying it.
- Executable checks for import direction, formatting, typing, and architecture constraints where practical. Describe why an unusual check matters; let its implementation enforce the rule.

For this modular monorepo, a useful future rule is: "When changing a module's public interface or persistent data, read the owning module's contract and relevant ADRs; access another module's data through its public interface." Replace the descriptive pointer with an actual agreed path when that document exists. Avoid prematurely prescribing `apps/`, `packages/`, microservices, or one database per module.

The root should direct the agent to read applicable descendant guidance before editing those files. This is a portability safeguard against assuming that every provider's startup discovery reaches the target subtree. Verify that behavior in the integration checks below.

## Actionable instructions, commands, and conditional context

Use a concrete trigger, required action, and observable result. "Keep the architecture clean" does not settle an implementation choice. "For cross-module imports, use the receiving module's public entry point and run the dependency check" does, once those mechanisms exist.

**Commands versus pointers:** keep command logic in scripts/configuration. An AGENTS.md command is justified when it selects the right supported route, prevents a repeated mistake, or supplies a necessary working directory/flag. Point to one authoritative command guide for longer matrices. A blanket ban on commands would hide valuable environment knowledge; a copied manifest inventory adds drift. This is a maintenance tradeoff, not a research-proven rule that all discoverable facts should be removed.

Prefer conditional pointers such as "For schema changes, read the migration compatibility section of the architecture document." Specify what decision the document informs. A bare path may never be opened; "read every document before every edit" spends effort on unrelated work. The OpenAI article above supports this direction, while the exact triggers must be tested locally.

Keep critical execution boundaries visible where the workflow starts. Put specialized reference material behind pointers. Markdown links do not themselves guarantee automatic loading or execution. In particular, do not confuse a conditional instruction with a provider's eager import mechanism.

**Conflict handling:** distinguish instruction loading from workflow configuration. The workflow can define project overrides of package defaults, but cannot rewrite the provider's system/developer hierarchy or permissions. Keep repository guidance and project settings consistent. If current facts contradict a stale document, inspect the evidence; if intended scope, approval, or a substantive design choice conflicts, surface it and obtain the user's decision. A one-off exception does not silently become a permanent rule. This follows the accepted local execution policy.

## Assessment of the installed writing-for-agents skill

Candidate source: [installed SKILL.md](~/.agents/skills/writing-for-agents/SKILL.md), read 2026-11-03. Its version/publication date was not established. This absolute link records the research source; it is not a proposed dependency in portable project guidance.

- **Adopt as practical heuristics:** explicit conditional pointers, one authoritative home per meaning, grouping related rules, observable completion criteria, pruning stale instructions, and testing whether an instruction changes behavior. These align with several official recommendations above.
- **Qualify:** treating every discoverable fact as an unnecessary cache is too absolute. Supported command routes and dependency boundaries can be worth stating even when recoverable through inspection.
- **Do not treat as established mechanisms:** claims that particular "leading words" reliably recruit useful behavior, that stronger adjectives improve results, that negation inherently increases prohibited behavior, or that hiding later steps reliably prevents premature completion. The skill supplies no empirical validation for these claims. Prefer explicit actions and testable outcomes.
- **Preserve clear prohibitions where needed:** "Do not publish without approval" expresses this user's real boundary. Pair it with the allowed action, such as preparing the reviewable change. Stylistic advice must not weaken accepted controls.

The skill is useful editing guidance, not an authoritative loading specification or sufficient evidence for Q133.

## What to omit

- Generic virtues, personality prose, and blanket "be thorough" instructions without a project-specific decision or observed failure behind them.
- Full repository trees, copied dependency lists, duplicated GitHub specifications, full ADR text, and multiple hand-maintained copies of commands or workflow gates.
- Imaginary setup/test commands, stack conventions, infrastructure, or directory structures before their approval and creation.
- Personal subscription details, absolute laptop paths, provider model preferences, credentials, and host-specific permission flags in portable repo guidance.
- Task status logs, transcripts, temporary debugging conclusions, or blanket instructions to expand tests/review scope for every change.
- A copied rule set for every provider, mandatory containers, or automatic installation just to make initialization appear complete.
- Universal "under N words" claims, treating loading caps as target sizes, or treating an agent's statement that it read a rule as proof that it followed it.

## Maintenance and a practical usefulness check

Apply Q31 unchanged: at a natural handback, propose an evidence-backed exact edit, identify project/shared/local scope, and apply after user agreement. A useful proposal states the observed failure, current text, replacement text, expected behavior, and how to verify it. Prefer correcting or deleting an existing instruction over appending another exception. Route executable mistakes to checks when feasible; keep rationale with the instruction or linked decision. Do not require a retrospective after trivial work or silently update shared skills.

The evaluation below is a proposed lightweight method, not work performed in this research:

1. **Check discovery first.** In fresh sessions, verify the loaded instruction sources from the root and a real module directory. Exercise an innocuous module-specific rule, a conditional document pointer, and the configured provider adapter. Use client diagnostics where available; verify behavior as well as self-reports. Record T3/provider versions, working directory, local rules, and instruction-file revisions.
2. **Use representative cases.** Include a pre-stack request, a small implementation change after bootstrap, a module-boundary change, an unrelated documentation edit, and a request that should stop at an approval boundary. This tests both activation and over-application.
3. **Compare one change at a time.** Keep task, starting revision, model/settings, tools, and environment equivalent. Compare the current guidance with one proposed edit in fresh sessions. Repeat uncertain cases within an agreed usage budget. Do not remove real controls in live work to create a baseline; use harmless scenarios or a disposable evaluation copy later, with authorization.
4. **Measure outcomes separately.** Record acceptance-check results, boundary violations, missing required context, incorrect commands, unrelated edits, human corrections, and approval behavior. Also record time, tool calls, and available input/output token usage. Subscription usage may not expose a meaningful per-run dollar cost.
5. **Retain only a justified change.** A rule should prevent the observed error or reduce repeated work without breaking unrelated tasks or weakening required boundaries. More document reads, fewer tokens, or a completed checklist alone do not establish better work. Small samples support a local decision, not a universal effectiveness claim.

Recheck guidance when commands, boundaries, workflow versions, or provider behavior change. Review affected pointers alongside those changes. Packaging should make the selected workflow version and necessary provider adapter inspectable; it should not duplicate the package's defaults in every project.

## Verification boundary and next design decision

Verified through direct source reads: official format/provider documentation, four repository instruction files, three original empirical papers and their version dates, the installed writing guidance, and the two requested local design documents. No benchmark was rerun, repository example command executed, or T3/Windows loading integration tested. Provider docs and branch-linked examples can change. The Codex cap discrepancy remains unresolved at runtime.

The research supports a minimal pre-stack AGENTS.md and gradual, evidence-backed additions. It does not require the entire proposed four-file shell. Q133 subsequently accepted the four-file baseline. Settings filename and final wording remain implementation-design details. Only this research note was created; no actual AGENTS.md, skill, project initialization, or accepted-policy document was changed.
