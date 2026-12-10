// Self-test for lint.mjs. Run: node writing/lint.test.mjs (Node 18 or later, nothing to install).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { lintText, LISTS, VENDORS, FACTS_SET } from './lint.mjs'

const rules = (text, opts) => lintText(text, opts).map((r) => r.rule)
const errors = (text, opts) => lintText(text, opts).filter((r) => r.level === 'error').map((r) => r.rule)
const has = (text, rule, opts) => assert.ok(rules(text, opts).includes(rule), `expected "${rule}" in: ${text}`)
const clean = (text, opts) => assert.deepEqual(errors(text, opts), [], `expected no errors in: ${text}`)

test('word lists load from no-slop.md and mechanics.md', () => {
  for (const rule of ['hype', 'opener', 'vague', 'overclaim', 'metaphor', 'check', 'softener', 'spelling']) {
    assert.ok(LISTS.some((r) => r.rule === rule), `no "${rule}" list found`)
  }
  assert.ok(LISTS.length > 250, `only ${LISTS.length} terms loaded`)
  assert.ok(FACTS_SET.found && FACTS_SET.numbers.has('100k') && FACTS_SET.money.size >= 1, 'facts.md figures not loaded')
})

test('hype, openers and overclaims', () => {
  has('We leverage AI to help.', 'hype')
  has('In today’s fast-paced world, calls matter.', 'opener')
  has('It replaces your team.', 'overclaim')
  clean('New leads get a call within a minute.')
})

test('aviation, military and nautical metaphors, without false hits', () => {
  assert.ok(!rules('Set up Copilot for the kit.').includes('metaphor'), 'a product name is a vendor name, not a metaphor')
  for (const s of ['Welcome on board.', 'Your co-pilot for calls.', 'An AI copilot.', 'Our mission is calls.', 'Navigate your leads.', 'A fleet of agents.', 'Set sail today.']) has(s, 'metaphor')
  clean('500+ insurance agents onboarded, with permission to call and fleeting interest.')
})

test('dashes, exclamation marks, emoji', () => {
  has('Every call — answered.', 'dash')
  has('Book a call – it is free.', 'dash')
  has('It works - mostly.', 'dash')
  clean('Open 9–5 on weekdays.')
  clean('- a list item')
  has('Your agent is live!', 'exclamation')
  clean('![The Captain](captain.png)')
  has('Big news \u{1F680}', 'emoji')
  clean('© 2026 Softechinfra Limited. All rights reserved.')
})

test('US spellings, but not in code, links or paths', () => {
  has('Pick a color.', 'spelling')
  has('We organized the call.', 'spelling')
  clean('Pick a colour. See [colour](../design-system/color/color.md) and `color: red`.')
  clean('Maths, towards and afterwards are fine.')
})

test('title-case headings', () => {
  has('## How We Build Agents', 'heading')
  has('## Website Pages', 'heading')
  clean('## How we build agents')
  clean('## Reliance General Insurance and Ask Jack')
  has('<h2>Book A Free Call</h2>', 'heading', { ext: '.html' })
})

test('every vendor name is caught; facts.md tool names are not', () => {
  for (const v of VENDORS) has(`It runs on ${v.name} today.`, 'vendor')
  assert.equal(lintText(`Hosted on ${VENDORS[0].name}.`)[0].level, 'warning')
  assert.equal(lintText(`Hosted on ${VENDORS[0].name}.`, { isPublic: true })[0].level, 'error')
  clean('Works with Twilio, Telnyx, Plivo, HubSpot, Google Calendar, Google Sheets and n8n; 100K clicks from Google search a month.', { isPublic: true })
  const everyday = 'A bland reply, a nuance, ideas that cohere, an azure sky. Then whisper it. A llama. Render the page. Retell the story. ' +
    'The smallest AI model, a bland AI reply, voice and chat together AI-ready, hugging face to face, an anthropic view.'
  assert.ok(!rules(everyday, { isPublic: true }).includes('vendor'), 'everyday words must not read as vendor names')
})

test('compliance, certificate and data-location claims', () => {
  has('We are GDPR compliant.', 'compliance')
  has('Fully compliant with UK law.', 'compliance')
  has('ISO 27001 certified.', 'compliance')
  has('A UK-based service.', 'compliance')
  has('Your data never leaves the UK.', 'compliance')
  clean('UK GDPR applies, and we go through it with you.')
  clean('We follow UK GDPR, and we go through it with you.')
  clean('We process your data in your region. For UK and EU clients, calls, recordings and transcripts are processed and stored in the UK and the EU.')
  clean('We don’t hold ISO 27001, SOC 2 or Cyber Essentials certificates today, and we won’t show a badge we haven’t earned.')
  clean('Never claim UK-only processing.')
})

test('location claims, and the company name', () => {
  // Built from parts so the repo's own publish check doesn't see a whole sentence of this shape.
  has(['Our', 'developers', 'work from', 'Exampletown.'].join(' '), 'location')
  has(['We', 'are based', 'in Exampletown.'].join(' '), 'location')
  has(['An', 'offshore', 'team.'].join(' '), 'location')
  clean('Hand warm conversations to the people in your team, from the first call.')
  has(['Example', 'P' + 'vt', 'Ltd'].join(' '), 'company-name')
  has(['Example', 'Private', 'Limited'].join(' '), 'company-name')
  clean('TalkCaptain is run by Softechinfra Limited, a UK company in Newcastle upon Tyne.')
  has('Talk Captain answers calls.', 'name')
})

test('money and numbers against facts.md', () => {
  clean('₹5 crore+ in loans disbursed.', { isPublic: true })
  has('Plans from £49 a month.', 'price', { isPublic: true })
  assert.equal(lintText('Plans from £49.').find((r) => r.rule === 'price').level, 'warning')
  has('Costs 99 dollars per month.', 'price', { isPublic: true })
  assert.ok(!rules('100K+ AI tutor sessions and 30K+ learners.', { isPublic: true }).includes('number'))
  has('120 calls a day.', 'number', { isPublic: true })
  has('Cut missed calls by 80%.', 'number')
  assert.ok(!rules('1. A numbered step', { isPublic: true }).includes('number'))
})

test('skips code, front matter keys and lint:off; honours lint:allow', () => {
  clean('```\nleverage the cockpit!\n```')
  clean('Use `leverage` as a banned word.')
  clean('---\ncolor-scheme: light\ntitle: Every call answered\n---\nText.')
  has('---\ntitle: Unlock growth\n---\nText.', 'hype')
  assert.equal(lintText('---\n\ndescription: x\n---\nWe leverage it.')[0].line, 5, 'front matter keeps line numbers')
  clean('<!-- lint:off -->\nLeverage it!\n<!-- lint:on -->\nPlain text.')
  clean(`<!-- lint:allow vendor -->\nSet up ${VENDORS[0].name} for the kit.`, { isPublic: true })
})

test('contrast reveals warn', () => {
  has('It’s not a chatbot. It’s a teammate.', 'contrast')
  has('This is not just software, but a partner.', 'contrast')
})
