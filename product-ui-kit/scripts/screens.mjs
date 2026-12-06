#!/usr/bin/env node
// Full-page screenshots of the playground for index.html and for review, with Google Chrome and
// nothing else (the DevTools protocol over Node's built-in WebSocket, so phone widths are exact).
//
//   npm run build && npm start          (in one terminal: the playground on port 3321)
//   npm run screens                     (in another: writes assets/screens/<page>-<width>.png)
//   npm run screens -- --base http://localhost:3320 --only studio,chat --widths 390
//   npm run screens -- --only parts --widths 390 --phone-scale 1   (long pages at 1x)
//
// Set CHROME to the browser's path if it isn't in the usual place.
import { spawn } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(HERE, "assets/screens");
const PAGES = { guide: "/index.html", home: "/", studio: "/studio", call: "/call", live: "/live", chat: "/chat", docs: "/docs", parts: "/parts" };

const arg = (name, fallback) => {
  const i = process.argv.indexOf(`--${name}`);
  return i > 0 ? process.argv[i + 1] : fallback;
};
const base = arg("base", "http://localhost:3321");
const only = arg("only", Object.keys(PAGES).filter((p) => p !== "home" && p !== "guide").join(",")).split(",");
const widths = arg("widths", "1440,390").split(",").map(Number);
const out = resolve(arg("out", OUT));
const maxHeight = Math.min(16000, Number(arg("max", "16000"))); // Chrome repeats the page past about 16,384 px
const phoneScale = Number(arg("phone-scale", "2"));

const CHROME =
  process.env.CHROME ??
  (process.platform === "darwin"
    ? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
    : "google-chrome");

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const port = 9300 + Math.floor(Math.random() * 500);
const profile = mkdtempSync(join(tmpdir(), "tc-screens-"));
const chrome = spawn(
  CHROME,
  [
    "--headless=new",
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${profile}`,
    "--hide-scrollbars",
    "--no-first-run",
    "--no-default-browser-check",
    "about:blank",
  ],
  { stdio: "ignore" },
);

async function target() {
  for (let i = 0; i < 50; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
      const page = list.find((t) => t.type === "page");
      if (page) return page.webSocketDebuggerUrl;
    } catch {}
    await sleep(200);
  }
  throw new Error("Chrome didn't start");
}

function session(url) {
  const ws = new WebSocket(url);
  let id = 0;
  const pending = new Map();
  const waiters = [];
  ws.onmessage = (e) => {
    const msg = JSON.parse(e.data);
    if (msg.id && pending.has(msg.id)) {
      const { ok, fail } = pending.get(msg.id);
      pending.delete(msg.id);
      msg.error ? fail(new Error(msg.error.message)) : ok(msg.result);
    } else if (msg.method) {
      for (const w of waiters.filter((w) => w.method === msg.method)) {
        waiters.splice(waiters.indexOf(w), 1);
        w.ok(msg.params);
      }
    }
  };
  return new Promise((ready) => {
    ws.onopen = () =>
      ready({
        send: (method, params = {}) =>
          new Promise((ok, fail) => {
            pending.set(++id, { ok, fail });
            ws.send(JSON.stringify({ id, method, params }));
          }),
        once: (method) => new Promise((ok) => waiters.push({ method, ok })),
        close: () => ws.close(),
      });
  });
}

try {
  const cdp = await session(await target());
  await cdp.send("Page.enable");
  mkdirSync(out, { recursive: true });
  for (const name of only) {
    for (const width of widths) {
      const phone = width < 810;
      const scale = phone ? phoneScale : 1;
      await cdp.send("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: scale, mobile: phone });
      const loaded = cdp.once("Page.loadEventFired");
      await cdp.send("Page.navigate", { url: `${base}${PAGES[name]}` });
      await loaded;
      const { result } = await cdp.send("Runtime.evaluate", {
        expression: "document.fonts.ready.then(() => new Promise((r) => setTimeout(r, 2500))).then(() => document.documentElement.scrollHeight)",
        awaitPromise: true,
      });
      const height = Math.min(Math.max(900, result.value), maxHeight);
      await cdp.send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: scale, mobile: phone });
      await sleep(900);
      const shot = await cdp.send("Page.captureScreenshot", { format: "png", captureBeyondViewport: false });
      const file = join(out, `${name}-${width}.png`);
      writeFileSync(file, Buffer.from(shot.data, "base64"));
      console.log(`${file.slice(HERE.length + 1)}  ${width} × ${height}`);
    }
  }
  cdp.close();
} finally {
  chrome.kill();
  await sleep(300);
  rmSync(profile, { recursive: true, force: true });
}
