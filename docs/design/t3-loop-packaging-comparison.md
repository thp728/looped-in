# Solo-dev-loop packaging and T3 comparison

The accepted solo design deliberately differs from the current T3 workflow. Q180 supersedes Q171: source belongs in `thp728/looped-in`, with dotfiles installing a pinned release tag. Q172 still requires retained project-selected versions. Q173 selects references to separately installed Impeccable and Emil packages as-is; Q174 places installation in the eventual dotfiles setup, not this Mac now. Accepted decisions live in [flow.md](flow.md).

Inspected 2026-11-05. The dotfiles repo is being developed in parallel; these are observations of its current files, not final distribution guarantees. Decisions remain authoritative in [flow.md](flow.md).

## Dotfiles evidence

The source at `~/repos/dotfiles/home/dot_agents/skills/dotfiles/SKILL.md` describes a chezmoi source rooted at `home/`, with a portable skill already tracked in that directory. It separates portable content from work-only content. Its sync process re-adds ordinary live files; templates are edited at their source. Machine answers live outside the repository.

This provided the earlier precedent for source in dotfiles, superseded by Q180. Dotfiles now supplies distribution rather than canonical source ownership. It does not provide an existing skill release selector or prove native Windows support. Inspected maintenance helpers are POSIX shell scripts; the documented personal environment includes WSL plus a small Windows layer. Loop must still work natively on Windows under Q139/Q169. No change to dotfiles, remote publication, or cross-device deployment occurred.

## Existing T3 workflow comparison

Source inspected: `~/.agents/skills/t3-dev-loop/SKILL.md`. This is a comparison of local instructions, not a runtime test.

| Existing T3 behavior | Accepted solo behavior |
|---|---|
| Central skill-owned project context | Project-owned settings and one authoritative home, Q29/D21 |
| Worktrees and cross-provider planning/review | Optional worktrees, sequential issues, fresh same-provider review allowed, Q92/Q138/Q158/Q163 |
| Review uncommitted changes | Review the checkpoint commit after manual acceptance, Q100/Q137 |
| Fix blocker/should-fix findings automatically | Tejas selects findings to fix, Q101/Q164 |
| T3-specific thread/status machinery | Portable status from recorded evidence, Q130/Q136/Q155 |
| T3 setup scripts | Separate workflow adoption from application bootstrap, Q8/Q72 |
| Temporary tests removed after review fixes | Retain meaningful regression coverage according to Q89 |

Q154 already adopts useful housekeeping, changed-file links, scenario test-data preparation, and squash-message conventions. No additional behavior from the T3 skill is automatically adopted. Its team-oriented full-comment reporting need not become a new solo requirement; current revision and approval checks remain necessary.

## Packaging alternatives considered

The following records the alternatives presented, not pending decisions or a second decision authority.

- Q171: canonical source directly in dotfiles versus a separate package repository installed by dotfiles. Direct source has an existing local precedent; a separate repository creates an additional release process.
- Q172: retain versioned instruction bundles so projects can stay on a tested release, versus one installed version with explicit project migration on mismatch. A manifest alone cannot preserve executable old instructions after a global overwrite. Q21 currently allows projects to remain on a working release.
- Q173: use selected pinned Impeccable references with loop-supplied context initially, versus integrating its full launcher after resolving context ownership and download/version behavior. Selected references are adapted guidance, not equivalent to executing the complete package.

Concrete settings filenames and formats can be chosen during implementation if they preserve accepted ownership and behavior. Exact upstream pins and Windows execution evidence remain required before declaring the package supported.
