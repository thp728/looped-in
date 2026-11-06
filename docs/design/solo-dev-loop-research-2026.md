# Solo dev loop research for personal side projects

Research date: 2026-11-02

Research snapshot. Tool claims and recommendations below are historical findings, not accepted workflow decisions. See [flow.md](flow.md) for the current design and confirmed decisions. In particular, unattended development proposals below were rejected during the grilling session on 2026-11-03.

Popularity numbers are GitHub stars and last push dates read from the GitHub API on 2026-11-02 unless a line says otherwise. Fast-moving facts carry a date or version. Claims I could not check against a primary source are marked unverified.

## Goal of the loop

Added 2026-11-03, after the research. The main goal is staying organized and understanding the project, not shipping fast. Two requirements follow:

- Project state on demand. Running the workflow skill in the repo at any time reports what is planned, ready, in progress, in review, done, and waiting on the user. The skill computes state from GitHub Issues, PRs, branches, and T3 threads on each run. No hand-kept status file, since that goes stale.
- Explainable decisions. The user makes product and system design decisions alongside the agents and can explain any of them later. Each decision record keeps the options, the tradeoff, the reason, and what would trigger a revisit. Decisions the agent makes inside a ticket go in the PR body for review at merge. A choice that contradicts an existing ADR stops and asks.

Effect on the open questions below: Q4 leans to GitHub Issues, Q9 to one ticket at a time, Q11 and Q20 to no unattended runs without a written report, Q16 adds decision acceptance to Gate 2 and the agent's decision list to Gate 4, and Q18 makes the repo the source of truth with the wiki as a copy. Q24 to Q28 are new.

## Summary

- Build the solo loop on Matt Pocock's main flow, not from scratch. The user already has most of it installed, and the missing pieces exist upstream: `/to-tickets`, `/implement`, `/implement-spec`, `/tdd`, `/pr`, `/retro`. The installed copies are also stale. Upstream merged a rename of `CONTEXT.md` to `GLOSSARY.md` on 2026-09-24 and moved `/retro` and `/pr` into the main flow in release v1.3.0 (2026-10-04).
- Take HumanLayer's split of design into product design, system design, and program design for the PM, high-level design, and low-level design roles. Their `rpi` skill writes a PRD, then a technical design whose two sections are "System Design" and "Program Design". That maps one to one onto the user's request.
- Skip the dark factory. The teams that report it working, StrongDM and OpenAI, put months of work and large token budgets into scenario testing, digital twins, and agent review loops that a side project does not have. Dex Horthy of HumanLayer went lights-off in July 2025 and rewrote by hand in November, and Kun Chen says fully automated factories "fail by definition". Adopt the factory's brakes instead: deterministic checks, an automated review run that reads the diff cold, and a human read before merge, with one automated trigger added at a time.
- Two tracker levels are enough. Use GitHub Issues with one parent spec issue and tracer-bullet tickets as sub-issues with native "blocked by" links. Matt's `/to-tickets` already publishes this shape. Keep Matt's `/wayfinder` map issue for the rare foggy greenfield effort instead of a permanent epic level.
- Cut the t3-dev-loop's human gates to four for solo work. Today it stops for the plan, every departure from it, each test case verdict, each review finding, the commit plan, every draft of a push or tracker write, each reviewer thread, and the merge. The four to keep: approve the spec, approve the design when there is one, watch each slice work, and decide the merge. The drafts gate on every push and the per-commit approval exist for a shared enterprise repo and an ADO tracker. They cost a solo dev time and protect nothing.
- For reviews, use what the user already pays for before buying a PR bot. T3 delegates give cross-provider review on their existing subscriptions, and Codex GitHub review is included in ChatGPT Plus. CodeRabbit is free on public repos. A GitHub Free account cannot protect branches on private repos, which decides whether "PR plus self-merge" can even be enforced.

## The people and their tools

Grouped by the loop role each one mainly serves. I kept people whose material fills a need in the loop and has real adoption.

### Product management

| Person | Artifact | Link | Loop phase | Popularity and maintenance |
|---|---|---|---|---|
| Matt Pocock | `mattpocock/skills`: `/grill-me`, `/grill-with-docs`, `/to-spec`, `/wayfinder` | https://github.com/mattpocock/skills | Ideation, spec | 309,999 stars, pushed 2026-11-01, v1.3.2 released 2026-10-29 |
| Dex Horthy, HumanLayer | `rpi` skill: research questions, research, PRD, technical design, outline, implement | https://github.com/humanlayer/skills | Spec, HLD, LLD, outline | 5,549 stars, `rpi` v1.1.0 on 2026-11-01 |
| Paweł Huryn | `pm-skills`: 69 PM skills, 42 workflows, `/discover`, `/write-prd`, `/north-star` | https://github.com/phuryn/pm-skills | Ideation, validation, PRD | 27,630 stars, pushed 2026-10-29 |
| Dean Peters | `Product-Manager-Skills` | https://github.com/deanpeters/Product-Manager-Skills | PRD, PM methods | 7,837 stars, pushed 2026-10-16 |
| Kun Chen | `vision` skill: drafts a `VISION.md` acceptance policy from merged PR history | https://github.com/kunchenguid/vision | Product scope after launch | 337 stars, pushed 2026-09-02 |

### UI/UX and design engineering

| Person | Artifact | Link | Loop phase | Popularity and maintenance |
|---|---|---|---|---|
| Paul Bakaus | Impeccable: one skill, 24 commands, a detector, `PRODUCT.md` and `DESIGN.md` | https://github.com/pbakaus/impeccable | Design system, critique, polish | 100,257 stars, pushed 2026-11-02 |
| Emil Kowalski | `emilkowalski/skills`: `emil-design-eng`, `animate`, `prototype`, `break-ui`, `pick-ui-library` | https://github.com/emilkowalski/skills | UI craft, motion, prototyping | 52,955 stars, pushed 2026-11-02 |
| Next Level Builder | `ui-ux-pro-max-skill`: design system generator | https://github.com/nextlevelbuilder/ui-ux-pro-max-skill | Visual direction | 144,202 stars, pushed 2026-11-02 |
| Anthropic | `frontend-design`, `webapp-testing`, `theme-factory` in `anthropics/skills` | https://github.com/anthropics/skills | UI build, browser test | 186,692 stars, pushed 2026-10-28 |
| Oyindamola Akinleye | `interface-design`: design memory and enforcement | https://github.com/Dammyjay93/interface-design | Design consistency | 5,905 stars, last push 2026-06-20, so slowing |
| Figma | Figma MCP server, `get_design_context` | https://developers.figma.com/docs/figma-mcp-server/ | Design to code | Official product; writes to canvas need a paid plan |

### System design and architecture

| Person | Artifact | Link | Loop phase | Popularity and maintenance |
|---|---|---|---|---|
| Matt Pocock | `/domain-modeling` (glossary plus ADRs), `/codebase-design`, `/improve-codebase-architecture` | https://github.com/mattpocock/skills | HLD, LLD, upkeep | as above |
| Dex Horthy | Technical design document with system design then program design | https://github.com/humanlayer/skills | HLD, LLD | as above |
| Lauren Tan (poteto) | pstack `/architect`, `/arena`, `/statechart`, `/blast-radius` | https://github.com/cursor/plugins/tree/main/pstack | LLD, design alternatives | `cursor/plugins` 15,118 stars; pstack v0.15.36, pushed 2026-10-27 |
| GitHub | Spec Kit: constitution, specify, plan, tasks | https://github.com/github/spec-kit | Spec-driven development | 145,373 stars, v1.2.6 on 2026-11-02 |
| Fission | OpenSpec: `proposal.md`, `specs/`, `design.md`, `tasks.md` per change | https://github.com/Fission-AI/OpenSpec | Spec-driven, brownfield | 73,703 stars, v1.16.0 on 2026-10-30 |
| AWS | Kiro specs: `requirements.md` in EARS, `design.md`, `tasks.md` | https://kiro.dev/docs/specs/ | Spec-driven | IDE product; `kirodotdev/Kiro` 4,433 stars |
| BMAD | BMAD Method, agile role agents | https://github.com/bmad-code-org/BMAD-METHOD | Full role-play SDLC | 54,897 stars, pushed 2026-11-02 |

### Engineering and agent workflow

| Person | Artifact | Link | Loop phase | Popularity and maintenance |
|---|---|---|---|---|
| Matt Pocock | `/to-tickets`, `/implement`, `/implement-spec`, `/tdd`, `/code-review`, `/pr`, `/retro` | https://github.com/mattpocock/skills | Breakdown to ship | as above |
| Jesse Vincent | Superpowers: brainstorming, writing-plans, subagent-driven-development, TDD, worktrees, finishing a branch | https://github.com/obra/superpowers | Plan to ship | 311,095 stars, v7.0.1 on 2026-10-21 |
| Addy Osmani | `agent-skills`: 25 skills, `/spec` `/plan` `/build` `/test` `/review` `/ship` | https://github.com/addyosmani/agent-skills | Whole loop | 112,750 stars, pushed 2026-11-01 |
| Kun Chen | `no-mistakes` pre-push gate, `gnhf` overnight loop, `firstmate` crew manager, `treehouse` worktree pool | https://github.com/kunchenguid | Checks, AFK, parallel | no-mistakes 9,097 stars (v1.108.0, 2026-11-02); gnhf 4,246; firstmate 8,501; treehouse 1,906 |
| Lauren Tan (poteto) | pstack `/poteto-mode` with 23 playbooks, `/interrogate`, overnight runs | https://github.com/cursor/plugins/tree/main/pstack | Build, verify, ship, AFK | as above |
| Theo Browne | T3 Code, and his stated workflow | https://github.com/pingdotgg/t3code | Work environment | 41,038 stars, nightly v0.1.7 builds daily; the user runs v0.1.6 |
| Geoffrey Huntley | Ralph loop | https://ghuntley.com/ralph/ | AFK greenfield | Post dated 2025-07-14; `ghuntley/how-to-ralph-wiggum` 1,768 stars |
| Steve Yegge | Beads tracker, Gas Town multi-agent manager | https://github.com/gastownhall/beads | Agent task memory, parallel | Beads 28,423 stars; Gas Town 18,666. Both repos now sit under the `gastownhall` org |
| Anthropic | Claude Code best practices: explore, plan, code, commit | https://code.claude.com/docs/en/best-practices | Whole loop | Official docs |

### Details by person

Matt Pocock. His skills repo is the closest thing to a finished solo loop. The `ask-matt` router describes one main flow: `/grill-with-docs` sharpens the idea and writes a glossary and ADRs, `/to-spec` writes the spec to the tracker, `/to-tickets` splits it into tracer-bullet tickets with blocking edges, and `/implement` builds each ticket by driving `/tdd` and closing with `/code-review`. The current upstream adds `/implement-spec`, which runs implementer subagents in parallel across the ready tickets on one integration branch, `/pr` for the PR body, and `/retro` at the end to turn mistakes into checks or standards ([ask-matt upstream](https://github.com/mattpocock/skills/blob/main/skills/engineering/ask-matt/SKILL.md), [v1.3.0 release](https://github.com/mattpocock/skills/releases)). He says to keep grilling, spec, and tickets in one context window and clear context between tickets. Install is `npx skills@latest add mattpocock/skills`, then `/setup-matt-pocock-skills` once per repo, which records the tracker in `docs/agents/issue-tracker.md` and supports GitHub, GitLab, or local markdown under `.scratch/`.

He also has an in-progress `software-factory` skill, added 2026-10-31, that defines a factory as tasks, triggers, runs, and runners, and says "Start slow" with three brakes ([software-factory SKILL.md](https://github.com/mattpocock/skills/blob/main/skills/in-progress/software-factory/SKILL.md)). The user has not installed `to-tickets`, `implement`, `implement-spec`, `tdd`, `pr`, `retro`, `triage`, `diagnosing-bugs`, `wizard`, or `misc/setup-pre-commit`.

Dex Horthy and HumanLayer. Three bodies of work matter. First, "Advanced context engineering for coding agents" (first committed 2025-08-29) introduced frequent intentional compaction: design the whole workflow around keeping context use near 40 to 60 percent, with a research, plan, implement flow and human review of the research and plan ([ace-fca.md](https://github.com/humanlayer/advanced-context-engineering-for-coding-agents/blob/main/ace-fca.md)). Second, the `rpi` skill (v1.1.0, 2026-11-01) offers four flows after research: design discussion, PRD then technical design, technical design only, or straight to implementation. Each phase runs in a fresh session and saves a numbered document under `.agents/artifacts/<task>/` ([rpi SKILL.md](https://github.com/humanlayer/skills/blob/main/plugins/rpi/skills/rpi/SKILL.md), [workflow.md](https://github.com/humanlayer/skills/blob/main/plugins/rpi/skills/rpi/references/workflow.md)). Watch the acronym: in `rpi`, "TDD" means technical design document, not test-driven development. Third, "Why software factories fail" (July 2026, from his AI Engineer World's Fair keynote) argues that models degrade codebase quality over time because training rewards pass or fail tests and never bad design. His fix is four human-in-the-loop steps: product design, system architecture, program design, and vertical slices ([wsff.md](https://github.com/humanlayer/advanced-context-engineering-for-coding-agents/blob/main/wsff.md)). He estimates about 40 percent of their tasks are one-shot.

HumanLayer's product is now a desktop and web app with a daemon that runs Claude Code, Codex, OpenCode, and Pi sessions, with Oneshot, RPI, PRD-Oriented, and Freeform workflows. The docs say design and outline handoffs always wait for the human ([skills-workflows guide](https://github.com/humanlayer/humanlayer/blob/main/apps/docs/guide/skills-workflows.md), release 0.183.0 on 2026-10-14). The WSFF post says it is free for teams up to three people. CodeLayer still exists as HumanLayer's lightweight harness inside that product. The old `12-factor-agents` repo (26,953 stars) has not been pushed since 2025-09-21 and is about building agent products, not the dev loop, so I left it out.

Two smaller HumanLayer skills point at factory-style automation: `design-control-loop` designs a scheduled agent loop as sensor, controller, and actuator, and `build-iterated-agentic-loop` writes a GitHub Actions workflow plus memory file that keeps one open PR per loop.

Theo Browne. T3 Code calls itself an "agent harness control surface" with desktop, web, and mobile apps, and drives Claude Code, Codex, Cursor, Grok Build, OpenCode, Antigravity, and fx on your subscriptions ([README](https://github.com/pingdotgg/t3code)). His own workflow, from the video "How I code with AI changed a lot" (2026-05-27, read through the [Rosetta transcript](https://rosetta.to/u/t3dotgg/how-i-code-with-ai-changed-a-lot), a secondary copy of his words) is deliberately simple. He runs almost every thread alone on `main`, one task at a time, and starts a new thread per task so old context does not steer the next one. He talks a plan through, has the model write a short Markdown or HTML plan he confirms, then hands it to a new thread. He gives the agent ways to verify its own work and uses the one-click commit, branch, and PR button. For risky changes he runs CodeRabbit or a similar bot and tells the agent to fix findings in a loop until no feedback remains. He keeps `AGENTS.md` short and about project intent, with no file paths. My read: Theo is the strongest evidence that a solo dev does not need parallel worktrees by default.

Kun Chen. Identified with high confidence as `kunchenguid` on GitHub: "Former L8 engineer at Meta, Microsoft, Atlassian", 6,894 followers. His `kun` repo keeps a daily-updated `TOOLS.md` and `OPINIONS.md` of his public positions ([TOOLS.md](https://github.com/kunchenguid/kun/blob/main/TOOLS.md), [OPINIONS.md](https://github.com/kunchenguid/kun/blob/main/OPINIONS.md)). The leads in the brief check out:

- `no-mistakes` is a pre-push gate. You `git push no-mistakes` instead of `origin`. It runs review, test, docs, lint in a disposable worktree, applies safe fixes, escalates judgment calls, then forwards the branch, opens the PR, and repairs CI ([README](https://github.com/kunchenguid/no-mistakes)).
- `gnhf` ("good night, have fun") is a Ralph-style overnight loop: one small committed change per iteration, rollback on failure, caps on iterations and tokens, and a natural-language `--stop-when` ([README](https://github.com/kunchenguid/gnhf)).
- `firstmate` turns one agent into a liaison that dispatches crewmates into worktrees. `treehouse` pools reusable worktrees. `lavish-axi` is a local review editor for agent HTML artifacts. `backpass` proposes `AGENTS.md` edits from closed transcripts. `axi` is his design guide for agent-friendly CLIs.

His opinions are a useful counterweight to Matt's TDD. He reports that on his own eval, banning agent-written unit and integration tests slightly raised success while cutting time and tokens, because agent-written tests are "a second copy of the agent's interpretation of intent". He still values tests humans author or explicitly grant authority, and he trusts end-to-end tests that mirror user behavior. He matches validation effort to stakes, not task size. These are his own reported findings and I could not rerun them.

Lauren Tan (poteto). Confirmed: pstack lives at `cursor/plugins/pstack`, its `plugin.json` names "Lauren Tan" as author, and the README says she has worked at Meta, Netflix, and Cursor and is on the React core team ([pstack README](https://github.com/cursor/plugins/tree/main/pstack)). `/poteto-mode` matches a task to one of 23 playbooks, such as feature, bug fix, prototype, autonomous run, babysit, shipping, and opening a PR. Her guide says to plan through code: prototype the open questions first, write the plan last, and never take the first design. `/arena` runs several attempts and grafts the best parts, and `/interrogate` has other models try to break a diff, keeping only findings a rerun proves ([design guide](https://github.com/cursor/plugins/blob/main/pstack/docs/guide/04-design.md)). `/create-verification-skill` writes a project-local skill that launches, drives, and captures evidence from your app ([verify guide](https://github.com/cursor/plugins/blob/main/pstack/docs/guide/06-verify-and-ship.md)). Her overnight guide lists four conditions a loop must meet before you leave it alone ([overnight guide](https://github.com/cursor/plugins/blob/main/pstack/docs/guide/07-overnight.md)). Some steps assume Cursor-only features such as Bugbot and Automations, and the Claude Code adapter skips them.

Jesse Vincent. Superpowers is the most-starred skills methodology I found. Its flow is brainstorm a spec, show it in short chunks, write a plan "clear enough for an enthusiastic junior engineer with poor taste", then run subagent-driven development with TDD and review ([README](https://github.com/obra/superpowers)). It installs on most harnesses, including Cursor and Codex. It overlaps heavily with Matt's flow, and its skills trigger automatically, which conflicts with the user's preference for explicit invocation in T3 (see `tools.md` on `disable-model-invocation`).

Addy Osmani. `agent-skills` covers the whole loop in 25 skills: `idea-refine`, `interview-me`, `spec-driven-development`, `planning-and-task-breakdown`, `incremental-implementation`, `test-driven-development`, `code-review-and-quality`, `documentation-and-adrs`, `shipping-and-launch`, and more ([README](https://github.com/addyosmani/agent-skills)). His GitHub bio now reads "Member of Technical Staff, Anthropic". The value for the user is specific skills that fill gaps in Matt's set, mainly `idea-refine`, `documentation-and-adrs`, and `shipping-and-launch`. I did not read every skill body.

Geoffrey Huntley. Ralph in its purest form is `while :; do cat PROMPT.md | claude-code ; done`, with specs in `specs/`, a prioritized `fix_plan.md`, and "one item per loop". He pitches it for bootstrapping greenfield work and expects to get about 90 percent done ([post, 2025-07-14](https://ghuntley.com/ralph/)). OpenAI's harness engineering post says their PR loop is "effectively" a Ralph loop ([OpenAI, 2026-02-11](https://openai.com/index/harness-engineering/)).

Anthropic. The official best practice is explore, plan, code, commit, with plan mode blocking edits until you approve, subagents for research, and a fresh subagent reviewer before commit. Their test-first variant asks the agent to commit failing tests, then implement without editing the tests ([Claude Code 101](https://academy.claude.com/courses/claude-code-101/the-explore-plan-code-commit-workflow), [original post](https://www.anthropic.com/research/claude-code-best-practices)).

Simon Willison is cited below as the main secondary source on StrongDM. I did not find a solo-loop skill set of his that fills a gap, so he is not in the table.

## Software factories: definitions, and what to adopt or skip

### Definitions as of 2026

- StrongDM (Justin McCarthy, 2026-02-06): "non-interactive development where specs + scenarios drive agents that write code, run harnesses, and converge without human review." Rules: code must not be written by humans, code must not be reviewed by humans, and spend at least $1,000 on tokens per engineer per day. Validation uses scenarios, end-to-end user stories stored outside the codebase like a holdout set, judged by an LLM as a "satisfaction" fraction. A Digital Twin Universe of behavioral clones of Okta, Jira, Slack, and Google Docs, Drive, and Sheets lets scenarios run at volume ([factory.strongdm.ai](https://factory.strongdm.ai/)). Simon Willison adds that the twins were built by feeding public API docs to agents, and that the coding agent, Attractor, was released as three Markdown spec files and no code ([Willison, 2026-02-07](https://simonwillison.net/2026/Feb/7/software-factory/), [strongdm/attractor](https://github.com/strongdm/attractor)).
- Dan Shapiro (2026-01-23): six levels, zero-indexed. Level 3 is the human as full-time diff reviewer, where "almost everyone tops out". Level 4 is the human as PM who writes specs, crafts skills, and checks whether tests pass 12 hours later. Level 5, the dark factory, is "a black box that turns specs into software" ([Shapiro](https://www.danshapiro.com/blog/2026/01/the-five-levels-from-spicy-autocomplete-to-the-software-factory/)).
- OpenAI (Ryan Lopopolo, 2026-02-11): about a million lines and 1,500 merged PRs in five months with "0 lines of manually-written code". Humans "may review pull requests, but aren't required to". Two details matter for the user: `AGENTS.md` is a roughly 100-line table of contents pointing into `docs/`, and recurring background tasks scan for deviations from "golden principles" and open small refactor PRs, a garbage collection they adopted after spending every Friday cleaning slop ([OpenAI](https://openai.com/index/harness-engineering/)).
- Factory.ai (Factory 2.0, 2026-06-15): the factory is the whole loop from signals (bugs, feedback, requirements) through build, test, review, ship, monitor, and back to signals. Missions are their multi-agent mode for 1 to 500 features with milestones, and "the planning phase is where Missions deliver the most value" ([Factory 2.0](https://factory.com/news/software-factory), [Missions docs](https://docs.factory.com/missions/overview), [planning docs](https://docs.factory.com/missions/planning)).
- Matt Pocock (in-progress skill, 2026-10-31): a system of agents that turns tickets, PRs, and schedules into merged code. Tasks run on triggers, a run never waits for a human, and the human re-enters by changing the tracker or git host. "Accelerators without brakes make a slop cannon" ([SKILL.md](https://github.com/mattpocock/skills/blob/main/skills/in-progress/software-factory/SKILL.md)).
- Dex Horthy (July 2026): traces the term to the 1968 NATO conference, then argues the lights-off version fails because model training never penalizes bad design. HumanLayer tried it from July 2025 and rewrote by hand after the third bad incident in November ([wsff.md](https://github.com/humanlayer/advanced-context-engineering-for-coding-agents/blob/main/wsff.md)).
- Kun Chen: "fully automated software factories fail by definition" and human taste is needed throughout building ([OPINIONS.md](https://github.com/kunchenguid/kun/blob/main/OPINIONS.md)). He also ships `grok-ship`, "Turn your Grok Bot into a software factory", so he builds factory parts while rejecting the lights-off claim.

Note the StrongDM evidence is thin after February. Dex says the public weather report had sparse updates through June 2026. I found no follow-up results from StrongDM.

### What a solo side-project dev should adopt

- The three brakes, in this order: deterministic checks, an automated review that reads the diff cold against the spec, and a human read before merge. Matt's skill and Factory.ai both name this structure.
- "Start slow": add one automated trigger at a time and cap any loop at a few tries before it stops for you.
- Planning as the place where autonomy pays off. Factory.ai, Dex, and Matt agree on this from different directions.
- A short `AGENTS.md` that points into docs. OpenAI, Theo, and Matt's `/retro` all say the same.
- Mistakes become checks, not prose. Matt's `/retro`, poteto's `/correct`, and OpenAI's golden principles all turn a repeated correction into a lint rule, test, or standard.
- A lightweight holdout scenario set. Keep a short list of user scenarios in a file the implementer is told not to read, and have the reviewer or a verification skill walk them. This takes StrongDM's best idea without the twins. I have not seen anyone publish this exact solo version, so treat it as my suggestion.
- One scheduled task, later. A nightly `/improve-codebase-architecture` run that files one ticket and never writes code is the safest first trigger. Matt's example task list has this "architecture task".

### What to skip and why

- "Code must not be reviewed by humans." Two practitioners with production experience report it failing, and the user's projects lack the scenario and twin infrastructure that made StrongDM's claim plausible.
- $1,000 a day in tokens. Willison calls this $20,000 a month per engineer and says the patterns are "far less interesting" at that cost.
- Digital twins of third-party services. Only worth it when a side project depends on a rate-limited API. Then a small fake for that one API, not a universe.
- Ticket sources wired to production monitors and feedback buttons. A side project has too few users for this to matter until it launches.
- Factory orchestrators such as Missions or Gas Town at 20 to 30 agents. One person cannot review that output, which is Dex's core point.

## The loop by phase

Each phase lists candidate tools, what the t3-dev-loop does today, my recommendation, and what is still open.

### Ideation

- Candidates: Matt `/grill-me` (no repo) and `/grill-with-docs` (repo); Addy `idea-refine` and `interview-me`; Paweł Huryn `/discover`, which chains brainstorm ideas, identify assumptions, prioritize assumptions, brainstorm experiments; Matt `/research` for background reading; Matt `/prototype` when a question needs running code.
- t3-dev-loop today: starts from an ADO work item that someone else wrote. No ideation step.
- Recommendation: one `/grill-me` session per idea, ending with a short note in the vault: the problem, who has it, the smallest version worth building, and a kill criterion. Use `/discover` only for an idea with a real audience. Do not build a validation process for hobby projects.
- Unknowns: whether the user wants ideas to live in the vault (`01_Inbox`) or in the repo before a repo exists.

### Product spec

- Candidates:
  - Matt `/to-spec`: problem, solution, a long user story list, implementation decisions, testing decisions, out of scope. No file paths.
  - HumanLayer PRD template: problem, success, proposed solution, solution details, alternatives, scope, and a "Deferred to TDD" list.
  - Kiro `requirements.md` in EARS form: "WHEN ... THE SYSTEM SHALL ...".
  - Spec Kit `/speckit-specify` and OpenSpec `proposal.md` plus `specs/`.
- t3-dev-loop today: step 3 maps each acceptance criterion from the work item to a change and a test case, then gets a second opinion from another provider.
- Recommendation: Matt `/to-spec`, run in the same context as the grilling, published as the parent GitHub issue. Add two things it lacks: a "Success" line from HumanLayer's PRD, and acceptance criteria in EARS form so each maps to a test case the way t3-dev-loop step 3 does today. Keep the cross-provider critique of the spec. It is cheap and the user already trusts it.
- Unknowns: whether the spec lives only in the issue, as Matt does, or also as a file in the repo, as HumanLayer, Kiro, OpenSpec, and Spec Kit do. Vault note [gh-speckit-how-to.md](../gh-speckit-how-to.md) covers Spec Kit if they want the file form.

### UI/UX design

- Candidates: Impeccable for `PRODUCT.md`, `DESIGN.md`, critique, audit, and a detector (see [impeccable-tool-guide.md](../impeccable-tool-guide.md)); Matt `/prototype` UI branch and Emil Kowalski `prototype`, both of which build several variants behind a switcher; Emil's `emil-design-eng`, `break-ui`, and `review-animations`; `ui-ux-pro-max` for a starting visual direction; Anthropic `frontend-design`; Figma MCP if a design exists in Figma; T3 browser preview to look at variants.
- t3-dev-loop today: none. Design arrives in the work item.
- Recommendation: put design after the spec and before `/to-tickets`, and only for user-facing work. Steps: set up Impeccable's `PRODUCT.md` and `DESIGN.md` once per project, prototype two or three variants of the key screen, pick one in the T3 preview, and record the choice in the spec. Use Emil's review skills and Impeccable's detector at review time, not at design time. Skip Figma unless a project starts there. HumanLayer's WSFF post shows the same order: product review, then rough HTML mockups of the screens, then architecture.
- Unknowns: Impeccable and `ui-ux-pro-max` both want to own the design system file. Pick one. I did not compare their outputs.

### High-level system design

- Candidates:
  - HumanLayer's "System Design" section of the technical design: cross-component behavior, contracts, schemas, queries, and sequence diagrams.
  - Matt `/domain-modeling`: a glossary plus ADRs, each file created only when there is something to write.
  - Addy `documentation-and-adrs`, Kiro `design.md`, and poteto `/statechart` for state-heavy behavior.
- t3-dev-loop today: none at this level. The enterprise repo's architecture already exists.
- Recommendation: one `ARCHITECTURE.md` per project written once at the start, a glossary through `/grill-with-docs`, and an ADR only for decisions that are hard to reverse. For each spec, add a short system design section only when it changes contracts, schemas, or component boundaries. Rename to match upstream: `GLOSSARY.md`, not `CONTEXT.md`.
- Unknowns: Matt has no skill that writes the initial architecture doc for a greenfield repo. `/wayfinder` is the closest, and it produces decisions, not a document.

### Breakdown

- Candidates:
  - Matt `/to-tickets`: vertical tracer-bullet slices, each sized to one fresh context window. Prefactoring goes first, wide refactors use expand and contract, and the skill quizzes the human on granularity and blocking edges before publishing.
  - Matt `/wayfinder` for decision tickets on foggy work.
  - Superpowers `writing-plans` and Addy `planning-and-task-breakdown`.
  - Beads for an agent-side dependency graph. Kun's `tasks-axi` has 68 stars, too few to rely on.
- Tracker facts: GitHub sub-issues allow 100 children per parent and eight levels of nesting. Native "blocked by" links are generally available since 2025-08-21. `gh` v2.94.0 (2026-06-10) added `--parent`, `--blocked-by`, and `--blocking` flags. Issue types are set at the organization level, so a personal repo cannot use them ([sub-issues](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/adding-sub-issues), [dependencies](https://github.blog/changelog/2025-08-21-dependencies-on-issues/), [gh changelog](https://github.blog/changelog/2026-06-10-manage-sub-issues-types-and-dependencies-from-github-cli/)). Linear Free allows 250 active issues and 2 teams, and Basic is $10 per user per month yearly ([Linear pricing](https://linear.app/pricing)).
- t3-dev-loop today: one ADO work item per thread, picked from a board someone else maintains.
- Recommendation: two levels. A spec issue and its tracer-bullet sub-issues with "blocked by" links, published by `/to-tickets`. Linear's free cap and a second tool to keep in sync are not worth it for solo work. Local `.scratch/` files suit throwaway repos with no remote. A third "epic" level adds bookkeeping with no reader. When a project needs it, use a GitHub milestone or a `/wayfinder` map issue.
- Unknowns: whether the user wants a GitHub Project board for a cross-repo view of all side projects. It is optional and nothing in the loop needs it.

### Low-level design

- Candidates:
  - HumanLayer "Program Design": call-stack trees in diff form, file-tree diffs, types and signatures, and patterns to follow.
  - poteto `/architect`: caller usage first, then types, signatures, and a module map, with `/arena` producing alternatives.
  - Matt `/codebase-design` vocabulary with its "design it twice" reference, and Matt `/tdd`, which agrees test seams before any test.
- t3-dev-loop today: step 3's plan holds the files to change, test cases, and a sketch of the changed flow as a call tree or before and after code shape.
- Recommendation: per ticket, keep t3-dev-loop step 3's plan almost as is, and add HumanLayer's program design views and the agreed test seams. Approve it only for tickets that cross a module boundary. For a ticket inside one module, let the implementer go straight to the TDD loop.
- Unknowns: where the per-ticket plan lives. A comment on the ticket keeps it with the work. A file under `.agents/artifacts/` survives a branch switch and is HumanLayer's choice.

### Implementation

- Candidates:
  - Matt `/implement` builds one ticket per fresh context.
  - Matt `/implement-spec` runs implementer subagents in parallel across the ready tickets, each in its own worktree, merges them to one integration branch, then runs one review.
  - Superpowers subagent-driven development and poteto's playbooks.
  - Kun's `gnhf` and Huntley's Ralph for AFK work, and HumanLayer's frequent intentional compaction for context.
- What practitioners report: Theo runs one thread at a time on `main` and calls parallel work "too much context to keep track of". Dex sends a model off for one to three slices at a time and reviews as he goes. Kun and poteto use overnight loops only for work with a checkable finish condition. poteto's four conditions: you've done the task once, the agent has your tools, every stage can stop the line, and you've turned repeated failures into checks.
- T3 Code fit: one thread per ticket with `workspaceStrategy` worktree, the Setup and Check scripts, `delegate_task` for side research and cross-provider design critique, `t3_thread_transfer` fork to try a second approach, `schedule_task` for a bounded AFK run. T3's settings note threads auto-settle after three idle days and can remove worktrees ([tools.md](~/.agents/skills/t3-dev-loop/tools.md)).
- t3-dev-loop today: step 4 builds the approved plan and stops to agree any departure. Step 5 walks every test case in the browser and waits for the dev's verdict on each.
- Recommendation: sequential by default, one T3 thread and worktree per ticket, `/tdd` at agreed seams, and a demo of the slice in the T3 preview before the next ticket. Run tickets in parallel only when the frontier has two tickets that touch different modules. Use AFK runs only for tasks with a measurable stop condition, such as a dependency upgrade, a lint migration, or a failing test suite.
- Unknowns: Matt's `/implement-spec` and T3's worktree threads overlap. Whether to let Matt's skill manage worktrees inside one T3 thread, or let T3 own one worktree per ticket, is a real choice. Open question 9 covers it.

### Checks and reviews

- Local gates: Matt `misc/setup-pre-commit` sets up Husky, lint-staged, Prettier, typecheck, and tests. Kun's `no-mistakes` runs a pre-push pipeline. T3's Check script runs lint and tests.
- Agent reviews in session: Matt `/code-review` runs a standards reviewer and a spec reviewer as parallel subagents. poteto `/interrogate` has other models try to break the diff and keeps only findings a rerun proves. The t3-dev-loop's step 6 already starts cross-provider delegates. Emil's skills and Impeccable review UI.
- PR bots and cost for a personal account, as published:
  - Codex GitHub review: included in ChatGPT Plus ($20 a month) and higher, not in Free, Go, or API-key use. Trigger with `@codex review` or automatic review; it flags P0 and P1 issues only ([Codex GitHub docs](https://learn.chatgpt.com/docs/third-party/github), [pricing](https://learn.chatgpt.com/docs/pricing)).
  - CodeRabbit: free with Team features on public repos. Free plan on private repos gives PR summaries only, with reviews through the IDE and CLI. Essentials is $24 per developer per month yearly or $30 monthly ([docs](https://docs.coderabbit.ai/management/plans), [OSS page](https://www.coderabbit.ai/oss)).
  - Greptile: Starter is free for one active developer with 50 credits a month. Pro is $1 per credit with no seat fee. A base review is 1 credit ([pricing](https://www.greptile.com/pricing)).
  - Cursor Bugbot: usage-based since 2026-05-11, averaging $1.00 to $1.50 per review. On Individual plans it draws from included usage first ([Bugbot](https://cursor.com/bugbot), [billing change](https://cursor.com/blog/may-2026-bugbot-changes)). The pricing page I fetched lists Bugbot from the Premium tier up. That page looked unusual to me, so verify it in the dashboard.
  - Claude Code Review: Team and Enterprise only, token-billed, and Anthropic says reviews "generally average $15 to 25". The lighter Claude Code GitHub Action is the alternative for a personal account ([docs](https://code.claude.com/docs/en/code-review), [costs](https://code.claude.com/docs/en/code-review-costs), [article](https://claude.com/resources/articles/code-review), [claude-code-action](https://github.com/anthropics/claude-code-action)).
- t3-dev-loop today: step 6 starts fresh reviewers on other providers, merges findings by severity, and fixes blockers and should-fixes. Step 8 handles human reviewer threads one at a time with drafts.
- Recommendation: pre-commit hooks plus CI for the deterministic layer. Matt `/code-review` plus one cross-provider T3 delegate in session. One PR bot that costs nothing extra: Codex review if the user has ChatGPT Plus, CodeRabbit if the repo is public. Fix findings in a loop capped at a few rounds, the way Theo and OpenAI describe. Trial `no-mistakes` on one project before adopting it.
- Unknowns: which subscriptions the user holds personally, as opposed to through work. That decides the bot.

### Ship

- Facts: GitHub Free personal accounts get rulesets and protected branches only on public repos. Private repos need GitHub Pro ([about rulesets](https://docs.github.com/enterprise-server@3.12/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets), [plans](https://docs.github.com/en/get-started/learning-about-github/githubs-plans)). A ruleset can require a PR with zero approvals, so it is opened but needs no approval, and require status checks to pass ([available rules](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets)). A PR author cannot approve their own PR, so a one-approval rule would block a solo dev.
- Practice: Theo merges his own PRs after the bot loop. OpenAI says agents "often squash and merge their own pull requests" with "minimal blocking merge gates". Kun allows auto-merge for low-harm work and runs his full gate where he would otherwise ask a human peer.
- t3-dev-loop today: step 7 drafts push, PR, and tracker changes for approval and watches the PR. Step 9 completes only when every required reviewer approves.
- Recommendation: PR plus self-merge for code, because the PR is where CI, the bot, and `watch_pull_request` attach. Squash merge so the per-commit approval ceremony in `git.md` can go. Direct push to `main` for docs and config with no runtime effect. Enforce with a ruleset where the account allows it: require PR, zero approvals, required checks, block force pushes. Use Matt's `/pr` template for the body, since its "Merge Danger" one-way or two-way door call is the right last question for a solo merge.
- Unknowns: deploy targets per project. Preview deploys per PR would feed the verify step, but I did not research hosts. That depends on each project's stack.

## Productivity tools around the loop

### Writing and communication

- `unslop`. The dev's attribution is correct. The lock file records source `cursor/plugins`, path `pstack/skills/unslop/SKILL.md`, installed 2026-08-22. pstack's author is Lauren Tan (poteto). The user's copy matches the upstream text as of 2026-08-02. Since then upstream changed in three ways: it is now user-invoked only (`disable-model-invocation: true`), the "Adding soul" section is gone, and some rules were removed while rule numbers stay fixed because other pstack skills cite them. Last upstream change 2026-10-12. The user also has the whole text pasted as a user rule, so the installed skill is a second copy. Install: `/add-plugin pstack` in Cursor, or `npx skills add` from `cursor/plugins`.
- Matt `/writing-for-agents` (installed, identical to upstream) for skills and `AGENTS.md`; Matt `/wait-what` (installed) to re-pitch a message that did not land; pstack `/bro` for the same job and `/technical-writing` for docs and PR bodies; HumanLayer `improve-claude-md` to rewrite `AGENTS.md` with `<important if>` blocks ([humanlayer/skills README](https://github.com/humanlayer/skills)).
- Loop phase: spec, PR body, and the final answer at each gate.

### Explaining and visualizing

- `show-me`. The dev's attribution is correct. The lock file records `humanlayer/skills`, `plugins/show-me/skills/show-me/SKILL.md`, installed 2026-09-08. The plugin's author is HumanLayer, v1.0.1. The user's copy is identical to upstream except upstream now adds `disable-model-invocation: true`. Upstream first appeared 2026-08-09 and last changed 2026-09-12. Matt's `/pr` skill credits it: its metadata names Dex Horthy and links to `show-me` ([pr SKILL.md](https://github.com/mattpocock/skills/blob/main/skills/engineering/pr/SKILL.md)).
- `visual-pr`, also HumanLayer and installed, identical to upstream.
- Plannotator by Michael Ramos: annotate plans, specs, HTML, and diffs in a local browser and send feedback to the agent. 9,825 stars, pushed 2026-11-02 ([repo](https://github.com/backnotprop/plannotator)). Dex mentions it as one way to review specs.
- Kun Chen's `lavish-axi`: open agent HTML artifacts in a local browser, point at elements, send feedback. 4,382 stars. Install `npx skills add kunchenguid/lavish-axi --skill lavish`.
- pstack `/ketchup` (catch up on what changed and what waits on you) and `/statechart`.
- Matt `/improve-codebase-architecture` already writes an HTML report.
- Loop phase: spec review, design review, PR review. T3's `html_preview` already shows HTML artifacts, so Plannotator and Lavish matter only if the user wants inline comments on them.

### Agent work environments and session managers

- T3 Code (Theo Browne, Ping Labs): threads, worktrees, delegates, schedules, browser preview, PR link and watch, mobile and web control. 41,038 stars. The user runs v0.1.6; nightlies are at v0.1.7 as of 2026-11-02. Install `curl -fsSL https://t3.codes/install.sh | sh` or `brew install --cask t3-code`.
- Conductor: Mac app, one git worktree workspace per task, runs Claude Code, Codex, Cursor, and OpenCode, with setup scripts, diff review, and PR flow ([docs](https://www.conductor.build/docs)). Closed source; popularity unverified.
- HumanLayer app: tasks with phase-aware workflows, daemons on remote hosts, free for up to three people per the WSFF post.
- Codex app: native worktrees, scheduled tasks, browser previews, and `/review` on ChatGPT plans ([pricing table](https://learn.chatgpt.com/docs/pricing)).
- cmux by Manaflow: Ghostty-based terminal with vertical tabs and agent notifications. 28,651 stars.
- Claude Squad (8,719 stars, last push 2026-08-20) and Crystal, now Nimbalyst (3,130 stars, last push 2026-02-26): terminal and desktop worktree managers. Both are slowing.
- Kun Chen's `firstmate` (one liaison agent dispatches a crew in tmux worktrees) and `treehouse` (pooled worktrees with build caches kept).
- Steve Yegge's Gas Town: 20 to 30 agents with mailboxes and a Beads ledger. Overkill for solo work.
- Vibe Kanban (BloopAI, 28,567 stars) is sunsetting. The README links a shutdown announcement and the last README change is 2026-04-24. Do not adopt it.
- Recommendation: stay on T3 Code. It already covers what Conductor and the kanban boards sell, and the t3-dev-loop's `tools.md` holds the gotchas. Use a GitHub Project board if the user wants the kanban view.

### Handoff, memory, and context

- Matt `/handoff` (installed): writes a portable handoff doc to `$TMPDIR` and references artifacts instead of copying them. Matt's in-progress `claude-handoff` starts a background agent with it via `claude --bg`, so Claude Code only.
- Matt's phase-boundary rules in `ask-matt/PHASE-BOUNDARIES.md`: continue, clear, handoff, subagent, or compact, chosen at each boundary.
- HumanLayer artifacts: numbered documents per phase under `.agents/artifacts/<task>/`, with decisions written into the document before switching sessions. They recommend not committing them.
- Beads (Steve Yegge, now `gastownhall/beads`, 28,423 stars): a dependency graph issue tracker for agents with `bd ready` and claims. It duplicates GitHub sub-issues for a solo dev.
- claude-mem (Alex Newman, 110,492 stars): captures session activity, compresses it, and injects it later. Basic Memory (4,451 stars) does similar through Markdown files.
- Kun's `backpass`: proposes `AGENTS.md` and skill edits from closed transcripts, each backed by quotes from two sessions. 1,457 stars.
- The user's own vault wiki and the `wikimemory` project already fill the cross-project memory slot (see [llm-wiki-research.md](../llm-wiki-research.md)).
- Recommendation: memory lives in the repo as the glossary, ADRs, specs, and tickets, and T3 threads carry the handoff. Skip claude-mem. Ambient injection undercuts Theo's and Matt's point that stale context steers the next task. Try `backpass` or Matt's `/retro` as the only feedback loop on `AGENTS.md`.

### Skill collections and discovery

- Collections worth knowing, by stars: Superpowers 311,095; `mattpocock/skills` 309,999; `anthropics/skills` 186,692 (also hosts the Agent Skills spec, see [agentskills.io](http://agentskills.io)); `ui-ux-pro-max` 144,202; `addyosmani/agent-skills` 112,750; Impeccable 100,257; `emilkowalski/skills` 52,955; `openai/skills` 28,468; `phuryn/pm-skills` 27,630; `cursor/plugins` with pstack 15,118; `humanlayer/skills` 5,549.
- Discovery: the `skills` CLI from Vercel Labs (`npx skills add <owner/repo>`, 37,775 stars, supports about 80 agents) and the [skills.sh](https://skills.sh) directory. The user's installed `find-skills` comes from `vercel-labs/skills`, and their `~/.agents/.skill-lock.json` is that CLI's lock file.
- Matt's `ask-matt`, pstack's `/poteto-help`, and Addy's `using-agent-skills` are routers inside a collection.
- Caution from Kun: popular skills "should prove that their workflow improves outcomes before being installed by default". Installing two whole methodologies that both auto-trigger, such as Superpowers and pstack, will make them fight over the same task.

### Other day-to-day tools

- Voice input: Wispr Flow works in any app, knows developer terms, and tags files in Cursor. Free gives 2,000 words a week on desktop; Pro is $12 a month yearly. Transcription is always cloud, and model training is on by default on Free and Pro until you turn it off ([pricing](https://wisprflow.ai/pricing), [developers](https://wisprflow.ai/developers)). ChatGPT plans also list voice dictation in Codex.
- Agent-friendly CLIs: Kun Chen's AXI principles and `gh-axi` and `chrome-devtools-axi` wrappers claim lower token cost than MCP on his own benchmarks ([axi](https://github.com/kunchenguid/axi)).
- Terminal setup: see [terminal-setup-guide.md](../terminal-setup-guide.md) and [terminal-workflows.md](../terminal-workflows.md).
- Demo capture and build in public: see [build-in-public/](../build-in-public/), especially `polished-ui-demo-tools-used-on-x-2026.md` and `build-in-public-ui-capture-setup-for-x-2026.md`. T3's preview recording covers quick clips for PR evidence.
- Agent harness background: see [agent-harness-research/](../agent-harness-research/) and [github-cloud-agents-guide.md](../github-cloud-agents-guide.md).

## Draft end-to-end flow

Human gates are the red nodes. Tools sit in brackets in each node.

```mermaid
flowchart TD
    I["Idea<br/>[grill-me, vault inbox note]"] --> G1{{"Gate 1: build it?<br/>kill criterion written"}}
    G1 -->|no| X[Archive idea]
    G1 -->|yes| S["Grill in repo, then spec<br/>[grill-with-docs, to-spec, GLOSSARY.md, ADRs]<br/>[cross-provider spec critique via T3 delegate]"]
    S --> D{"User-facing or<br/>architecture change?"}
    D -->|UI| U["Design variants<br/>[Impeccable PRODUCT.md and DESIGN.md]<br/>[Matt or Emil prototype, T3 preview]"]
    D -->|architecture| H["System design section<br/>[HumanLayer system design, statechart]"]
    D -->|neither| T
    U --> G2{{"Gate 2: approve spec<br/>and design together"}}
    H --> G2
    G2 --> T["Breakdown into sub-issues with blocked-by<br/>[to-tickets, GitHub Issues, gh]"]
    T --> L["Per ticket: own T3 thread and worktree<br/>program design if it crosses a module<br/>[HumanLayer program design, architect, tdd seams]"]
    L --> B["Build one vertical slice<br/>[implement, tdd, T3 Check script]<br/>[AFK only with a stop condition: gnhf or schedule_task]"]
    B --> V{{"Gate 3: watch the slice work<br/>[T3 preview, verify skill, holdout scenarios]"}}
    V -->|fails| B
    V --> R["Checks and reviews<br/>[pre-commit, CI, code-review, one cross-provider delegate]<br/>[PR bot: Codex review or CodeRabbit]<br/>[fix loop, max 3 rounds]"]
    R --> P["Open PR<br/>[pr template, unslop, T3 link and watch]"]
    P --> G4{{"Gate 4: merge decision<br/>one-way or two-way door"}}
    G4 -->|changes| B
    G4 -->|merge| M["Squash merge, T3 settles thread<br/>[ruleset: PR required, 0 approvals, checks]"]
    M --> Q{"More tickets on<br/>the frontier?"}
    Q -->|yes| L
    Q -->|no| RT["Retro<br/>[retro or backpass: mistakes become checks]"]
    RT --> I

    classDef gate fill:#fdd,stroke:#c00,color:#000
    class G1,G2,V,G4 gate
```

Tools that plug in at any point, not drawn: `/handoff` and `/wait-what` at phase boundaries, `show-me` for any explanation, Wispr Flow for long prompts, `/research` delegates for side questions, Plannotator or Lavish when reviewing an HTML artifact with comments.

## Gaps

- Greenfield project setup. No popular skill takes a new side project from an empty repo to a working base: stack choice, `ARCHITECTURE.md`, T3 scripts, CI, pre-commit, ruleset, and the Matt skills config. The t3-dev-loop's step 1 covers only the T3 part. The user would write this as the solo loop's step 1.
- Glue between Matt's tickets and T3 threads. Matt's skills assume one Claude Code or Codex session that clears context between tickets. T3 gives one thread and worktree per ticket. Nobody publishes the bridge: read the frontier with `gh`, launch a thread per ready ticket with the right brief, and close the ticket on merge.
- Design as a step between spec and tickets. Impeccable, Emil's skills, and prototype skills each cover a piece, and HumanLayer shows the order in prose, but no skill runs "spec, then variants, then pick, then record in spec" as one step.
- Idea validation for hobby projects. `pm-skills` is built for PMs in companies with users and experiments. A side project needs a five-minute version: problem, smallest version, kill criterion.
- Holdout scenarios for solo work. StrongDM's idea has no small published implementation that I found.
- Release and deploy. None of the named collections covers deploy hooks for a personal project beyond Addy's `shipping-and-launch` checklist, which I did not read in full.
- Cost visibility. Kun's `quota-axi` shows subscription windows, but nothing in the loop tracks spend per project.

## Open questions for the grilling session

1. Skill shape. Options: (a) a new self-contained `solo-dev-loop` skill; (b) a thin skill that names Matt's skills per step and adds only the T3 glue, the way t3-dev-loop names T3 tools; (c) fork Matt's skills and edit them. Recommended: (b). It keeps upstream updates and puts the user's work where the gaps are.
2. Upstream updates. Options: (a) update all Matt skills now and accept `GLOSSARY.md`; (b) pin the current installs; (c) update and keep `CONTEXT.md` by local edit. Recommended: (a), and run `npx skills` updates before each new project.
3. Which extra upstream skills to install. Options: Matt's `to-tickets`, `implement`, `tdd`, `pr`, `retro`, `implement-spec`, `diagnosing-bugs`, `setup-pre-commit`; Addy's `idea-refine` and `documentation-and-adrs`; Impeccable; Emil's `break-ui`. Recommended: Matt's first six now, the rest only when a project needs them. No second whole methodology such as Superpowers or pstack's auto mode.
4. Tracker. Options: GitHub Issues, local `.scratch/` Markdown, Linear, Beads. Recommended: GitHub Issues for any repo with a GitHub remote; `.scratch/` for throwaway repos.
5. Hierarchy depth. Options: (a) epic, feature, issue; (b) spec issue with ticket sub-issues; (c) flat tickets. Recommended: (b), with a `/wayfinder` map issue on top only for foggy greenfield efforts.
6. Spec format. Options: Matt `/to-spec`; HumanLayer PRD then technical design; Kiro EARS; Spec Kit or OpenSpec files in the repo. Recommended: Matt `/to-spec` plus a Success line and EARS acceptance criteria, stored as the parent issue.
7. HLD and LLD. Options: (a) HumanLayer's system design and program design sections, written only when a spec changes contracts or a ticket crosses a module; (b) always write both; (c) skip and rely on review. Recommended: (a).
8. Design step. Options: (a) after spec, before tickets, only for UI work; (b) before the spec; (c) inside each ticket. And which design system file owner: Impeccable or `ui-ux-pro-max`. Recommended: (a) with Impeccable, since there is already a vault guide for it.
9. Who owns worktrees during implementation. Options: (a) T3 owns one thread and worktree per ticket, sequential; (b) Matt `/implement-spec` runs parallel subagents and worktrees inside one T3 thread; (c) mix by spec size. Recommended: (a). Theo's evidence and the user's T3 tooling both point there; revisit (b) once a spec has four or more independent tickets.
10. TDD stance. Options: (a) Matt's TDD at agreed seams for every ticket; (b) Kun's view, where human-approved end-to-end scenarios are the proof and agent unit tests are optional; (c) both, with seams agreed and a small human-approved scenario list. Recommended: (c).
11. AFK runs. Options: none; `gnhf`; T3 `schedule_task`; pstack autonomous run. Recommended: T3 `schedule_task` or `gnhf` only for tasks with a measurable stop condition, branch only, never merged without Gate 4.
12. Local gate. Options: Husky pre-commit; `no-mistakes` pre-push; T3 Check script only. Recommended: pre-commit hooks plus CI on every project, and a one-project trial of `no-mistakes`.
13. PR bot. Options: Codex review, CodeRabbit, Greptile Starter, Bugbot, none. Recommended: depends on the user's personal subscriptions. Codex review if they have ChatGPT Plus; CodeRabbit for public repos; otherwise in-session reviews only.
14. Public or private repos, and GitHub Pro. A ruleset on a private repo needs GitHub Pro. Options: (a) make side projects public; (b) pay for Pro; (c) private on Free, unenforced PR discipline. Recommended: (a) where there is nothing secret, since it also unlocks free CodeRabbit.
15. Ship mode. Options: PR plus self-merge always; direct push always; PR for code and direct push for docs. Recommended: the last.
16. Human gates. Options: keep t3-dev-loop's full set; the four in the diagram; fewer. Recommended: the four. Confirm Gate 3 is "watch it work in the preview", not a per-test-case verdict.
17. Drafts and commit approvals. Options: keep the drafts gate for every push; keep it only for writes other people see (releases, deploys, public posts, comments on others' repos); drop it. Recommended: the middle option, plus squash merges so the per-commit plan in `git.md` goes away.
18. Memory. Options: repo artifacts plus the vault wiki; add claude-mem; add Beads. Recommended: repo artifacts plus the wiki.
19. Retro loop. Options: Matt `/retro` after each spec; pstack `/correct`; Kun's `backpass`; the t3-dev-loop's "Refining this skill" section. Recommended: `/retro` after each finished spec, with the refine section kept for the skill itself.
20. Factory automation. Options: none; one nightly `/improve-codebase-architecture` task that files a ticket; a full triage, implement, review chain. Recommended: none until two projects run the manual loop well, then the nightly ticket-filing task.
21. Session environment. Options: T3 Code only; add Conductor, cmux, or the HumanLayer app. Recommended: T3 Code only.
22. Voice input. Options: Wispr Flow free tier with training off; Codex dictation; none. Recommended: try Wispr Flow's free tier on personal machines only, with training and cloud storage off.
23. Where ideas and specs live before a repo exists. Options: vault `01_Inbox`; a scratch repo; a GitHub issue in a personal "ideas" repo. Recommended: vault inbox until Gate 1 passes, then the repo.
24. Status mode output. Options: (a) read-only report; (b) report plus a suggested next step, such as "ticket #12 is ready, start it?"; (c) report plus acting on the next step without asking. Recommended: (b), with "waiting on you" at the top. Read pstack `/ketchup` first, since it reports what changed and what waits on the user.
25. Where decisions live. Options: (a) ADR files in `docs/adr/`; (b) a decisions section on each spec issue; (c) both, with ADRs only for decisions that span specs. Recommended: (c). The ADR bar drops from "hard to reverse" to "I'd want to explain this later".
26. Decision ownership. Which decisions the user makes and which the agent can make and report in the PR body. Options to weigh: anything touching contracts, schemas, dependencies, or scope goes to the user; naming, internal structure, and test layout stay with the agent. Recommended: settle the list in the grilling session and write it into the skill.
27. Product decisions. Options: (a) ADRs for scope cuts, out-of-scope items, and the kill criterion; (b) keep them in the spec issue only. Recommended: (b) for decisions about one spec, (a) when a cut changes what the project is.
28. Detecting "in progress". Options: (a) branch naming convention tied to the issue number; (b) a label the skill sets and clears; (c) a T3 thread linked to the issue. Recommended: (a) as the source, with (c) shown when present, since labels drift when a step is skipped.

## Sources

### Local files read

- `~/.agents/skills/t3-dev-loop/SKILL.md`, `tools.md`, `git.md`
- `~/.agents/.skill-lock.json` (provenance of installed skills)
- Installed skills in `~/.agents/skills/`: `ask-matt`, `grill-me`, `grill-with-docs`, `grilling`, `to-spec`, `wayfinder`, `handoff`, `improve-codebase-architecture`, `setup-matt-pocock-skills`, `teach`, `wait-what`, `domain-modeling`, `codebase-design`, `code-review`, `prototype`, `research`, `show-me`, `visual-pr`, `writing-for-agents`, `unslop`, `find-skills`
- Vault: [gh-speckit-how-to.md](../gh-speckit-how-to.md), [impeccable-tool-guide.md](../impeccable-tool-guide.md), [design-engineering-in-modern-software.md](../design-engineering-in-modern-software.md), [github-cloud-agents-guide.md](../github-cloud-agents-guide.md), [terminal-workflows.md](../terminal-workflows.md), [agent-harness-research/](../agent-harness-research/), `wiki/index.md`

### Matt Pocock

- https://github.com/mattpocock/skills
- https://github.com/mattpocock/skills/releases
- https://github.com/mattpocock/skills/blob/main/skills/engineering/ask-matt/SKILL.md
- https://github.com/mattpocock/skills/blob/main/skills/engineering/to-tickets/SKILL.md
- https://github.com/mattpocock/skills/blob/main/skills/engineering/implement/SKILL.md
- https://github.com/mattpocock/skills/blob/main/skills/engineering/implement-spec/SKILL.md
- https://github.com/mattpocock/skills/blob/main/skills/engineering/tdd/SKILL.md
- https://github.com/mattpocock/skills/blob/main/skills/engineering/pr/SKILL.md
- https://github.com/mattpocock/skills/blob/main/skills/engineering/retro/SKILL.md
- https://github.com/mattpocock/skills/blob/main/skills/engineering/triage/SKILL.md
- https://github.com/mattpocock/skills/blob/main/skills/misc/setup-pre-commit/SKILL.md
- https://github.com/mattpocock/skills/blob/main/skills/in-progress/software-factory/SKILL.md
- https://github.com/mattpocock/skills/blob/main/skills/in-progress/software-factory/EXAMPLE-TASKS.md
- https://github.com/mattpocock/skills/blob/main/skills/in-progress/loop-me/SKILL.md

### HumanLayer and Dex Horthy

- https://github.com/humanlayer/skills
- https://github.com/humanlayer/skills/blob/main/plugins/rpi/skills/rpi/SKILL.md
- https://github.com/humanlayer/skills/blob/main/plugins/rpi/skills/rpi/references/workflow.md
- https://github.com/humanlayer/skills/blob/main/plugins/show-me/skills/show-me/SKILL.md
- https://github.com/humanlayer/skills/tree/main/plugins/design-control-loop
- https://github.com/humanlayer/skills/tree/main/plugins/build-iterated-agentic-loop
- https://github.com/humanlayer/humanlayer
- https://github.com/humanlayer/humanlayer/blob/main/apps/docs/guide/skills-workflows.md
- https://github.com/humanlayer/humanlayer/blob/main/apps/docs/explanation/workflow-phases.md
- https://github.com/humanlayer/humanlayer/blob/main/apps/docs/release-notes.md
- https://github.com/humanlayer/advanced-context-engineering-for-coding-agents/blob/main/ace-fca.md
- https://github.com/humanlayer/advanced-context-engineering-for-coding-agents/blob/main/wsff.md
- https://github.com/humanlayer/12-factor-agents
- https://www.youtube.com/watch?v=Ib5GBkD555M (WSFF keynote, not watched; cited from wsff.md)

### Theo Browne and T3 Code

- https://github.com/pingdotgg/t3code
- https://t3.codes/
- https://www.youtube.com/watch?v=xJaMTo2YgO8
- https://rosetta.to/u/t3dotgg/how-i-code-with-ai-changed-a-lot (secondary transcript)

### Kun Chen

- https://github.com/kunchenguid
- https://github.com/kunchenguid/kun/blob/main/TOOLS.md
- https://github.com/kunchenguid/kun/blob/main/OPINIONS.md
- https://github.com/kunchenguid/no-mistakes
- https://kunchenguid.github.io/no-mistakes/
- https://github.com/kunchenguid/gnhf
- https://github.com/kunchenguid/gnhf/blob/main/skills/gnhf/SKILL.md
- https://github.com/kunchenguid/firstmate
- https://github.com/kunchenguid/treehouse
- https://github.com/kunchenguid/lavish-axi
- https://github.com/kunchenguid/backpass
- https://github.com/kunchenguid/vision
- https://github.com/kunchenguid/axi

### Lauren Tan (poteto)

- https://github.com/cursor/plugins/tree/main/pstack
- https://github.com/cursor/plugins/blob/main/pstack/plugin.json
- https://github.com/cursor/plugins/blob/main/pstack/skills/unslop/SKILL.md
- https://github.com/cursor/plugins/blob/main/pstack/docs/guide/04-design.md
- https://github.com/cursor/plugins/blob/main/pstack/docs/guide/06-verify-and-ship.md
- https://github.com/cursor/plugins/blob/main/pstack/docs/guide/07-overnight.md

### Other practitioners and skill collections

- https://github.com/obra/superpowers
- https://github.com/addyosmani/agent-skills
- https://github.com/emilkowalski/skills
- https://github.com/phuryn/pm-skills
- https://github.com/deanpeters/Product-Manager-Skills
- https://github.com/nextlevelbuilder/ui-ux-pro-max-skill
- https://github.com/pbakaus/impeccable
- https://github.com/Dammyjay93/interface-design
- https://github.com/anthropics/skills
- https://github.com/openai/skills
- https://github.com/vercel-labs/skills
- https://skills.sh
- http://agentskills.io
- https://ghuntley.com/ralph/
- https://github.com/ghuntley/how-to-ralph-wiggum
- https://github.com/snarktank/ralph
- https://github.com/gastownhall/beads
- https://github.com/gastownhall/gastown

### Software factories

- https://factory.strongdm.ai/
- https://github.com/strongdm/attractor
- https://simonwillison.net/2026/Feb/7/software-factory/
- https://www.danshapiro.com/blog/2026/01/the-five-levels-from-spicy-autocomplete-to-the-software-factory/
- https://simonwillison.net/2026/Jan/28/the-five-levels/
- https://openai.com/index/harness-engineering/
- https://factory.com/news/software-factory
- https://docs.factory.com/missions/overview
- https://docs.factory.com/missions/planning
- https://docs.factory.com/missions/reference

### Spec-driven development and design

- https://github.com/github/spec-kit
- https://github.com/Fission-AI/OpenSpec
- https://kiro.dev/docs/specs/
- https://kiro.dev/docs/specs/feature-specs/
- https://kiro.dev/docs/specs/quick-spec/
- https://github.com/bmad-code-org/BMAD-METHOD
- https://developers.figma.com/docs/figma-mcp-server/
- https://help.figma.com/hc/en-us/articles/39216419318551-Get-started-with-the-Figma-MCP-server
- https://code.claude.com/docs/en/best-practices
- https://academy.claude.com/courses/claude-code-101/the-explore-plan-code-commit-workflow
- https://www.anthropic.com/research/claude-code-best-practices

### Trackers and shipping

- https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/adding-sub-issues
- https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/creating-issue-dependencies
- https://github.blog/changelog/2025-08-21-dependencies-on-issues/
- https://github.blog/changelog/2026-06-10-manage-sub-issues-types-and-dependencies-from-github-cli/
- https://linear.app/pricing
- https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets
- https://docs.github.com/enterprise-server@3.12/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets
- https://docs.github.com/en/get-started/learning-about-github/githubs-plans

### Reviewers

- https://docs.coderabbit.ai/management/plans
- https://www.coderabbit.ai/pricing
- https://www.coderabbit.ai/oss
- https://www.greptile.com/pricing
- https://www.greptile.com/docs/account/billing-seats
- https://cursor.com/bugbot
- https://cursor.com/blog/may-2026-bugbot-changes
- https://cursor.com/pricing
- https://learn.chatgpt.com/docs/third-party/github
- https://learn.chatgpt.com/docs/pricing
- https://code.claude.com/docs/en/code-review
- https://code.claude.com/docs/en/code-review-costs
- https://claude.com/resources/articles/code-review
- https://github.com/anthropics/claude-code-action

### Productivity tools

- https://www.conductor.build/docs
- https://www.conductor.build/docs/concepts/workspaces-and-branches
- https://github.com/BloopAI/vibe-kanban
- https://github.com/smtg-ai/claude-squad
- https://github.com/stravu/crystal
- https://github.com/manaflow-ai/cmux
- https://github.com/backnotprop/plannotator
- https://github.com/thedotmack/claude-mem
- https://github.com/basicmachines-co/basic-memory
- https://wisprflow.ai/pricing
- https://wisprflow.ai/developers

### Not verified

- Conductor's popularity and pricing. Closed source, and I did not find a primary number.
- Kun Chen's eval results on agent-written tests. Reported in his own `OPINIONS.md`; I could not rerun them.
- StrongDM's factory results after June 2026. Dex reports only sparse updates.
- Cursor's pricing page as fetched lists X and Grok plan tiers next to Cursor features. That surprised me, and I did not confirm which tier includes Bugbot for an individual account.
- Theo's workflow is quoted from a third-party transcript of his video, not the video itself.
- I read the README and skill list of Superpowers, Addy Osmani's skills, `pm-skills`, `ui-ux-pro-max`, and Emil Kowalski's skills, not every skill body.
- Deploy and hosting hooks for solo projects were not researched.
