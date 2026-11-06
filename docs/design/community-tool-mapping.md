# Solo-dev-loop community skill/tool mapping

Recommend a small portable coordinator around selected, adapted community instructions: Matt Pocock for interviewing, specifications, breakdown and review; HumanLayer for design explanation; Impeccable for UX; native Git/GitHub tooling for recorded evidence. No inspected collection implements Tejas's accepted workflow unchanged. Tool selection, adaptations and packaging below are pending decisions, not adoption.

Decision status after research: Tejas accepted Q162 to Q170 on 2026-11-05, with provisional-tool conditions retained. Q173 later selects references to separately installed Impeccable and Emil packages as-is, superseding this report's selected-reference-only proposal. The authoritative decisions and dotfiles distribution requirement are in [flow.md](flow.md). Q180 subsequently names the workflow `looped-in`, moves canonical source to `thp728/looped-in`, and makes dotfiles a pinned-release installer. The T3 comparison is complete. The standalone [teach toolkit](../teach-design.md) is an optional companion, not a required stage or an adopted dependency of this report. Recommendations below, including pending-question wording, preserve the research as presented, not a second maintained decision record.

Research date: 2026-11-05. Scope: design research only. No installation, project initialization, implementation, settings changes, external messages or PRs. Native Windows is mandatory; nothing in this report was executed or tested on Windows. The reported $20 Codex subscription supplies no evidence of a quota, account entitlement or available balance.

## Authority and evidence

[flow.md](flow.md), through Q161, and [execution-policy.md](execution-policy.md) govern this mapping. Read the full 347-line flow and 547-line [research snapshot](solo-dev-loop-research-2026.md) in bounded sections, the [README](README.md), [packaging research](packaging-and-spec-storage-research.md), and relevant lifecycle documents. The snapshot's AFK, automatic ticket progression, compulsory worktrees, bot purchases and reduced human gates are historical proposals, not current requirements.

Evidence labels used here:

- **Upstream inspected:** actual skill instructions or implementation/configuration were fetched through web tools, not merely a catalogue description.
- **Local inspected:** a file on this Mac was read. That does not establish its upstream revision, installation on the personal laptop, runtime availability or successful execution.
- **Documented:** the publisher describes a capability. This is not our test result.
- **Proposed adaptation:** this report's synthesis to meet accepted requirements. It is not a claim about upstream behavior.

All external links below were fetched or attempted on 2026-11-05. Web responses sometimes served cached crawls, including older commit-history pages. They establish the content returned, not a synchronized checkout of today's repositories. Exact source URLs are linked beside claims. [Skills.sh](https://skills.sh/) was checked for discovery only; install counts and stars were not quality evidence. The local `find-skills` popularity thresholds were superseded by this task's explicit evidence requirement.

## The smallest coherent set

| Component | Recommendation, pending | Why it earns a place |
|---|---|---|
| Portable `loop` entry and stage references | Custom gap | Own scope, authorization, status, storage, evidence and stopping rules. Load only the relevant adapted instructions. No new daemon, scheduler or tracker. |
| Selected Matt Pocock skills | Adapt | Useful interview, spec and ticket structures and two review axes. Remove conflicting sequencing, labels and unconditional delegation. |
| HumanLayer RPI design references and `show-me` | Adapt selected references | Explain system interaction and code shape. Do not install a second lifecycle or duplicate issue plans. |
| Impeccable | Adapt UX planning and selected review/refinement commands | Covers design briefs and technical UI review. Resolve context-file ownership before adoption. |
| Emil Kowalski | Optional specialist | Use realistic UI stress cases or motion guidance when relevant. Not another default design-system owner. |
| proyecto26 | Optional HLD reference | Useful component tradeoffs and failure reasoning. Avoid loading a distributed-systems curriculum for every personal app. |
| Git, GitHub CLI or REST, project check commands | Preferred execution foundation | Durable, provider-independent artifacts; no dependence on T3 conversation history. |
| Lefthook plus local secret scanner | Leading hook candidate | Stack-neutral Windows-capable direction; comparison and validation gates below. |
| T3 | Primary optional adapter | Threads, preview, secrets and PR conveniences. Core behavior must remain possible outside T3. |

Avoid wholesale adoption of a second methodology. Superpowers, pstack orchestration, Spec Kit, OpenSpec and factory loops remain outside this narrow comparison. Their full bodies were not re-audited here; no current quality ranking is claimed. Automatic ticket draining and scheduled development are excluded by accepted policy regardless of vendor.

## All twelve lifecycle steps

Each row is a proposed mapping. Accepted behavior comes from the linked local step document; candidate behavior is examined in the next section.

| Step | Candidate and disposition | Required adaptation or remaining gap | Result and stopping boundary |
|---|---|---|---|
| [1. Initialize](step-01-initialize.md) | Custom coordinator; Matt setup as reference; T3 setup only as an adapter | Inspect before repair; preserve brownfield conventions; repeat safely; create Q140 labels only with the approved setup write. Separate package installation, project adoption and later app bootstrap. | Small context/settings shell and gaps. No stack selection or app scaffold. |
| [2. Discover](step-02-discover.md) | Adapt Matt `grilling` plus focused `research`; prototype only for a named uncertainty | Reuse settled facts; compare actual alternatives; distinguish personal usefulness and learning from market validation. Remove automatic research delegation. | Concise evidence, alternatives and a user-owned next decision. |
| [3. Specify](step-03-specify.md) | Adapt `to-spec` after the interview; HumanLayer PRD flow as an alternative reference | Upstream synthesis is not the interview. Add spec revision, stable criterion IDs, exclusions and approved scope; proportionate detail; Q135 combined draft before publication. | Authoritative parent issue or single small-change issue. No duplicate repository PRD. |
| [4. Design UX](step-04-design-ux.md) | Impeccable `shape`; optional Matt logic prototype or Emil UI variants | Add v0 sitemap/journeys and low-fidelity coverage; retain shared rationale in the design issue, feature states in feature issues, editable wireframes in the repo. Visual choice does not authorize production integration. | User walkthrough and design decision; basic accessibility now, dedicated responsive/accessibility pass before external release. |
| [5. Design system](step-05-design-system.md) | Adapt HumanLayer system-design discussion; Matt domain vocabulary; optional proyecto26 blocks | Evaluate the stack afresh; cover module/data ownership, external contracts, repo layout and checks. Use real constraints, not invented scale. | Current repository HLD, editable diagrams and concise ADRs. Track bootstrap after design approval. |
| [6. Break down work](step-06-break-down-work.md) | Adapt `to-tickets` with GitHub native relationships | Preserve optional epic/feature levels; replace upstream triage labels; allow changes touching only affected layers and separate investigations/setup. No context-window sizing rule or automatic next ticket. | Approved issue drafts, criterion coverage and real dependency edges. Publish only under Q135. |
| [7. Design task](step-07-design-task.md) | Local `codebase-design` vocabulary and selected HumanLayer program-design views | Inspect actual callers/state/contracts; plan relevant failures and verification. Keep one issue plan section. Do not require a complete technical-design document for each issue. | Implementable and testable plan without unresolved consequential decisions; Q18/Q128 govern transition. |
| [8. Implement](step-08-implement.md) | Normal provider execution; selected Matt test guidance | Do not use `implement` unchanged. Apply Q89 selective test-first, necessary local restructuring and sequential issue execution. Start from current main unless stacking was requested. | Working change, relevant local checks and checkpoint commit ready for manual acceptance. No automatic review or publication. |
| [9. Verify/review](step-09-verify-review.md) | Custom scenario guide plus adapted Matt review; optional Impeccable/Emil checks | Local checks, manual scenarios one at a time, then fresh spec/standards review. Q141 brief and proposed taxonomy below. User selects every fix; focused recheck follows. | Checkpoint-bound evidence, finding dispositions, unchecked areas and the single completion comment prepared for authorized publication. |
| [10. Integrate](step-10-integrate.md) | Git/GitHub operations; Q116 format with optional `show-me` explanation | Publication and merge remain separate; Q119 direct-main exceptions retained. Matt `pr` is an optional source of visual/risk ideas, not the default template. | Verified content reaches main, then closure/limited cleanup. Reconcile uncertain writes; never pick another issue. |
| [11. Release](step-11-release.md) | Deferred extension point | No hosting, deployment, release bot or rollback tool selected. Retain required hosted CI before public launch and the accessibility/responsive milestone. | Reopen research for the first real release. Merge does not establish release. |
| [12. Operate/learn](step-12-operate-learn.md) | Custom evidence-based catch-up, focused diagnosis, adapted handoff | User-initiated maintenance; distinguish environment restoration from upgrades. Q31 instruction changes require agreement. Production monitoring, incidents, backups and live service costs stay deferred. | Chosen bounded maintenance work or preserved stop state. Q156 shelving is an approved visibility/README change, not automatic cleanup. |

Experiment promotion under Q32 and all first-AI behavior research under Q148 remain deferred. This includes model/provider selection for the product, permissions, prompt injection, evals, cost/latency bounds and fallbacks. Choosing a development reviewer here does not choose the application's AI provider.

## What the inspected skill bodies actually do

### Matt Pocock

The inspected [setup body](https://raw.githubusercontent.com/mattpocock/skills/main/skills/engineering/setup-matt-pocock-skills/SKILL.md) configures tracker, triage vocabulary and domain documentation. It is prompt-driven and offers migration from legacy `CONTEXT.md` names. Proposed use: borrow assessment and preservation, supply approved loop context directly, and avoid a second settings authority or automatic renaming.

[Grilling](https://raw.githubusercontent.com/mattpocock/skills/main/skills/productivity/grilling/SKILL.md) asks the currently independent decision frontier, waits, then recomputes it. It also dispatches fact-finding subagents. Keep the question method; make delegation conditional on explicit authorization and budget. No such subagents ran in this research.

[To-spec](https://raw.githubusercontent.com/mattpocock/skills/main/skills/engineering/to-spec/SKILL.md) explicitly skips interviewing, requests extensive stories, confirms testing seams, then publishes with `ready-for-agent`. It fits only the synthesis portion after Q42's interview. Proposed replacement behavior: concise observable criteria, linked design decisions, `Spec revision: rN`, stable `AC-*` identifiers and approval draft. Do not equate a generated spec with readiness.

[To-tickets](https://raw.githubusercontent.com/mattpocock/skills/main/skills/engineering/to-tickets/SKILL.md) drafts vertical slices, asks approval, publishes sub-issues/native blockers, and applies `ready-for-agent`. It sizes slices to a fresh context and discusses expand-contract refactors. Keep dependency and outcome thinking; remove forced all-layer changes, automatic prefactoring and frontier execution. Readiness must check evidence, not merely labels or closed prerequisites.

[Implement](https://raw.githubusercontent.com/mattpocock/skills/main/skills/engineering/implement/SKILL.md) invokes `tdd`, checks code, invokes `code-review`, then commits. This conflicts with the accepted checkpoint-before-walkthrough and manual-before-review sequence. Prefer a loop-owned implementation stage over trying to suppress these final steps indirectly.

[TDD](https://raw.githubusercontent.com/mattpocock/skills/main/skills/engineering/tdd/SKILL.md) requires agreed seams, behavioral tests, independent expected values and red-before-green cycles; it places refactoring at review. Retain its test-quality guidance selectively. Q89 permits exploratory co-evolution and Q90 permits necessary local restructuring. Do not adopt universal test-first or repeat seam approval after an agreed issue plan already settles it.

[Code-review](https://raw.githubusercontent.com/mattpocock/skills/main/skills/engineering/code-review/SKILL.md) sends standards and specification to two parallel fresh agents, uses a three-dot diff, separates hard violations from judgment calls, treats its smell list as heuristic, skips tooling-enforced concerns, and keeps axes separate without reranking. It can skip the specification axis if no spec exists. Each agent has a 400-word limit. This is the strongest review starting point, but Q141 compatibility requires the explicit adaptations below.

[Domain-modeling](https://raw.githubusercontent.com/mattpocock/skills/main/skills/engineering/domain-modeling/SKILL.md) now uses `GLOSSARY.md`, creates records when needed, challenges inconsistent terms and offers ADRs sparingly. Keep existing project naming unless migration is separately agreed. Its strict three-part ADR bar must not exclude a consequential decision Q74 requires recording.

[PR](https://raw.githubusercontent.com/mattpocock/skills/main/skills/engineering/pr/SKILL.md) leads with a visual summary, before/after evidence and merge-risk sections. Q116 already selected a shorter problem/result description linking the single issue verification comment. Use its diagrams only when useful; do not duplicate the evidence record or replace the accepted format.

### HumanLayer versus proyecto26 for architecture

[RPI entry](https://raw.githubusercontent.com/humanlayer/skills/main/plugins/rpi/skills/rpi/SKILL.md) selects requested phases, defaults to numbered `.agents/artifacts/<task>/` documents, records repository SHAs and uses phase-specific subagents. [Workflow](https://raw.githubusercontent.com/humanlayer/skills/main/plugins/rpi/skills/rpi/references/workflow.md) separates research, product requirements, technical design and implementation, allowing shorter routes. [Technical-design process](https://raw.githubusercontent.com/humanlayer/skills/main/plugins/rpi/skills/rpi/references/create-tdd/process.md) discusses system design before program design, with explicit approvals and concrete diagrams/code shapes. Here TDD means technical design document.

Proposed use: borrow these distinctions and focused views, but put durable HLD/ADRs in the repo and issue LLD in the maintained issue section. Do not install RPI's full artifact progression, separate-session default or delegation requirements as a competing workflow. Its question-at-a-time cadence is an alternative, not a reason to replace the accepted independent-question rounds.

Proyecto26's [system-design body](https://raw.githubusercontent.com/proyecto26/system-design-skills/main/skills/system-design/SKILL.md) routes requirements, estimation, components, tradeoffs and failures to focused skills. It expects skill invocation, design persistence, diagrams and scoring. Its [requirements body](https://raw.githubusercontent.com/proyecto26/system-design-skills/main/skills/requirements-scoping/SKILL.md) includes hypothetical large-scale assumptions when numbers are missing. Its [service-decomposition body](https://raw.githubusercontent.com/proyecto26/system-design-skills/main/skills/service-decomposition/SKILL.md) explicitly favors a monolith or modular monolith for small/new products and requires real reasons for services.

Assessment: HumanLayer is the better default explanation method across HLD and issue design. Proyecto26 is a useful optional reference for a specific architecture uncertainty. Proposed adaptation must reuse approved scope, avoid invented traffic and mandatory scorecards, and keep runtime/deployment operations deferred. Its monolith guidance supports Q120; the surrounding catalogue is not a requirement for caches, queues, sharding or multiple services. Neither candidate alone supplies the accepted greenfield bootstrap or stack-specific checks.

### Impeccable versus Emil Kowalski for UX

Impeccable's [entry body](https://raw.githubusercontent.com/pbakaus/impeccable/main/.agents/skills/impeccable/SKILL.md) reports version 4.8.0. It loads project context through a launcher, documents a Windows `.cmd` entry and a self-contained binary that may download on first run, then selects command references. It consumes `PRODUCT.md`, `DESIGN.md` and surface briefs. This has executable dependencies beyond Markdown.

[Shape](https://raw.githubusercontent.com/pbakaus/impeccable/main/.agents/skills/impeccable/reference/shape.md) interviews about purpose, behavior, states and constraints, produces a compact design brief, confirms and stops without code. [Audit](https://raw.githubusercontent.com/pbakaus/impeccable/main/.agents/skills/impeccable/reference/audit.md) is report-only, covers accessibility/performance/theming/responsiveness/integrity, uses a detector and requests disclosure of untested interactions. Its scores are a review aid, not proof of accessibility compliance.

Proposed use: `shape` for unresolved interaction design; scoped critique/audit for substantial UX and the later dedicated pass; refinement only within approved work. Keep shared rationale in the Q65 design issue. Before adopting the launcher, decide whether context files can be minimal pointers/derived inputs without duplicating that authority. Pointer-only compatibility has not been tested. Reading selected references with explicit issue context is the fallback candidate, not claimed equivalent execution of the full package. A first-run download also needs deliberate version control under Q21.

Emil's [prototype body](https://raw.githubusercontent.com/emilkowalski/skills/main/skills/prototype/SKILL.md) creates distinct functioning variants with a specified picker, then promotes a selected variant and deletes exploration artifacts. Proposed adaptation: reserve it for a bounded interaction uncertainty; picking a visual does not authorize integration or deletion of Q65 wireframes. Matt's local logic prototype is a better fit for state exploration; plain editable HTML is enough for early wireframes.

Emil's [break-ui body](https://raw.githubusercontent.com/emilkowalski/skills/main/skills/break-ui/SKILL.md) uses plausible/schema-backed extremes through existing data boundaries, adds a development-only toggle, and reports before fixing. It can help prepare acceptance scenarios, but adding fixtures/toggles changes the checkout. Run that work before the checkpoint or re-checkpoint and repeat affected acceptance. A fresh report-only reviewer must not silently invoke its mutating setup.

The inspected opening sections of [emil-design-eng](https://raw.githubusercontent.com/emilkowalski/skills/main/skills/emil-design-eng/SKILL.md) prescribe a before/after/why review table and opinionated motion choices, with React/Motion examples. This is optional craft guidance, not a stack choice or mandatory animation baseline. The full 598-line body and all its companion skills were not audited. Prefer one default UX method, then a targeted specialist when it answers a real question.

## Q141 review adaptation, pending selection

Use one fresh reviewer for both axes in the lean profile. This preserves Q138 independence from the implementer, but loses the upstream two-agent separation between axes. Keep two fresh reviewers as an expanded option when explicitly authorized and allowance permits. Sequential two-agent review reduces concurrency, not necessarily total usage. A second provider is optional and must already be available; no new paid dependency follows from this recommendation.

The proposed review brief contains:

1. Repository/checkout identity, resolved base commit SHA and Q137 checkpoint HEAD SHA. Resolve and record the merge-base if using upstream's three-dot comparison; do not leave `main` or `HEAD` as moving references. Confirm checkpoint content and disclose dirty/untracked files outside the reviewed commit.
2. Authoritative issue URL, approved spec revision and criterion IDs such as `#12 AC-3`, approval references, relevant UX/HLD/ADR links and the issue plan. Fetch referenced contents; a link alone is not evidence the reviewer read it. Missing authoritative scope means incomplete review, not a successful standards-only substitute.
3. Applicable root/nested `AGENTS.md`, accepted standards and configured check commands, including relevant accepted exceptions.
4. Local check results, exact commands, checkpoint identity, timestamps, failures and known-baseline issue links; completed manual scenario verdicts. Supply evidence, not the implementer's private reasoning or self-justifying narrative.
5. Report-only authority: inspect code and supplied evidence; no edits, commits, tracker writes, automatic fixes or unapproved mutation through a test command. Additional verification needs must be reported.
6. Each finding: ID, spec/standards axis, criterion or standard, file/line, problem and evidence, impact, smallest suitable fix. Include an explicit list of unchecked files/criteria/runtime paths and why. A clean report with missing coverage is not a full pass.

Proposed taxonomy keeps two dimensions instead of converting one into the other:

| Dimension | Values | Interpretation |
|---|---|---|
| Basis | Requirement/documented-standard breach; judgment call | Why the finding is justified. A smell remains a heuristic unless tied to an accepted rule. |
| Impact | Blocker; should-fix; nit | Consequence for the accepted issue. Blocker prevents acceptance or creates material correctness/security/data risk; should-fix is a substantive defect or maintainability concern; nit is optional polish. |

A formatting breach can be a hard violation with low impact. A judgment call about ownership can expose a serious failure, but the reviewer must show evidence. Severity does not authorize fixing or waiving anything. Q101/Q105 remain authoritative: the user selects fixes and records dispositions; unmet requirements need an explicit exception or scope change.

Keep the two axes visible. A combined deduplicated action list may retain both references, clearly identified as a departure from upstream's no-reranking rule. Treat 400 words per axis as a brevity target, not permission to omit findings or unchecked coverage. Replace “skip what tooling enforces” with “use supplied check results and inspect enforcement gaps”; configured lint is not proof lint ran.

After selected fixes: new checkpoint, affected local checks and manual scenarios, then a focused fresh recheck. Q161 stops three attempts at the same failure without new evidence and requires asking before a third review-fix round. The first two rounds still require finding selection. If mandatory review/recheck cannot fit available allowance, preserve evidence and pause under Q107. No self-review substitution, invented remaining quota or automatic upgrade.

## Q157 hooks and Q142 secret scanning

These are bootstrap choices for products/personal tools and optional for experiments. Hooks format/lint staged files and scan secrets; full tests/typechecking remain before the walkthrough. No hook bypass, including `--no-verify`. All three candidates still need a real native-Windows acceptance run.

| Candidate | Documented support and dependencies | Fit and limitations | Pending recommendation |
|---|---|---|---|
| Lefthook | [Go-based standalone binary and staged-file selection](https://raw.githubusercontent.com/evilmartians/lefthook/master/README.md); [Windows Winget route](https://lefthook.dev/installation/winget/) | Does not require choosing Node/Python for the application. Configured formatters/linters still need their runtimes. Parallel commands must not race on the same file; shell quoting and partial staging require validation. | Leading stack-neutral default, subject to acceptance tests. |
| Husky + lint-staged | [Husky documents Windows and monorepos](https://typicode.github.io/husky/); [POSIX hook and GUI PATH constraints](https://typicode.github.io/husky/how-to.html); [lint-staged staged-file/backup behavior](https://github.com/lint-staged/lint-staged) | Good when Node is already present. Husky runs hooks; lint-staged selects files and handles modifications. Its backup/stash and partial-staging machinery need interruption tests. POSIX hook scripts are not PowerShell scripts; native Windows does not mean shell-free. | Strong Node-project alternative; preserve a working brownfield setup. |
| pre-commit | [Documentation](https://pre-commit.com/) describes Python installation and language-specific environments; Node/Python/Go hook support includes upstream Windows testing | Multi-language hooks and pinned revisions are convenient. Adds Python/tool-environment management; each hook's language/executable must support Windows. Do not infer support from the manager alone. | Prefer for Python-oriented projects or an existing working setup, not a compulsory runtime for every app. |

Proposed secret scanner: a pinned local Gitleaks binary. Its [hook definition](https://raw.githubusercontent.com/gitleaks/gitleaks/master/.pre-commit-hooks.yaml) uses `gitleaks git --pre-commit --redact --staged --verbose`; its [release build configuration](https://raw.githubusercontent.com/gitleaks/gitleaks/master/.goreleaser.yml) includes Windows ZIP builds. This supports a native executable approach without Docker or hosted CI. The fetched [release page](https://github.com/gitleaks/gitleaks/releases/tag/v8.30.1) names v8.30.1; no binary was downloaded or tested.

The [README](https://raw.githubusercontent.com/gitleaks/gitleaks/master/README.md) now says Gitleaks is feature-complete and future releases will be security patches, pointing to Betterleaks. That is a maintenance consideration, not a reason to adopt an uninspected successor. Keep Gitleaks provisional; inspect an alternative only if its maintenance limits matter for the selected project. Hosted secret scanning alone cannot satisfy the required local pre-publication scan and is not the default dependency.

Proposed verification contract: test a synthetic secret fixture without exposing its value, clean staged changes, partial staging, filenames with spaces/non-ASCII characters, CRLF, missing executables, formatter edits, hook failure and interruption. Run from PowerShell and through the actual T3/Git commit path. Validate redaction of both console and report files. Confirm the scanner reads the index, not only working-tree contents. False positives require a narrow justified configuration change, never a broad ignore or bypass.

Retain `.env.local` ignored and `.env.example` with names only. Run the Q142 staged scan before each Q113/Q119/Q134 publication. An empty index after checkpoint commits proves nothing about outgoing commits: additionally inspect/scan the to-be-published commit range, especially for first publication or squash workflows. This supplementary range check is a proposed implementation safeguard, not a change to the accepted staged-scan requirement. Never echo secret values into chat, state, handoff or tracker records.

## GitHub hierarchy and durable evidence

Current [GitHub CLI issue-create documentation](https://cli.github.com/manual/gh_issue_create) lists `--parent`, `--blocked-by`, `--blocking`, `--label` and `--body-file`. Verify the installed personal-device version exposes these before relying on them. No local CLI version or authenticated write was tested here.

GitHub's REST contracts document [sub-issue read/add/remove/reprioritize](https://docs.github.com/en/rest/issues/sub-issues), [dependency read/add/remove](https://docs.github.com/en/rest/issues/issue-dependencies), and [repository/issue labels](https://docs.github.com/en/rest/issues/labels). These supply a portable fallback through an authenticated client or `gh api`. Respect endpoint-specific issue numbers versus database IDs and pagination; draft writes and read results back. A connector is interchangeable only if it supports the same required operations, not merely issue creation.

Q140 mapping stays exact: nested sub-issues define optional epic/feature/task hierarchy; `epic`/`feature` labels supplement it. Use one status label at a time from `spec-approved`, `in-progress`, `in-review`, `parked`. Native dependencies express blockers. Approval markers and checkpoint evidence override conflicting derived labels; status reports drift without silently repairing it. Do not import `ready-for-agent` or a second dependency ledger.

Provider-independent recorded evidence consists of issue revision/criteria/approval references, branch and checkpoint SHA, repository HLD/ADRs/wireframes, local commands/results, scenario verdicts and review dispositions. Q136's gitignored per-issue state file preserves mid-verification progress. Q103/Q108's single issue completion comment records final evidence; Q116's PR links it. No T3-only conversation is the sole record of approval. No assumed hosted CI links when checks ran locally.

On provider switch, re-read that evidence and Git state under Q160. A stale handoff does not supersede an edited issue or changed HEAD. If the tracker is unavailable, report the missing evidence and pause dependent actions. Do not create a competing authoritative spec cache. A read-only status request neither runs checks nor resumes work.

## Supporting capabilities and provider loading

| Capability | Evidence and recommendation |
|---|---|
| Research | [Matt research body](https://raw.githubusercontent.com/mattpocock/skills/main/skills/engineering/research/SKILL.md) requires primary sources and one cited Markdown artifact, but defaults to a background agent. Adapt to in-thread research by default; explicit delegation only within the chosen budget. |
| Explanation/visuals | [HumanLayer show-me](https://raw.githubusercontent.com/humanlayer/skills/main/plugins/show-me/skills/show-me/SKILL.md) offers code shapes, Mermaid and focused HTML. Replace its macOS `open` command with a host-aware display action. T3 can display HTML; outside T3, preserve a normal local HTML artifact or Mermaid source. No paid annotation tool is required. |
| Writing cleanup | [pstack unslop](https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/unslop/SKILL.md) is a focused cleanup pass, now explicit-invocation only. Keep concise factual writing; preserve criteria, identifiers and quoted evidence during edits. Do not load all pstack orchestration. |
| Agent-facing writing | Local `writing-for-agents` supplies conditional references, progressive loading and clear completion criteria. Useful later when authoring the approved package; no instruction files changed in this research. |
| Handoff | [Matt handoff](https://raw.githubusercontent.com/mattpocock/skills/main/skills/productivity/handoff/SKILL.md) links existing artifacts, redacts sensitive content and explicitly supports Windows `%TEMP%`. Its temporary narrative is supplementary: Q136 state must survive session loss. Offer narrative handoff at voluntary stop under Q126; preserve required quota-stop evidence under Q107. |
| Fresh review | Same-provider new context is enough under Q138; another provider is optional. Brief carries facts and checkpoint-bound evidence, not inherited implementer reasoning. No purchased PR bot is recommended. |

Provider support must be checked separately from skill prose portability:

| Host/provider | Current documentation or local evidence | Proposed loading contract |
|---|---|---|
| Codex outside T3 | [Official skill docs](https://learn.chatgpt.com/docs/build-skills) document repository ancestor `.agents/skills`, user `.agents/skills`, explicit `$` invocation and `agents/openai.yaml` invocation policy. | Use one canonical package and an explicit `loop` invocation. `allow_implicit_invocation: false` is the documented Codex mechanism. Test discovery from monorepo subdirectories and a fresh Windows session. |
| Cursor outside T3 | [Official skill docs](https://cursor.com/docs/skills) document `.agents/skills` and `.cursor/skills` discovery, compatibility paths and slash invocation. | Reuse the canonical content; do not assume a Mac user-level install appears on another machine. Avoid duplicate same-name copies. |
| T3 with Cursor | Local `t3-dev-loop/tools.md:127-130` records that skill chips arrive as plain slash text and `disable-model-invocation: true` can hide the skill from the agent. | Treat this as a local integration warning requiring a current build test, not a universal vendor contract. A thin visible wrapper with explicit-only wording and a direct canonical reference is a candidate. Do not blindly copy upstream frontmatter. |
| T3 with Codex | The current session exposes skills, but this research did not invoke the proposed package or test its chip. | Test chip invocation, plain-language explicit invocation, argument delivery and fresh-context loading independently. Discovery is not execution proof. |
| Claude Code, if already available | [Official docs](https://code.claude.com/docs/en/skills) describe `.claude/skills`, plugin paths and invocation controls. | Optional provider adapter; do not assume `.agents/skills` alone loads or require a new subscription. |

The portable coordinator must not require a `Skill` tool with a particular name. Explicitly reading a pinned instruction body can be the adapter's method, with declared dependencies and authority intact. Likewise, a fresh separate session outside T3 can consume the written review brief. If the provider cannot supply the required fresh review, stop; do not downgrade independence silently.

Keep settings ownership from Q29 and precedence from Q145: task instruction, `AGENTS.md`, project settings, machine settings, package defaults. Project facts live in the project, not in a Mac-installed skill's central project file. Windows path resolution, quoting, line endings, browser display, temporary directories and executable lookup need actual tests. WSL, containers, `open`, Bash scripts and Unix paths are not acceptable hidden prerequisites.

## Local Mac inspection and T3 candidate context

Read local bodies under `~/.agents/skills/`: `unslop`, `find-skills`, `grilling`, `to-spec`, `setup-matt-pocock-skills`, `code-review`, `research`, `prototype`, `codebase-design`, `domain-modeling`, `handoff`, `show-me`, `writing-for-agents`, and the full `t3-dev-loop/SKILL.md`; also the relevant T3 loading section. These reads did not invoke their workflows. The no-subagent instruction overrode research/grilling delegation defaults.

Concrete local/upstream differences:

- Local domain-modeling and setup use `CONTEXT.md`; current fetched upstream uses `GLOSSARY.md`. No rename is authorized.
- Local unslop says it must always apply and contains an “Adding soul” section; upstream's fetched body is shorter and explicit-only. Do not silently replace local behavior through an update.
- Local show-me lacks the upstream explicit-only flag; both contain a macOS display command needing adaptation.
- Local review retains the two-agent and hard-violation/judgment-call structure. Its presence does not solve Q141 compatibility or budget.
- Local handoff already names `%TEMP%`; temporary narrative still does not replace durable scenario/finding state.

The local `.agents/.skill-lock.json` records sources and folder hashes, not proven upstream commit SHAs. Examples: `code-review` folder hash `57cfd4ceb011f05e58a1a4f4cad3b2e03419d371f8990f4bcb32ff0d435a039f`, updated 2026-10-29; `handoff` hash `8ebcf017c0a59681f3c2f1ebf90e32f481954a068181a75151c44aa2c55de4b4`, updated 2026-10-29. Local edits may differ from lock metadata. These are provenance clues, not reproducible upstream pins.

Impeccable, Emil and proyecto26 were inspected upstream, not established as installed on this Mac or the Windows laptop. The selected local skill directory search found no matching bodies for those names. No inventory of every alternate provider directory was performed. No personal-device runtimes, hook executables or authentication were inspected.

The current T3 loop is a useful candidate for criterion-to-test mapping, test-data preparation, scenario-by-scenario verdicts, external-write drafts and fresh review briefs. It also assumes T3 worktree/thread machinery, central project files, cross-provider planning/review and different commit timing. Its step 6 uses uncommitted diff review and blocker/should-fix/nit output; solo Q137 requires the checkpoint commit first. Preserve the four already accepted Q154 conveniences. This is preliminary candidate context only. The full comparison with the completed solo design follows tool decisions, as the README requires.

## Provenance, licenses, pins and access gaps

| Upstream | License evidence fetched | Revision evidence and pin consideration |
|---|---|---|
| Matt Pocock | [MIT](https://raw.githubusercontent.com/mattpocock/skills/main/LICENSE) | Bodies fetched from moving `main`. No reliable matching HEAD SHA obtained. Pin the selected files plus transitive references to a commit before packaging. |
| HumanLayer skills | [MIT](https://raw.githubusercontent.com/humanlayer/skills/main/LICENSE) | Moving `main`; entry, workflow, technical-design process and show-me inspected, not the complete RPI reference tree. |
| Impeccable | [Apache-2.0](https://raw.githubusercontent.com/pbakaus/impeccable/main/LICENSE) | Entry metadata 4.8.0. This does not prove the binary/version matches that body. Pin launcher, binary and referenced playbooks together; inspect generated/source ownership before edits. |
| Emil Kowalski | [MIT](https://raw.githubusercontent.com/emilkowalski/skills/main/LICENSE) | Moving `main`; prototype/break-ui and selected design-engineering sections inspected. Picker and complete companion tree need review before execution. |
| proyecto26 | [MIT](https://raw.githubusercontent.com/proyecto26/system-design-skills/main/LICENSE) | Moving `main`; system-design, requirements-scoping and service-decomposition inspected. No complete catalogue/evaluation audit. |
| pstack unslop | [MIT at plugin level](https://raw.githubusercontent.com/cursor/plugins/main/pstack/LICENSE) | Moving `main`; repository-root LICENSE lookup failed, plugin-specific license succeeded. |
| Lefthook | [MIT](https://raw.githubusercontent.com/evilmartians/lefthook/master/LICENSE) | README example names v2.2.2; not a verified latest-version assertion or tested pin. Pin chosen binary and config semantics together. |
| Husky / lint-staged | [Husky MIT](https://raw.githubusercontent.com/typicode/husky/main/LICENSE), [lint-staged MIT](https://raw.githubusercontent.com/lint-staged/lint-staged/main/LICENSE) | Pin both in project lockfile and verify runtime requirements for selected releases. |
| pre-commit | [MIT license text](https://raw.githubusercontent.com/pre-commit/pre-commit/main/LICENSE) | Pin manager and each hook revision/runtime; updates are deliberate maintenance. |
| Gitleaks | [MIT](https://raw.githubusercontent.com/gitleaks/gitleaks/master/LICENSE) | Fetched release v8.30.1; staged-hook and Windows build sources on `master` are not proven to be the same release. Resolve that before execution. |

Retain applicable license/copyright notices and attribution in redistributed or adapted material; record modifications and upstream links. This is dependency bookkeeping, not a license audit. Local `t3-dev-loop` has no public revision/license established here, so do not assume redistribution rights.

For each selected dependency, propose a manifest recording source URL, commit, paths, file hashes, license, required tools, local adaptation and compatibility evidence. Q21 updates remain detect, inspect changed instructions/dependencies, exercise relevant scenarios, offer, then adopt at a clean boundary. Keep the previous release. Rollback of skill files does not revert project writes. Do not float on `main` or run unreviewed latest installers inside active issue work.

Access gaps were bounded rather than hidden:

- GitHub commit API requests for Matt and Impeccable were inaccessible through the web tool. Commit-history pages returned older cached crawls, so no SHA was presented as matching fetched bodies.
- Guessed Impeccable `source/skills/frontend-design` and `source/` paths failed; the packaging note led to the successful `.agents/skills/impeccable/` sources.
- Proyecto26 root `SKILL.md` failed; its actual `skills/system-design/` path succeeded.
- Guessed Matt handoff paths failed; the local lockfile identified `skills/productivity/handoff/`, which succeeded.
- Lefthook `/installation/` index guesses failed; README-linked `/installation/winget/` succeeded.
- Gitleaks hook fetch initially failed and succeeded on retry. The release page did not expose Windows asset names in fetched text; Windows support evidence comes from build configuration.
- OpenAI's advertised Markdown variant returned unsupported content type; the HTML skill documentation and relevant sections were accessible. Official OpenAI documentation was used for loading facts, not subscription inference.

Validation here was documentary: source-body inspection, local-file reads, accepted-policy comparison and output review. No tool installation, hook run, browser acceptance, reviewer execution, GitHub mutation or Windows test was performed. The workspace's Git status command returned `fatal: not a git repository`; no Git diff validation is claimed. Only this requested report was written.

## Suggested independent decision frontier for the parent

These are pending questions for the parent to ask, not questions asked in this research turn. “Yes” accepts the stated recommendation. The parent should recompute the next frontier after answers; dependent package schema, concrete pins, adapters and validation work follow later.

**Q162 - Community workflow scope:** Should the solo loop reuse selected Matt interview/spec/ticket guidance as adapted stage references, while the custom coordinator owns authorization, evidence and transitions? Whole upstream workflows reduce adaptation ownership but conflict with accepted labels, sequencing and storage; entirely custom guidance loses useful inspected material.

Recommendation: yes, selected references with explicit adaptations. No wholesale methodology installation.

**Q163 - Mandatory review budget:** Should lean review use one fresh same-provider context covering both spec and standards, keeping the axes visible, with two fresh reviewers only as an explicitly chosen expanded option? One reviewer avoids duplicating input context but loses the upstream separation between review axes. Missing allowance must pause mandatory review.

Recommendation: yes. This changes upstream execution, not Q98's requirement or Q138's freshness rule.

**Q164 - Finding taxonomy:** Should review retain requirement/standard breach versus judgment call as the basis, and add blocker/should-fix/nit as a separate impact field? A single converted scale is simpler but confuses certainty with consequence. Both alternatives retain user-selected fixes and unchecked coverage.

Recommendation: yes, two fields with one concise finding list and preserved axis references.

**Q165 - Architecture guidance:** Should HumanLayer's system/program-design explanation be the default reference, with proyecto26 blocks used only for concrete HLD uncertainties? Making proyecto26 the default supplies a fuller system-design method but needs stronger limits on scale assumptions and mandatory scoring; HumanLayer alone has less component-specific depth.

Recommendation: yes, HumanLayer for the method and focused proyecto26 references when justified, preserving issue/repository storage.

**Q166 - UX guidance:** Should Impeccable `shape` and scoped audits lead UX, with Emil variants/stress/motion guidance optional? Using both collections by default adds competing conventions; Emil alone offers less journey-planning structure. Full Impeccable launcher adoption must wait for the context-ownership and Windows tests.

Recommendation: yes, one default UX method and scoped specialists. Keep plain editable HTML as the initial wireframe candidate; no paid design dependency.

**Q167 - Hook manager:** Should Lefthook be the provisional stack-neutral default, while preserving working brownfield hooks and permitting Husky plus lint-staged for Node projects or pre-commit for Python-oriented projects? A universal manager is more uniform; project-fit alternatives avoid unnecessary runtime changes.

Recommendation: yes, conditional on native Windows acceptance and partial-staging safety. No adoption or installation yet.

**Q168 - Secret scanner:** Should pinned local Gitleaks be the provisional Q142 scanner, including redacted staged scans and a supplementary outgoing-commit check? It has concrete Windows/staged support evidence but security-patch-only maintenance; researching Betterleaks before selection is the alternative if active feature development matters.

Recommendation: yes as a provisional candidate, with release/source alignment and synthetic-fixture tests before adoption.

**Q169 - Provider packaging:** Should there be one canonical portable instruction package with thin provider/T3 loading adapters, avoiding duplicate manually maintained workflows? Host-specific copies simplify initial loading but increase drift. An entirely host-neutral folder alone does not establish reliable discovery or invocation.

Recommendation: yes. Test native Windows inside and outside T3 before calling the package supported; do not require another provider subscription.

**Q170 - Supporting skills:** Should focused research, show-me, unslop and handoff guidance be reused through the coordinator with explicit scope, host-aware display and durable state separate from narrative handoffs? Separate user-facing commands offer direct control but add commands to remember; omitting them loses useful explanation and recovery support.

Recommendation: yes, reuse the focused guidance without automatic delegation or competing storage. The next action belongs to the parent: present the independent decisions, then resolve their dependent packaging choices and perform the final T3-loop comparison. Nothing is adopted by this report.
