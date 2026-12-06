// Checks the words on screen. Every sentence in params/*.json must be quoted exactly from
// design-system/brand/facts.md (apostrophes included), a client figure must sit next to its own
// label there, and a transcript must name its published sample call and carry its kind.
//   node tools/check-copy.mjs                  every file in params/
//   node tools/check-copy.mjs params/x.json    one file
// Exit 1 if anything isn't sourced. Line breaks ("\n") count as spaces.
import { readFileSync, readdirSync } from 'node:fs'
import path from 'node:path'

const HERE = path.resolve(import.meta.dirname, '..')
const norm = (s) => String(s).replace(/\s+/g, ' ').trim()
const facts = norm(readFileSync(path.join(HERE, '../design-system/brand/facts.md'), 'utf8'))

// The kit's own labels: words that name a part of the kit or a role in a conversation, not claims
const LABELS = new Set(['AI agent', 'Caller', 'example', 'real'])
// Settings, paths and the like: never shown as words
const SKIP = new Set(['theme', 'side', 'position', 'style', 'backdrop', 'clip', 'expression', 'surface', 'motion', 'play', 'who', 'kind', 'source', 'speaker', 'wave'])

const files = process.argv[2] ? [process.argv[2]] : readdirSync(path.join(HERE, 'params')).filter((f) => f.endsWith('.json')).map((f) => path.join('params', f))
let failures = 0
const fail = (file, where, text, why) => { failures++; console.log(`  ✗ ${where}: "${text}"\n      ${why}`) }

function walk(file, node, where, inCall) {
  if (Array.isArray(node)) return node.forEach((v, i) => walk(file, v, `${where}[${i}]`, inCall))
  if (node && typeof node === 'object') {
    const call = inCall || Array.isArray(node.lines)
    if (Array.isArray(node.lines)) {
      if (!node.source) fail(file, where || 'call', '(no source)', 'a transcript names the published sample call its lines come from, in "source"')
      if (!['example', 'real'].includes(node.kind ?? 'example')) fail(file, `${where}.kind`, node.kind, 'a sample call is "example" or "real", so it carries its disclosure')
    }
    if (node.figure !== undefined && !facts.includes(`"${norm(node.figure)}" "${norm(node.label)}"`))
      fail(file, `${where}.figure`, `${node.figure} ${node.label}`, 'a client figure and its label must appear together, exactly, in facts.md section 7')
    if (Array.isArray(node.cues)) {
      const joined = norm(node.cues.map((c) => c.text).join(' '))
      if (!facts.includes(joined)) fail(file, `${where}.cues`, joined, 'the captions, read in order, are not a quote from facts.md')
    }
    for (const [k, v] of Object.entries(node)) {
      if (SKIP.has(k) || k === 'cues' || typeof v === 'number' || typeof v === 'boolean') continue
      // A sample call's own words are checked against the call page by a person: they need a source
      if (call && (k === 'lines' || k === 'context')) continue
      walk(file, v, where ? `${where}.${k}` : k, call)
    }
    return
  }
  if (typeof node !== 'string' || !node.trim()) return
  const text = norm(node)
  if (LABELS.has(text) || facts.includes(text)) return
  fail(file, where, text, 'not found word for word in facts.md')
}

for (const f of files) {
  console.log(f)
  const before = failures
  walk(f, JSON.parse(readFileSync(path.resolve(HERE, f), 'utf8')), '', false)
  if (failures === before) console.log('  ✓ every line is sourced')
}
if (failures) {
  console.log(`\n${failures} line(s) to fix: quote facts.md exactly, or leave a visible [NEEDED: …] and ask.`)
  process.exit(1)
}
