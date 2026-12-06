#!/usr/bin/env node
// Copies the brand files the playground needs from ../design-system, byte for byte, so the repo
// keeps one home for each of them. Runs before `dev`, `build` and `typecheck`, and after install.
//
//   vendor/web-kit/character, vendor/web-kit/wave   the live Captain and crew, and the voice wave
//   public/characters/<who>/*.webp                  the images Character.tsx loads from /characters
//   public/brand/*.svg                              the logo, the mark and the Captain's expressions
//
// The copies are git-ignored. Never edit them: change the brand files, then run `npm run sync`.
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const BRAND = resolve(HERE, "../design-system");

if (!existsSync(BRAND)) {
  console.error("sync-brand: ../design-system not found. Run the playground from inside the kit repo.");
  process.exit(1);
}

const copy = (from, to) => {
  const src = join(BRAND, from);
  const dest = join(HERE, to);
  if (!existsSync(src)) throw new Error(`sync-brand: missing ${from}`);
  rmSync(dest, { recursive: true, force: true });
  mkdirSync(dirname(dest), { recursive: true });
  cpSync(src, dest, { recursive: true });
};

copy("web-kit/character", "vendor/web-kit/character");
copy("web-kit/wave", "vendor/web-kit/wave");
copy("web-kit/characters", "public/characters");

const files = {
  "logo/full-logo/talkcaptain-logo-color.svg": "public/brand/talkcaptain-logo-color.svg",
  "logo/single-logo/talkcaptain-mark-color.svg": "public/brand/talkcaptain-mark-color.svg",
  "logo/favicon/small-mark.svg": "public/brand/small-mark.svg",
};
for (const [from, to] of Object.entries(files)) copy(from, to);

const EXPRESSIONS = join(BRAND, "captain/expressions");
for (const name of readdirSync(EXPRESSIONS).filter((f) => f.endsWith(".svg"))) {
  copy(`captain/expressions/${name}`, `public/brand/captain/${name}`);
}

console.log("sync-brand: web kit, characters, logo and Captain expressions copied");
