<!-- Template for a project's AGENTS.md. Init fills the <> parts and drops this comment and the
markers. A new AGENTS.md gets the whole file. An existing one gets only the "## looped-in" section,
appended, without the line marked "new projects only". -->
# <project name>

<purpose, one or two sentences>

## looped-in

This project uses the looped-in workflow. Its settings are in `.looped-in/project.md`. Read them
before planning work or changing workflow files. Run `/looped-in` (Codex: `$looped-in`) to see where
work stands.

- <tracked project:> Scope and decisions live in the GitHub issues at <https://github.com/owner/repo/issues>. Work only on scope an approved issue covers.
- <local experiment:> Scope lives in the experiment's question in `.looped-in/project.md`. Work only on what it asks.
- <new projects only:> The stack isn't chosen yet. Add no framework, package or app folder until a design decision names it.
- Secret values go in <`.env.local` | the project's ignored env file>, which git ignores. `.env.example` lists names only. Never put a secret value in chat, an issue, a commit or a tracked file.
- looped-in proposes edits to these instructions at a handback and changes nothing until you agree.
