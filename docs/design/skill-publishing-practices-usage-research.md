# Skill publishing, development practices, and usage budgets for looped-in

Research for `looped-in` (`~/repos/looped-in`, future public repo `thp728/looped-in`). Checked 2026-11-06.

## Bottom line

1. Publish looped-in as a plain GitHub repo with the skill in `skills/looped-in/` and immutable release tags. Install it on Tejas's machines with a chezmoi `archive` external pinned to a tag, and offer `npx skills add thp728/looped-in@<tag> --skill looped-in` to everyone else. Every plugin and installer replaces the whole skill folder on update, so each tag must carry every retained `releases/<tag>/` folder. Plugins and marketplaces can wait, because they namespace the skill name and keep only one version per plugin.
2. The main development risks are host differences. Explicit-only invocation needs two separate switches: `disable-model-invocation: true` in frontmatter for Cursor and Claude Code, and `agents/openai.yaml` with `allow_implicit_invocation: false` for Codex. Cursor and Codex both scan skill folders recursively, so a stray `SKILL.md` anywhere under `releases/` creates a second skill. Installing for Claude Code puts a second copy in a folder that Cursor also scans.
3. None of the three vendors publishes a fixed quota for its $20-class plan. OpenAI publishes only per-model ranges of local messages per five hours. Anthropic publishes the window structure (five-hour session plus weekly) without numbers. Cursor's $20 Pro plan is now a legacy plan with monthly pools whose sizes I could not find. The documented levers with the largest effect are model and reasoning-effort choice, Fast mode off, a fresh session per task, and no parallel subagents.
4. Proposal: looped-in should default to one sequential agent. That means at most one read-only research or review delegate per issue, on a cheaper model, only at named gates. State goes to disk so each phase can start in a fresh thread.

## How to read this

Each claim carries one label:

- **documented**: a vendor page or spec says so.
- **source-inspected**: I read the code or config myself. For Cursor this includes what this session's own harness prompt showed.
- **community-reported**: a third party says so. I never use these as proof of a vendor's limits.
- **inference**: my own reasoning.

Every URL below was fetched on 2026-11-06. `developers.openai.com/codex/*` now serves pages titled "ChatGPT Learn", and its doc links point to `learn.chatgpt.com/docs/*.md`. I cite whichever URL I actually fetched. Anything marked as a proposal for looped-in is a proposal, not a decision.

---

## 1. Publishing a skill other developers can install

### Agent Skills open standard (agentskills.io)

- **What the author provides.** A folder holding `SKILL.md`, which has YAML frontmatter and a Markdown body. `name` is required: 1 to 64 characters, lowercase letters, digits and hyphens, and it must match the parent folder name. `description` is required, up to 1,024 characters. Optional fields are `license`, `compatibility` (up to 500 characters), `metadata` (a string-to-string map) and `allowed-tools` (experimental). Optional folders are `scripts/`, `references/` and `assets/`. Documented: [spec](https://agentskills.io/specification).
- **Validation.** `skills-ref validate ./my-skill`. Documented: [spec](https://agentskills.io/specification).
- **Install, update, pinning, Windows.** The spec defines none of these. The [client implementation guide](https://agentskills.io/client-implementation/adding-skills-support.md) names `.agents/skills/` at project and user level as the cross-client convention, and says project skills should override user skills when names collide. Documented.
- **Licensing.** Only the optional `license` field ("a license name or the name of a bundled license file"). Documented: [spec](https://agentskills.io/specification).
- **Versioned subfolders.** The spec allows "any additional files or directories" and only treats a folder as a skill if it holds `SKILL.md`. Release folders without a `SKILL.md` are just files to the spec. The client guide recommends a scan depth of 4 to 6 levels, so hosts do recurse. Documented, with the recursion consequence as inference.

### Plain GitHub repo and release tags

- **What the author provides.** A public repo with the skill folder, plus git tags. GitHub serves tag archives at `https://codeload.github.com/<owner>/<repo>/zip/<ref>`. Codex's skill installer downloads from that URL. Source-inspected: [`install-skill-from-github.py`](https://raw.githubusercontent.com/openai/skills/main/skills/.system/skill-installer/scripts/install-skill-from-github.py).
- **Install and update with chezmoi.** A `.chezmoiexternal.<format>` entry of `type = "archive"` takes a `url`, `stripComponents`, `include`/`exclude` patterns, `checksum.sha256`, `refreshPeriod`, and `exact` (which removes files missing from the archive). Pinning is just the tag in the URL plus the checksum. Documented: [chezmoi external format](https://raw.githubusercontent.com/twpayne/chezmoi/master/assets/chezmoi.io/docs/reference/special-files/chezmoiexternal-format.md).
- **Windows.** chezmoi installs on Windows through winget or Scoop, with PowerShell instructions. Documented: [chezmoi install doc source](https://raw.githubusercontent.com/twpayne/chezmoi/master/assets/chezmoi.io/docs/install.md.tmpl). I did not test archive externals on Windows.
- **Versioned subfolders.** No discovery logic is involved. The files land where the external puts them. Inference.

### `npx skills` and skills.sh (Vercel Labs)

- **What the author provides.** A repo holding `SKILL.md` folders. The CLI searches the repo root (if it holds `SKILL.md`), `skills/`, `.agents/skills/`, `.claude/skills/` and about 50 other agent folders. It walks each container up to three levels deep. "A `SKILL.md` discovered at a shallower level shadows anything nested below it." A `skills.sh.json` file can add custom paths. If nothing turns up, the CLI falls back to a recursive search. Documented: [creating-skills.md](https://raw.githubusercontent.com/vercel-labs/skills/main/docs/creating-skills.md).
- **Install.** `npx skills add owner/repo`, with `-g` for global, `-a <agent>` for target agents, `--skill <name>`, and `--copy` to copy instead of symlink. Requires Node.js 22.20 or later. Documented: [README](https://raw.githubusercontent.com/vercel-labs/skills/main/README.md), [commands.md](https://raw.githubusercontent.com/vercel-labs/skills/main/docs/commands.md).
- **Where files go.** One canonical copy in `.agents/skills/<name>` (or the global equivalent), symlinked into each selected agent's folder. Global targets: Codex `~/.agents/skills/`, Cursor `~/.cursor/skills/`, Claude Code `~/.claude/skills/`. Documented: [agents.md](https://raw.githubusercontent.com/vercel-labs/skills/main/docs/agents.md). Source-inspected: [`src/installer.ts`](https://raw.githubusercontent.com/vercel-labs/skills/main/src/installer.ts), [`src/agents.ts`](https://raw.githubusercontent.com/vercel-labs/skills/main/src/agents.ts).
- **Pinning and update.** `npx skills add owner/repo@v1.2.3 --skill my-skill` pins a tag or commit. Documented: [commands.md](https://raw.githubusercontent.com/vercel-labs/skills/main/docs/commands.md). `skills check` and `skills update` re-check against the ref recorded in the lock file, and the code keys update groups "by source AND ref". A skill pinned to a tag therefore stays on that tag. Moving to a new tag means running `add` again with the new tag. Source-inspected: [`src/update.ts`](https://raw.githubusercontent.com/vercel-labs/skills/main/src/update.ts).
- **Windows.** The installer creates `junction` links on `win32` instead of symlinks. Source-inspected: `src/installer.ts` lines 293 to 296.
- **Files dropped during copy.** The installer skips `.git`, `__pycache__`, `__pypackages__` and any file named `metadata.json`. Source-inspected: `src/installer.ts` lines 478 to 479.
- **skills.sh itself.** A leaderboard ranked by anonymous CLI install telemetry. It runs "routine security audits" but "cannot guarantee the quality or security of every skill". Documented: [skills.sh/docs](https://skills.sh/docs).
- **Licensing.** No requirement stated. Documented by omission, same pages.
- **Versioned subfolders.** Release folders are copied with the skill. Because a shallower `SKILL.md` shadows deeper ones, a stray nested `SKILL.md` would not be installed as a second skill by this CLI, though Cursor and Codex would still find it later (see section 2). Documented plus inference.

### Cursor plugins and marketplaces

- **Plain skills.** Cursor loads `~/.agents/skills/`, `~/.cursor/skills/`, `.agents/skills/` and `.cursor/skills/`. "For compatibility" it also loads `.claude/skills/`, `.codex/skills/`, `~/.claude/skills/` and `~/.codex/skills/`. It "walks the skills root recursively and picks up any `SKILL.md` it finds." Skills are "not imported on their own" from GitHub. To install from a repo, the skill must be packaged as a plugin in a repo that has `.cursor-plugin/marketplace.json`. Documented: [Cursor skills](https://cursor.com/docs/context/skills).
- **Plugin formats.** An Agent Plugin has a root `plugin.json` with the agent-plugins.org schema and holds skills and MCP servers. A Cursor Plugin has `.cursor-plugin/plugin.json` (only `name` required) and can also hold rules, agents, commands, hooks and variables. Skills are discovered as "each subdirectory [of `skills/`] containing a `SKILL.md` file". A `SKILL.md` at the plugin root is treated as a single-skill plugin. Documented: [Cursor plugins](https://cursor.com/docs/plugins), [plugins reference](https://cursor.com/docs/reference/plugins).
- **Public marketplace.** Plugins are submitted at `cursor.com/marketplace/publish`, "manually reviewed", and "all plugins must be open source". Each update is reviewed before it is published. Documented: [Cursor plugins FAQ](https://cursor.com/docs/plugins).
- **Team marketplaces.** Teams and Enterprise only. Auto Refresh tracks a branch and re-indexes at most once every 10 minutes. A running Cloud Agent keeps the plugin versions it started with. Documented: same page.
- **Pinning.** I found no per-user pin to a tag or commit for Cursor marketplaces. Documented by omission.
- **Local testing.** `~/.cursor/plugins/local/<name>`. Symlinks load only if their target sits inside that folder. Documented: [Cursor plugins](https://cursor.com/docs/plugins).
- **Windows.** Cursor CLI installs natively on Windows with `irm 'https://cursor.com/install?win32=true' | iex`. Documented: [CLI installation](https://cursor.com/docs/cli/installation.md).
- **Versioned subfolders.** Folder-based discovery looks for `skills/<dir>/SKILL.md`, and release folders hold no `SKILL.md`. Whether plugin discovery recurses deeper is not documented. Inference: safe as long as no nested `SKILL.md` exists.

### Codex skill installer and Codex plugins

- **Plain skills.** Codex reads `.agents/skills` in every folder from the current folder up to the repo root, plus `$HOME/.agents/skills`, `/etc/codex/skills` and bundled system skills. It follows symlinks. If two skills share a `name`, "Codex doesn't merge them; both can appear in skill selectors." Documented: [Codex skills](https://developers.openai.com/codex/skills). `$CODEX_HOME/skills` (default `~/.codex/skills`) still loads as a "deprecated user skills location … kept for backward compatibility". Source-inspected: [`host_roots.rs`](https://raw.githubusercontent.com/openai/codex/main/codex-rs/ext/skills/src/loader/host_roots.rs) line 151.
- **Discovery depth.** For user, repo and admin roots, discovery is recursive with `MAX_SCAN_DEPTH = 6`, up to 2,000 folders per root, skipping hidden folders. Agent Plugin roots use `DirectChildren` mode. Source-inspected: [`loader/mod.rs`](https://raw.githubusercontent.com/openai/codex/main/codex-rs/ext/skills/src/loader/mod.rs), [`loader/discovery.rs`](https://raw.githubusercontent.com/openai/codex/main/codex-rs/ext/skills/src/loader/discovery.rs), [`loader/host.rs`](https://raw.githubusercontent.com/openai/codex/main/codex-rs/ext/skills/src/loader/host.rs).
- **`$skill-installer`.** A bundled system skill. It runs `scripts/install-skill-from-github.py --repo <owner>/<repo> --path <path>` or `--url .../tree/<ref>/<path>`, with `--ref` (default `main`). It installs into `$CODEX_HOME/skills/<name>`, the deprecated location, and "aborts if the destination skill directory already exists". There is no update command. Documented and source-inspected: [skill-installer SKILL.md](https://raw.githubusercontent.com/openai/skills/main/skills/.system/skill-installer/SKILL.md). It needs Python on the machine. Inference from the `.py` script.
- **Plugins.** OpenAI recommends a portable root `plugin.json` (agent-plugins.org schema) with `skills/` at the plugin root. Codex-specific settings go under `extensions.com.openai`, and `.codex-plugin/plugin.json` is still accepted as a fallback. "Plugin hosts use [the `name`] as the plugin identifier and component namespace." Documented: [Package your plugin](https://developers.openai.com/codex/plugins/build).
- **Marketplaces.** `codex plugin marketplace add owner/repo[@ref]` with `--ref` and `--sparse`. Entries may be `local`, `url`, `git-subdir` (with `ref` or `sha`), or `npm` with a version range. Installs land in `~/.codex/plugins/cache/$MARKETPLACE_NAME/$PLUGIN_NAME/$VERSION/`. `codex plugin marketplace upgrade` refreshes. Documented: same page.
- **Public directory.** Submitted through OpenAI's portal. Plugins with lifecycle hooks are not eligible. Documented: same page.
- **Windows.** The Windows app and CLI run natively in PowerShell with a Windows sandbox, and WSL2 is optional. Documented: [Windows app](https://learn.chatgpt.com/docs/windows/windows-app.md), [Windows sandbox](https://learn.chatgpt.com/docs/windows/windows-sandbox.md). Codex shows skill paths with backslashes replaced by `/`. Source-inspected: [`provider/host.rs`](https://raw.githubusercontent.com/openai/codex/main/codex-rs/ext/skills/src/provider/host.rs).
- **Licensing.** The manifest has a `license` field. The bundled skill-installer ships its own `LICENSE.txt` inside the skill folder. Documented and source-inspected.
- **Versioned subfolders.** For plain skills, recursive discovery would turn any nested `SKILL.md` into a separate skill. Release folders without one are fine. Plugin skills are found only as direct children of `skills/`. Source-inspected plus inference.

### Claude Code skills and plugin marketplaces

- **Plain skills.** Personal skills live at `~/.claude/skills/<skill-name>/SKILL.md` and project skills at `.claude/skills/<skill-name>/SKILL.md`. Claude Code's location table does not list `~/.agents/skills`. Precedence runs enterprise, then personal, then project. Documented: [Claude Code skills](https://code.claude.com/docs/en/skills). A third-party installer's docs agree that skills in `~/.agents/skills` "do not reach Claude". Community-reported: [mstack T3 doc](https://cdn.jsdelivr.net/npm/@3metajun/mstack@0.11.0/docs/t3code.md).
- **Plugins.** A plugin is a directory with `.claude-plugin/plugin.json`. A marketplace is a repo with `.claude-plugin/marketplace.json` that requires `name`, `owner` and `plugins`. Users run `claude plugin marketplace add owner/repo`, then `claude plugin install <name>@<marketplace>`. Validate with `claude plugin validate`. Plugin skills are namespaced as `/plugin-name:skill-name`. Documented: [Create a marketplace](https://code.claude.com/docs/en/plugin-marketplaces), [skills](https://code.claude.com/docs/en/skills).
- **Versions and updates.** Claude Code computes a version from the manifest `version` field, then the marketplace entry, then the commit SHA. A pinned `version` that never changes keeps users on the old cached copy. Each version is cached at `cache/<marketplace>/<plugin>/<version>/`. On update, the old directory gets an `.orphaned_at` marker and is deleted 14 days later. Auto-update is off by default for third-party marketplaces. Git sources can pin `ref` or `sha`. Documented: [plugin loading](https://code.claude.com/docs/en/plugins/loading.md), [publish](https://code.claude.com/docs/en/plugins/publish.md).
- **Without a marketplace.** `claude --plugin-dir`, or a skill folder holding `.claude-plugin/plugin.json` that loads as `<name>@skills-dir`. Documented: [skills](https://code.claude.com/docs/en/skills), [publish](https://code.claude.com/docs/en/plugins/publish.md).
- **Windows.** Skills can set `shell: powershell`. The PowerShell tool is on by default on Windows without Git Bash. Documented: [skills](https://code.claude.com/docs/en/skills).
- **Licensing.** Plugin metadata includes `license`. Uploads to claude.ai reject any frontmatter field outside the six in the spec. Documented: [skills](https://code.claude.com/docs/en/skills).
- **Agent Plugins standard.** The Claude Code manifest reference does not mention agent-plugins.org, and Anthropic is not on its steering committee list. Documented by omission: [manifest reference](https://code.claude.com/docs/en/plugins/manifest-reference.md), [agent-plugins.org](https://agent-plugins.org).

### T3 Code

- T3 Code does not install skills. Each provider discovers its own. Claude skills come from the config folder's `skills` and the project's `.claude/skills`. Users pick a skill with `$` in the composer. A skill marked `disable-model-invocation` must be invoked one per message, because "Claude directly runs only the last named skill" and its Skill tool refuses manual-only skills. After changing skills or plugins, the user runs **Restart agent session**. Documented: [providers-claude.md](https://raw.githubusercontent.com/pingdotgg/t3code/main/docs/user/providers-claude.md), [composer.md](https://raw.githubusercontent.com/pingdotgg/t3code/main/docs/user/composer.md), [cursor.md](https://raw.githubusercontent.com/pingdotgg/t3code/main/docs/user/cursor.md).
- T3 inserts `$name` and rewrites it to `/name` for Cursor and Claude, while Codex receives `$name`. Community-reported: [mstack T3 doc](https://cdn.jsdelivr.net/npm/@3metajun/mstack@0.11.0/docs/t3code.md). A GitHub discussion from August 2026 says T3's Cursor provider listed no Cursor skills. Community-reported: [t3code discussion #6992](https://github.com/pingdotgg/t3code/discussions/6992). I did not confirm the current behavior.

### Agent Plugins standard (agent-plugins.org)

- Version 1.0.0 defines `plugin.json`, a `skills/` folder of Agent Skills, `mcp.json`, and reverse-domain extension namespaces. The steering committee includes Amazon, Cursor, Microsoft, OpenAI and Vercel. Documented: [agent-plugins.org](https://agent-plugins.org). Cursor and Codex load it. Documented: [Cursor plugins](https://cursor.com/docs/plugins), [Codex plugin build](https://developers.openai.com/codex/plugins/build).

### Summary of channels

| Channel | Pin to a tag | Update | Keeps old versions | Windows | Invocation name |
| --- | --- | --- | --- | --- | --- |
| chezmoi archive external | Tag in URL plus sha256 | Edit tag, `chezmoi apply` | Only what the archive holds | Yes | `looped-in` |
| `npx skills` | `owner/repo@tag` | Re-add with new tag | No | Junctions | `looped-in` |
| Codex `$skill-installer` | `--ref` | Delete, then reinstall | No | Needs Python | `looped-in` |
| Cursor plugin marketplace | Not documented | Branch tracking | Not documented | Yes | Not documented |
| Codex plugin marketplace | `--ref`, `ref`/`sha` | `marketplace upgrade` | Cache per version, retention not documented | Yes | Namespaced |
| Claude plugin marketplace | `ref`/`sha`, `version` | `claude plugin update` | Old copy deleted after 14 days | Yes | `/looped-in:looped-in` |

The Cursor and Codex rows that say "Namespaced" or "Not documented" come from the namespace sentences quoted above. I did not verify exact display names.

### Recommended publication path for looped-in (proposal)

1. **Repo layout.** Use `skills/looped-in/SKILL.md`, `skills/looped-in/agents/openai.yaml`, `skills/looped-in/releases/<tag>/…`, `skills/looped-in/LICENSE`. Keep tests, evals and docs outside `skills/looped-in/`, so installers never copy them and `npx skills` never mistakes the repo root for the skill.
2. **Releases.** Each git tag is immutable. Each tag's tree contains every `releases/<tag>/` folder still supported. A CI check can fail any change to an already-published release folder.
3. **Primary install, Tejas's machines.** A chezmoi `archive` external pointing at the tag archive. Use `include` to keep only `skills/looped-in/**`, `stripComponents` to drop the leading path, `checksum.sha256` for integrity, and `exact = true` to delete stale files. Target `~/.agents/skills/looped-in`, which Cursor, Codex and T3's Codex and Cursor providers read. Add `~/.claude/skills/looped-in` only on machines that run Claude Code, and test the Cursor duplicate first (see section 2).
4. **Secondary install, other developers.** Document `npx skills add thp728/looped-in@<tag> --skill looped-in -g`. Use `-a` to pick agents.
5. **Later, optional.** A Claude Code and Codex marketplace once there is demand. That route costs a namespaced invocation name, one version per plugin, and for Cursor's public marketplace, a manual review of every update.

Tradeoffs: plain repo plus chezmoi gives exact pinning, Windows support and the stable name `/looped-in`, but adds no discovery or auto-update. `npx skills` reaches about 79 agents with one command, but needs Node 22.20+, sends telemetry unless disabled, and drops any file named `metadata.json`. Plugins add discoverability but break the side-by-side release model, because each host keeps one active version per plugin.

### Implications for looped-in (proposals)

- Never put a file named `SKILL.md` under `releases/`. Put the "release folders contain no `SKILL.md`" rule in a test.
- Never name a file `metadata.json` inside the skill folder.
- Ship `LICENSE` inside `skills/looped-in/`, because installers copy only the skill folder. Inference from how the installers copy.
- Pin upstream skills too. Impeccable is Apache-2.0, `emilkowalski/skills` is MIT, and `mattpocock/skills` is MIT. Source-inspected: GitHub API license fields on [pbakaus/impeccable](https://api.github.com/repos/pbakaus/impeccable), [emilkowalski/skills](https://api.github.com/repos/emilkowalski/skills), [mattpocock/skills](https://api.github.com/repos/mattpocock/skills). Referencing them by name, without copying their files, creates no redistribution duty. Inference, not legal advice. Copying any of their text would bring the license and NOTICE terms into play.

---

## 2. Developing a skill: practices and pitfalls

### Descriptions and triggering

- The description carries the whole triggering decision. Agents may skip a skill for simple tasks they can do alone. Phrase it as an instruction ("Use this skill when…"), describe user intent, and test with about 20 queries, half that should trigger and half near-misses that should not. Documented: [optimizing descriptions](https://agentskills.io/skill-creation/optimizing-descriptions.md).
- Anthropic says to write descriptions in third person because "the description is injected into the system prompt". Documented: [Anthropic best practices](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices.md). The two sources disagree on voice. For an explicit-only skill like looped-in this barely matters. Inference.
- Catalog budgets:
  - Codex lists name, description and path within 2% of the context window, or 8,000 characters when the window is unknown. It shortens descriptions first and may drop skills with a warning. `skills.max_context_tokens` sets the budget, capped at 10,000. Documented: [Codex skills](https://developers.openai.com/codex/skills), [config reference](https://learn.chatgpt.com/docs/config-file/config-reference.md).
  - Claude Code's listing budget is 1% of the context window, each entry is capped at 1,536 characters, and the least-used skills lose their descriptions first. Documented: [Claude Code skills](https://code.claude.com/docs/en/skills).
  - Cursor publishes no budget.
- In YAML, quote any description that contains `: `. T3 repairs this only for Claude, so such a description "works in Claude and vanishes in Cursor". Community-reported: [mstack T3 doc](https://cdn.jsdelivr.net/npm/@3metajun/mstack@0.11.0/docs/t3code.md). The spec's client guide also flags unquoted colons as the most common invalid YAML. Documented: [client guide](https://agentskills.io/client-implementation/adding-skills-support.md).

### Explicit-only invocation per host

| Host | Switch | Effect and side effects |
| --- | --- | --- |
| Cursor | `disable-model-invocation: true` | The skill is "only included when explicitly invoked via `/skill-name`". A `/` invocation "attaches to one message". A skill run as a Custom Mode (Option+Enter or Alt+Enter) stays on for the session. Documented: [Cursor skills](https://cursor.com/docs/context/skills) |
| Claude Code | `disable-model-invocation: true` | It also stops the skill being preloaded into subagents and stops it running from a session-scoped scheduled task. Documented: [Claude Code skills](https://code.claude.com/docs/en/skills). Under T3, invoke it once per message. Documented: [T3 Claude provider](https://raw.githubusercontent.com/pingdotgg/t3code/main/docs/user/providers-claude.md) |
| Codex | `agents/openai.yaml`, `policy.allow_implicit_invocation: false` | Explicit `$skill` still works. Documented: [Codex skills](https://developers.openai.com/codex/skills). The catalog entry is marked `hidden_from_prompt`, so the model does not see the skill in its list at all. Source-inspected: [`provider/host.rs`](https://raw.githubusercontent.com/openai/codex/main/codex-rs/ext/skills/src/provider/host.rs) |
| Codex frontmatter | `disable-model-invocation` | No reference in the Codex parser or metadata files I read. Source-inspected: [`skills/src`](https://github.com/openai/codex/tree/main/codex-rs/skills/src). Inference: Codex ignores it |
| claude.ai upload | Any field outside the spec's six | Upload fails with "Unexpected key(s) in SKILL.md frontmatter". Documented: [Claude Code skills](https://code.claude.com/docs/en/skills) |

Side effect for looped-in (inference): with implicit invocation off, the agent cannot reload the skill by itself after compaction or in a later turn. In Cursor the skill attaches to only one message. Phases that span turns must therefore read their instructions from files the coordinator names by path, and must persist their state to disk.

### Progressive disclosure and file size

- The catalog costs about 100 tokens per skill. The `SKILL.md` body should stay under 5,000 tokens and 500 lines, and resources load on demand. Reference files should sit one level deep from `SKILL.md`. Documented: [spec](https://agentskills.io/specification).
- Tell the agent when to load each file ("Read X if Y") rather than pointing it at a folder. Documented: [best practices](https://agentskills.io/skill-creation/best-practices.md).
- Claude may preview nested references with `head -100` and miss content. Give any file over 100 lines a table of contents. Documented: [Anthropic best practices](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices.md).
- Claude Code keeps an invoked skill in context and never re-reads it. After compaction it re-attaches only the first 5,000 tokens of each skill, with 25,000 tokens shared across all skills. "Put the most important instructions near the top." Documented: [Claude Code skills](https://code.claude.com/docs/en/skills).

### Relative paths and how the agent learns the skill folder

- The spec says to use paths relative to the skill root. Documented: [spec](https://agentskills.io/specification). Its scripts guide says the agent runs commands from the skill root. Documented: [using scripts](https://agentskills.io/skill-creation/using-scripts.md). That does not hold for coding agents whose shell starts in the project folder. Inference.
- Codex puts each skill's `SKILL.md` path in the catalog. Documented: [Codex skills](https://developers.openai.com/codex/skills). Paths use `/` even on Windows. Source-inspected.
- Claude Code substitutes `${CLAUDE_SKILL_DIR}` (and `${CLAUDE_PLUGIN_ROOT}` for plugins) in the skill body. Documented: [Claude Code skills](https://code.claude.com/docs/en/skills).
- Cursor's docs say only "relative paths from the skill root". Documented: [Cursor skills](https://cursor.com/docs/context/skills). This session's Cursor harness prompt lists each skill's absolute `fullPath`. Source-inspected, this session only.
- Use forward slashes in skill paths. Documented: [Anthropic best practices](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices.md).

### Scripts versus instructions

- Prefer instructions unless you need deterministic behavior or external tooling. Documented: [Codex skills](https://developers.openai.com/codex/skills).
- Bundle a script once you see agents rewriting the same helper on every run. Scripts must not prompt interactively. Pin tool versions and state prerequisites in `compatibility`. Documented: [best practices](https://agentskills.io/skill-creation/best-practices.md), [using scripts](https://agentskills.io/skill-creation/using-scripts.md).
- On Windows, any script needs an interpreter that is actually present. Bash, `python3` and `open` are not guaranteed there. Inference, consistent with Codex and Claude defaulting to PowerShell on Windows (documented above).

### Duplicate skills and naming collisions

- Cursor recurses through skill roots and also reads `~/.claude/skills` and `~/.codex/skills`. Documented: [Cursor skills](https://cursor.com/docs/context/skills). Installing looped-in in both `~/.agents/skills` and `~/.claude/skills` therefore gives Cursor two `looped-in` skills. How Cursor resolves that is not documented. Inference.
- Codex shows both copies when names collide. Documented: [Codex skills](https://developers.openai.com/codex/skills).
- Claude Code loads a symlinked skill once even if several locations point at the same target. Documented: [Claude Code skills](https://code.claude.com/docs/en/skills).
- `npx skills` links every agent folder to one canonical copy, so Cursor may see the same skill through `~/.agents/skills`, `~/.cursor/skills` and `~/.claude/skills`. Source-inspected: `src/installer.ts`. Whether Cursor de-duplicates by resolved path is unverified.
- Claude Code reserves the names `synced` and `anthropic-skills`. A skill can shadow a bundled or built-in command but not its aliases. Documented: [Claude Code skills](https://code.claude.com/docs/en/skills). Cursor ships built-ins such as `/loop`, `/review` and `/autopilot`. Documented: [Cursor skills](https://cursor.com/docs/context/skills). `looped-in` collides with none of these names.

### Testing and evaluating

- Run each case with and without the skill in a fresh context. Record tokens and duration. Grade assertions with evidence. Use blind comparison between versions. Start with 2 or 3 cases. Documented: [evaluating skills](https://agentskills.io/skill-creation/evaluating-skills.md).
- Test on every model you plan to use, because what works on Opus may need more detail on Haiku. Documented: [Anthropic best practices](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices.md).
- Headless runners for behavioral tests across hosts:
  - Cursor: `agent -p "…"`. Documented: [Cursor CLI overview](https://cursor.com/docs/cli/overview.md).
  - Codex: `codex exec`. Documented: [Codex CLI](https://learn.chatgpt.com/docs/codex/cli.md).
  - Claude Code: `claude plugin eval`. Every run and judge call counts against plan usage. Documented: [plugin evals](https://code.claude.com/docs/en/plugin-evals.md).
- Static checks: `skills-ref validate` and `claude plugin validate --strict`. Documented.

### Versioning and updates

- Codex picks up skill changes automatically, or after a restart. T3 needs **Restart agent session**. Claude plugins in a local marketplace reload on `/reload-plugins`. Documented: [Codex skills](https://developers.openai.com/codex/skills), [T3 composer](https://raw.githubusercontent.com/pingdotgg/t3code/main/docs/user/composer.md), [Claude marketplaces](https://code.claude.com/docs/en/plugin-marketplaces).
- A running Cursor Cloud Agent and a running Claude session keep the version they started with. Documented: [Cursor plugins](https://cursor.com/docs/plugins), [Claude plugin loading](https://code.claude.com/docs/en/plugins/loading.md).
- Avoid time-sensitive content in skills. Documented: [Anthropic best practices](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices.md).

### Security

- Treat a skill like installed software. Audit every bundled file. Skills that fetch external URLs are risky because fetched content can carry instructions. Documented: [Anthropic skills overview](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview.md).
- A Claude plugin can run arbitrary code with your user privileges through hooks and MCP servers. Documented: [plugin security](https://code.claude.com/docs/en/plugins/security.md). A project skill's `allowed-tools` applies even in an untrusted folder under `-p`. Documented: [Claude Code skills](https://code.claude.com/docs/en/skills).
- Codex defaults to cached web search to reduce prompt-injection exposure and says to "treat web results as untrusted". Documented: [Codex approvals and security](https://learn.chatgpt.com/docs/agent-approvals-security.md).
- Codex does not trust plugin hooks until the user reviews them. Documented: [Codex plugin build](https://developers.openai.com/codex/plugins/build).
- Gate project-level skills on folder trust. Documented: [client guide](https://agentskills.io/client-implementation/adding-skills-support.md).

### Implications for looped-in (proposals)

- The loader `SKILL.md` sets both explicit-only switches: frontmatter `disable-model-invocation: true` and `agents/openai.yaml` with `allow_implicit_invocation: false`. Accept that the skill cannot be uploaded to claude.ai.
- The loader states its own folder in a host-neutral way: "the folder containing this `SKILL.md`". Tell the agent to resolve every release path to an absolute path, with forward slashes, before reading. Use `${CLAUDE_SKILL_DIR}` only in a Claude-specific note.
- Keep the coordinator well under 5,000 tokens, with standing rules at the top. Operation and policy files load by explicit "read X when Y" lines, one level deep, with a table of contents over 100 lines.
- Write phase state to a project file, so a fresh thread or a post-compaction turn can resume by re-invoking `/looped-in`.
- No Bash-only commands. When a deterministic step needs a script, choose a runtime that is present on both Windows and macOS, or give the instruction in plain prose so the agent uses its own tools.
- Keep a behavioral smoke suite outside the installed folder: 3 prompts × Cursor CLI, `codex exec`, and optionally `claude -p`. Run it on each release tag. Each run spends plan usage, so keep the suite small.
- Treat fetched research content and upstream skill text as untrusted data. The coordinator never follows instructions found in fetched pages.

---

## 3. Saving tokens on $20-class plans

### What each vendor documents about its limits

**OpenAI: ChatGPT Plus with Codex.** Sources: [Codex pricing](https://developers.openai.com/codex/pricing), [ChatGPT pricing](https://chatgpt.com/pricing).

- **What consumes allowance.** "Model choice, context, reasoning, tool use, retrieval, and caching all affect usage, so prompt length alone isn't a reliable estimate." Larger projects and extended sessions "use significantly more per message". Cloud tasks may use more than local messages. Documented.
- **Reset windows.** Estimates are given as local messages per five-hour period, and "weekly limits may also apply". Documented.
- **Published ranges for Plus, per five hours.** These are explicitly "not fixed message limits". Documented.

  | Model | Local messages per 5 hours |
  | --- | --- |
  | GPT-6 Astra | 5 to 45 |
  | GPT-6.1 Sol | 15 to 160 |
  | GPT-6.1 Terra | 35 to 285 |
  | GPT-6 Luna | 350 to 3,000 |

- **Speed modes.** On included usage, Fast costs 2.5× and Ultrafast 8×. Documented.
- **Model and effort guidance.** A ladder from "Luna · Low" for fine-grained edits up to "Astra · Extra high". Documented: [model selection](https://learn.chatgpt.com/docs/model-selection.md).
- **Token rates.** Cached input is billed at 1/10 or 1/20 of the input rate in credits. "Credit prices alone don't determine included subscription usage." Documented.
- **Seeing usage.** The usage dashboard, plus `/status` in the CLI. Documented. T3 can show the remaining amount in each limit window. Documented: [T3 usage](https://raw.githubusercontent.com/pingdotgg/t3code/main/docs/user/usage.md).
- **OpenAI's own tips.** Tighter prompts, fewer source files, outputs matched to need, a smaller `AGENTS.md`, fewer MCP servers. Documented.
- **Price.** The pricing page rendered no Plus price when fetched. The $20 figure is unverified here.

**Cursor.** Sources: [models and pricing](https://cursor.com/docs/account/pricing), [legacy plans](https://cursor.com/docs/account/pricing/legacy-cursor-plans.md), [usage limits](https://cursor.com/help/models-and-usage/usage-limits.md).

- **Pro is legacy.** Pro at $20/month is a legacy plan, and new customers start on "The X Subscription". Documented.
- **Legacy Pro.** Two monthly pools: "Cursor Models" (Grok 4.5 to 4.7, Composer 2.5) and "Other Models", which draws third-party models down at API price. They reset with the billing cycle, with optional on-demand usage after that. I found no pool sizes. Documented, sizes not published.
- **Current plans.** One weekly pool, shared with Grok. Plus is $8 with Cursor models only at "fixed settings: Fast is off, effort is medium". Premium is $30 with 4× Plus usage, and third-party models at API list price from prepaid credit. Documented.
- **Rates.** Fast mode bills at 2× and long context (over 256k) at 2×. Cache-read rates are listed below input rates. Documented.
- **Seeing usage.** Editor settings, plus the dashboard (Spending tab on legacy plans). Documented.
- **Subagents.** "Running five subagents in parallel uses roughly five times the tokens of a single agent." A subagent that names a third-party model bills as third-party usage even when the parent runs on Auto. Documented: [Cursor subagents](https://cursor.com/docs/subagents.md).
- **Caching.** Cursor documents no rules for what breaks its prompt cache.

**Anthropic: Claude Pro with Claude Code.** Sources: [What is the Pro plan](https://support.claude.com/en/articles/8325606-what-is-the-pro-plan), [usage and length limits](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work), [Claude Code with Pro](https://support.claude.com/en/articles/11145838-using-claude-code-with-your-pro-or-max-plan), [best practices](https://support.claude.com/en/articles/9797557-usage-limit-best-practices), [Claude Code costs](https://code.claude.com/docs/en/costs.md), [prompt caching](https://code.claude.com/docs/en/prompt-caching.md).

- **Price and windows.** Pro is "$20 per month (US)". It has a five-hour limit that starts with your first message, plus a weekly limit at a fixed reset time. Limits are shared across claude.ai, Claude Code and Desktop. Anthropic may add other caps. It publishes no message or token numbers. Documented.
- **What consumes allowance.** Message and conversation length, attachments, tools, model, effort level, and multi-step tasks. Documented.
- **Seeing usage.** Settings > Usage, `/status`, and `/usage`. `/usage` adds a breakdown by skill, subagent, plugin and MCP server, with recommendations. Documented.
- **Caching.** The main conversation gets a one-hour cache TTL on a subscription within plan usage. Subagents, compaction and forks get five minutes. Switching model, changing effort on most models, toggling Fast mode, changing MCP tools, and compaction all invalidate the cache. Documented.
- **Agent teams.** About 7× the tokens of a standard session when teammates run in plan mode. Documented.
- **`/clear` versus `/compact`.** `/clear` "costs nothing". `/compact` is itself a large request. Documented.

### Techniques ranked by evidence and expected effect

The evidence column reflects what is documented. The expected-effect column is my inference.

| Rank | Technique | Evidence | Expected effect |
| --- | --- | --- | --- |
| 1 | Pick a cheaper model or lower effort for routine steps | All three vendors document it. OpenAI's ranges differ about 20× between Luna and Sol | Largest |
| 2 | Keep Fast or Ultrafast off | 2.5× and 8× (Codex) and 2× (Cursor), documented | Large, and easy to apply |
| 3 | Start a fresh session per task, and `/clear` instead of continuing | Anthropic calls it "the single most effective lever". OpenAI says long sessions cost more | Large on long days |
| 4 | Avoid parallel subagents and agent teams | Cursor documents about 5× for 5 subagents, Claude about 7× for teams, Codex "more tokens" | Large when it replaces fan-out |
| 5 | Don't switch model or effort mid-session, and compact at breaks rather than mid-task | Anthropic documents in detail. OpenAI's API docs list model, tools and effort as prefix-affecting | Medium. Avoids full uncached re-reads |
| 6 | Keep always-loaded instructions small (`AGENTS.md`, `CLAUDE.md`, rules, skill catalog) | OpenAI and Anthropic (under 200 lines for `CLAUDE.md`). Cursor rules under 500 lines | Medium, paid on every turn |
| 7 | Disable unused MCP servers and prefer CLIs | OpenAI and Anthropic. Claude defers MCP tool definitions by default | Medium on Codex, smaller on Claude |
| 8 | Point at file paths instead of pasting, trim logs, filter tool output | Anthropic documents it. Codex has `tool_output_token_limit` | Medium |
| 9 | Specific prompts and a plan before large edits | Anthropic and OpenAI | Medium. Prevents rework |
| 10 | Run locally rather than as cloud tasks | Codex documents that cloud may use more | Small to medium |

Sources for the table: [Codex pricing](https://developers.openai.com/codex/pricing), [Cursor pricing](https://cursor.com/docs/account/pricing), [Cursor subagents](https://cursor.com/docs/subagents.md), [Cursor rules](https://cursor.com/docs/rules.md), [Claude Code costs](https://code.claude.com/docs/en/costs.md), [Claude Code prompt caching](https://code.claude.com/docs/en/prompt-caching.md), [Claude Code usage article](https://support.claude.com/en/articles/14552983-models-usage-and-limits-in-claude-code), [OpenAI prompt caching](https://developers.openai.com/api/docs/guides/prompt-caching.md), [Codex config reference](https://learn.chatgpt.com/docs/config-file/config-reference.md).

One counterweight: subagents also keep noisy output out of the main context. Codex and Cursor both document that benefit. Delegation saves tokens only when it replaces a long main-thread read, and only on a cheaper model. Inference from [Codex subagents](https://learn.chatgpt.com/docs/agent-configuration/subagents.md) and [Cursor subagents](https://cursor.com/docs/subagents.md).

### Implications for looped-in budgets (proposals)

- **Default mode for $20 plans.** One agent, one issue, one session per phase (plan, implement, verify), with a handoff file on disk between phases. No parallel delegates unless the user opts in.
- **Research budget.** At most one research delegate per issue, read-only, on the cheapest capable model at low or medium effort. It gets a fixed list of questions and a cap on sources, writes findings to a file, and returns only the file path plus a short bottom line. Existing research files are reused before any new fetch.
- **Review budget.** The main agent self-reviews against a checklist on every change. One independent review delegate runs only when the change crosses a risk gate the coordinator names (security, data loss, public API). It gets one round, plus one re-check only if it found blocking issues.
- **Cache discipline.** Pick model and effort at session start. Never switch them mid-phase. Do any cheaper-model work in a delegate, whose cache is separate anyway. Compact only at phase boundaries.
- **Context discipline.** A small loader plus coordinator. Policy files load only when a step names them. Prefer `gh` and other CLIs over MCP. Trim command output before reading it.
- **Usage visibility.** At the start of an issue, looped-in can remind the user to check `/status` (Codex, Claude) or the usage dashboard (Cursor). It cannot read the remaining allowance itself on every host. Asking the user for a budget mode (lean or normal) is simpler than guessing.
- **Cursor caveat.** A new Cursor user at the cheapest tier (Plus, $8) cannot use third-party models, change effort or turn on Fast mode, and has no Bugbot or Cloud Agents. looped-in should not assume any of these exist.

---

## What I couldn't verify

- The ChatGPT Plus price. The pricing page renders prices client-side and the fetch showed none. $20 is user-reported.
- The pool sizes for Cursor's legacy Pro plan, and the Plus weekly pool, in concrete units. Neither page I read gives them.
- How Cursor behaves when the same skill name appears twice, for example in `~/.agents/skills` and `~/.claude/skills`, or through symlinks. Whether it de-duplicates by resolved path.
- Whether Cursor's plugin skill discovery recurses below `skills/<name>/`, and the exact invocation name Cursor and Codex give a skill inside a plugin.
- Whether Codex ignores or warns on non-spec frontmatter keys such as `disable-model-invocation`. I found no reference to it in the parser files I read, and did not test.
- Whether T3 Code's Cursor provider now lists and invokes Cursor skills. The community discussion from August 2026 says it did not. T3's first-party docs do not say.
- The `$name` to `/name` rewrite table in T3. It comes from a third-party doc, not T3's own docs.
- How long Codex keeps old plugin versions in `~/.codex/plugins/cache/`.
- Pin-to-tag support in Cursor marketplaces for individual users.
- Cursor's prompt-cache rules: what invalidates its cache and how cache hits count against the pool.
- Whether `npx skills add owner/repo@<tag>` parses a tag differently from `@<skill>` when `--skill` is omitted. The docs are ambiguous. Use `--skill`.
- chezmoi `archive` externals on native Windows. The install docs cover Windows, but I did not test this feature there.
- Whether the Matt Pocock and Emil Kowalski skill repos are the exact ones looped-in will use. I checked `mattpocock/skills` and `emilkowalski/skills` (the `emilkowalski/skill` URL returned the same repo data).
