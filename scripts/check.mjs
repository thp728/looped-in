// Repo check: structural rules the shipped skill must keep. Run `node scripts/check.mjs`,
// or `node --test` to run it with its own tests.
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

export const PROJECT_COMMENT =
  "<!-- looped-in project settings. What this folder is: https://github.com/thp728/looped-in -->";

const SKILL = "skills/looped-in";
const RELEASE = "release";

const REQUIRED = [
  `${SKILL}/SKILL.md`,
  `${SKILL}/agents/openai.yaml`,
  `${RELEASE}/coordinator.md`,
  `${RELEASE}/operations/status.md`,
  `${RELEASE}/operations/qna.md`,
  `${RELEASE}/operations/init.md`,
  ...["discover", "spec", "capture", "ux", "architecture", "breakdown", "plan", "implement", "checkpoint", "walkthrough", "review", "publish", "merge", "maintain", "update", "improve-instructions", "architecture-review"].map((name) => `${RELEASE}/operations/${name}.md`),
  ...["tracker", "routes", "sources", "execution", "verification", "secrets", "hooks", "integration", "maintenance"].map((name) => `${RELEASE}/policy/${name}.md`),
  ...["issue", "capture", "batch", "hld", "adr", "review-brief", "pull-request"].map((name) => `${RELEASE}/templates/${name}.md`),
  `${RELEASE}/dependencies.md`,
  `${RELEASE}/templates/gitleaks.toml`,
  `${RELEASE}/templates/gitleaks.ignore`,
  `${RELEASE}/templates/wireframe.html`,
  `${RELEASE}/policy/authority.md`,
  `${RELEASE}/policy/settings.md`,
  `${RELEASE}/policy/evidence.md`,
  `${RELEASE}/templates/project.md`,
  `${RELEASE}/templates/state.md`,
  `${RELEASE}/templates/readme.md`,
  `${RELEASE}/templates/agents-guidance.md`,
];

// Home-folder paths name a real user unless the user is the documented placeholder "me".
const HOME_PATH = /(?:\/Users\/|\/home\/|[A-Za-z]:[\\/]Users[\\/])(?!me[\\/])[^\\/\s`"')]+/;
const PRIVATE = [HOME_PATH, /TP_Notes/i, /OneDrive/i, /\bP[w]C\b/i];
const DESIGN_ID = /\b[QD]\d{1,3}\b/;
// Hosts load these as guidance for the folder that holds them, in any case on macOS and Windows.
const GUIDANCE_NAMES = new Set(["agents.md", "agents.override.md", "claude.md"]);
const OPERATION_SECTIONS = ["Invocation", "Inputs", "Reads", "Writes", "Stops at", "Output"];
const CONTENTS_AFTER = 100;

function walk(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
}

const lines = (text) => text.split(/\r?\n/);
// GitHub's heading anchor: lowercase, punctuation dropped, spaces become hyphens.
const anchor = (heading) => heading.trim().toLowerCase().replace(/[^a-z0-9 -]/g, "").replace(/ /g, "-");
const inside = (root, path) => path === root || path.startsWith(root + sep);

function frontMatter(text) {
  const all = lines(text);
  if (all[0] !== "---") return null;
  const end = all.indexOf("---", 1);
  return end === -1 ? null : all.slice(1, end);
}

export function checkRepo(root) {
  const problems = [];
  const at = (path) => relative(root, path).split(sep).join("/");
  const shipped = [...walk(join(root, SKILL)), ...walk(join(root, RELEASE))];

  // 1. Required files, no nested SKILL.md, no metadata.json.
  for (const file of REQUIRED) {
    if (!existsSync(join(root, file))) problems.push(`1 required file missing: ${file}`);
  }
  for (const path of shipped) {
    const rel = at(path);
    const name = rel.split("/").pop();
    if (name === "SKILL.md" && rel !== `${SKILL}/SKILL.md`) {
      problems.push(`1 nested SKILL.md would show up as a second skill: ${rel}`);
    }
    if (name === "metadata.json") problems.push(`1 npx skills drops files named metadata.json: ${rel}`);
    if (GUIDANCE_NAMES.has(name.toLowerCase())) problems.push(`1 hosts would load this as folder guidance: ${rel}`);
  }

  // 2. Loader front matter and Codex invocation policy.
  const loader = join(root, SKILL, "SKILL.md");
  if (existsSync(loader)) {
    const fm = frontMatter(readFileSync(loader, "utf8"));
    if (!fm) problems.push(`2 ${SKILL}/SKILL.md has no front matter`);
    else {
      if (!fm.some((l) => /^name:\s*looped-in\s*$/.test(l))) problems.push(`2 ${SKILL}/SKILL.md: name must be looped-in`);
      if (!fm.some((l) => /^description:\s*\S/.test(l))) problems.push(`2 ${SKILL}/SKILL.md: description missing`);
      if (fm.some((l) => /^disable-model-invocation:/.test(l))) {
        problems.push(`2 ${SKILL}/SKILL.md: disable-model-invocation hides the skill from Cursor inside T3`);
      }
    }
  }
  const yaml = join(root, SKILL, "agents/openai.yaml");
  if (existsSync(yaml) && !/^policy:\s*$[\s\S]*^\s+allow_implicit_invocation:\s*false\s*$/m.test(readFileSync(yaml, "utf8"))) {
    problems.push(`2 ${SKILL}/agents/openai.yaml must set policy.allow_implicit_invocation: false`);
  }

  // 3. Relative Markdown links resolve and stay inside their shipped folder.
  const link = /\[[^\]]*\]\(([^)\s]+)\)/g;
  for (const path of shipped.filter((p) => p.endsWith(".md"))) {
    const home = resolve(root, at(path).startsWith(RELEASE + "/") ? RELEASE : SKILL);
    for (const [, target] of readFileSync(path, "utf8").matchAll(link)) {
      if (/^[a-z]+:/i.test(target) || target.startsWith("#") || target.includes("<")) continue;
      const file = resolve(dirname(path), target.split("#")[0]);
      if (!inside(home, file)) problems.push(`3 ${at(path)} links outside its shipped folder: ${target}`);
      else if (!existsSync(file)) problems.push(`3 ${at(path)} links to a missing file: ${target}`);
    }
  }

  // 4. Project template identifies looped-in and names exactly one release.
  const template = join(root, RELEASE, "templates/project.md");
  if (existsSync(template)) {
    const all = lines(readFileSync(template, "utf8"));
    if (all[0] !== PROJECT_COMMENT) problems.push(`4 ${RELEASE}/templates/project.md must start with: ${PROJECT_COMMENT}`);
    const releases = all.filter((l) => /^\s*-\s*release:/.test(l)).length;
    if (releases !== 1) problems.push(`4 ${RELEASE}/templates/project.md needs exactly one "- release:" line, found ${releases}`);
  }

  // 5. Shipped files hold no private paths and no design-record IDs.
  for (const path of shipped) {
    lines(readFileSync(path, "utf8")).forEach((line, i) => {
      const where = `${at(path)}:${i + 1}`;
      for (const pattern of PRIVATE) if (pattern.test(line)) problems.push(`5 private detail in ${where}: ${pattern.source}`);
      const id = line.match(DESIGN_ID);
      if (id) problems.push(`5 design-record ID in ${where}: ${id[0]}`);
    });
  }

  // 6. Operation files open with the sections qna answers from, in order.
  for (const path of walk(join(root, RELEASE, "operations")).filter((p) => p.endsWith(".md"))) {
    const headings = lines(readFileSync(path, "utf8"))
      .filter((l) => l.startsWith("## "))
      .map((l) => l.slice(3).trim());
    const first = headings.slice(0, OPERATION_SECTIONS.length);
    if (first.join("|") !== OPERATION_SECTIONS.join("|")) {
      problems.push(`6 ${at(path)} must open with ## ${OPERATION_SECTIONS.join(", ")}; found ${first.join(", ") || "none"}`);
    }
  }

  // 7. Long shipped files say what they hold near the top, and a contents list names every
  // `##` section, in file order.
  for (const path of shipped.filter((p) => p.endsWith(".md"))) {
    const all = lines(readFileSync(path, "utf8"));
    const count = all.at(-1) === "" ? all.length - 1 : all.length;
    const start = all.slice(0, 20).findIndex((l) => l.startsWith("Contents:"));
    if (count > CONTENTS_AFTER && start === -1) {
      problems.push(`7 ${at(path)} has ${count} lines and no "Contents:" line in its first 20`);
    }
    if (start === -1) continue;
    const end = all.findIndex((l, i) => i > start && l.trim() === "");
    const listed = [...all.slice(start, end === -1 ? undefined : end).join(" ").matchAll(/\]\(#([^)\s]+)\)/g)].map((m) => m[1]);
    const sections = all.filter((l) => l.startsWith("## ")).map((l) => anchor(l.slice(3)));
    if (listed.join("|") !== sections.join("|")) {
      problems.push(`7 ${at(path)} contents list must name every section in order: expected ${sections.join(", ")}; found ${listed.join(", ")}`);
    }
  }

  // 8. The coordinator table and operation files are a one-to-one index for qna.
  const coordinator = join(root, RELEASE, "coordinator.md");
  if (existsSync(coordinator)) {
    const text = readFileSync(coordinator, "utf8");
    const table = text.split(/^## Operations in this release\s*$/m)[1]?.split(/^## /m)[0] ?? "";
    const rows = lines(table).filter((line) => /^\|\s*[a-z][a-z-]*\s*\|/.test(line));
    const indexed = new Set();
    const names = new Set();
    for (const row of rows) {
      const name = row.split("|")[1].trim();
      const files = [...row.matchAll(/\[[^\]]*\]\((operations\/[^)\s]+\.md)\)/g)].map((m) => m[1]);
      if (names.has(name)) problems.push(`8 duplicate coordinator operation: ${name}`);
      names.add(name);
      if (files.length !== 1 || files[0] !== `operations/${name}.md`) {
        problems.push(`8 coordinator row ${name} must link operations/${name}.md exactly once`);
      }
      for (const file of files) {
        if (indexed.has(file)) problems.push(`8 duplicate coordinator file: ${file}`);
        indexed.add(file);
        if (!existsSync(join(root, RELEASE, file))) problems.push(`8 coordinator links missing file: ${file}`);
      }
    }
    for (const path of walk(join(root, RELEASE, "operations")).filter((p) => p.endsWith(".md"))) {
      const file = relative(join(root, RELEASE), path).split(sep).join("/");
      if (!indexed.has(file)) problems.push(`8 operation missing from coordinator table: ${file}`);
    }
  }

  // 9. Every operation exposes both host invocations and a method provenance section.
  for (const path of walk(join(root, RELEASE, "operations")).filter((p) => p.endsWith(".md"))) {
    const text = readFileSync(path, "utf8");
    if (!text.includes("/looped-in") || !text.includes("$looped-in")) {
      problems.push(`9 ${at(path)} needs both invocation forms`);
    }
    if (!/^## Basis\r?$/m.test(text)) problems.push(`9 ${at(path)} needs a Basis section`);
  }

  return problems;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
  const problems = checkRepo(root);
  for (const p of problems) console.log(`!! rule ${p}`);
  console.log(problems.length ? `${problems.length} problems` : "repo check: 9 rules, 0 problems");
  process.exitCode = problems.length ? 1 : 0;
}
