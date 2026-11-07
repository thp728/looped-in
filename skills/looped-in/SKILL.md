---
name: looped-in
description: Solo development workflow that reports project status, explains how to use the workflow, and runs one bounded step at a time. Use only when the user explicitly invokes /looped-in or $looped-in, or asks by name to use looped-in. Never apply it on your own.
---

# looped-in loader

This file finds the looped-in release that applies here and hands over to it. It does no workflow
work itself, and it writes nothing: no files, no git state, no settings.

Settings live in three places. Package defaults ship inside each release. Project settings are in
`.looped-in/project.md`, tracked with the project's code. Machine settings are in the machine
settings folder, which step 2 finds. The settings reference,
`policy/settings.md` inside each release folder, explains each layer and how they combine.

Follow the four steps in order.

## 1. Find the skill root

The host gave you this file's path, in your skill list or with the user's invocation. The skill
root is the absolute path of the folder that holds this file. Write it with forward slashes.

If you can't see an absolute path for this file, stop and tell the user: "looped-in can't tell where
it is installed, so it can't load a release." Don't search the disk for it.

## 2. Find the project and the machine settings folder

Run `git --no-optional-locks rev-parse --show-toplevel` in the working directory.

- Inside a git repo: check the working directory, then each parent folder up to and including the
  top level, for `.looped-in/project.md`. The first folder that has it is the project root. If none
  has it, the top level is an uninitialized project.
- Outside a git repo: check the working directory, then each parent folder, for
  `.looped-in/project.md`. Stop at your home folder if the working directory is inside it;
  otherwise stop at the filesystem root (the drive root on Windows). If none has it, you are outside
  a project.

Then read the `XDG_CONFIG_HOME` environment variable: `$env:XDG_CONFIG_HOME` in PowerShell,
`printenv XDG_CONFIG_HOME` in other shells. If it holds an absolute path (starting with `/`, a drive
letter such as `C:\` or `C:/`, or `\\`), the machine settings folder is `<that path>/looped-in/`.
Otherwise it is `.config/looped-in/` in your home folder (on Windows
`%USERPROFILE%\.config\looped-in\`). Write it as an absolute path with forward slashes. The folder
may not exist.

## 3. Pick the release

Releases are the subfolders of `<skill root>/releases/` whose name is a release tag and which
contain `coordinator.md`. A release tag is `v` followed by a semantic version without build
metadata:

- three numbers separated by dots, each `0` or a number with no leading zero
- optionally `-` and a label of one or more parts separated by dots; each part is non-empty, uses
  only letters, digits and hyphens, and has no leading zero if it is all digits

Tags: `v0.1.0`, `v1.2.0-rc.1`, `v0.1.0-dev`. Not tags: `v01.2.3`, `v1.2.3-rc..1`, `v1.2.3+build`,
`1.2.3`, and any path.

**In a project**, read `.looped-in/project.md`. Ignore anything inside HTML comments. Find the lines
of the form `- release: <value>`. Spaces around the parts and Windows line endings are fine.

- No such line: stop. Say the project settings name no release.
- More than one: stop. Quote each line.
- The value isn't a release tag: stop. Say `<value>` isn't a release tag.
- The tag isn't installed: stop. Name the tag, the releases folder you looked in, and the tags
  installed there. Say the fix is to install that release, or to move the project to another
  release on purpose. Never use a different release in its place.

**Not in a project** (an uninitialized project, or outside one): read `settings.md` in the machine
settings folder if it exists, and find `- default-release: <value>` by the same
rules. If it names an installed tag, use it. If it is malformed or names a tag that isn't
installed, stop and report that, as above. If there is no file or no such line, use the newest
installed release:

- Compare tags by their three numbers, as numbers, left to right.
- For the same numbers, a tag without a label is newer than one with a label.
- Between two labels, split each at the dots and compare the parts left to right. Parts made only
  of digits compare as numbers, so `rc.10` is newer than `rc.2`. Other parts compare
  alphabetically, and a part made only of digits is older than one with letters. If all shared
  parts are equal, the label with more parts is newer.
- Prefer the newest tag without a label. Use a labelled one only if no other is installed.

If no release is installed, stop. Say no looped-in release is installed in the releases folder, and
name it.

Note where the tag came from: project settings, machine settings, or newest installed.

## 4. Hand over

Read `<skill root>/releases/<tag>/coordinator.md` and follow it. Keep these facts for the rest of
the conversation, because the release needs them and later turns may need to re-read its files:

- skill root
- release tag, and where it came from
- release folder: `<skill root>/releases/<tag>/`
- project: the project root, "uninitialized project at `<top level>`", or "outside a project"
- machine settings folder
- working directory
- request: the text the user wrote after `/looped-in` or `$looped-in`, or what they asked looped-in
  to do. Empty when they invoked it alone.
