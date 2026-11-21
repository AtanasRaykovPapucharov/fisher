// Validates the story graph: every link points to an existing section,
// every referenced card / item / tip / tackle / fish exists, and every section is reachable.
import { STORY, START_SECTION } from '../src/data/story.js'
import { CARDS } from '../src/data/cards.js'
import { ITEMS } from '../src/data/items.js'
import { TIPS } from '../src/data/tips.js'
import { TACKLE } from '../src/data/tackle.js'
import { FISH } from '../src/data/fish.js'
import { TACKLE_ART } from '../src/art/tackleArt.js'

const errors = []
const tackleIds = new Set(TACKLE.map(t => t.id))
const links = {}

function checkEffects (where, list = []) {
  for (const e of list) {
    if (e.card && !CARDS[e.card]) errors.push(`${where}: unknown card ${e.card}`)
    if (e.item && !ITEMS[e.item]) errors.push(`${where}: unknown item ${e.item}`)
    if (e.logFish && !FISH[e.logFish]) errors.push(`${where}: unknown fish ${e.logFish}`)
  }
}
function checkCond (where, c) {
  if (!c) return
  if (c.card && !CARDS[c.card]) errors.push(`${where}: unknown card in condition ${c.card}`)
  if (c.item && !ITEMS[c.item]) errors.push(`${where}: unknown item in condition ${c.item}`)
  ;(c.any || []).forEach(x => checkCond(where, x))
  ;(c.all || []).forEach(x => checkCond(where, x))
}

for (const [id, s] of Object.entries(STORY)) {
  const out = (links[id] = new Set())
  const add = (to, where) => { if (!STORY[to]) errors.push(`§${id} ${where}: missing target §${to}`); else out.add(to) }
  if (!s.title?.bg || !s.title?.en) errors.push(`§${id}: missing title translation`)
  for (const p of s.text || []) if (!p.bg || !p.en) errors.push(`§${id}: paragraph missing translation`)
  if (s.tip && !TIPS[s.tip]) errors.push(`§${id}: unknown tip ${s.tip}`)
  for (const t of s.tackle || []) { if (!tackleIds.has(t)) errors.push(`§${id}: unknown tackle ${t}`) }
  checkEffects(`§${id} onEnter`, s.onEnter)
  for (const st of s.steps || []) {
    if (st.success) add(st.success, 'step success')
    if (st.fail) add(st.fail, 'step fail')
    if (st.win) add(st.win, 'step win')
    if (st.lose) add(st.lose, 'step lose')
    if (st.type === 'fight' && st.fish !== 'peg' && !FISH[st.fish]) errors.push(`§${id}: unknown fish ${st.fish}`)
  }
  for (const c of s.choices || []) {
    if (!c.label?.bg || !c.label?.en) errors.push(`§${id}: choice missing translation`)
    checkCond(`§${id} choice`, c.if)
    checkEffects(`§${id} choice`, c.effects)
    if (c.test) { add(c.test.success, 'test success'); add(c.test.fail, 'test fail') } else add(c.to, 'choice')
  }
  const routedSteps = (s.steps || []).some(st => st.success || st.win)
  if (!s.ending && !(s.choices || []).length && !routedSteps) errors.push(`§${id}: dead end`)
}

for (const t of TACKLE) if (!TACKLE_ART[t.id]) errors.push(`tackle ${t.id}: missing illustration`)

// reachability
const seen = new Set([START_SECTION])
const queue = [START_SECTION]
while (queue.length) { const id = queue.shift(); for (const n of links[id] || []) if (!seen.has(n)) { seen.add(n); queue.push(n) } }
for (const id of Object.keys(STORY)) if (!seen.has(id)) errors.push(`§${id}: unreachable`)

if (errors.length) { console.error(errors.join('\n')); process.exit(1) }
console.log(`Story OK: ${Object.keys(STORY).length} sections, ${Object.keys(CARDS).length} cards, ${TACKLE.length} tackle items, all reachable.`)
