#!/usr/bin/env node
// TalkCaptain writing linter. Node 18 or later, nothing to install.
//
//   node writing/lint.mjs <file or folder>... [--public] [--json]
//
//   --public   the text is public (website, posts, articles, video): currency amounts that aren't a client
//              figure in facts.md become errors, AI vendor names become errors, and every number that
//              isn't in facts.md is a warning
//   --json     machine-readable output
//
// Word lists live in the Markdown, so each has one home: the tables marked `<!-- lint:list ... -->` in
// no-slop.md (banned words, openers, metaphors and the rest) and mechanics.md (US spellings). The patterns
// for claims, places and vendor names live in this file. Numbers are checked against the Fact column of
// ../design-system/brand/facts.md. A sentence quoted from facts.md word for word never trips the word lists.
//
// Skipped: fenced code, inline code, front matter keys, URLs and link targets, file paths, HTML tags,
// <script> and <style>. Pause checks between `<!-- lint:off -->` and `<!-- lint:on -->`, or allow one
// rule across a whole file with `<!-- lint:allow vendor -->` (rule names as printed).
// Exit code 1 on any error, 2 on a usage or setup problem. Self-test: node writing/lint.test.mjs
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { dirname, extname, join, relative, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const HERE = dirname(fileURLToPath(import.meta.url))
const FACTS = join(HERE, '..', 'design-system', 'brand', 'facts.md')
const APOS = "['’]"

// ------------------------------------------------------------------ word lists from the Markdown
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const plain = (s) => s.replace(/`/g, '').replace(/\*\*/g, '').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').trim()

export function phrase(term, flags = 'giu') {
  const body = esc(term).replace(/'/g, APOS).replace(/\\-/g, '[-\\s]?').replace(/-/g, '[-\\s]?').replace(/\s+/g, '\\s+')
  const start = /^\w/.test(term) ? '(?<![\\w-])' : ''
  const end = /\w$/.test(term) ? '(?![\\w])' : ''
  return new RegExp(start + body + end, flags)
}

function readLists(name) {
  const file = join(HERE, name)
  if (!existsSync(file)) throw new Error(`can't find ${name} next to lint.mjs`)
  const rules = []
  let table = null // the list being read: { rule, level, row }
  for (const line of readFileSync(file, 'utf8').split('\n')) {
    const tag = line.match(/<!--\s*lint:list\s+rule=([\w-]+)\s+level=(error|warning)\s*-->/)
    if (tag) { table = { rule: tag[1], level: tag[2], row: 0 }; continue }
    if (!table) continue
    if (!line.trim().startsWith('|')) { if (table.row) table = null; continue }
    if (++table.row <= 2) continue // the header row and the |---| row
    const [terms = '', ...rest] = line.split('|').slice(1, -1).map((c) => c.trim())
    const fix = plain(rest.join(': '))
    for (const [, term] of terms.matchAll(/`([^`]+)`/g)) rules.push({ rule: table.rule, level: table.level, term, fix, re: phrase(term) })
  }
  return rules
}

export const LISTS = [...readLists('no-slop.md'), ...readLists('mechanics.md')]

// ------------------------------------------------------------------ patterns that live here
// AI models, AI providers and cloud vendors. A broad list of common names, so it says nothing about what
// TalkCaptain uses. Names that are also everyday words are matched only in a qualified form or with capitals.
const V = (name, cs = false) => ({ name, re: cs ? new RegExp(`(?<![\\w-])${esc(name).replace(/\s+/g, '\\s+')}(?![\\w])`, 'gu') : phrase(name) })
export const VENDORS = [
  // Distinctive names, matched in any case
  ...['OpenAI', 'ChatGPT', 'DeepMind', 'Mixtral', 'DeepSeek', 'Qwen', 'ElevenLabs', 'Deepgram', 'AssemblyAI', 'Cartesia',
    'PlayHT', 'Speechmatics', 'AWS', 'GCP', 'Dialogflow', 'Sarvam', 'Krutrim', 'Gladia', 'Soniox', 'Vapi', 'Synthflow',
    'Pipecat', 'LiveKit', 'Ultravox', 'Dograh', 'Voiceflow', 'Groq', 'HuggingFace', 'OpenRouter', 'LMNT', 'DigitalOcean',
    'Hetzner', 'Linode', 'Vercel', 'Cloudflare', 'Supabase', 'Firebase', 'Heroku', 'Netlify'].map((n) => V(n)),
  // Names that are also ordinary words or phrases, matched only as written
  ...['Anthropic', 'Cohere', 'Azure', 'Nuance', 'Google Cloud', 'Google AI', 'Google Gemini', 'Google Bard', 'Vertex AI',
    'Meta AI', 'Meta Llama', 'Eleven Labs', 'Assembly AI', 'Amazon Polly', 'Amazon Transcribe', 'Amazon Lex',
    'Amazon Bedrock', 'Amazon Connect', 'Amazon Web Services', 'Microsoft Copilot', 'IBM Watson', 'Retell AI', 'Bland AI',
    'Together AI', 'Fireworks AI', 'Hugging Face', 'Hume AI', 'Resemble AI', 'Smallest AI', 'Rime AI', 'Oracle Cloud',
    'GPT', 'GPTs', 'Claude', 'Copilot', 'Gemini', 'Gemma', 'Llama', 'Mistral', 'Grok', 'xAI', 'Perplexity', 'Whisper'].map((n) => V(n, true)),
  { name: 'GPT-4o', re: /(?<![\w-])GPT-?\d[\w.]*(?![\w])/gu },
]

// Claims about law, certificates and where data or people are. `neg: true` means a denial or a
// prohibition in the same sentence ("we don't…", "never say…") is fine.
const P = (re, fix, neg = true) => ({ re, fix, neg })
const COMPLIANCE = [
  P(/\b(?:UK[- ]GDPR|GDPR|DPDP|HIPAA|PCI(?:[- ]DSS)?|ISO\s?27001|SOC\s?2|Cyber Essentials(?: Plus)?|PECR)[- ](?:compliant|compliance|certified|accredited|approved|ready)\b/giu,
    'claims compliance or a certificate. Write "We follow UK GDPR" and the data wording in facts.md'),
  P(/\b(?:fully|100%|completely)\s+compliant\b|\bcompliant\s+with\b|\bcomplies\s+with\b/giu, 'claims compliance. Write "We follow UK GDPR, and we go through it with you"'),
  P(/\b(?:we|TalkCaptain|our (?:agents?|platform))\s+(?:fully\s+)?compl(?:y|ies)\b/giu, 'claims compliance. Write "We follow UK GDPR, and we go through it with you"'),
  P(new RegExp(`\\b(?:we${APOS}re|we are|TalkCaptain is|our (?:agents?|platform) (?:is|are))\\s+(?:fully\\s+)?(?:certified|accredited|compliant)\\b`, 'giu'),
    'claims a certificate or compliance we don\'t hold (facts.md, "Certifications")'),
  P(/\b(?:certified|accredited)\s+(?:for|to|under|by)\b/giu, 'claims a certificate we don\'t hold (facts.md, "Certifications")'),
  P(/\bUK[- ](?:based|only|hosted)\b/giu, 'says where we are or that data stays in the UK. Use the data wording in facts.md'),
  P(/\b(?:never|doesn['’]t|does not|won['’]t|will not)\s+leaves?\s+the\s+UK\b|\bdata\s+(?:never|doesn['’]t|does not)\s+leave\b/giu,
    'promises data stays in the UK. facts.md: "We don\'t promise that a call\'s data stays in one country."', false),
  P(/\b(?:stays|kept|remains|stored only|held only|processed only)\s+(?:in|within)\s+the\s+UK\b|\bUK data residency\b/giu,
    'promises data stays in the UK. facts.md: "We don\'t promise that a call\'s data stays in one country."', false),
]
const LOCATION = [
  P(/\bour\s+(?:team|teams|people|staff|engineers|developers|designers|founders?|office|offices|studio|studios|headquarters|HQ)\b(?:\s+(?:is|are|works?|sits?|operates?|lives?))?(?:\s+(?:based|located|working|remotely))?\s+(?:in|from|out of|across)\b(?!\s+(?:the\s+)?(?:first|start|day|beginning|outset|your))/giu,
    'location claim: use only the company line and the data sentences in facts.md (AGENTS.md rule 13)'),
  P(new RegExp(`\\b(?:we${APOS}re|we are|I${APOS}m|I am)\\s+(?:based|located|headquartered)\\b`, 'giu'), 'location claim: use only the company line and the data sentences in facts.md (AGENTS.md rule 13)'),
  P(/\b(?:headquartered|offshore|nearshore|onshore)\b|\b(?:head office|our HQ|development cent(?:re|er)|delivery cent(?:re|er))\b/giu,
    'location claim: use only the company line and the data sentences in facts.md (AGENTS.md rule 13)'),
  P(/(?<!\b(?:your|for|whose|with)\s)\b(?:Indian|India-based|British|UK|London|Newcastle|remote|distributed)\s+(?:team|teams|developers|engineers|staff|office)\b/giu,
    'location claim: use only the company line and the data sentences in facts.md (AGENTS.md rule 13)'),
]
const COMPANY = [P(/\bPvt\b\.?(?:\s*Ltd\b\.?)?|\bPrivate\s+Limited\b/giu, 'use the company line exactly: "TalkCaptain is run by Softechinfra Limited, a UK company in Newcastle upon Tyne."')]
const NAME = [/\bTalk\s+Captain\b/giu, /\b(?:Talkcaptain|TALKCAPTAIN|talkCaptain)\b/gu]
const CONTRAST = [
  new RegExp(`\\b(?:it${APOS}s|it is|this is|that${APOS}s|we${APOS}re|we are|they${APOS}re|they are)\\s+not\\s+(?:just\\s+|only\\s+|merely\\s+)?[^.!?\\n]{1,40}[.,;:]\\s*(?:it${APOS}s|it is|this is|that${APOS}s|we${APOS}re|we are|they${APOS}re|they are)\\b`, 'giu'),
  new RegExp(`\\b(?:isn${APOS}t|aren${APOS}t|is not|are not)\\s+(?:just|only|merely)\\b|\\bnot\\s+(?:just|only|merely)\\b[^.!?\\n]{1,50}?\\bbut\\b|\\bmore than just\\b`, 'giu'),
]
const NEG = new RegExp(`\\b(?:not|never|no|nor|without|avoid|cannot)\\b|n${APOS}t\\b`, 'iu')
const EMOJI = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{2712}\u{2714}-\u{2716}\u{2718}-\u{27BF}\u{2B50}\u{2B55}\u{2B1B}\u{2B1C}\u{FE0F}\u{203C}\u{2049}\u{3030}\u{303D}]/gu
const MONEY = /(?:[£$€₹¥]|\b(?:GBP|USD|EUR|INR|AED|Rs\.?)\s?)\s?\d[\d,]*(?:\.\d+)?(?:\s?(?:k|m|bn|lakh|crore|million|billion)\b)?\+?|\b\d[\d,]*(?:\.\d+)?\s?(?:pounds|dollars|euros|rupees|lakh|crore)\b\+?/giu
const PRICE_WORDS = /\bper\s+(?:month|minute|hour|seat|user)\b|\/(?:mo|month|min|minute|hr|hour)\b/giu
const NUM = /(?<![\w.,/:#₹£$€-])[~≈]?\d[\d,]*(?:\.\d+)?(?:%|\s?(?:K|M|k|m|bn)\b)?\+?(?![\w])/gu
const LISTMARK = /^\s*(?:#{1,6}\s+|[-*+]\s+|>\s*|\|\s*)?\d+[.)](?=\s)/

const moneyKey = (s) => s.toLowerCase().replace(/gbp|usd|eur|inr|aed|rs\.?/g, '').replace(/[^0-9.a-z]/g, '')
const numKey = (s) => s.toLowerCase().replace(/[~≈+,\s]/g, '')

// ------------------------------------------------------------------ facts.md: the Fact column only
function readFacts() {
  const numbers = new Set()
  const money = new Set()
  const quotes = new Set()
  if (!existsSync(FACTS)) return { numbers, money, quotes, found: false }
  for (const line of readFileSync(FACTS, 'utf8').split('\n')) {
    if (!/^\|/.test(line) || /^\|\s*(Fact|---)/.test(line)) continue
    const cell = line.split('|')[1] || ''
    for (const [, q] of cell.matchAll(/"([^"]+)"/g)) {
      for (const s of q.split(/(?<=[.?:])\s+/)) if (s.length >= 24) quotes.add(s.replace(/[.?:]$/, ''))
    }
    for (const m of cell.matchAll(MONEY)) money.add(moneyKey(m[0]))
    for (const m of cell.replace(MONEY, ' ').matchAll(NUM)) numbers.add(numKey(m[0]))
    for (const m of cell.matchAll(MONEY)) for (const n of m[0].matchAll(/\d[\d,.]*/g)) numbers.add(numKey(n[0]))
  }
  return { numbers, money, quotes: [...quotes], found: true }
}
export const FACTS_SET = readFacts()

// ------------------------------------------------------------------ prose: blank out what isn't prose
const blank = (s) => s.replace(/[^\n]/g, ' ')
export function prose(raw, ext) {
  let t = raw.replace(/\r\n/g, '\n')
  if (ext === '.html' || ext === '.htm') {
    t = t.replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, blank)
  } else {
    const fm = t.match(/^---\n[\s\S]*?\n---(?=\n|$)/)
    if (fm) t = fm[0].replace(/^(---|[ \t]*[\w-]+:)/gm, (k) => ' '.repeat(k.length)) + t.slice(fm[0].length)
    t = t.replace(/^[ \t]*(`{3,}|~{3,})[\s\S]*?^[ \t]*\1[^\n]*$/gm, blank)
  }
  t = t.replace(/<!--[\s\S]*?-->/g, blank).replace(/<\/?[a-zA-Z][^>\n]*>/g, blank)
  t = t.replace(/&[a-z]+;|&#\d+;/gi, (m) => ' '.repeat(m.length))
  t = t.replace(/``[^`\n]+``|`[^`\n]+`/g, blank)
  t = t.replace(/\]\([^)\n]*\)/g, (m) => ']' + ' '.repeat(m.length - 1))
  t = t.replace(/\b(?:https?|mailto|tel):[^\s)>\]]+/g, blank).replace(/[\w.+-]+@[\w-]+\.[\w.]+/g, blank)
  t = t.replace(/(?<![\w])(?:[\w.-]*[A-Za-z][\w.-]*\/[\w./-]*|\/[\w.-]+\/[\w./-]*)/g, blank)
  t = t.replace(/\b[\w-]+\.(?:md|mdx|mjs|js|ts|tsx|json|css|html|svg|png|jpe?g|webp|pdf|mp4|txt|sh|com|co\.uk|in|io|ai|org|net|dev)\b/g, blank)
  return t
}

// ------------------------------------------------------------------ headings
const SMALL = new Set('a an the and or but nor of to in on for with by at from as is it its vs via per into over than up'.split(' '))
const PROPER = new Set(('TalkCaptain Captain Amy Jack Zoe Vivek Kumar Softechinfra Limited TalkDrill Reliance General Insurance PenLeap ' +
  'Chelmsford Plus Insofy Radiant Finance Oasis Homes Applied View Avanza ChipMakersHub Jan Mitra Sewa Sanstha India Indian Britain ' +
  'British English Hinglish Newcastle Tyne London Mumbai Europe European Middle East United Kingdom States California Sylmar Dubai ' +
  'Faridabad Essex Information Commissioner Office HubSpot Salesforce Google Calendar Sheets Calendly Zendesk Intercom Slack ' +
  'WhatsApp Shopify Stripe Twilio Zapier Telnyx Plivo Cloudonix Asterisk LinkedIn YouTube Instagram Facebook Word Markdown Phosphor ' +
  'Satoshi Fontshare Node React Tailwind Chrome GitHub Monday Tuesday Wednesday Thursday Friday Saturday Sunday January February ' +
  'March April May June July August September October November December Docs Slides Drive Gmail Outlook Excel PowerPoint ' +
  'Workspace').split(' '))
function titleCase(text) {
  for (const v of VENDORS) for (const w of v.name.split(/\s+/)) PROPER.add(w)
  const words = text.replace(/:\s+[A-Z]/g, (m) => m.toLowerCase()).replace(/^\s*(?:\d+[.)]?|[A-Z][.)])\s+/, '').replace(/["“][^"”]*["”]/g, ' ').replace(/\bAsk Jack\b/g, 'ask Jack').replace(/[`*_[\]()]/g, ' ').split(/\s+/).filter(Boolean).map((w) => w.replace(/[.,:;!?]+$/, '').replace(/['’]s$/, ''))
  const rest = words.slice(1).filter((w) => /^[A-Za-z]/.test(w) && !SMALL.has(w.toLowerCase()) && !PROPER.has(w) && !/^[A-Z0-9]{2,}$/.test(w) && !/^[a-zA-Z]+[A-Z]/.test(w))
  const caps = rest.filter((w) => /^[A-Z][a-z'’-]/.test(w)).length
  return caps >= 1 && (caps === rest.length || (caps >= 2 && caps / rest.length >= 0.5))
}

// ------------------------------------------------------------------ lint one text
export function lintText(raw, { ext = '.md', isPublic = false, file = '<text>' } = {}) {
  const text = prose(raw, ext)
  const lines = text.split('\n')
  const rawLines = raw.replace(/\r\n/g, '\n').split('\n')
  const allowed = new Set([...raw.matchAll(/<!--\s*lint:allow\s+([\w\s-]+?)\s*-->/g)].flatMap((m) => m[1].split(/\s+/)))
  const out = []
  let off = false
  lines.forEach((line, n) => {
    const seen = new Set()
    const add = (col, level, rule, msg) => {
      const key = `${col}:${rule}`
      if (allowed.has(rule) || seen.has(key)) return
      seen.add(key)
      out.push({ file, line: n + 1, col: col + 1, level, rule, msg })
    }
    const rawLine = rawLines[n] || ''
    if (/<!--\s*lint:off\s*-->/.test(rawLine)) off = true
    if (/<!--\s*lint:on\s*-->/.test(rawLine)) { off = false; return }
    if (off || !line.trim()) return
    const negated = (idx) => {
      const before = line.slice(0, idx)
      const start = Math.max(before.lastIndexOf('. '), before.lastIndexOf('| '), before.lastIndexOf('? '))
      return NEG.test(before.slice(start + 1))
    }
    const quote = (m) => `"${m[0].trim()}"`

    for (const m of line.matchAll(/—|(?<=\s)–(?=\s)|^\s*–\s|(?<=\S\s)--?(?=\s\S)/g)) {
      if (/^\|?\s*-\s*\|/.test(line.slice(m.index - 2, m.index + 3))) continue // an empty table cell
      add(m.index, 'error', 'dash', `${quote(m)} used as a dash: use a comma, a colon or a full stop (ranges keep an unspaced en dash: 9–5)`)
    }
    for (const m of line.matchAll(/!(?=[\s"”')\]*_]|$)/g)) add(m.index, 'error', 'exclamation', 'no exclamation marks: let the specifics carry it')
    for (const m of line.matchAll(EMOJI)) add(m.index, 'error', 'emoji', 'no emoji in anything we write')
    for (const m of line.matchAll(/\.\.\./g)) add(m.index, 'warning', 'ellipsis', 'use the ellipsis character (…)')
    const factSpans = []
    for (const q of FACTS_SET.quotes) for (let i = line.indexOf(q); i >= 0; i = line.indexOf(q, i + 1)) factSpans.push([i, i + q.length])
    const inFact = (i) => factSpans.some(([a, b]) => i >= a && i < b)
    const vendorAt = new Set(VENDORS.flatMap((v) => [...line.matchAll(v.re)].map((m) => m.index)))
    for (const r of LISTS) for (const m of line.matchAll(r.re)) if (!inFact(m.index) && !vendorAt.has(m.index)) add(m.index, r.level, r.rule, `${quote(m)}: ${r.fix}`)
    for (const v of VENDORS) for (const m of line.matchAll(v.re)) {
      add(m.index, isPublic ? 'error' : 'warning', 'vendor', `${quote(m)}: never name the AI models, AI providers or cloud vendors behind the product; say what the agent does`)
    }
    for (const [list, rule] of [[COMPLIANCE, 'compliance'], [LOCATION, 'location'], [COMPANY, 'company-name']]) {
      for (const p of list) for (const m of line.matchAll(p.re)) if (!(p.neg && negated(m.index))) add(m.index, 'error', rule, `${quote(m)}: ${p.fix}`)
    }
    for (const re of NAME) for (const m of line.matchAll(re)) add(m.index, 'error', 'name', `${quote(m)}: TalkCaptain is one word, capital T and capital C`)
    for (const re of CONTRAST) for (const m of line.matchAll(re)) add(m.index, 'warning', 'contrast', 'a contrast reveal ("it\'s not X, it\'s Y"): say what it is')

    const moneySpans = []
    for (const m of line.matchAll(MONEY)) {
      moneySpans.push([m.index, m.index + m[0].length])
      const known = FACTS_SET.money.has(moneyKey(m[0]))
      if (isPublic && !known) add(m.index, 'error', 'price', `${quote(m)}: no prices or money in anything public; only a client figure from facts.md`)
      else if (!isPublic && !known) add(m.index, 'warning', 'price', `${quote(m)}: no prices in anything public; a proposal states them only when a person gives them`)
    }
    if (isPublic) for (const m of line.matchAll(PRICE_WORDS)) add(m.index, 'error', 'price', `${quote(m)}: reads as a price; no prices in anything public`)
    if (FACTS_SET.found) {
      const marker = line.match(LISTMARK)
      for (const m of line.matchAll(NUM)) {
        if (moneySpans.some(([a, b]) => m.index >= a && m.index < b)) continue
        if (marker && m.index < marker[0].length) continue
        if (FACTS_SET.numbers.has(numKey(m[0]))) continue
        const claim = /[~≈+%]|\d\s?(?:K|M|k|m|bn)$/.test(m[0].trim())
        if (isPublic || claim) add(m.index, 'warning', 'number', `${quote(m)} isn't in facts.md: quote the figure word for word, label it Sample, or cut it`)
      }
    }

    const h = ext === '.html' || ext === '.htm' ? rawLine.match(/<h[1-6][^>]*>(.*?)<\/h[1-6]>/i) : line.match(/^\s{0,3}#{1,6}\s+(.+?)\s*#*\s*$/)
    if (h && titleCase(h[1].replace(/<[^>]+>/g, ' '))) add(0, 'error', 'heading', 'headings are sentence case: capital on the first word and on names only')
  })
  return out.sort((a, b) => a.line - b.line || a.col - b.col)
}

// ------------------------------------------------------------------ command line
const TEXT = new Set(['.md', '.mdx', '.txt', '.html', '.htm'])
function main(argv) {
  const flags = new Set(argv.filter((a) => a.startsWith('--')))
  const targets = argv.filter((a) => !a.startsWith('--'))
  if (!targets.length || flags.has('--help')) {
    console.log('Usage: node writing/lint.mjs <file or folder>... [--public] [--json]')
    return 2
  }
  const files = []
  const walk = (p, named) => {
    if (!existsSync(p)) { console.error(`No such file: ${p}`); process.exitCode = 2; return }
    if (statSync(p).isDirectory()) {
      for (const f of readdirSync(p)) if (!/^(node_modules|\.git|\.next|dist|out)$/.test(f)) walk(join(p, f), false)
    } else if (named || TEXT.has(extname(p).toLowerCase())) files.push(p)
  }
  targets.forEach((t) => walk(resolve(t), true))
  const isPublic = flags.has('--public')
  const results = files.flatMap((f) => lintText(readFileSync(f, 'utf8'), { ext: extname(f).toLowerCase(), isPublic, file: relative(process.cwd(), f).startsWith('..') ? f : relative(process.cwd(), f) }))
  const errors = results.filter((r) => r.level === 'error').length
  const warnings = results.length - errors
  if (flags.has('--json')) console.log(JSON.stringify({ errors, warnings, results }, null, 2))
  else {
    for (const r of results) console.log(`${r.file}:${r.line}:${r.col}  ${r.level.padEnd(7)}  ${r.rule.padEnd(12)}  ${r.msg}`)
    if (!FACTS_SET.found) console.log('Note: facts.md not found, so numbers and money were not checked against it.')
    console.log(`\n${files.length} file(s): ${errors} error(s), ${warnings} warning(s)${errors ? '' : '. Rhythm and shape need a human ear: read it aloud too.'}`)
  }
  return errors ? 1 : process.exitCode || 0
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try {
    process.exitCode = main(process.argv.slice(2))
  } catch (e) {
    console.error(`lint.mjs: ${e.message}`)
    process.exitCode = 2
  }
}
