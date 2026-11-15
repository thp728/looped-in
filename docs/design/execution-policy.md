# Invocation boundaries and routing

Status: Q18 and Q128-Q129 accepted. No-parameter invocation is status-only. Q130-Q132 accept compact status reporting and handling of incomplete/conflicting evidence.

Related: [working flow](flow.md), [implementation](step-08-implement.md), [verification](step-09-verify-review.md), [integration](step-10-integrate.md).

## Settled constraints

- One unified entrypoint named `looped-in` under Q180, with invocation aliases scoped by that decision; the user should not memorize stage commands or their order.
- No AFK task selection or scheduled/self-started development. Explicitly started bounded work may finish and report, stopping at required input or approval.
- User owns substantive product/design choices. Routine implementation details can be handled within the approved design.
- User approves each manual scenario before the next one. All review findings are surfaced; user selects which to fix.
- Publication and merge have separate approvals. Direct-main exceptions require explicit commit/push approval.
- Per-project overrides and experiment/small-change/planned-feature routes are required. Issues are normally mandatory; local-only experiments have an explicit exception.
- Mandatory spec/standards review for every issue remains in force. Review depth and specialty passes fit scope/risk/usage.
- Voluntary stopping prompts an offer to write a handoff, not an automatic write. See Q126.

## No-parameter invocation

Accepted clarification under Q18: invoking the skill without parameters shows a project status report and does not advance any step. Treat this as a read-only entrypoint: inspect available project evidence and report, without initialization, implementation, checks that change state, tracker updates, or automatic resumption. It may recommend an action; recommendation is not execution authority. On an uninitialized project, report that state rather than silently initialize. Q130-Q132 establish report contents and degraded-evidence behavior.

## Q181: workflow Q&A

`/looped-in qna <question>` answers questions about using the workflow. Consult the selected version's instructions and relevant project settings when available. Explain the applicable operation, inputs, output, approval boundaries and a concrete invocation example. Outside a project, give general usage help; disclose missing or incompatible version/context rather than inventing project-specific facts.

With `qna` but no question, give a short orientation and ask what the user wants help with. Q&A is read-only and ends with the explanation or a clearly scoped recommendation. Starting that recommended action requires a subsequent instruction under Q128. It does not run checks, change settings, initialize resources or advance work. Bare `/looped-in` still means status only. Broader subject teaching belongs to the separately invoked teach toolkit.

## Q18: accepted bounded operations

Use a meaningful step with its internal routine work, not one permission prompt per tool call:

- Discovery, specification, UX, HLD, breakdown, and issue planning each produce a reviewable result and stop at unresolved user decisions. Reuse previously approved inputs.
- Once the user authorizes implementation of a reviewed issue plan, implement that issue and run relevant local checks. Pause for required input, material scope/design changes, or stalled attempts; finish with results ready for the manual walkthrough.
- During the walkthrough, present one scenario and wait for the user's result/approval before the next.
- Starting review authorizes the agreed review pass, ending with all findings for the user's decision. Selecting fixes authorizes those fixes and agreed affected verification/rechecks; manual scenarios still need the user's participation. New findings return for selection.
- Publication ends with the PR ready for the user's inspection. Merge occurs only after separate confirmation. Neither action authorizes release or another issue.
- Q211-Q216 implement that boundary with explicit publish scan preflight, exact local/remote
  subsets, full selected-head history coverage and separate guarded merge/content verification.
  Init scans only inside its approved initial-publication subset; hook setup belongs to bootstrap.
  Unknown outcomes reconcile before retry; integrated but unverified content leaves closure and
  cleanup pending. Slice 6 local tool/transport evidence cannot establish live GitHub/relay support.

This establishes the grouping of internal work within a step. It does not assume that acceptance of an artifact alone authorizes the next step. Transition wording is Q128.

## Q128: accepted next-step interaction

At a handback, state the current result and one recommended next action with its scope and stopping point. A clear instruction such as `continue` authorizes that stated action. If multiple plausible actions remain or the target/scope is unclear, clarify. Do not require the user to remember stage numbers. Do not treat a bare approval of a design choice as implicit permission to code, publish, or merge unless that action was explicitly part of the question being answered.

## Q129: accepted proportional routes

- Experiment: establish the question, success evidence, limits, and lightweight plan, then run the bounded experiment and report results. Local-only experiments may omit a remote issue under Q30. Promotion remains explicitly deferred under Q32.
- Small change: use an issue, clarify the change, inspect relevant context, make a concise plan, implement, verify/review, then use the configured integration route. Reuse settled product/UX/HLD decisions instead of recreating them.
- Planned feature: use applicable discovery, specification, UX, HLD, and breakdown before ready issue work. Existing projects reuse current artifacts unless the change affects them.

The agent recommends a route from actual uncertainty and consequences, explains skipped/combined stages briefly, and applies established project overrides. A small diff with sensitive behavior may need deeper preparation. No route silently drops mandatory issue review, scenario approvals, substantive decisions, or publication/merge approvals. Handling of explicit exceptions follows the existing scope/exception policy rather than inventing new hidden exemptions.

## Accepted status and evidence handling

| ID | Question | Accepted direction |
|---|---|---|
| Q130 | What should the status-only invocation show? | Keep it brief: current issue/branch and route, workflow position, completed verification and remaining work, blockers/decisions, and one recommended next action. Mark unknown or stale evidence. Offer detail on request rather than dump the backlog. |
| Q131 | What if durable records disagree? | Compare relevant code, issue/spec revisions, PR state, and verification identity. Explain contradictions; don't let a stale handoff override current evidence. Resolve factual differences by inspection, and ask the user when intended scope, approval, or priority remains ambiguous. Status mode reports gaps without repairing records. |
| Q132 | What if GitHub or another required context source is inaccessible? | Report available local status and missing remote evidence. Ask the user to check needed facts or restore access. Continue only explicitly requested work that can be meaningfully performed from available approved context; pause dependent actions and avoid guessing scope, approval, or remote outcomes. |

## Maintenance

Q217-Q220 add maintain, update, improve-instructions and architecture-review. Read the approved
[slice 7 plan](slice-7-plan.md). Reopening stays read-only status. Repairs, migrations and refactors
retain separate scope. Explicit update adoption requires behavior evidence before selection edits.
Reminder reads do not start reviews or change cadence. Voluntary stop offers a handoff only.

## Accepted write approvals and progress evidence

- Q135: GitHub writes that create or change scope share one combined draft per step result. The completion comment and closure ride on the Q113 or Q119 approval.
- Q136: fixed approval-comment, spec-revision, criterion-ID, and branch-name markers record workflow position. A gitignored per-issue state file holds mid-verification progress.
- Q137: verification, review, and the completion comment cite a checkpoint commit ID.

Full wording is in the [decisions table](flow.md#confirmed-decisions).

## Later scenario pass

Completed on 2026-11-04 through the design-review grilling from Q135 to Q161. Settled: durable state and artifact version identity under Q136/Q137, project setting conflicts under Q145, route changes under Q150, machines and projects under Q152, status versus catch-up under Q155, and shelving under Q156. Q132 covers inaccessible tracker links; Q21 and Q31 cover updates and self-improvement.

The 2026-11-04 answers add these pointers to the [decisions table](flow.md#confirmed-decisions):

- Q140: hierarchy labels retained alongside nesting; Q141: reviewer requirements confirmed, with compatibility and budget assessment left for mapping.
- Q143 and Q156: local checks/public-launch CI and shelving interpretations confirmed.
- Q157: fast pre-commit hooks and bootstrap timing accepted.
- Q158: new issue branch base and explicit stacking exception accepted.
- Q159: repeated and interrupted initialization accepted; existing Q122/Q132 cover uncertain remote results.
- Q160: resume from evidence after a provider switch accepted; provider loading requires implementation validation under Q169.
- Q161: repeated-failure and review-fix limits accepted, including package defaults and Q145 overrides. Q7 already requires a limit before metered spending.

Tool mapping and T3 comparison are complete; Q175 confirms the design. Q176 extends reconciliation to every tracker write, and Q177 allows approved pinned skills only within the current authorized operation. Both independent review findings are resolved in the design. Explicit deferrals remain in the flow document. No implementation, installation, or project initialization is authorized.
