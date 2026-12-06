// Renders a composition (an HTML page in compositions/) to an MP4, one exact frame at a time.
// It serves the kit's folder on a local port, opens the page in Google Chrome, waits for the page
// to be ready (Satoshi loaded, clips decoded), then calls the page's seek(t) for every frame, takes
// a screenshot and pipes it to ffmpeg: H.264, yuv420p, BT.709, fast start, no metadata.
//
//   node render.mjs <composition> [options]
//     <composition>          a name in compositions/ (kit-film) or a path to an .html file
//     --size 1920x1080       1920x1080 (16x9), 1080x1920 (9x16) or 1080x1080 (1x1)
//     --params <json|file>   params as JSON, or a path to a .json file (see params/)
//     --fps 30               frames a second (30 by default; 60 for slow logo moments)
//     --out <file.mp4>       default renders/<composition>-<16x9|9x16|1x1>.mp4
//     --gif                  also write a looping GIF preview: --gif-from 0 --gif-len 6 --gif-width 960
//     --poster [s]           also write one frame as PNG (default: the middle)
//     --still <s>            write only the frame at s seconds, as PNG (no video)
//     --frames               keep every frame as PNG in .frames/<name>/ (for close checks)
//     --alpha                transparent background, as ProRes 4444 .mov (overlays for an editor)
//     --preview              serve the kit and print a URL to watch a composition in a browser
//     --allow-fallback-font  render even if Satoshi didn't load (never for anything that goes out)
// Needs Node 20+, Google Chrome, ffmpeg and ffprobe, and `npm install` in this folder.
import { chromium } from 'playwright-core'
import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { execFileSync, spawn } from 'node:child_process'
import path from 'node:path'

const HERE = import.meta.dirname
const ROOT = path.resolve(HERE, '..') // the kit's root: the compositions reach design-system/ from here
const SIZES = {
  '1920x1080': ['16x9', 1920, 1080], '16x9': ['16x9', 1920, 1080],
  '1080x1920': ['9x16', 1080, 1920], '9x16': ['9x16', 1080, 1920],
  '1080x1080': ['1x1', 1080, 1080], '1x1': ['1x1', 1080, 1080],
}
const MAX_MB = 15

// ------------------------------------------------------------------------------------ arguments
const argv = process.argv.slice(2)
const flags = {}
const pos = []
for (let i = 0; i < argv.length; i++) {
  const a = argv[i]
  if (!a.startsWith('--')) { pos.push(a); continue }
  const k = a.slice(2)
  const next = argv[i + 1]
  if (next === undefined || next.startsWith('--')) flags[k] = true
  else { flags[k] = next; i++ }
}
const name = pos[0]
if (!name && !flags.preview) {
  console.error('usage: node render.mjs <composition> [--size 1920x1080|1080x1920|1080x1080] [--params json|file] [--fps 30] [--out file] [--gif] [--poster s] [--still s] [--frames] [--preview]')
  process.exit(1)
}
const sizeKey = String(flags.size || '1920x1080')
if (!SIZES[sizeKey]) throw new Error(`unknown --size ${sizeKey}; use 1920x1080, 1080x1920 or 1080x1080`)
const [tag, W, H] = SIZES[sizeKey]
const fps = Number(flags.fps || 30)
const alpha = !!flags.alpha
if (!(fps > 0 && fps <= 60)) throw new Error('--fps must be between 1 and 60')

let params = {}
if (flags.params) {
  const p = String(flags.params)
  params = JSON.parse(p.trim().startsWith('{') ? p : readFileSync(path.resolve(p), 'utf8'))
}
const compFile = name ? (name.endsWith('.html') ? path.resolve(name) : path.join(HERE, 'compositions', `${name}.html`)) : null
if (compFile && !existsSync(compFile)) throw new Error(`composition not found: ${compFile}`)
const slug = compFile ? path.basename(compFile, '.html') : ''

// ------------------------------------------------------------------------------------ static server
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif', '.mp4': 'video/mp4', '.ts': 'text/plain; charset=utf-8',
}
const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://x')
    if (url.pathname === '/favicon.ico') { res.writeHead(204); return res.end() }
    const file = path.join(ROOT, decodeURIComponent(url.pathname))
    if (!file.startsWith(ROOT + path.sep)) { res.writeHead(403); return res.end() }
    const s = await stat(file)
    if (!s.isFile()) { res.writeHead(404); return res.end() }
    const type = TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream'
    const range = /bytes=(\d*)-(\d*)/.exec(req.headers.range || '')
    if (range) {
      // Clips are seeked: Chrome asks for byte ranges
      const start = range[1] ? Number(range[1]) : 0
      const end = range[2] ? Number(range[2]) : s.size - 1
      const body = (await readFile(file)).subarray(start, end + 1)
      res.writeHead(206, { 'content-type': type, 'content-range': `bytes ${start}-${end}/${s.size}`, 'accept-ranges': 'bytes', 'content-length': body.length, 'cache-control': 'no-store' })
      return res.end(body)
    }
    res.writeHead(200, { 'content-type': type, 'accept-ranges': 'bytes', 'content-length': s.size, 'cache-control': 'no-store' })
    res.end(await readFile(file))
  } catch {
    res.writeHead(404)
    res.end()
  }
})
await new Promise((r) => server.listen(0, '127.0.0.1', r))
const base = `http://127.0.0.1:${server.address().port}`
const pageUrl = (file) => `${base}/${path.relative(ROOT, file).split(path.sep).join('/')}`

if (flags.preview) {
  const q = new URLSearchParams({ size: tag, ...(flags.params ? { params: JSON.stringify(params) } : {}) })
  const files = compFile ? [compFile] : readdirSync(path.join(HERE, 'compositions')).filter((f) => f.endsWith('.html')).map((f) => path.join(HERE, 'compositions', f))
  console.log(`Serving the kit. Open a composition in Chrome at ${W} × ${H} (add &t=2.5 to freeze a frame). Ctrl+C stops.`)
  for (const f of files) console.log(`  ${pageUrl(f)}?${q}`)
  await new Promise(() => {})
}

// ------------------------------------------------------------------------------------ open the page
const CHROME = process.env.CHROME_PATH || [
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
].find((p) => existsSync(p))
// Software rendering in sRGB: slower than the GPU, but every frame is drawn the same way on every
// machine, with no stale tiles, and the colours are the tokens' own
const ARGS = ['--force-color-profile=srgb', '--disable-gpu', '--hide-scrollbars', '--mute-audio', `--window-size=${W},${H}`]
const browser = await chromium.launch(CHROME ? { executablePath: CHROME, args: ARGS } : { channel: 'chrome', args: ARGS })
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 })
page.on('pageerror', (e) => console.error('page error:', e.message))
page.on('console', (m) => { if (m.type() === 'error') console.error('console:', m.text()) })
await page.addInitScript(([p, s, a]) => {
  window.__render = true
  window.__params = p
  window.__size = s
  window.__alpha = a
}, [params, tag, alpha])
await page.goto(pageUrl(compFile), { waitUntil: 'load' })
const info = await page.evaluate(async () => {
  if (!window.__ready || !window.seek) throw new Error('the composition must call compose() from kit.js (or set window.__ready and window.seek)')
  await window.__ready
  return { duration: Number(document.documentElement.dataset.duration), fonts: window.__fonts || {} }
})
if (!(info.duration > 0)) throw new Error('the composition must set <html data-duration="seconds">')
if (!(info.fonts.satoshi400 && info.fonts.satoshi500)) {
  const msg = 'Satoshi did not load from the Fontshare API (are you online?)'
  if (!flags['allow-fallback-font']) { await browser.close(); server.close(); throw new Error(`${msg}. Nothing rendered.`) }
  console.warn(`warning: ${msg}; rendering with the fallback font`)
}
const cdp = await page.context().newCDPSession(page)
// The frame is the layout viewport, exactly: set it on this session too, and check it
await cdp.send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: false })
const inner = await page.evaluate(() => [innerWidth, innerHeight])
if (inner[0] !== W || inner[1] !== H) throw new Error(`the page is ${inner[0]} × ${inner[1]}, not ${W} × ${H}`)
if (alpha) await cdp.send('Emulation.setDefaultBackgroundColorOverride', { color: { r: 0, g: 0, b: 0, a: 0 } })
const shot = async (t) => {
  await page.evaluate((s) => window.seek(s), t)
  const { data } = await cdp.send('Page.captureScreenshot', {
    format: 'png', optimizeForSpeed: true, captureBeyondViewport: false, clip: { x: 0, y: 0, width: W, height: H, scale: 1 },
  })
  const png = Buffer.from(data, 'base64')
  // Every frame must be exactly the frame size (the PNG header holds width and height)
  if (png.readUInt32BE(16) !== W || png.readUInt32BE(20) !== H) throw new Error(`frame at ${t} s is ${png.readUInt32BE(16)} × ${png.readUInt32BE(20)}, not ${W} × ${H}`)
  return png
}
const rel = (f) => path.relative(process.cwd(), f)
const mb = (f) => statSync(f).size / 1e6

// A single frame
if (flags.still !== undefined) {
  const at = Number(flags.still === true ? info.duration / 2 : flags.still)
  const png = path.resolve(flags.out || path.join(HERE, 'renders', `${slug}-${tag}-${String(at).replace('.', '_')}s.png`))
  mkdirSync(path.dirname(png), { recursive: true })
  writeFileSync(png, await shot(at))
  console.log(`${slug} ${tag}: frame at ${at} s → ${rel(png)}`)
  await browser.close()
  server.close()
  process.exit(0)
}

// ------------------------------------------------------------------------------------ render
const out = path.resolve(flags.out || path.join(HERE, 'renders', `${slug}-${tag}${alpha ? '-alpha.mov' : '.mp4'}`))
mkdirSync(path.dirname(out), { recursive: true })
const frames = Math.round(info.duration * fps)
const keep = flags.frames ? path.join(HERE, '.frames', `${slug}-${tag}`) : null
if (keep) { rmSync(keep, { recursive: true, force: true }); mkdirSync(keep, { recursive: true }) }
console.log(`${slug} ${tag}: ${info.duration} s, ${frames} frames at ${fps} fps`)

// RGB to BT.709 limited range, tagged to match, so coral stays #F04E23 in every player
const encode = alpha
  ? ['-c:v', 'prores_ks', '-profile:v', '4444', '-pix_fmt', 'yuva444p10le', '-vendor', 'apl0']
  : [
      // RGB to BT.709 limited range, tagged to match, so coral stays #F04E23 in every player
      '-vf', 'scale=in_range=full:out_color_matrix=bt709:out_range=tv,format=yuv420p',
      '-c:v', 'libx264', '-preset', 'slow', '-crf', '18', '-tune', 'animation', '-profile:v', 'high',
      '-x264-params', 'colorprim=bt709:transfer=bt709:colormatrix=bt709',
      '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv',
      '-movflags', '+faststart',
    ]
const ff = spawn('ffmpeg', [
  '-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'png', '-i', '-',
  ...encode, '-map_metadata', '-1', '-fflags', '+bitexact', '-flags:v', '+bitexact', out,
], { stdio: ['pipe', 'inherit', 'inherit'] })
const encoded = new Promise((resolve, reject) => ff.on('close', (c) => (c === 0 ? resolve() : reject(new Error(`ffmpeg exited with ${c}`)))))
const write = (buf) => new Promise((r) => (ff.stdin.write(buf) ? r() : ff.stdin.once('drain', r)))

const t0 = Date.now()
for (let k = 0; k < frames; k++) {
  const png = await shot(k / fps)
  if (keep) writeFileSync(path.join(keep, `${String(k).padStart(5, '0')}.png`), png)
  await write(png)
  if (k % fps === 0) process.stdout.write(`\r  ${Math.round((k / frames) * 100)}%`)
}
ff.stdin.end()
await encoded
await browser.close()
server.close()
console.log(`\r  ${frames} frames in ${((Date.now() - t0) / 1000).toFixed(0)} s → ${rel(out)} (${mb(out).toFixed(1)} MB)`)
if (!alpha && mb(out) > MAX_MB) console.warn(`  warning: over ${MAX_MB} MB; shorten it or raise the crf`)

// ------------------------------------------------------------------------------------ extras
const stem = out.replace(/\.(mp4|mov)$/, '')
if (flags.poster && !alpha) {
  const at = flags.poster === true ? info.duration / 2 : Number(flags.poster)
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-ss', String(at), '-i', out, '-frames:v', '1', `${stem}-poster.png`])
  console.log(`  poster at ${at} s → ${rel(stem)}-poster.png`)
}
if (flags.gif && !alpha) {
  const from = Number(flags['gif-from'] || 0)
  const len = Number(flags['gif-len'] || Math.min(6, info.duration - from))
  const gif = `${stem}-preview.gif`
  const widths = flags['gif-width'] ? [[Number(flags['gif-width']), 12]] : [[960, 15], [800, 12], [720, 12], [640, 10], [560, 10]]
  // Smaller and slower until the GIF is under 4 MB
  for (const [w, r] of widths) {
    const scale = H > W ? `-2:${w}` : `${w}:-2`
    execFileSync('ffmpeg', [
      '-y', '-loglevel', 'error', '-ss', String(from), '-t', String(len), '-i', out,
      '-filter_complex', `fps=${r},scale=${scale}:flags=lanczos,split[a][b];[a]palettegen=max_colors=96:stats_mode=diff[p];[b][p]paletteuse=dither=bayer:bayer_scale=4:diff_mode=rectangle`,
      '-loop', '0', gif,
    ])
    if (mb(gif) <= 4) break
  }
  console.log(`  preview GIF ${from} to ${from + len} s → ${rel(gif)} (${mb(gif).toFixed(1)} MB)`)
}
