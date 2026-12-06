// A sample call's transcript appearing turn by turn: the agent's turns on the left (white bubbles),
// the caller's on the right (ink), the voice wave moving under whoever is speaking, the thread
// scrolling to keep the newest turn in view, and the call's disclosure under it all the time.
// The disclosure is read from facts.md at build time, so it can only ever be the exact words.
// Used by transcript-reveal.html and kit-film.html.
import { FILES, esc, ramp } from '../kit.js'

const FACTS = new URL('../../../design-system/brand/facts.md', import.meta.url).href
const DISCLOSURE = {
  example: { badge: 'Example call', re: /"(Example call\. Both voices are AI\. Business details are fictional\.)"/ },
  real: { badge: 'Real AI call', re: /"(Real AI call, pauses shortened\. Both voices are AI: the caller is an AI playing a customer\. Business details are fictional\.)"/ },
}

/** The disclosure for a kind of sample call ("example" or "real"), word for word from facts.md */
export async function disclosure(kind) {
  const d = DISCLOSURE[kind]
  if (!d) throw new Error(`kind must be "example" or "real" (a sample call always carries its disclosure), not "${kind}"`)
  const facts = await (await fetch(FACTS)).text()
  const m = facts.match(d.re)
  if (!m) throw new Error(`the ${kind} call disclosure wasn't found in facts.md; nothing is rendered without it`)
  return { badge: d.badge, text: m[1] }
}

/**
 * Build the transcript in `host` (already sized and placed by the caller).
 * p: { agent, tag, context, kind, lines: [{ speaker: 'agent'|'caller', text }], pace, gap }
 * kit: the helpers from compose() (wave, cast, onFrame). at: when the card starts, in seconds.
 * Returns { end }: when the last turn has finished.
 */
export async function transcript(host, p, kit, { at = 0 } = {}) {
  const { badge, text: note } = await disclosure(p.kind || 'example')
  const pace = Number(p.pace || 0.26) // seconds a word on screen
  const gap = Number(p.gap ?? 0.3)
  const agent = p.agent || 'Jack'
  const captain = agent === 'Jack' // only the Captain has expression stills; Amy and Zoe stand at rest

  // Timing: each turn stays long enough to read, with a short pause between speakers
  let t = at + 1.0
  const turns = (p.lines || []).map((l) => {
    const words = l.text.trim().split(/\s+/).length
    const dur = Math.min(8, Math.max(1.6, words * pace + 0.5))
    const turn = { ...l, start: t, end: t + dur }
    t += dur + gap
    return turn
  })
  const end = turns.length ? turns[turns.length - 1].end : at + 1

  host.classList.add('tx', 'settle')
  host.style.setProperty('--at', at)
  host.innerHTML = `
    <div class="tx-head">
      <div class="tx-avatar fade" style="--at:${at + 0.3}" id="tx-avatar">${captain
        ? ['smile', 'talking', 'listening'].map((e) => `<img src="${FILES.expression(e)}" alt="" data-e="${e}">`).join('')
        : ''}</div>
      <div class="tx-who fade" style="--at:${at + 0.35}">
        <div class="tx-name">${esc(agent)}${p.tag ? `<span class="badge">${esc(p.tag)}</span>` : ''}</div>
        ${p.context ? `<div class="tx-context">${esc(p.context)}</div>` : ''}
      </div>
      <span class="badge tx-kind fade" style="--at:${at + 0.4}">${esc(badge)}</span>
    </div>
    <div class="tx-thread">
      <div class="tx-scroll">${turns.map((l, i) => `
        <div class="tx-turn ${l.speaker === 'caller' ? 'tx-turn--caller' : 'tx-turn--agent'} rise" style="--at:${l.start.toFixed(3)}" data-i="${i}">
          <span class="tx-label">${l.speaker === 'caller' ? 'Caller' : esc(agent)}</span>
          <div class="tx-bubble">${esc(l.text)}</div>
        </div>`).join('')}
      </div>
      <div class="tx-waves"><div data-w="agent"></div><div data-w="caller"></div></div>
    </div>
    <p class="tx-foot fade" style="--at:${at + 0.4}; margin:0">${esc(note)}</p>`

  if (!captain) await kit.cast(host.querySelector('#tx-avatar'), agent.toLowerCase())
  const waves = {
    agent: { el: host.querySelector('[data-w="agent"]'), ctl: null },
    caller: { el: host.querySelector('[data-w="caller"]'), ctl: null },
  }
  waves.agent.ctl = kit.wave(waves.agent.el, { tone: 'agent', bars: 26, seed: 11 })
  waves.caller.ctl = kit.wave(waves.caller.el, { tone: 'caller', bars: 26, seed: 29 })

  // Scroll positions: after each turn appears, its bottom sits above the wave strip
  await document.fonts.ready
  const thread = host.querySelector('.tx-thread')
  const scroll = host.querySelector('.tx-scroll')
  const visible = thread.clientHeight - 110
  const offsets = [...scroll.children].map((el) => Math.max(0, el.offsetTop + el.offsetHeight - visible))
  const faces = [...host.querySelectorAll('#tx-avatar img')]

  kit.onFrame((now) => {
    // The thread follows the newest turn
    let y = 0
    turns.forEach((l, i) => {
      const prev = i ? offsets[i - 1] : 0
      if (now >= l.start) y = prev + (offsets[i] - prev) * ramp(now, l.start, l.start + 0.5)
    })
    scroll.style.transform = `translateY(${-y.toFixed(1)}px)`
    // Who is speaking: their wave moves and is full strength, the other side rests
    const live = turns.find((l) => now >= l.start && now < l.end)
    for (const side of ['agent', 'caller']) {
      const level = live && live.speaker === side ? ramp(now, live.start + 0.1, live.start + 0.35) * (1 - ramp(now, live.end - 0.3, live.end)) : 0
      waves[side].ctl.set(level, now)
      const shown = ramp(now, at + 0.6, at + 1.0)
      waves[side].el.style.opacity = (shown * (0.28 + 0.72 * Math.max(level, live && live.speaker === side ? 1 : 0))).toFixed(3)
    }
    // The Captain's face follows the call: talking, listening, or his resting smile
    if (faces.length) {
      const want = !live ? 'smile' : live.speaker === 'agent' ? 'talking' : 'listening'
      faces.forEach((img) => { img.style.opacity = img.dataset.e === want ? 1 : 0 })
    }
  })
  return { end }
}
