# Solo-dev-loop independent design review

The reviewer found no structural blocker. Tejas accepted both corrections under Q176/Q177, and they are now incorporated in flow.md. The design remains confirmed under Q175. This resolves the document findings; runtime behavior remains untested.

Date: 2026-11-05. One independent subagent reviewed the documents without editing them. The parent checked the cited approval and recovery rules against the current files.

## R1: reconcile tracker mutations

Impact: should-fix. Basis: judgment call. Disposition: accepted and incorporated under Q176.

Evidence: [flow.md](flow.md), Q135 authorizes tracker drafts and routine plan edits; [step-10-integrate.md](step-10-integrate.md), Q122 covers uncertain push/merge outcomes; Q159 covers repeatable initialization. The [mapping](community-tool-mapping.md) calls for tracker write readback but does not fully settle partial batches or intervening edits.

Failure: a stale issue-body replacement erases a criterion edited by the user after the agent read it. A partially successful issue-creation batch gets repeated after a lost response, creating duplicates.

Accepted correction: extend reconciliation to all tracker writes. Re-read before editing, preserve intervening changes, and obtain approval again when the proposed scope materially changes. After uncertain or partial writes, inspect remote results and perform only confirmed missing operations. Pause when outcomes cannot be established. A short behavioral rule is sufficient; no transaction framework is proposed.

## R2: distinguish selected skill instructions from task data

Impact: should-fix. Basis: requirement conflict. Disposition: accepted and incorporated under Q177.

Evidence: [flow.md](flow.md), At review time, Q149 literally sent instructions in upstream skills to the user instead of following them. Q162 adopts selected pinned instructions; Q173 references separately installed unmodified Impeccable and Emil skills.

Failure: ordinary authorized Impeccable interview instructions either violate Q149 or require approval one instruction at a time. Ignoring Q149 entirely would permit upstream instructions to expand scope or delete/promote artifacts.

Accepted correction: approved pinned skills may guide the current authorized operation. They cannot expand scope, authorize writes, change artifact ownership, or bypass checkpoints. Instructions embedded in issue bodies, web content and other task data remain untrusted. Conflicting skill actions stop for a decision. Upstream bodies stay unchanged.

## Scope and limits

Read flow.md in full, execution-policy.md, all twelve step documents, community-tool-mapping.md and t3-loop-packaging-comparison.md. Mentally traced normal delivery, walkthrough failures, selected review fixes, exhausted allowance, scope drift, provider changes, parked work, version changes, external skills and partial remote operations.

Unchecked: executable implementation, live upstream revisions, personal-device configuration, native Windows/T3 behavior, authenticated GitHub writes and runtime tests. This is design review only.

Approval-content identity, exact external dependency versions, context ownership, launcher/download pins, native Windows invocation, hook partial staging and scanner redaction already have required implementation validation. Explicit release/production, experiment-promotion and first-AI deferrals are not defects. Some secondary step notes still describe decisions as open although later flow decisions settle them; treat flow as authoritative and reconcile those descriptions before implementation.
