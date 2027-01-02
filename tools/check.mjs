#!/usr/bin/env node
// The kit's publish gate. Run before every commit: `node tools/check.mjs` (exit 1 on any failure).
//
// It checks every file in the repo (text and binary) for things a public brand kit must never
// carry, and the repo's own conventions:
// - words and phrases on a private list, compared as hashes so this public file doesn't publish
//   them (add one with `node tools/check.mjs --hash "some phrase"`)
// - local paths, personal email addresses, private links, secrets and tokens
// - font files and embedded font data (Satoshi is licensed from Fontshare and never committed)
// - leftovers from other brands' kits
// - location claims beyond the company line (AGENTS.md rule 13)
// - Markdown links that point at files that don't exist
// - routing files (CONTEXT.md) over 80 lines; reference files over 200 lines (a warning)
// - files over 25 MB
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import { dirname, extname, join, relative, resolve, sep } from "node:path";

const ROOT = resolve(dirname(new URL(import.meta.url).pathname), "..");
const SKIP_DIRS = new Set([".git", "node_modules", ".next", "out", "output-cache"]);
// Third-party skills, copied in under their own licence. They use "evergreen" in its ordinary sense and
// keep their own file lengths; every other check still applies to them.
const VENDORED = /^\.claude\/skills\/(product-marketing|social|copywriting|copy-editing)\//;
const TEXT = /\.(md|mdx|txt|html|htm|css|js|mjs|cjs|ts|tsx|json|svg|xml|yml|yaml|sh|csv)$/i;
const FONT = /\.(woff2?|ttf|otf|eot)$/i;

const hash = (s) => createHash("sha256").update(s).digest("hex").slice(0, 16);

if (process.argv[2] === "--hash") {
  const phrase = process.argv.slice(3).join(" ").toLowerCase().split(/[^a-z0-9]+/).filter(Boolean).join(" ");
  console.log(`"${hash(phrase)}", // ${phrase.split(" ").length}-gram`);
  process.exit(0);
}

// Private words and phrases (lower case, split on anything that isn't a letter or digit).
const PRIVATE = new Set([
  "d1be20758e894d3d", "f2465a13f6b5650b", "83034e7c8093130d", "fb0f99739e38becc", "e746749e1c771595",
  "1592ee2a92fbae2f", "a90853df6edd0aaf", "0e365243728ab0b2", "82f0695ec97beb50", "b15d4d8c2369bfd5",
  "5b1c51c9f71cc294", "b4bcdb28e38d8f8d", "c5d88e867e3d2dcb", "3aa0fd4043bdf8a7", "9f5e94a120f2a1da",
  "1ed7f29dabd2f967", "82ec231076944142", "b32f52bf59a62214", "163a11f0194cb6d7", "6e83752d03d0edab",
  "5e0f7e7ae3ac4d79", "fedfb64d8a676fe1", "43c51ab683a5dfe6", "a8089c32ba628c69", "1efb9e251f5ed469",
  "906090493943840c", "1c56d12af05b43aa", "b4fd8ad553302ebd",
]);

const PATTERNS = [
  [/\/Users\/|\/home\/[a-z]|C:\\Users\\/i, "a local file path"],
  [/claude\.ai\/(artifact|chat|project)|chatgpt\.com\/(c|g)\//i, "a private chat or artifact link"],
  [/\b(sk|pk|rk)-[A-Za-z0-9_-]{20,}|\bghp_[A-Za-z0-9]{20,}|\bgithub_pat_[A-Za-z0-9_]{20,}|\bxox[abp]-[A-Za-z0-9-]{10,}|AKIA[0-9A-Z]{16}/, "a secret or API key"],
  [/\beyJ[A-Za-z0-9_-]{15,}\.[A-Za-z0-9_-]{15,}\.[A-Za-z0-9_-]{10,}/, "a token (JWT)"],
  [/data:(font\/|application\/(x-)?font)/i, "embedded font data"],
  [/\b(Evergreen|Host Grotesk)\b|0F7B55/i, "another brand's kit (colour or font)"],
  [/\bour team (works|is|are)\b[^.]{0,40}\b(from|in|based|outside)\b/i, "a location claim (AGENTS.md rule 13)"],
];

// Addresses that may appear in public files
const OK_EMAIL = /^(contact@talkcaptain\.com|[^@\s]+@example\.(com|org|net)|[^@\s]+@users\.noreply\.github\.com|noreply@anthropic\.com)$/i;
const EMAIL = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;

const failures = [];
const warnings = [];
const fail = (file, why) => failures.push(`${file}: ${why}`);
const warn = (file, why) => warnings.push(`${file}: ${why}`);

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    if (SKIP_DIRS.has(name)) continue;
    const path = join(dir, name);
    const st = statSync(path);
    if (st.isDirectory()) yield* walk(path);
    else yield { path, size: st.size };
  }
}

function privateHits(text) {
  const words = text.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
  const hits = new Set();
  for (let i = 0; i < words.length; i++) {
    for (let n = 1; n <= 4 && i + n <= words.length; n++) {
      if (PRIVATE.has(hash(words.slice(i, i + n).join(" ")))) hits.add(`${n}-gram at word ${i}`);
    }
  }
  return [...hits];
}

// Printable runs from a binary file, so metadata (PDF authors, video tags) is checked too
const printable = (buf) => (buf.toString("latin1").match(/[\x20-\x7e]{4,}/g) ?? []).join(" ");

for (const { path, size } of walk(ROOT)) {
  const file = relative(ROOT, path).split(sep).join("/");
  if (file === "tools/check.mjs") continue;
  if (size > 25 * 1024 * 1024) fail(file, `${(size / 1048576).toFixed(1)} MB is over the 25 MB limit`);
  if (FONT.test(file)) fail(file, "font files are never committed (Satoshi loads from the Fontshare API)");

  const buf = readFileSync(path);
  const isText = TEXT.test(file);
  const text = isText ? buf.toString("utf8") : printable(buf);

  for (const hit of privateHits(text)) fail(file, `a private word or phrase (${hit})`);
  for (const [re, why] of PATTERNS) {
    if (!isText && re.source.includes("our team")) continue;
    if (VENDORED.test(file) && why.startsWith("another brand's kit")) continue;
    if (re.test(text)) fail(file, why);
  }
  if (isText) {
    for (const email of text.match(EMAIL) ?? []) {
      if (/\.(png|jpe?g|webp|svg|gif)$/i.test(email) || email.includes("@2x")) continue;
      if (!OK_EMAIL.test(email)) fail(file, `an email address that isn't public (${email})`);
    }
  }

  if (extname(file).toLowerCase() === ".md") {
    const lines = text.split("\n").length;
    if (file.endsWith("CONTEXT.md") && lines > 80) fail(file, `a routing file has ${lines} lines (80 max)`);
    else if (lines > 200 && !/(^|\/)(CHANGELOG|LICENSE)\.md$/.test(file) && !file.startsWith("agents/bundle/") && !VENDORED.test(file))
      warn(file, `${lines} lines (reference files aim for 200 or fewer)`);
    // Relative links must point at something that exists (the bundle is generated from files in
    // other folders, so its links are left as they were in the sources)
    for (const m of file.startsWith("agents/bundle/") ? [] : text.matchAll(/\]\(([^)\s#]+)(#[^)]*)?\)/g)) {
      const target = m[1];
      if (/^(https?:|mailto:|tel:|data:)/.test(target)) continue;
      if (!existsSync(resolve(dirname(path), decodeURI(target)))) fail(file, `a broken link to ${target}`);
    }
  }
}

if (warnings.length) console.log(`Warnings (${warnings.length}):\n  ${warnings.join("\n  ")}\n`);
if (failures.length) {
  console.log(`FAILED (${failures.length}):\n  ${failures.join("\n  ")}`);
  process.exit(1);
}
console.log("check passed: nothing private, no font files, links resolve, routing files in limits");
