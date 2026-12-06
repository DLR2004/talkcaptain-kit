// TalkCaptain web kit: generated from the website (site/components/ui/character/loop.ts at b709f85) by brand/system/source/webkit.mjs.
// Don't edit this copy. Ask for changes (brand/system/ANIMATIONS.md), then copy the kit again.
import { createEngine, type Drive, type Gaze, type Moment, type Pose, pose, step } from "./engine";
import { VIEWBOX } from "./space";

/*
 * The frame loop behind <Character>, loaded once the page is interactive so the first paint
 * doesn't wait for it. Runs only while the character is on screen in a visible tab, follows the
 * visitor's pointer, and writes straight to the DOM (no React renders per frame).
 */
export type Nodes = {
  root: HTMLElement;
  body: HTMLElement | null;
  cap: HTMLElement | null;
  eyes: SVGGElement | null;
  eyeL: SVGPathElement | null;
  eyeR: SVGPathElement | null;
  mouth: SVGPathElement | null;
};

const [, , VW, VH] = VIEWBOX;
const pct = (v: number, of: number) => `${(v / of) * 100}%`;
const IDLE: Drive = { mode: "idle", open: 0, viseme: "m", heard: 0 };

function draw(n: Nodes, p: Pose) {
  n.body?.style.setProperty(
    "transform",
    `translateY(${pct(p.body.ty, VH)}) rotate(${p.body.r.toFixed(2)}deg) scale(${p.body.sx.toFixed(4)}, ${p.body.sy.toFixed(4)})`,
  );
  n.cap?.style.setProperty(
    "transform",
    `translate(${pct(p.cap.tx, VW)}, ${pct(p.cap.ty, VH)}) rotate(${p.cap.r.toFixed(2)}deg)`,
  );
  n.eyes?.setAttribute("transform", `translate(${p.look[0].toFixed(1)} ${p.look[1].toFixed(1)})`);
  n.eyeL?.setAttribute("d", p.eyeL);
  n.eyeR?.setAttribute("d", p.eyeR);
  n.mouth?.setAttribute("d", p.mouth);
}

/** Start animating; returns a function that stops everything. */
export function animate(
  n: Nodes,
  opts: { follow: boolean; seed: number; drive: () => Drive | undefined },
): () => void {
  const engine = createEngine(opts.seed);
  const pointer = { x: 0, y: 0, at: -1e9, inside: false };
  let noticed: Moment | undefined;
  let frame = 0;
  let last = performance.now();
  let onScreen = false;
  const running = () => onScreen && document.visibilityState === "visible";

  const gazeAt = (now: number): Gaze => {
    if (!opts.follow || now - pointer.at > 5000) return null;
    const r = n.root.getBoundingClientRect();
    const inside =
      pointer.x >= r.left && pointer.x <= r.right && pointer.y >= r.top && pointer.y <= r.bottom;
    if (inside && !pointer.inside) noticed = { kind: "noticed", at: now / 1000 };
    pointer.inside = inside;
    const dx = (pointer.x - (r.left + r.width / 2)) / (r.width * 2.5);
    const dy = (pointer.y - (r.top + r.height * 0.55)) / (r.height * 2.5);
    return { x: Math.max(-1, Math.min(1, dx)), y: Math.max(-1, Math.min(1, dy)) };
  };

  const tick = (now: number) => {
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    const d = opts.drive() ?? IDLE;
    const latest = !d.moment || (noticed && noticed.at > d.moment.at) ? noticed : d.moment;
    step(engine, { ...d, moment: latest }, gazeAt(now), dt, now / 1000);
    draw(n, pose(engine));
    frame = running() ? requestAnimationFrame(tick) : 0;
  };

  // Restart when the character comes back on screen or the tab becomes visible again
  const wake = () => {
    if (!running() || frame) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  };
  const onPointer = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.at = performance.now();
  };
  if (opts.follow) window.addEventListener("pointermove", onPointer, { passive: true });
  document.addEventListener("visibilitychange", wake);
  const io = new IntersectionObserver(([entry]) => {
    onScreen = Boolean(entry?.isIntersecting);
    wake();
  });
  io.observe(n.root);
  return () => {
    io.disconnect();
    document.removeEventListener("visibilitychange", wake);
    window.removeEventListener("pointermove", onPointer);
    cancelAnimationFrame(frame);
  };
}
