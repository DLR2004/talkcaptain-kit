// The runtime every composition shares. It reads the params and the size, places the brand's own
// files (the animated logo, the Captain's clips and expressions, the cast's rest pose), and exposes
// the frame contract the renderer drives:
//
//   window.__ready     a promise: the page is built, Satoshi has loaded, images and clips are ready
//   window.seek(t)     draw the frame at t seconds, exactly, in any order (async)
//   <html data-duration="8">   the length in seconds
//
// Open a composition with ?t=2.5 to freeze it at 2.5 s, or with nothing to watch it loop.
//
//   import { compose } from './kit.js'
//   compose({ title: 'Default' }, async ({ params, size, root, stage, logo, clip, cast, wave, onFrame }) => { … })

const KIT = new URL('../../', import.meta.url) // the kit's root: video/, design-system/ sit side by side
const BRAND = (p) => new URL(`design-system/${p}`, KIT).href

export const FILES = {
  logoStill: (on) => BRAND(`logo/full-logo/talkcaptain-logo-${on === 'dark' ? 'white' : 'color'}.svg`),
  logoMotion: (kind, on) => BRAND(`web-kit/logo/logo-${kind}-${on === 'dark' ? 'white' : 'color'}.svg`),
  expression: (name) => BRAND(`captain/expressions/captain-${name}.svg`),
  clip: (name) => BRAND(`motion/captain/captain-${name}.mp4`),
  body: (who) => BRAND(`web-kit/characters/${who}/body.webp`),
  cap: () => BRAND('web-kit/characters/captain/cap.webp'),
  space: () => BRAND('web-kit/character/space.ts'),
  characterCss: () => BRAND('web-kit/character/character.css'),
  waveCss: () => BRAND('web-kit/wave/voice-wave.css'),
}

// The logo's frames, in its own units. The static logo, the reveal and E2 share one coordinate
// space (the letters sit on the baseline at y = 0), so each animated file can be laid exactly over
// where the static logo would be. Values are the files' own viewBoxes.
const LOGO_BOX = {
  still: [-14.56, -113.85, 574.47, 153.01],
  reveal: [-14.56, -161.72, 574.47, 215.24],
  e2: [-12.98, -114.68, 571.31, 166.41],
}
/** Height of the static logo for a given width */
export const logoHeight = (width) => (width * LOGO_BOX.still[3]) / LOGO_BOX.still[2]

/** Params: the defaults, then ?params={json} in the URL, then the renderer's --params */
export function readParams(defaults = {}) {
  let fromUrl = {}
  try {
    const q = new URLSearchParams(location.search).get('params')
    if (q) fromUrl = JSON.parse(q)
  } catch {}
  return { ...defaults, ...fromUrl, ...(window.__params || {}) }
}

/** 16x9, 9x16 or 1x1: from the renderer, ?size= in the URL, or the window's shape */
export function readSize() {
  const s = window.__size || new URLSearchParams(location.search).get('size')
  if (s) return s
  const r = innerWidth / innerHeight
  return r > 1.2 ? '16x9' : r < 0.8 ? '9x16' : '1x1'
}

/** Escapes text for HTML */
export const esc = (s) =>
  String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])

// ----------------------------------------------------------------------------- what seek() moves
const shadows = new Set() // shadow roots holding the brand's animated SVGs
const clips = [] // { el, at, loop, rate }
const hooks = [] // (t) => void, run on every frame after the animations are set
const raf = () => new Promise((r) => requestAnimationFrame(() => r()))

/** Every animation on the page, the brand SVGs' included */
function animations() {
  const all = new Set(document.getAnimations())
  for (const root of shadows) for (const a of root.getAnimations()) all.add(a)
  return [...all]
}

/** When an animation's clock starts: 0 for the page's own CSS, data-at on the host for a brand file */
const offsets = new WeakMap()
function offsetOf(a) {
  if (offsets.has(a)) return offsets.get(a)
  const node = a.effect?.target
  const root = node?.getRootNode?.()
  const host = root instanceof ShadowRoot ? root.host : null
  const at = host ? Number(host.dataset.at || 0) : 0
  offsets.set(a, at)
  return at
}

async function seekClip(c, t) {
  const v = c.el
  const len = v.duration || 0
  let local = Math.max(0, (t - c.at) * c.rate)
  if (c.loop && len) local %= len
  else if (len) local = Math.min(local, len - 0.001)
  if (Math.abs(v.currentTime - local) < 0.0005 && v.readyState >= 2) return
  await new Promise((resolve) => {
    const done = () => { clearTimeout(timer); resolve() }
    const timer = setTimeout(done, 4000)
    v.addEventListener('seeked', done, { once: true })
    v.currentTime = local
  })
}

/** Draw the frame at t seconds. Deterministic: the same t always gives the same frame. */
async function seek(t) {
  for (const a of animations()) {
    if (a.playState !== 'paused') a.pause()
    const at = offsetOf(a)
    // A brand file's clock never runs backwards past its own start (E2 has no backwards fill)
    a.currentTime = (at ? Math.max(0, t - at) : t) * 1000
  }
  for (const fn of hooks) fn(t)
  await Promise.all(clips.map((c) => seekClip(c, t)))
  await raf()
}

// ----------------------------------------------------------------------------- brand files
const svgCache = new Map()
const fetchText = (url) => {
  if (!svgCache.has(url)) svgCache.set(url, fetch(url).then((r) => {
    if (!r.ok) throw new Error(`could not load ${url}`)
    return r.text()
  }))
  return svgCache.get(url)
}

/**
 * The logo, from the brand's own files, laid where the static logo sits in `host` (give the host a
 * width; its height follows). motion: 'still' (the static logo), 'reveal' (the name builds and the
 * cap drops on, 1.6 s, once) or 'e2' (the C becomes the Captain, says hello and turns back; the
 * animation is back at rest after 4.5 s and loops every 9 s). on: 'light' or 'dark'. at: when its
 * clock starts, in seconds. Each animated file lives in its own shadow root, so its styles and ids
 * stay its own. Returns the layer element (fade or hide it with your own CSS; never transform it).
 */
export async function logo(host, { motion = 'still', on = 'light', at = 0 } = {}) {
  host.classList.add('tc-logo')
  const width = host.getBoundingClientRect().width || parseFloat(getComputedStyle(host).width)
  const s = width / LOGO_BOX.still[2]
  host.style.height = `${LOGO_BOX.still[3] * s}px`
  const box = LOGO_BOX[motion]
  const layer = document.createElement('div')
  layer.className = `tc-logo__layer tc-logo__${motion}`
  Object.assign(layer.style, {
    position: 'absolute',
    left: `${(box[0] - LOGO_BOX.still[0]) * s}px`,
    top: `${(box[1] - LOGO_BOX.still[1]) * s}px`,
    width: `${box[2] * s}px`,
    height: `${box[3] * s}px`,
  })
  layer.dataset.at = at
  host.append(layer)
  if (motion === 'still') {
    layer.innerHTML = `<img src="${FILES.logoStill(on)}" alt="TalkCaptain" style="display:block;width:100%;height:100%">`
  } else {
    const root = layer.attachShadow({ mode: 'open' })
    root.innerHTML = `<style>:host{display:block}svg{display:block;width:100%;height:100%;overflow:visible}</style>${await fetchText(FILES.logoMotion(motion, on))}`
    root.querySelector('svg').setAttribute('role', 'img')
    root.querySelector('svg').setAttribute('aria-label', 'TalkCaptain')
    shadows.add(root)
  }
  return layer
}

/**
 * One of the Captain's clips (motion/captain/captain-<name>.mp4: idle, hello, talk, listen, think,
 * laugh, surprise, wink, sorry), seeked frame by frame. The clips are 1080 × 1080 on near-white, so
 * they always sit on a white surface. at: when it starts; loop: wrap around; rate: playback speed.
 */
export function clip(host, name, { at = 0, loop = false, rate = 1 } = {}) {
  const v = document.createElement('video')
  v.src = name.includes('/') ? name : FILES.clip(name)
  v.muted = true
  v.playsInline = true
  v.preload = 'auto'
  v.className = 'tc-clip'
  v.setAttribute('aria-hidden', 'true')
  host.append(v)
  clips.push({ el: v, at, loop, rate })
  return v
}

/**
 * What an overlay sits on in a preview render: "captain:<clip>" (a Captain clip, centred on white,
 * looping), a path to an .mp4, or a path to an image (cover). Paths are relative to compositions/.
 * Leave it empty and render with --alpha for an overlay to use in an editor.
 */
export function backdrop(host, spec, { at = 0, loop = true } = {}) {
  if (!spec || window.__alpha) return
  host.classList.add('tc-backdrop')
  const captain = /^captain:([a-z-]+)$/.exec(spec)
  if (captain || /\.mp4$/i.test(spec)) {
    host.classList.add(captain ? 'is-captain' : 'is-video')
    clip(host, captain ? captain[1] : spec, { at, loop })
  } else {
    host.innerHTML = `<img src="${esc(spec)}" alt="">`
  }
}

/** An expression still (captain/expressions/captain-<name>.svg) */
export function expression(name, className = '') {
  return `<img class="tc-expression ${className}" src="${FILES.expression(name)}" alt="" aria-hidden="true">`
}

/**
 * A cast member at rest: the web kit's own layers (body image, the resting face, the Captain's cap)
 * as the live character paints them before its frame loop starts. who: 'captain', 'amy' or 'zoe'.
 * The values are read from the web kit's space.ts, so they never drift from it. Still, by design:
 * the live engine belongs to web pages, not to frame-stepped video.
 */
let space
export async function cast(host, who) {
  if (!space) {
    const src = await fetchText(FILES.space())
    const nums = (name) => src.match(new RegExp(`${name} = \\[([^\\]]+)\\]`))[1].split(',').map(Number)
    const rest = (key) => src.match(new RegExp(`${key}: "([^"]+)"`))[1]
    space = { viewBox: nums('VIEWBOX'), body: nums('BODY_PIVOT'), cap: nums('CAP_PIVOT'), eyeL: rest('eyeL'), eyeR: rest('eyeR'), mouth: rest('mouth') }
    if (!document.querySelector('link[data-tc-character]')) {
      const link = Object.assign(document.createElement('link'), { rel: 'stylesheet', href: FILES.characterCss() })
      link.dataset.tcCharacter = ''
      document.head.append(link)
      await new Promise((r) => { link.onload = r; link.onerror = r })
    }
  }
  const [vx, vy, vw, vh] = space.viewBox
  const pct = (v, of) => `${(v / of) * 100}%`
  const ink = '#121417'
  host.innerHTML = `
    <div class="tc-character" aria-hidden="true" style="aspect-ratio:${vw} / ${vh}">
      <span class="tc-character__shadow"></span>
      <div class="tc-character__layer" style="transform-origin:${pct(space.body[0] - vx, vw)} ${pct(space.body[1] - vy, vh)}">
        <div class="tc-character__layer tc-character__image" style="background-image:url(${FILES.body(who)})"></div>
        <svg viewBox="${space.viewBox.join(' ')}" class="tc-character__layer tc-character__face">
          <g><path d="${space.eyeL}" fill="${ink}" stroke="${ink}" stroke-width="12" stroke-linejoin="round"/>
          <path d="${space.eyeR}" fill="${ink}" stroke="${ink}" stroke-width="12" stroke-linejoin="round"/></g>
          <path d="${space.mouth}" fill="${ink}" stroke="${ink}" stroke-width="14" stroke-linejoin="round"/>
        </svg>
        ${who === 'captain' ? `<div class="tc-character__layer tc-character__image" style="background-image:url(${FILES.cap()});transform-origin:${pct(space.cap[0] - vx, vw)} ${pct(space.cap[1] - vy, vh)}"></div>` : ''}
      </div>
    </div>`
  // Wait for the layers' images, so the first frame never shows a face without its body
  await Promise.all([FILES.body(who), ...(who === 'captain' ? [FILES.cap()] : [])].map((src) => new Promise((r) => {
    const i = new Image()
    i.onload = i.onerror = r
    i.src = src
  })))
}

/**
 * The web kit's voice wave (web-kit/wave/): the site's footer background, soft and breathing. The
 * markup follows VoiceWave.tsx (72 bars, the same seeded heights and beats) and the styling is the
 * kit's own voice-wave.css, linked as it is. Give the host a position and a height; keep it behind
 * nothing denser than a headline, one per frame.
 */
export async function voiceWave(host) {
  if (!document.querySelector('link[data-tc-wave]')) {
    const link = Object.assign(document.createElement('link'), { rel: 'stylesheet', href: FILES.waveCss() })
    link.dataset.tcWave = ''
    document.head.append(link)
    await new Promise((r) => { link.onload = r; link.onerror = r })
  }
  let seed = 7
  const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280
  const COUNT = 72
  const bars = Array.from({ length: COUNT }, (_, i) => {
    const t = (i + 0.5) / COUNT
    const envelope = 0.3 + 0.7 * Math.sin(Math.PI * t) ** 0.8
    const swell = 0.75 + 0.25 * Math.sin(t * Math.PI * 6 - 0.8)
    return {
      height: Math.round(Math.max(6, envelope * swell * (0.55 + 0.45 * rnd()) * 100)),
      beat: (2.8 + rnd() * 1.8).toFixed(2),
      delay: (rnd() * 3).toFixed(2),
    }
  })
  host.innerHTML = `<div aria-hidden="true" class="tc-wave">${bars.map((b, i) =>
    `<span class="tc-wave__bar${i === 0 ? ' tc-wave__bar--lead' : ''}" style="height:${b.height}%;animation-duration:${b.beat}s;animation-delay:-${b.delay}s"></span>`).join('')}</div>`
}

/**
 * The voice-bar motif as a speaking indicator: rounded bars mirrored around a centre line. tone:
 * 'agent' (wave bars led by one coral bar, the brand's motif) or 'caller' (line strong bars, no
 * coral). Returns set(level, t): level 0 rests the bars low and still, 1 is full speech. Heights
 * follow the same voice envelope as the web kit's wave; the movement is a fixed function of t.
 */
export function wave(host, { bars = 28, tone = 'agent', seed = 7 } = {}) {
  let s = seed
  const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280
  const spec = Array.from({ length: bars }, (_, i) => {
    const x = (i + 0.5) / bars
    const envelope = 0.3 + 0.7 * Math.sin(Math.PI * x) ** 0.8
    const swell = 0.75 + 0.25 * Math.sin(x * Math.PI * 6 - 0.8)
    return { h: Math.max(0.12, envelope * swell * (0.55 + 0.45 * rnd())), f: 2.2 + rnd() * 2.6, p: rnd() * Math.PI * 2 }
  })
  host.classList.add('tc-wave-row', `tc-wave-row--${tone}`)
  host.setAttribute('aria-hidden', 'true')
  host.innerHTML = spec.map((b, i) => `<i class="${i === 0 && tone === 'agent' ? 'lead' : ''}" style="height:${(b.h * 100).toFixed(1)}%"></i>`).join('')
  const els = [...host.children]
  return {
    set(level, t) {
      els.forEach((el, i) => {
        const b = spec[i]
        const talk = 0.55 + 0.45 * Math.abs(Math.sin(t * b.f + b.p)) * (0.7 + 0.3 * Math.sin(t * 1.3 + i))
        const k = 0.22 + level * (talk - 0.22)
        el.style.transform = `scaleY(${k.toFixed(3)})`
      })
    },
  }
}

/** Run fn(t) on every frame, after the page's animations are set */
export const onFrame = (fn) => hooks.push(fn)

/** A smooth 0 to 1 ramp between two times, with the brand's standard easing feel */
export function ramp(t, from, to) {
  const x = Math.min(1, Math.max(0, (t - from) / (to - from)))
  return x * x * (3 - 2 * x)
}

// ----------------------------------------------------------------------------- setup
async function fontsReady() {
  await Promise.all([document.fonts.load('400 32px "Satoshi"'), document.fonts.load('500 32px "Satoshi"')]).catch(() => {})
  await document.fonts.ready
  const loaded = [...document.fonts].filter((f) => f.family.replace(/["']/g, '') === 'Satoshi' && f.status === 'loaded').map((f) => String(f.weight))
  window.__fonts = { satoshi400: loaded.some((w) => w.includes('400')), satoshi500: loaded.some((w) => w.includes('500')) }
}

async function mediaReady() {
  await Promise.all([...document.images].map((i) => (i.complete ? i.decode?.().catch(() => {}) : new Promise((r) => { i.onload = i.onerror = r }))))
  await Promise.all(clips.map(({ el }) => (el.readyState >= 2 ? null : new Promise((r) => {
    el.addEventListener('loadeddata', r, { once: true })
    el.addEventListener('error', r, { once: true })
  }))))
}

/**
 * Build a composition. `build` makes the whole page before the first frame; the renderer then
 * owns time. Animate with CSS animations (timed with --at, --d and --out, see brand.css), the brand
 * files placed by logo(), clip() and cast(), and onFrame() hooks: never with timers or
 * requestAnimationFrame loops of your own.
 */
export function compose(defaults, build) {
  const params = readParams(defaults)
  const size = readSize()
  const root = document.documentElement
  root.dataset.size = size
  if (params.theme) root.dataset.theme = params.theme
  if (window.__render) root.dataset.render = ''
  if (window.__alpha) root.dataset.alpha = ''
  const stage = document.querySelector('.stage') || document.body
  window.seek = seek
  window.__ready = (async () => {
    await fontsReady()
    await build({ params, size, root, stage, logo, clip, backdrop, cast, wave, voiceWave, onFrame, expression, esc, ramp })
    await fontsReady()
    await mediaReady()
    await seek(0)
  })()
  window.__ready.catch((e) => console.error(e))
  if (!window.__render) preview()
  return window.__ready
}

/** In a browser: ?t= freezes a frame; otherwise the composition loops in real time */
async function preview() {
  await window.__ready
  const q = new URLSearchParams(location.search).get('t')
  if (q !== null) return seek(Number(q))
  const duration = Number(document.documentElement.dataset.duration) || 5
  const start = performance.now()
  let busy = false
  const tick = async () => {
    if (!busy) {
      busy = true
      await seek(((performance.now() - start) / 1000) % duration)
      busy = false
    }
    requestAnimationFrame(tick)
  }
  tick()
}
