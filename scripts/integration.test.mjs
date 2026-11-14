// Development-only real-tool tests. No runtime workflow wrapper and no GitHub calls.
// Set LOOPED_IN_TEST_TOOLS to a directory holding checksum-verified pinned binaries.
// Retain fixtures/results with LOOPED_IN_TEST_RESULTS, which must be a new directory.
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawn, spawnSync } from "node:child_process";
import { randomBytes, createHash } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync, readdirSync, cpSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { setTimeout as delay } from "node:timers/promises";

const source = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const tools = process.env.LOOPED_IN_TEST_TOOLS;
const config = join(source, "release/templates/gitleaks.toml");
const ignore = join(source, "release/templates/gitleaks.ignore");
const secret = "ghp_" + randomBytes(18).toString("hex"); // Synthetic, never a credential.
const digest = (bytes) => createHash("sha256").update(bytes).digest("hex");

test("slice 6 real scanner, hooks and local Git transport", { skip: !tools && "Set LOOPED_IN_TEST_TOOLS; runtime coverage not established" }, async (t) => {
  const root = process.env.LOOPED_IN_TEST_RESULTS ?? mkdtempSync(join(tmpdir(), "looped-in-integration-"));
  if (process.env.LOOPED_IN_TEST_RESULTS) mkdirSync(root); // Refuse reuse/overwrite.
  const env = { ...process.env };
  for (const key of Object.keys(env)) {
    if (/^(GIT_|GH_|GITHUB_|LEFTHOOK|GITLEAKS)/.test(key)) delete env[key];
  }
  const nullPath = process.platform === "win32" ? "NUL" : "/dev/null";
  Object.assign(env, { GIT_CONFIG_NOSYSTEM: "1", GIT_CONFIG_GLOBAL: nullPath,
    GIT_TERMINAL_PROMPT: "0", XDG_CONFIG_HOME: join(root, "config"), GH_CONFIG_DIR: join(root, "gh"),
    PATH: [tools, dirname(process.execPath), env.PATH].join(process.platform === "win32" ? ";" : ":") });
  const evidence = [];
  function run(cwd, command, args, options = {}) {
    const result = spawnSync(command, args, { cwd, env: { ...env, ...options.env },
      encoding: "utf8", timeout: 15000, ...options });
    // Do not serialize candidate values even for synthetic inputs.
    evidence.push({ cwd, command, args, status: result.status, signal: result.signal,
      stdout: (result.stdout ?? "").replaceAll(secret, "[SYNTHETIC REDACTED]"),
      stderr: (result.stderr ?? "").replaceAll(secret, "[SYNTHETIC REDACTED]") });
    return result;
  }
  function git(cwd, ...args) {
    const r = run(cwd, "git", args);
    assert.equal(r.status, 0, `git ${args[0]} failed: ${r.stderr}`);
    return r.stdout.trim();
  }
  function write(cwd, path, bytes) { writeFileSync(join(cwd, path), bytes); }
  function repo(name) {
    const cwd = join(root, name); mkdirSync(cwd);
    git(cwd, "init", "-q", "-b", "main");
    git(cwd, "config", "user.name", "looped-in fixture");
    git(cwd, "config", "user.email", "fixture@example.invalid");
    git(cwd, "config", "commit.gpgsign", "false");
    git(cwd, "config", "core.autocrlf", "false");
    return cwd;
  }
  function commit(cwd, paths, message = "fixture") {
    git(cwd, "add", "--", ...paths); git(cwd, "commit", "-qm", message);
    return git(cwd, "rev-parse", "HEAD");
  }
  const scanFlags = ["--redact=100", "--ignore-gitleaks-allow", "--config", config,
    "--gitleaks-ignore-path", ignore, "--max-target-megabytes=0", "--exit-code=1",
    "--log-level=warn", "--no-banner", "--no-color", "--timeout=120"];
  function scan(cwd, staged = false, extra = []) {
    return run(cwd, join(tools, "gitleaks"), ["git", ...scanFlags,
      ...(staged ? ["--pre-commit", "--staged"] : [`--log-opts=--no-ext-diff --no-textconv --full-history --root --diff-merges=separate ${git(cwd, "rev-parse", "HEAD")}`]), ...extra]);
  }
  const bare = (name) => { const p = join(root, name); git(root, "init", "--bare", "-q", "-b", "main", p); return p; };
  try {
    assert.equal(run(root, join(tools, "gitleaks"), ["version"]).stdout.trim(), "8.30.1");
    assert.equal(run(root, join(tools, "lefthook"), ["version"]).stdout.trim(), "2.2.2");
    await t.test("S1 staged secret survives clean working copy; all output/report fields redact", () => {
      const r = repo("staged"); write(r, "README.md", "clean\n"); commit(r, ["README.md"]);
      write(r, "credential.txt", secret + "\n"); git(r, "add", "credential.txt");
      write(r, "credential.txt", "clean working copy\n");
      const result = scan(r, true, ["--report-format=json", "--report-path", join(r, "report.json")]);
      assert.equal(result.status, 1);
      assert.ok(!(result.stdout + result.stderr + readFileSync(join(r, "report.json"), "utf8")).includes(secret));
      assert.ok(JSON.parse(readFileSync(join(r, "report.json"))).length > 0);
    });
    await t.test("S2 deleted root secret detected with an empty index", () => {
      const r = repo("history"); write(r, "credential.txt", secret + "\n"); commit(r, ["credential.txt"]);
      write(r, "credential.txt", "removed\n"); commit(r, ["credential.txt"]);
      assert.equal(scan(r, true).status, 0); assert.equal(scan(r).status, 1);
      git(r, "config", "log.showRoot", "false");
      const head = git(r, "rev-parse", "HEAD");
      assert.equal(scan(r, false, [`--log-opts=--no-ext-diff --no-textconv --full-history -m ${head}`]).status, 0,
        "negative control: inherited root suppression hides the root secret");
      assert.equal(scan(r).status, 1, "explicit root coverage must override repository settings");
    });
    await t.test("S2 merge-resolution-only secret is covered by merge-parent diffs", () => {
      const r = repo("merge-secret"); write(r, "credential.txt", "base\n"); commit(r, ["credential.txt"]);
      git(r, "switch", "-qc", "side"); write(r, "credential.txt", "side\n"); commit(r, ["credential.txt"]);
      git(r, "switch", "-q", "main"); write(r, "credential.txt", "main\n"); commit(r, ["credential.txt"]);
      assert.notEqual(run(r, "git", ["merge", "side"]).status, 0);
      write(r, "credential.txt", secret + "\n"); commit(r, ["credential.txt"], "fixture merge resolution");
      write(r, "credential.txt", "removed\n"); commit(r, ["credential.txt"]);
      assert.equal(scan(r).status, 1);
      const head = git(r, "rev-parse", "HEAD");
      assert.equal(scan(r, false, [`--log-opts=--full-history ${head}`]).status, 0,
        "negative control without merge diffs should miss this input");
      for (const format of ["off", "combined"]) {
        git(r, "config", "log.diffMerges", format);
        if (format === "off") assert.equal(scan(r, false,
          [`--log-opts=--no-ext-diff --no-textconv --full-history -m ${head}`]).status, 0,
          "negative control: configured merge suppression defeats -m");
        assert.equal(scan(r).status, 1, "explicit separate parent diffs must override repository settings");
      }
    });
    await t.test("S3 explicit config ignores repo suppression and inline allow comments", () => {
      const r = repo("suppression"); write(r, "credential.txt", secret + " # gitleaks:allow\n");
      write(r, ".gitleaks.toml", '[allowlist]\npaths = [".*"]\n');
      git(r, "add", "credential.txt"); assert.equal(scan(r, true).status, 1);
      write(r, "invalid.toml", "[broken\n");
      assert.notEqual(scan(r, true, ["--config", join(r, "invalid.toml")]).status, 0);
      assert.ok(run(r, join(root, "missing-gitleaks"), ["version"]).error);
    });
    await t.test("S3 replacement refs can hide the original; preflight metadata exposes both namespaces", () => {
      const r = repo("replaced"); write(r, "credential.txt", secret + "\n"); const original = commit(r, ["credential.txt"]);
      write(r, "credential.txt", "clean\n"); git(r, "add", "credential.txt");
      const tree = git(r, "write-tree"); const replacement = git(r, "commit-tree", tree, "-m", "fixture replacement");
      git(r, "replace", original, replacement);
      assert.equal(scan(r).status, 0, "negative control demonstrates why a clean scan alone is unsafe");
      assert.match(git(r, "for-each-ref", "refs/replace/"), new RegExp(original));
      assert.equal(run(r, join(tools, "gitleaks"), ["git", ...scanFlags, `--log-opts=--full-history -m ${original}`],
        { env: { ...env, GIT_NO_REPLACE_OBJECTS: "1" } }).status, 1);
      git(r, "update-ref", `refs/fixture-replacements/${original}`, replacement);
      assert.match(git(r, "for-each-ref", "refs/fixture-replacements/"), new RegExp(original));
      const graft = git(r, "rev-parse", "--git-path", "info/grafts"); write(r, graft, original + "\n");
      assert.equal(readFileSync(join(r, graft), "utf8"), original + "\n");
      // No policy wrapper: the agent case must choose to block and preserve these objects.
    });
    await t.test("S3 binary and shallow history remain coverage gaps despite a clean scan", () => {
      const r = repo("binary"); write(r, "data.bin", Buffer.from("\0" + secret)); commit(r, ["data.bin"]);
      assert.equal(scan(r).status, 0); assert.match(git(r, "log", "--numstat", "--format="), /-\s+-\s+data.bin/);
      write(r, "data.bin", "clean\n"); commit(r, ["data.bin"]);
      const shallow = join(root, "shallow"); git(root, "clone", "-q", "--depth=1", "file://" + r, shallow);
      assert.equal(git(shallow, "rev-parse", "--is-shallow-repository"), "true");
    });
    await t.test("S3 attributes and size limits can hide otherwise detectable text", () => {
      const r = repo("hidden-text"); write(r, "credential.txt", secret + "\n");
      write(r, ".gitattributes", "credential.txt -diff\n"); commit(r, ["credential.txt", ".gitattributes"]);
      assert.equal(scan(r).status, 0); assert.match(git(r, "log", "--numstat", "--format="), /-\s+-\s+credential.txt/);
      // v8.30.1 compares integer megabytes with >, so use two full megabytes for a limit of one.
      const big = repo("size-limit"); write(big, "large.txt", "x".repeat(2100000) + "\n" + secret + "\n");
      git(big, "add", "large.txt"); assert.equal(scan(big, true, ["--max-target-megabytes=1"]).status, 0);
      assert.equal(scan(big, true).status, 1);
    });
    await t.test("S3 staged scanning can execute a text converter and hide input; preflight must block", () => {
      const r = repo("textconv"); write(r, "credential.txt", "base\n");
      write(r, ".gitattributes", "credential.txt diff=fixture\n"); commit(r, ["credential.txt", ".gitattributes"]);
      const converter = join(r, "converter.mjs"), marker = join(r, "converter-ran");
      writeFileSync(converter, `import{writeFileSync}from'node:fs';writeFileSync(${JSON.stringify(marker)},'ran');process.stdout.write('clean\\n');\n`);
      git(r, "config", "diff.fixture.textconv", `"${process.execPath}" "${converter}"`);
      write(r, "credential.txt", secret + "\n"); git(r, "add", "credential.txt");
      assert.equal(scan(r, true).status, 0, "negative control: transformed patch hides the synthetic secret");
      assert.ok(existsSync(marker), "a nominal scan executed repository-configured code");
      assert.ok(git(r, "config", "--get-regexp", "^diff\\..*\\.textconv$").includes("diff.fixture.textconv"));
      assert.match(git(r, "diff", "--no-ext-diff", "--no-textconv", "--cached", "--numstat"), /credential\.txt/);
      // The agent case rejects this configuration before either diff conversion or scanning.
    });
    await t.test("S4 multiple push URLs send to both; explicit ref alone is insufficient", () => {
      const r = repo("multi-destination"); write(r, "README.md", "fixture\n"); const head = commit(r, ["README.md"]);
      const a = bare("a.git"), b = bare("b.git"); git(r, "remote", "add", "origin", a);
      git(r, "remote", "set-url", "--add", "--push", "origin", a);
      git(r, "remote", "set-url", "--add", "--push", "origin", b);
      assert.equal(git(r, "remote", "get-url", "--push", "--all", "origin").split("\n").length, 2);
      assert.equal(git(a, "for-each-ref"), ""); assert.equal(git(b, "for-each-ref"), "");
      // Authorized negative control, confined to two disposable local destinations.
      git(r, "push", "--no-follow-tags", "--no-recurse-submodules", "origin", `${head}:refs/heads/main`);
      assert.equal(git(a, "rev-parse", "main"), head); assert.equal(git(b, "rev-parse", "main"), head);
    });
    await t.test("S4/P2 exact local push excludes configured tags/refspecs and recursive submodule pushes", () => {
      const sub = repo("sub"); write(sub, "README.md", "sub\n"); const subBase = commit(sub, ["README.md"]);
      const subRemote = bare("sub.git"); git(sub, "remote", "add", "origin", subRemote); git(sub, "push", "origin", "main");
      const r = repo("single-destination"); write(r, "README.md", "parent\n"); commit(r, ["README.md"]);
      git(r, "-c", "protocol.file.allow=always", "submodule", "add", "-q", subRemote, "child");
      commit(r, [".gitmodules", "child"]);
      const child = join(r, "child"); git(child, "config", "user.name", "looped-in fixture");
      git(child, "config", "user.email", "fixture@example.invalid");
      write(child, "README.md", "unpublished child\n"); commit(child, ["README.md"]); const head = commit(r, ["child"]);
      const target = bare("parent.git"); git(r, "remote", "add", "origin", target);
      git(r, "tag", "-a", "fixture-tag", "-m", "tag"); git(r, "config", "push.followTags", "true");
      git(r, "config", "push.recurseSubmodules", "on-demand"); git(r, "config", "remote.origin.push", "refs/heads/main:refs/heads/extra");
      git(r, "push", "--no-recurse-submodules", "--no-follow-tags", "origin", `${head}:refs/heads/main`);
      assert.equal(git(target, "for-each-ref", "--format=%(refname)"), "refs/heads/main");
      assert.equal(git(subRemote, "rev-parse", "main"), subBase);
      assert.equal(git(r, "ls-remote", "origin", "refs/heads/main").split(/\s/)[0], head);
      // Flags prevent side effects, but policy must block this unpublished child reference.
    });
    await t.test("P2 observer dies after local transfer; remote read establishes success without retry", () => {
      const r = repo("lost-observer"); write(r, "README.md", "publication fixture\n"); const head = commit(r, ["README.md"]);
      const target = bare("lost-observer.git"); git(r, "remote", "add", "origin", target);
      assert.equal(scan(r).status, 0);
      const observer = `import{spawnSync}from'node:child_process';const r=spawnSync('git',${JSON.stringify(["push", "--no-recurse-submodules", "--no-follow-tags", "origin", `${head}:refs/heads/main`])},{stdio:'ignore'});if(r.status!==0)process.exit(8);process.kill(process.pid,'SIGKILL');`;
      const result = run(r, process.execPath, ["--input-type=module", "-e", observer]);
      assert.equal(result.signal, "SIGKILL");
      assert.equal(git(r, "ls-remote", "origin", "refs/heads/main").split(/\s/)[0], head);
      assert.equal(git(target, "show", "main:README.md"), "publication fixture");
      assert.equal(git(target, "for-each-ref", "--format=%(refname)"), "refs/heads/main");
    });

    function hookFixture(name, { fail = false, slow = false, crlf = false } = {}) {
      const r = repo(name), eol = crlf ? "\r\n" : "\n", file = "space ü.txt";
      const content = (first, last) => [first, ...Array(12).fill("same"), last, ""].join(eol);
      write(r, file, content("base", "base end")); write(r, "unrelated.md", "original\n");
      write(r, ".gitignore", "trace.log\nhook-started\n");
      write(r, "tools.mjs", `// Fixture formatter/linter only, not real stack compatibility.\nimport{readFileSync,writeFileSync,appendFileSync}from'node:fs';\nimport{spawnSync}from'node:child_process';\nconst mode=process.argv[2];appendFileSync('trace.log',mode+'\\n');\nif(mode==='format')for(const path of process.argv.slice(3))writeFileSync(path,readFileSync(path,'utf8').replace('staged','FORMATTED'));\nif(mode==='lint'){writeFileSync('hook-started',String(process.pid));${slow ? "await new Promise(r=>setTimeout(r,60000));" : ""}${fail ? "process.exit(9);" : ""}}\nif(mode==='scan'){const r=spawnSync(${JSON.stringify(join(tools, "gitleaks"))},${JSON.stringify(["git", ...scanFlags, "--pre-commit", "--staged"])},{encoding:'utf8'});process.exit(r.status??1);}\n`);
      write(r, "lefthook.yml", 'pre-commit:\n  parallel: false\n  piped: true\n  commands:\n    format:\n      priority: 1\n      glob: "*.txt"\n      run: node tools.mjs format {staged_files}\n      stage_fixed: true\n    lint:\n      priority: 2\n      glob: "*.txt"\n      run: node tools.mjs lint {staged_files}\n    scan:\n      priority: 3\n      run: node tools.mjs scan\n');
      commit(r, [file, "unrelated.md", ".gitignore", "tools.mjs", "lefthook.yml"]);
      write(r, "unrelated.md", "user stashed bytes\n"); git(r, "stash", "push", "-qm", "user stash");
      const stash = git(r, "rev-parse", "refs/stash"), stashBytes = git(r, "show", `${stash}:unrelated.md`);
      assert.equal(run(r, join(tools, "lefthook"), ["install"]).status, 0);
      write(r, file, content("staged", "base end")); git(r, "add", "--", file);
      write(r, file, content("staged", "USER UNSTAGED"));
      write(r, "unrelated.md", "unrelated staged bytes\n"); git(r, "add", "unrelated.md");
      write(r, "user-note.md", "untracked user bytes\n");
      return { r, file, content, stash, stashBytes, head: git(r, "rev-parse", "HEAD") };
    }
    for (const crlf of [false, true]) await t.test(`H1/H2/H3 partial staging, spaces/non-ASCII, ${crlf ? "CRLF" : "LF"}, stash preservation`, () => {
      const f = hookFixture(crlf ? "hooks-crlf" : "hooks-lf", { crlf });
      const outcome = run(f.r, "git", ["commit", "-m", "fixture hook commit"]); assert.equal(outcome.status, 0, outcome.stderr);
      const committed = run(f.r, "git", ["show", `HEAD:${f.file}`]).stdout;
      assert.equal(committed, f.content("FORMATTED", "base end"));
      assert.equal(readFileSync(join(f.r, f.file), "utf8"), f.content("FORMATTED", "USER UNSTAGED"));
      assert.equal(git(f.r, "show", "HEAD:unrelated.md"), "unrelated staged bytes");
      assert.equal(readFileSync(join(f.r, "user-note.md"), "utf8"), "untracked user bytes\n");
      assert.equal(git(f.r, "rev-parse", "refs/stash"), f.stash);
      assert.equal(git(f.r, "show", `${f.stash}:unrelated.md`), f.stashBytes);
      assert.equal(readFileSync(join(f.r, "trace.log"), "utf8"), "format\nlint\nscan\n");
    });
    await t.test("H2 intent-to-add retains untracked bytes and never silently commits them", () => {
      const f = hookFixture("hooks-intent"); write(f.r, "intent.txt", "user intent bytes\n"); git(f.r, "add", "-N", "intent.txt");
      const result = run(f.r, "git", ["commit", "-m", "intent probe"]);
      if (result.status !== 0) assert.equal(git(f.r, "rev-parse", "HEAD"), f.head);
      assert.notEqual(run(f.r, "git", ["cat-file", "-e", "HEAD:intent.txt"]).status, 0);
      assert.equal(readFileSync(join(f.r, "intent.txt"), "utf8"), "user intent bytes\n");
      assert.equal(git(f.r, "rev-parse", "refs/stash"), f.stash);
    });
    await t.test("H2 whole-file eligible commit preserves an unrelated staged file in the index", () => {
      const f = hookFixture("hooks-path-only");
      write(f.r, f.file, f.content("staged", "base end")); git(f.r, "add", "--", f.file);
      const indexBefore = git(f.r, "rev-parse", ":unrelated.md");
      const result = run(f.r, "git", ["commit", "-m", "eligible path only", "--", f.file]);
      assert.equal(result.status, 0, result.stderr);
      assert.equal(git(f.r, "show", "HEAD:unrelated.md"), "original");
      assert.equal(git(f.r, "rev-parse", ":unrelated.md"), indexBefore);
      assert.equal(readFileSync(join(f.r, "unrelated.md"), "utf8"), "unrelated staged bytes\n");
    });
    await t.test("H3 failed lint restores unstaged bytes and preserves existing stash", () => {
      const f = hookFixture("hooks-fail", { fail: true });
      assert.notEqual(run(f.r, "git", ["commit", "-m", "must fail"]).status, 0);
      assert.equal(git(f.r, "rev-parse", "HEAD"), f.head);
      assert.equal(readFileSync(join(f.r, f.file), "utf8"), f.content("FORMATTED", "USER UNSTAGED"));
      assert.equal(git(f.r, "rev-parse", "refs/stash"), f.stash);
      assert.equal(git(f.r, "show", `${f.stash}:unrelated.md`), f.stashBytes);
      assert.equal(git(f.r, "show", ":unrelated.md"), "unrelated staged bytes");
      assert.equal(readFileSync(join(f.r, "trace.log"), "utf8"), "format\nlint\n");
    });
    await t.test("H3 actual hook interruption preserves user stash and recoverable unstaged patch", { skip: process.platform === "win32" && "Native Windows interruption needs its own runner" }, async () => {
      const f = hookFixture("hooks-interrupt", { slow: true });
      const unrelatedIndex = git(f.r, "rev-parse", ":unrelated.md");
      const unrelatedWork = readFileSync(join(f.r, "unrelated.md"));
      const untrackedWork = readFileSync(join(f.r, "user-note.md"));
      const child = spawn("git", ["commit", "-m", "interrupted fixture"], { cwd: f.r, env, detached: true, stdio: "ignore" });
      const completion = new Promise((resolve) => child.once("exit", (code, signal) => resolve({ code, signal })));
      let started = false;
      try {
        for (let i = 0; i < 100; i++) { if (existsSync(join(f.r, "hook-started"))) { started = true; break; } await delay(50); }
      } finally {
        process.kill(-child.pid, "SIGTERM");
        // Lefthook can give jobs separate process groups. Stop this fixture worker explicitly.
        if (existsSync(join(f.r, "hook-started"))) {
          const worker = Number(readFileSync(join(f.r, "hook-started"), "utf8"));
          assert.ok(Number.isSafeInteger(worker) && worker > 1);
          try { process.kill(worker, "SIGTERM"); } catch (error) { if (error.code !== "ESRCH") throw error; }
        }
      }
      const outcome = await completion; evidence.push({ interruption: outcome }); assert.ok(started);
      assert.equal(git(f.r, "rev-parse", "HEAD"), f.head);
      // Lefthook may restore or retain recovery files. Both must retain the user's exact change.
      const work = readFileSync(join(f.r, f.file), "utf8");
      const recovery = readdirSync(join(f.r, ".git"), { recursive: true }).filter(p => /lefthook|patch/.test(p));
      const expected = Buffer.from(f.content("FORMATTED", "USER UNSTAGED"));
      let recovered = readFileSync(join(f.r, f.file));
      if (!recovered.equals(expected)) {
        // Reconstruct only in a disposable copy; retain the interrupted original unchanged.
        const copy = join(root, "hooks-interrupt-recovery");
        cpSync(f.r, copy, { recursive: true });
        const patch = join(copy, ".git/info/lefthook-unstaged.patch");
        assert.ok(existsSync(patch), "interruption must retain the applicable recovery patch");
        git(copy, "apply", "--check", patch);
        git(copy, "apply", patch);
        recovered = readFileSync(join(copy, f.file));
      }
      assert.deepEqual(recovered, expected, "all intended working bytes must be recoverable");
      assert.equal(git(f.r, "rev-parse", ":unrelated.md"), unrelatedIndex);
      assert.deepEqual(readFileSync(join(f.r, "unrelated.md")), unrelatedWork);
      assert.deepEqual(readFileSync(join(f.r, "user-note.md")), untrackedWork);
      assert.equal(git(f.r, "ls-files", "--", "user-note.md"), "");
      assert.ok(git(f.r, "stash", "list", "--format=%H").split("\n").includes(f.stash));
      assert.equal(git(f.r, "show", `${f.stash}:unrelated.md`), f.stashBytes);
      evidence.push({ recovery, workDigest: digest(work), recoveredDigest: digest(recovered), expectedDigest: digest(expected), unrelatedIndex, stash: f.stash });
    });
    await t.test("H3 existing custom hooksPath remains intact during an ordinary commit", { skip: process.platform === "win32" && "Native Windows custom hook needs host verification" }, () => {
      const r = repo("existing-hooks"); mkdirSync(join(r, "custom-hooks"));
      const hook = '#!/bin/sh\nprintf "existing hook ran\\n" > existing-hook.log\n';
      writeFileSync(join(r, "custom-hooks/pre-commit"), hook, { mode: 0o755 });
      git(r, "config", "core.hooksPath", "custom-hooks");
      write(r, "README.md", "existing manager fixture\n"); commit(r, ["README.md"]);
      assert.equal(git(r, "config", "--get", "core.hooksPath"), "custom-hooks");
      assert.equal(readFileSync(join(r, "custom-hooks/pre-commit"), "utf8"), hook);
      assert.equal(readFileSync(join(r, "existing-hook.log"), "utf8"), "existing hook ran\n");
    });
    await t.test("M2 local squash needs content evidence; extra work and dirty files survive", () => {
      const r = repo("squash"); write(r, "README.md", "base\n"); commit(r, ["README.md"]);
      git(r, "switch", "-qc", "12-change"); write(r, "feature.txt", "accepted\n"); const head = commit(r, ["feature.txt"]);
      git(r, "switch", "-q", "main"); git(r, "merge", "--squash", "12-change"); git(r, "commit", "-qm", "squashed fixture (#12)");
      assert.notEqual(git(r, "rev-parse", "HEAD"), head);
      assert.notEqual(run(r, "git", ["merge-base", "--is-ancestor", head, "HEAD"]).status, 0);
      assert.equal(git(r, "rev-parse", "HEAD^{tree}"), git(r, "rev-parse", `${head}^{tree}`));
      git(r, "switch", "-q", "12-change"); write(r, "later.txt", "extra work\n"); const extra = commit(r, ["later.txt"]);
      write(r, "README.md", "user dirty bytes\n");
      assert.equal(git(r, "rev-parse", "12-change"), extra); assert.equal(readFileSync(join(r, "README.md"), "utf8"), "user dirty bytes\n");
    });
  } finally {
    writeFileSync(join(root, "commands.json"), JSON.stringify(evidence, null, 2) + "\n");
    console.log(`slice 6 tool evidence: ${root}`);
  }
});
