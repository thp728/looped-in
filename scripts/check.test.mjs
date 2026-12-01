import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { after, test } from "node:test";
import { fileURLToPath } from "node:url";
import { checkRepo } from "./check.mjs";

const repo = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const temps = [];
after(() => temps.forEach((dir) => rmSync(dir, { recursive: true, force: true })));

// A copy of the real shipped folders, broken by `change`, must fail `rule` naming `file`.
function broken(change) {
  const dir = mkdtempSync(join(tmpdir(), "looped-in-check-"));
  temps.push(dir);
  for (const folder of ["skills", "release"]) cpSync(join(repo, folder), join(dir, folder), { recursive: true });
  change(dir);
  return checkRepo(dir);
}

const edit = (dir, file, fn) => writeFileSync(join(dir, file), fn(readFileSync(join(dir, file), "utf8")));

function fails(problems, rule, file) {
  assert.ok(
    problems.some((p) => p.startsWith(`${rule} `) && p.includes(file)),
    `expected rule ${rule} to name ${file}, got:\n${problems.join("\n")}`,
  );
}

test("the repo passes every rule", () => {
  assert.deepEqual(checkRepo(repo), []);
});

// The official Agent Skills validator checks the loader's front matter against the spec.
const VALIDATOR = ["--from", "skills-ref==0.1.1", "agentskills", "validate"];

function validate(skillDir) {
  try {
    return { ok: true, out: execFileSync("uvx", [...VALIDATOR, skillDir], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }) };
  } catch (error) {
    if (error.code === "ENOENT") assert.fail("uvx not found: install uv (https://docs.astral.sh/uv/) to run the Agent Skills validator");
    return { ok: false, out: `${error.stdout}${error.stderr}` };
  }
}

test("the official validator accepts the loader", () => {
  const result = validate(join(repo, "skills/looped-in"));
  assert.ok(result.ok && /Valid skill/.test(result.out), `validator rejected the loader:\n${result.out}`);
});

test("the official validator rejects a bad skill name", () => {
  const dir = mkdtempSync(join(tmpdir(), "looped-in-validate-"));
  temps.push(dir);
  const skill = join(dir, "looped-in");
  cpSync(join(repo, "skills/looped-in"), skill, { recursive: true });
  edit(skill, "SKILL.md", (t) => t.replace("name: looped-in", "name: Looped--In"));
  const result = validate(skill);
  assert.equal(result.ok, false);
  assert.match(result.out, /name|hyphen|lowercase/i,
    `expected a skill-name rejection, not a validator infrastructure failure: ${result.out}`);
});

test("CRLF line endings pass", () => {
  const problems = broken((dir) => {
    for (const file of ["skills/looped-in/SKILL.md", "release/templates/project.md"]) {
      edit(dir, file, (text) => text.replace(/\n/g, "\r\n"));
    }
  });
  assert.deepEqual(problems, []);
});

test("rule 1: missing required file", () => {
  fails(broken((dir) => rmSync(join(dir, "release/operations/qna.md"))), 1, "release/operations/qna.md");
});

for (const file of ["operations/ux.md", "operations/architecture.md", "operations/breakdown.md",
  "operations/plan.md", "templates/hld.md", "templates/adr.md", "templates/wireframe.html"]) {
  test(`rule 1: slice 3b required file ${file}`, () => {
    fails(broken((dir) => rmSync(join(dir, "release", file))), 1, `release/${file}`);
  });
}

test("rule 1: SKILL.md inside a release", () => {
  fails(broken((dir) => writeFileSync(join(dir, "release/policy/SKILL.md"), "x")), 1, "release/policy/SKILL.md");
});

test("rule 1: metadata.json in the skill", () => {
  fails(broken((dir) => writeFileSync(join(dir, "skills/looped-in/metadata.json"), "{}")), 1, "metadata.json");
});

for (const name of ["AGENTS.md", "agents.md", "CLAUDE.md"]) {
  test(`rule 1: ${name} inside a release`, () => {
    fails(broken((dir) => writeFileSync(join(dir, "release/templates", name), "x")), 1, `release/templates/${name}`);
  });
}

test("rule 2: disable-model-invocation in the loader", () => {
  const problems = broken((dir) =>
    edit(dir, "skills/looped-in/SKILL.md", (t) => t.replace("name: looped-in", "name: looped-in\ndisable-model-invocation: true")),
  );
  fails(problems, 2, "disable-model-invocation");
});

test("rule 2: implicit invocation left on for Codex", () => {
  const problems = broken((dir) =>
    edit(dir, "skills/looped-in/agents/openai.yaml", (t) => t.replace("allow_implicit_invocation: false", "allow_implicit_invocation: true")),
  );
  fails(problems, 2, "openai.yaml");
});

test("rule 3: link to a missing file", () => {
  const problems = broken((dir) => edit(dir, "release/coordinator.md", (t) => `${t}\n[gone](operations/gone.md)\n`));
  fails(problems, 3, "operations/gone.md");
});

test("rule 3: link out of the release folder", () => {
  const problems = broken((dir) => edit(dir, "release/coordinator.md", (t) => `${t}\n[readme](../README.md)\n`));
  fails(problems, 3, "../README.md");
});

test("rule 4: template without the looped-in comment", () => {
  const problems = broken((dir) => edit(dir, "release/templates/project.md", (t) => t.split("\n").slice(1).join("\n")));
  fails(problems, 4, "release/templates/project.md");
});

test("rule 4: template with two release lines", () => {
  const problems = broken((dir) => edit(dir, "release/templates/project.md", (t) => `${t}\n- release: v0.0.1\n`));
  fails(problems, 4, "exactly one");
});

for (const path of ["/Users/alice/private/notes", "/home/alice/notes", "C:\\Users\\alice\\notes", "C:/Users/alice/notes"]) {
  test(`rule 5: home path ${path} in a shipped file`, () => {
    const problems = broken((dir) => edit(dir, "release/policy/settings.md", (t) => `${t}\nSee ${path}.\n`));
    fails(problems, 5, "release/policy/settings.md");
  });
}

test("rule 5: the placeholder user me passes", () => {
  const problems = broken((dir) => edit(dir, "release/policy/settings.md", (t) => `${t}\nSee /home/me/code and C:/Users/me/code.\n`));
  assert.deepEqual(problems, []);
});

test("rule 5: vault name in a shipped file", () => {
  const problems = broken((dir) => edit(dir, "release/policy/settings.md", (t) => `${t}\nSee TP_Notes.\n`));
  fails(problems, 5, "release/policy/settings.md");
});

test("rule 5: design-record ID in a shipped file", () => {
  const problems = broken((dir) => edit(dir, "release/operations/status.md", (t) => `${t}\nPer Q155.\n`));
  fails(problems, 5, "Q155");
});

test("rule 6: operation sections out of order", () => {
  const problems = broken((dir) =>
    edit(dir, "release/operations/qna.md", (t) => t.replace("## Reads", "## READS_TMP").replace("## Writes", "## Reads").replace("## READS_TMP", "## Writes")),
  );
  fails(problems, 6, "release/operations/qna.md");
});

test("rule 6: operation file missing a section", () => {
  const problems = broken((dir) => edit(dir, "release/operations/qna.md", (t) => t.replace("## Stops at", "## Stopping")));
  fails(problems, 6, "release/operations/qna.md");
});

test("rule 7: 101 lines without a contents line", () => {
  const problems = broken((dir) => writeFileSync(join(dir, "release/policy/long.md"), "line\n".repeat(101)));
  fails(problems, 7, "release/policy/long.md");
});

test("rule 7: exactly 100 lines needs no contents line", () => {
  const problems = broken((dir) => writeFileSync(join(dir, "release/policy/long.md"), "line\n".repeat(100)));
  assert.deepEqual(problems, []);
});

test("rule 7: long file with a contents line passes", () => {
  const problems = broken((dir) => writeFileSync(join(dir, "release/policy/long.md"), "# Long\n\nContents: [a](#a)\n\n## A\n" + "line\n".repeat(101)));
  assert.deepEqual(problems, []);
});

test("rule 7: contents list missing a section", () => {
  const problems = broken((dir) => edit(dir, "release/policy/evidence.md", (t) => t.replace("[integration evidence](#integration-evidence) ·", "")));
  fails(problems, 7, "release/policy/evidence.md");
});

test("rule 7: contents list out of order", () => {
  const problems = broken((dir) => edit(dir, "release/policy/evidence.md", (t) => t.replace("[markers](#markers) · [approval authors](#approval-authors)", "[approval authors](#approval-authors) · [markers](#markers)")));
  fails(problems, 7, "release/policy/evidence.md");
});

test("rule 7: contents entry with no matching section", () => {
  const problems = broken((dir) => edit(dir, "release/policy/evidence.md", (t) => t.replace("(#markers)", "(#marker)")));
  fails(problems, 7, "release/policy/evidence.md");
});

test("rule 7: a heading with quotes matches its GitHub anchor", () => {
  const problems = broken((dir) => writeFileSync(join(dir, "release/policy/short.md"), 'Contents: [continue](#recommendations-and-continue)\n\n## Recommendations and "continue"\n'));
  assert.deepEqual(problems, []);
});

// Break both sides of the index independently, so links alone cannot make rule 8 pass.
test("rule 8: an existing operation omitted from the table fails", () => {
  const problems = broken((dir) => edit(dir, "release/coordinator.md", (t) =>
    t.split("\n").filter((line) => !line.startsWith("| spec |")).join("\n")));
  fails(problems, 8, "operations/spec.md");
});

test("rule 8: a table entry whose operation was removed fails", () => {
  fails(broken((dir) => rmSync(join(dir, "release/operations/capture.md"))), 8, "operations/capture.md");
});

test("rule 8: duplicate rows fail", () => {
  fails(broken((dir) => edit(dir, "release/coordinator.md", (t) =>
    t.replace(/^(\| spec \|.*)$/m, "$1\n$1"))), 8, "duplicate");
});

test("rule 8: a row pointing to another operation fails", () => {
  fails(broken((dir) => edit(dir, "release/coordinator.md", (t) =>
    t.replace("[operations/spec.md](operations/spec.md)", "[operations/capture.md](operations/capture.md)"))),
    8, "operations/spec.md");
});

test("rule 8: references outside the table do not hide an omitted row", () => {
  fails(broken((dir) => edit(dir, "release/coordinator.md", (t) =>
    t.split("\n").filter((line) => !line.startsWith("| capture |")).join("\n") +
    "\n[Capture](operations/capture.md)\n")), 8, "operations/capture.md");
});

test("rule 8: CRLF coordinator table passes", () => {
  assert.deepEqual(broken((dir) => edit(dir, "release/coordinator.md", (t) => t.replace(/\n/g, "\r\n"))), []);
});

for (const file of ["operations/implement.md", "operations/checkpoint.md", "operations/walkthrough.md",
  "operations/review.md", "policy/execution.md", "policy/verification.md", "templates/review-brief.md"]) {
  test(`rule 1: slice 4 required file ${file}`, () => {
    fails(broken((dir) => rmSync(join(dir, "release", file))), 1, `release/${file}`);
  });
}

for (const file of ["operations/publish.md", "operations/merge.md", "policy/secrets.md",
  "policy/hooks.md", "policy/integration.md", "dependencies.md", "templates/pull-request.md",
  "templates/gitleaks.toml", "templates/gitleaks.ignore"]) {
  test(`rule 1: slice 6 required file ${file}`, () => {
    fails(broken((dir) => rmSync(join(dir, "release", file))), 1, `release/${file}`);
  });
}

for (const [label, change] of [
  ["invocation", (t) => t.replaceAll("$looped-in", "looped-in")],
  ["Basis", (t) => t.replace("## Basis", "## Background")],
]) {
  test(`rule 9: missing ${label}`, () => {
    fails(broken((dir) => edit(dir, "release/operations/implement.md", change)), 9, "operations/implement.md");
  });
}

for (const file of ["operations/maintain.md", "operations/update.md",
  "operations/improve-instructions.md", "operations/architecture-review.md", "policy/maintenance.md"]) {
  test(`rule 1: maintenance required file ${file}`, () => {
    fails(broken((dir) => rmSync(join(dir, "release", file))), 1, `release/${file}`);
  });
}
