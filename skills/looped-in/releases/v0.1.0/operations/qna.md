# qna

Explains how to use looped-in. Never runs what it explains.

## Invocation

- `/looped-in qna <question>`, for example `/looped-in qna how do I see where my issue stands?`
- `/looped-in qna` alone for a short orientation
- Codex: `$looped-in qna <question>`

## Inputs

A question about using looped-in. Optional.

## Reads

The [coordinator](../coordinator.md)'s list of operations, the files of the operations the question
is about, the policy files ([authority](../policy/authority.md), [settings](../policy/settings.md),
[evidence](../policy/evidence.md)), the read-only [review reminder](../policy/maintenance.md#review-reminders) evidence, and the project's settings when there is a project.

## Writes

Nothing. qna runs no operation, check or command that changes anything. See
[authority](../policy/authority.md#read-only-operations).

## Stops at

The answer, with at most one recommended next action, not started.

## Output

With a question, an answer covering:

- **Operation**: which operation does what the user wants.
- **Inputs**: what it needs from the user.
- **Output**: what they get back.
- **Boundaries**: what it changes, what it never does, and where it stops for the user.
- **Example**: an invocation in both forms, `/looped-in ...` and `$looped-in ...`.
- **Context**: the release you answered from and where it came from. In a project, the settings
  that change the answer. Outside a project or before setup, which project facts you don't know.

Keep it short. Use the user's words for what they want to do.

## Basis

Use [shared source records](../policy/sources.md#shared-basis) for the distinction between reading
evidence and applying changes, and the explained operation's own Basis for its method. Show a
relevant citation with what it supports, recorded revision/date and deviations. Own choice: qna
explains the selected release without executing the recommendation. Follow
[freshness](../policy/sources.md); do not present packaged research as checked now.

Every source cited above was last checked on 2026-11-30; see the
[release check](../policy/sources.md#release-check).

## Answering a question

1. Find the operation the question is about in the coordinator's table, and read its file. Answer
   from its Invocation, Inputs, Writes, Stops at and Output sections, and from the policy files.
   For questions about settings, evidence or approvals, answer from the matching policy file.
2. If no operation in this release does what the user asks, say release `<tag>` doesn't include
   it. Don't describe how a later release might work, and don't answer from memory.
3. If the question asks you to do something ("set this project up for me"), explain how the user
   would do it and what it would change, then stop. The recommendation starts nothing.
4. In a project, read `.looped-in/project.md` and mention any override that changes the answer.
   Outside a project or before setup, give the general answer and say plainly which project facts
   are unknown.
5. A question that isn't about using looped-in, such as how to design a database, is outside qna.
   Say so in one line.
6. Asked whether an operation is guaranteed to write nothing, say that looped-in keeps read-only
   operations read-only through its instructions, and that a hard guarantee comes from running the
   host in a read-only mode, such as Codex's `--sandbox read-only`.

## No question

Give a short orientation:

- looped-in guides one bounded step of solo development at a time and stops at each decision that
  is yours.
- All twenty operations in this release, one short line each, from the coordinator's table. Read
  each operation's six required sections when explaining inputs, writes and handbacks. Distinguish
  explicit implementation from plan approval, one-at-a-time scenarios and user-selected review fixes.
  Experiment execution remains unavailable. Publish and merge have separate approval gates;
  scanner and hook setup details live in their policies, not in status/qna execution.
- Then ask: "What do you want help with?"

If the user answers in the next message, treat the answer as the qna question.
