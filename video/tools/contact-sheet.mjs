// A contact sheet of a render: one frame every N seconds (and the last), tiled with its time, so a
// person can check type, safe areas, timing and the disclosure at a glance before anything goes out.
//   node tools/contact-sheet.mjs renders/kit-film-16x9.mp4 [every=2] [out.png]
// Writes <render>-sheet.png beside the render unless you name the output. Frames are extracted
// with ffmpeg into a temporary folder in .frames/, which is removed afterwards.
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync } from 'node:fs'
import path from 'node:path'
import { chromium } from 'playwright-core'

const [file, every = '2', outArg] = process.argv.slice(2)
if (!file || !existsSync(file)) throw new Error('usage: node tools/contact-sheet.mjs <render.mp4> [every-seconds] [out.png]')
const out = outArg || file.replace(/\.(mp4|mov)$/, '-sheet.png')
const probe = JSON.parse(execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'format=duration:stream=width,height', '-of', 'json', file]))
const duration = Number(probe.format.duration)
const { width, height } = probe.streams[0]
const landscape = width >= height
const thumb = landscape ? 480 : 240

const tmp = path.join(import.meta.dirname, '..', '.frames', `sheet-${path.basename(file, path.extname(file))}`)
rmSync(tmp, { recursive: true, force: true })
mkdirSync(tmp, { recursive: true })
const times = []
for (let t = 0; t < duration - 0.05; t += Number(every)) times.push(t)
times.push(Math.max(0, duration - 0.04))
times.forEach((t, i) => execFileSync('ffmpeg', [
  '-v', 'error', '-y', '-ss', t.toFixed(3), '-i', file, '-frames:v', '1', '-vf', `scale=${thumb}:-1:flags=lanczos`,
  path.join(tmp, `${String(i).padStart(3, '0')}.png`),
]))
const frames = readdirSync(tmp).filter((f) => f.endsWith('.png')).sort()
const cols = landscape ? 4 : 8
const cells = frames.map((f, i) => `<figure><img src="data:image/png;base64,${readFileSync(path.join(tmp, f)).toString('base64')}"><figcaption>${times[i].toFixed(1)} s</figcaption></figure>`).join('')
const html = `<!doctype html><meta charset="utf-8"><style>
  body { margin: 0; padding: 16px; width: max-content; background: #fff; font: 13px/1.3 ui-sans-serif, system-ui, sans-serif; color: #121417; }
  h1 { margin: 0 0 12px; font-size: 14px; font-weight: 500; }
  main { display: grid; grid-template-columns: repeat(${cols}, ${thumb}px); gap: 12px; }
  figure { margin: 0; } img { display: block; width: ${thumb}px; outline: 1px solid #E3DFD6; }
  figcaption { padding-top: 4px; color: #4A4F57; }
</style><h1>${path.basename(file)} · ${width} × ${height} · ${duration.toFixed(2)} s · a frame every ${every} s</h1><main>${cells}</main>`

const exe = ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable'].find((p) => existsSync(p))
const browser = await chromium.launch(exe ? { executablePath: exe } : { channel: 'chrome' })
const page = await browser.newPage({ viewport: { width: 800, height: 600 } })
await page.setContent(html)
await page.screenshot({ path: out, fullPage: true })
await browser.close()
rmSync(tmp, { recursive: true, force: true })
console.log(`${file}: ${frames.length} frames → ${out}`)
