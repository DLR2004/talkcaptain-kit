// Renders every example in renders/: one per composition with its params/ file, both cuts of the
// kit film, the film's preview GIF and posters. Run it after changing a composition, kit.js or
// brand.css, then look at the contact sheets (tools/contact-sheet.mjs).
//   node tools/render-examples.mjs            all of them (about seven minutes)
//   node tools/render-examples.mjs kit-film   only the jobs whose output name contains "kit-film"
import { spawnSync } from 'node:child_process'
import path from 'node:path'

const HERE = path.resolve(import.meta.dirname, '..')
const JOBS = [
  ['title-card', 'params/title-card.json', '1920x1080', 'renders/title-card-16x9.mp4'],
  ['lower-third', 'params/lower-third.json', '1920x1080', 'renders/lower-third-16x9.mp4'],
  ['end-card', 'params/end-card.json', '1920x1080', 'renders/end-card-16x9.mp4'],
  ['end-card', 'params/end-card-dark.json', '1920x1080', 'renders/end-card-dark-16x9.mp4'],
  ['captions', 'params/captions.json', '1080x1920', 'renders/captions-9x16.mp4'],
  ['transcript-reveal', 'params/transcript-reveal.json', '1920x1080', 'renders/transcript-reveal-16x9.mp4'],
  ['stat-reveal', 'params/stat-reveal.json', '1920x1080', 'renders/stat-reveal-16x9.mp4'],
  ['logo-sting', 'params/logo-sting.json', '1920x1080', 'renders/logo-sting-16x9.mp4'],
  ['captain-moment', 'params/captain-moment.json', '1920x1080', 'renders/captain-moment-16x9.mp4'],
  ['kit-film', 'params/kit-film.json', '1920x1080', 'renders/kit-film-16x9.mp4', '--poster', '2.2', '--gif', '--gif-from', '0', '--gif-len', '6.8'],
  ['kit-film', 'params/kit-film.json', '1080x1920', 'renders/kit-film-9x16.mp4', '--poster', '2.2'],
]
const only = process.argv[2]
for (const [name, params, size, out, ...extra] of JOBS) {
  if (only && !out.includes(only)) continue
  const args = ['render.mjs', name, '--params', params, '--size', size, '--out', out, ...extra]
  console.log(`\nnode ${args.join(' ')}`)
  const r = spawnSync('node', args, { cwd: HERE, stdio: 'inherit' })
  if (r.status !== 0) process.exit(r.status ?? 1)
}
