# Integration tools

Use these exact versions for scanning and new hook setups. A version string alone does not
establish executable provenance. Installation is a separately approved bootstrap/repair action;
an operation never installs a missing tool implicitly. Preserve working existing hook managers.

| Tool | Source and revision | Interface and local choices |
|---|---|---|
| Gitleaks | [Gitleaks](https://github.com/gitleaks/gitleaks/releases/tag/v8.30.1), v8.30.1; [MIT license](https://github.com/gitleaks/gitleaks/blob/v8.30.1/LICENSE) | `gitleaks version`, `gitleaks git`. Read [secrets](policy/secrets.md) before scanning. Keep default detection rules, full redaction, explicit config/ignore inputs and complete selected-head coverage. |
| Lefthook | [Evil Martians Lefthook](https://github.com/evilmartians/lefthook/releases/tag/v2.2.2), v2.2.2; [MIT license](https://github.com/evilmartians/lefthook/blob/v2.2.2/LICENSE) | `lefthook version`, `lefthook install`, ordinary `git commit`. Read [hooks](policy/hooks.md) before setup or recovery. Sequential staged jobs, preservation tests, no force install. |

Sources and local CLI interfaces checked 2026-11-13. Release tags identify inspected source;
they are not immutable commit IDs. Upstream instruction bodies are not copied or invoked. The
config template is looped-in's own use of Gitleaks's documented default-rule extension.

Before using a downloaded executable record release URL, platform/architecture, asset name,
published checksum and actual checksum. Require equality, preserve upstream notices, and check
the actual binary version/help. Pin any package-manager dependency in the project's normal
lockfile. An unavailable compatible executable blocks dependent work; offer a scoped repair.
Do not install globally, substitute another version or claim native Windows compatibility from
an upstream Windows build alone. Apply [controlled updates](policy/sources.md#controlled-updates).

Gitleaks's default-branch maintenance notice was inspected during planning. It does not authorize
a successor or automatic upgrade. Recheck maintenance and compatibility at release/update time.
Other upstream workflow skills remain subject to their existing dependency/adoption gates.
