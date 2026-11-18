# Dependencies

Use these exact versions for scanning and new hook setups. A version string alone does not
establish executable provenance. Installation is a separately approved bootstrap/repair action;
an operation never installs a missing tool implicitly. Preserve working existing hook managers.

| Tool | Source and revision | Interface and local choices |
|---|---|---|
| Gitleaks | [Gitleaks](https://github.com/gitleaks/gitleaks/releases/tag/v8.30.1), v8.30.1; [MIT license](https://github.com/gitleaks/gitleaks/blob/v8.30.1/LICENSE) | `gitleaks version`, `gitleaks git`. Read [secrets](policy/secrets.md) before scanning. Keep default detection rules, full redaction, explicit config/ignore inputs and complete selected-head coverage. |
| Lefthook | [Evil Martians Lefthook](https://github.com/evilmartians/lefthook/releases/tag/v2.2.2), v2.2.2; [MIT license](https://github.com/evilmartians/lefthook/blob/v2.2.2/LICENSE) | `lefthook version`, `lefthook install`, ordinary `git commit`. Read [hooks](policy/hooks.md) before setup or recovery. Sequential staged jobs, preservation tests, no force install. |

Sources and local CLI interfaces checked 2026-11-13. On 2026-11-16 the public Git refs resolved
Gitleaks v8.30.1 to commit `83d9cd684c87d95d656c1458ef04895a7f1cbd8e`, and Lefthook v2.2.2
through tag object `85141db4e1fda882e2e7eadb7706f3ae44b177d3` to commit
`eb4e504b7c1d1ea6cb1fd29542431cb6d1a93a03`. Read the [file identities](dependency-files.md)
before verifying retained copies. This resolves source identity, not a signed build claim.
The config template is looped-in's own use of Gitleaks's documented default-rule extension.

Pin any package-manager dependency in the project's normal lockfile. Gitleaks, and any pinned
tool the project's package manager cannot provide, runs from PATH by its plain name. The user
installs it by a method they choose; looped-in installs nothing globally. Before relying on it,
resolve its path, check that `gitleaks version` (or `lefthook version`) reports exactly the pinned
version, and check its help for the flags used. Record the path and version. Its provenance is the
user's installer: if its SHA-256 equals a recorded executable digest in the
[file identities](dependency-files.md), say it matches; otherwise say it is not checksum-verified.
A missing tool or another version blocks dependent work: name the pinned version and point to its
release page as one way to install it. Do not substitute another version or claim native Windows
compatibility from an upstream Windows build alone. Apply
[controlled updates](policy/sources.md#controlled-updates).

Gitleaks's default-branch maintenance notice was inspected during planning. It does not authorize
a successor or automatic upgrade. Recheck maintenance and compatibility at release/update time.
Other upstream workflow skills remain subject to their existing dependency/adoption gates.

## Architecture review dependencies

[Matt Pocock skills](https://github.com/mattpocock/skills/tree/5863806dd4e15c63174bee4e7515a4256792ecfa),
immutable commit `5863806dd4e15c63174bee4e7515a4256792ecfa`, checked 2026-11-14.
MIT, copyright 2026 Matt Pocock; retain [LICENSE](https://github.com/mattpocock/skills/blob/5863806dd4e15c63174bee4e7515a4256792ecfa/LICENSE)
with every installed copy. This release references external files unchanged and does not include
or install their bodies. Installation has separate scope. Keep each selected release's compatible
revision available instead of overwriting its only copy.

Relative to the external package root, required complete directories are:

| Directory | Required files |
|---|---|
| `skills/engineering/improve-codebase-architecture/` | SKILL.md, HTML-REPORT.md, agents/openai.yaml |
| `skills/engineering/codebase-design/` | SKILL.md, DEEPENING.md, DESIGN-IT-TWICE.md, agents/openai.yaml |
| `skills/engineering/domain-modeling/` | SKILL.md, GLOSSARY-FORMAT.md, ADR-FORMAT.md, agents/openai.yaml |
| `skills/productivity/grilling/` | SKILL.md, agents/openai.yaml |

Use the explicit machine revision-bound root or task-supplied verified root under
[settings](policy/settings.md#maintenance-settings). Before loading, compare all required bytes
and LICENSE with the immutable source or previously verified manifest. Wrong/missing/ambiguous
files block the dependent action. Record the actual hashes in authorized evidence, or the reply
when read-only. A local lockfile folder hash or name alone does not establish upstream identity.
Main entry SHA-256: `35b03a3db61e0f5aa333ea59b54963e45a3d2ace6649b2ef4f9576603e2582a6`.
Never invoke an unpinned companion through an ambient same-named skill.

## Execution constraints

Read [architecture-review](operations/architecture-review.md) before invoking these files.
Explain these constraints and obtain the user's agreement for the current review scope:

- Explicitly load the verified entry/companions by path. Preserve `disable-model-invocation: true`
  and `allow_implicit_invocation: false`. If the host cannot load them, stop; don't rewrite flags.
- Existing CONTEXT.md glossary conventions need approved migration or the option remains blocked.
  Resolve conflicting glossaries first. Existing ADR paths/conventions and consequential-decision
  requirements remain authoritative; the upstream stricter ADR bar does not suppress needed records.
- Only one agreed fresh report-only explorer is part of review. Grilling's automatic fact delegates
  and design-it-twice's 3+ parallel agents need another scope/resource decision. No autonomous choice.
- Inline upstream writes become exact drafts and wait for approval. Temporary HTML also needs its
  exact approved draft. No source refactor follows from candidate selection.
- Generate escaped offline HTML with inline CSS/SVG. Omit upstream CDN Tailwind, Mermaid imports
  and loose-security script scaffold. Use approved host display or disclose it unavailable; no
  OS-specific opening command or new server. Temporary reports may contain private project details.

These are explicit execution deviations under looped-in authority, not upstream edits. An
additional conflict stops for a decision. The source and required companion contents were inspected;
that does not prove host dispatch, runtime compatibility, report safety or native Windows support.
Use [controlled updates](policy/sources.md#controlled-updates) before adopting a different revision.

## Other sources and excluded integrations

External UI/UX packages are excluded from this release pending later user selection. Use
[UX](operations/ux.md)'s own method; do not install or invoke an ambient design skill through it.

Other public links in operation Basis sections describe methods, not instructions to load an
upstream workflow. Their historical check dates and unknown revisions remain explicit. New
candidate source snapshots do not retrospectively establish the historical bytes consulted.
An adopted external instruction needs its complete pinned closure and compatibility evidence
before invocation. Keep ordinary Basis articles distinct from runtime dependencies.
