#!/usr/bin/env node
// Writes llms.txt at the repo root: a map of the kit for agents that fetch files by URL, with
// every guide's raw GitHub address, grouped by area. Run it after adding or renaming a guide.
//   node tools/llms.mjs
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const RAW = "https://raw.githubusercontent.com/DLR2004/talkcaptain-kit/main/";
const SKIP = new Set([".git", "node_modules", ".next", "bundle", "output", "renders", "assets", "samples", "previews"]);

function* md(dir) {
  for (const name of readdirSync(dir).sort()) {
    if (SKIP.has(name)) continue;
    const path = join(dir, name);
    if (statSync(path).isDirectory()) yield* md(path);
    else if (name.endsWith(".md")) yield relative(ROOT, path).split(sep).join("/");
  }
}
const title = (file) => {
  const first = readFileSync(join(ROOT, file), "utf8").split("\n").find((l) => l.startsWith("# "));
  return first ? first.slice(2).trim() : file;
};

const AREAS = [
  ["Start here", (f) => !f.includes("/")],
  ["Brand and design system", (f) => f.startsWith("design-system/")],
  ["Writing", (f) => f.startsWith("writing/")],
  ["Documentation", (f) => f.startsWith("documentation/")],
  ["Product UI", (f) => f.startsWith("product-ui-kit/")],
  ["Video", (f) => f.startsWith("video/")],
  ["Workspaces", (f) => f.startsWith("workspaces/") && f.split("/").length <= 3],
  ["Agents", (f) => f.startsWith("agents/")],
];
const files = [...md(ROOT)];
const lines = [
  "# TalkCaptain kit",
  "",
  "> TalkCaptain's brand, writing system, documentation system, product UI kit, characters and video system, for people and AI agents. Read AGENTS.md first (the rules), then CONTEXT.md (where to go), and load only the files it names. Every claim must come from design-system/brand/facts.md, word for word.",
  "",
  `Repository: https://github.com/DLR2004/talkcaptain-kit`,
  `Knowledge bundle (six files for chat assistants): ${RAW}agents/bundle/`,
  "",
];
for (const [name, test] of AREAS) {
  const list = files.filter(test);
  if (!list.length) continue;
  lines.push(`## ${name}`, "", ...list.map((f) => `- [${title(f)}](${RAW}${f})`), "");
}
writeFileSync(join(ROOT, "llms.txt"), lines.join("\n"));
console.log(`llms.txt: ${files.length} guides`);
