#!/usr/bin/env node
// Copies a template into a workspace stage's output folder (or anywhere), with today's date filled
// in, so you never edit a template in place.
//   node tools/copy-template.mjs <template> <destination>
//   node tools/copy-template.mjs documentation/templates/agent-spec.md workspaces/conversation/stages/01-brief/output/clinic-agent-brief.md
// Relative links in HTML templates (../logo/…) are rewritten to point back into design-system/, so
// the copy still finds the logo, the Captain and the stylesheet.
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, relative, resolve } from "node:path";

const [, , from, to] = process.argv;
if (!from || !to) {
  console.error("usage: node tools/copy-template.mjs <template> <destination>");
  process.exit(1);
}
const src = resolve(from);
const dest = resolve(to);
if (!existsSync(src)) {
  console.error(`no such template: ${from}`);
  process.exit(1);
}
if (existsSync(dest)) {
  console.error(`${to} already exists; pick another name`);
  process.exit(1);
}
mkdirSync(dirname(dest), { recursive: true });
const today = new Date().toISOString().slice(0, 10);
if (/\.(md|html|txt)$/i.test(src)) {
  let text = readFileSync(src, "utf8").replaceAll("YYYY-MM-DD", today);
  if (src.endsWith(".html")) {
    // Point every relative link (href="print.css", src="../logo/x.svg", url(./x)) back at the
    // template's folder; leave absolute URLs, data URIs, anchors and root paths alone
    const back = relative(dirname(dest), dirname(src)) || ".";
    const rel = /^(?![a-z][a-z0-9+.-]*:|#|\/|\$\{)/i;
    text = text.replace(/((?:href|src)=["']|url\(["']?)([^"')\s]+)/g, (all, pre, path) =>
      rel.test(path) ? `${pre}${back}/${path.replace(/^\.\//, "")}` : all,
    );
  }
  writeFileSync(dest, text);
} else {
  copyFileSync(src, dest);
}
console.log(`copied ${from} → ${to}`);
