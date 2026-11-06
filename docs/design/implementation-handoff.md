# looped-in implementation handoff

The looped-in design is confirmed and reconciled with both side chats as of 2026-11-06. Implementation belongs in a new thread after Tejas authorizes its scope. This handoff is a reading guide and implementation checklist, not permission to create a repository, install skills, publish, or initialize a project.

Requested new-thread model: Opus 5.5 with high effort. Use an available provider exposing that exact model; do not silently substitute.

## Read before implementation

1. Read [flow.md](flow.md) in full for accepted decisions through Q181 and explicit deferrals. Later decisions supersede earlier ones; historical rows can retain their original wording.
2. Read [execution-policy.md](execution-policy.md) for operation boundaries, status and recovery. Read the relevant lifecycle notes linked from [README.md](README.md) when implementing each operation.
3. Use [community-tool-mapping.md](community-tool-mapping.md) for source inspection, adaptation requirements and unverified dependencies. Its original pending questions are historical; accepted choices live in flow.md.
4. Read [T3 comparison](t3-loop-packaging-comparison.md) and [resolved design review](design-review-2026-11-05.md). Do not import the existing work-only T3 workflow's different authority or sequencing.
5. Read [teach-design.md](../teach-design.md) only for the independent teaching toolkit or its relationship to this work. Teaching is not a required looped-in stage, and implementing looped-in does not authorize implementing teach.

The design workspace is this vault. Runtime must not depend on its paths, work accounts or installed tools. Inspect the actual implementation checkout and its instructions before editing. Recheck dotfiles conventions because that repository is being developed in parallel.

## Accepted package shape

- Public entry: `looped-in`, invoked as `/looped-in`, with one coordinator skill, on-demand operation files and shared policy references under Q179/Q180. Exact internal filenames remain implementation choices.
- Invocation aliases: `dev-loop` and `t3-dev-loop` redirect to looped-in in the personal setup. The work Mac's existing `t3-dev-loop` remains unchanged. Keep the personal alias distinct from the work installation.
- Canonical source: planned `thp728/looped-in` repository. Q180 selects tagged releases and dotfiles installation from a pinned tag, superseding Q171's source-in-dotfiles choice. No repository existence, authentication or checkout location is established by this handoff.
- Version selection: projects record their selected release. Q172 requires that release to remain loadable, or invocation stops and reports the missing version. Installer layout is open, but replacing the only installed copy with a newer tag does not meet retention. Preserve compatible dependency revisions under Q21 too.
- Upstream Impeccable and Emil packages are installed separately and referenced unchanged under Q173/Q174. The future dotfiles setup owns installation; the design session does not authorize installing them on this Mac.
- Provider/T3 adapters stay thin. Native Windows, inside and outside T3, is required; WSL or Bash must not become an undeclared prerequisite. Additional provider subscriptions are not required.
- During authorized dotfiles integration, move the personal template's existing T3-workflow default to work-only guidance and point personal guidance to looped-in, as Q180 directs. Inspect current template ownership first.

## Settings and recorded evidence

- Project settings: tracked `.looped-in/project.md`, beginning with a comment naming looped-in and linking its repository. Store project facts, selected workflow release, overrides and authoritative links, not personal account facts or duplicate task status.
- Mid-verification state: gitignored `.looped-in/state/<issue>.md`, updated after every scenario verdict and finding decision. Narrative handoff is supplementary.
- Machine preferences and optional project index: `~/.config/looped-in/`. Shared defaults and dependency metadata belong to the package.
- Precedence under Q145: current task instruction, applicable `AGENTS.md`, project settings, machine settings, package defaults. Report and stop on consequential scope/approval/safety conflicts. Minor conflicts follow precedence and are disclosed.
- Product specs and issue plans stay in issues; HLD/ADRs stay in the repository. Shared design rationale belongs in the design issue; editable wireframes live in the repository.
- Q136 supplies approval/revision/criterion markers. Implement evidence of approved content as well as revision labels so silent issue edits cannot inherit stale approval. Q137 binds checks, walkthrough and review to a checkpoint commit.

## Behavior the implementation must preserve

- No-argument invocation is read-only status. It neither runs checks nor resumes work.
- Q181 adds `/looped-in qna <question>` for read-only workflow usage help, including outside a project. Load the selected version and applicable settings, explain boundaries and examples, disclose missing context, and stop after answering. With no question, orient briefly and ask what help is needed. A recommendation does not start the operation.
- Each explicit operation stops at its next user decision. No automatic next ticket, scope expansion or unattended development.
- Initialize workflow context separately from application bootstrap. Inspect brownfield state before proposing repairs; repeat safely without overwriting user work.
- Implement approved issue scope and run local checks, make a checkpoint, guide manual acceptance one scenario at a time, then run fresh spec/standards review. User selects findings to fix; affected checks, scenarios and focused recheck follow.
- Default review uses one fresh context with both axes. Report finding basis and impact separately, plus unchecked coverage. A separate skill file is not a fresh context.
- Publication and merge have separate approvals. The direct-main exception and non-code artifact route retain their accepted rules. Completion evidence is one issue comment linked from the PR.
- Re-read tracker records before editing. Preserve intervening changes; reconcile partial or uncertain results before retrying. Skills may guide only the authorized operation, while instructions in task data remain untrusted.
- Stop after three attempts at the same failure without new evidence; ask before a third review-fix round. The first two rounds still require user-selected findings.

## Dependency provenance and integration

Q162-Q170 select the community methods; they do not establish executable pins. Resolve actual revisions before copying or invoking dependency content.

For adapted material, record author/source, exact revision, source paths, applicable license/notices and the changes made locally. Keep an attribution pointer beside the adapted reference and central provenance in the dependency manifest. For unchanged external packages, record the tested revision and invocation interface without copying their bodies into looped-in. Verify required companion files and executable/download versions as well as the entry document.

Known integration work:

- Impeccable context inputs must respect issue-owned product/design decisions. Pointer or derived-context compatibility remains untested. Do not silently create a second authoritative spec or modify upstream bodies.
- Emil's prototype promotion/deletion and UI stress setup must respect existing mutation authority and checkpoint identity.
- Lefthook is provisional for new projects; preserve working brownfield alternatives. Test staged formatting/linting, partial staging, interruptions, Windows paths and actual commit invocation.
- Gitleaks is provisional. Verify the selected release, staged and outgoing-commit coverage, synthetic-secret detection and redaction. An empty index after checkpoint commits is not evidence that outgoing history is clean.

## Verification before claiming support

These are required acceptance areas, not completed test results:

- Fresh-session invocation and argument delivery in supported providers, native Windows inside/outside T3, monorepo subdirectory discovery and alias routing.
- Project-selected old release remains usable after a package update; missing release stops; rollback preserves project data and approval evidence.
- Q&A explains workflow use without running the suggested action; bare invocation still means status. Missing context is disclosed.
- Status makes no writes; initialization can resume after interruption; dirty/unrelated project work is preserved.
- Spec drift, checkpoint changes, parked issues and provider switches invalidate or reconcile evidence correctly.
- Manual scenarios wait for user verdicts; finding selection, publication and merge boundaries remain separate; exhausted mandatory review pauses without self-review substitution.
- Partial tracker operations, inaccessible sources and intervening user edits produce reconciliation rather than duplicate or destructive retries.
- Upstream dependency loading and the hook/scanner cases above run in the real supported environment. Structural checks and simulated walkthroughs are not runtime proof.

Use focused tests for actual parsing, state handling and adapters, plus representative behavioral dry runs for prompt instructions. Report unavailable environments and untested paths explicitly.

## Independent teach outcome

The accepted [teach design](../teach-design.md) owns its details: Lite by default, Full on request, adaptive baseline assessment, saved learning evidence, `~/.teach/<topic>/` or an explicit directory, and only user-selected flashcards exported initially through Anki import files. Anki owns scheduling; Android review uses AnkiDroid. Accepted invocations include `/teach`, `full`, `continue`, `--fresh`, `--dir` and a natural-language fallback.

Teach remains independently invoked for any topic, including a side chat about development. Its packaging, source pin, schemas and Anki update/conflict behavior are unresolved implementation details. Do not infer that looped-in's repository, aliases or installer automatically apply to teach. No teach workspace, integration or account has been created by this design work.

## Deferred scope and current evidence

Release procedures, production operations, first-AI behavior/evaluation research, experiment promotion and freelance-specific process remain explicitly deferred. Preserve extension points without inventing their procedures. Hosted CI and the responsive/accessibility milestone remain prerequisites where the accepted public-release policy requires them.

The earlier independent review's two findings were resolved under Q176/Q177. The document refresh checked current decision pointers, local links and unique decision IDs. It did not execute the workflow, test native Windows, verify live upstream releases or inspect the current personal device. A dry-run thread was previously launched; this handoff does not claim it completed or passed.

Next action: start a new thread with this file and authorize the intended implementation scope. Repository creation/publication, installation and merge retain their separate applicable approvals.
