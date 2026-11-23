import { defineStore } from 'pinia'
import { reactive, computed, watch } from 'vue'
import { LocalStorage } from 'quasar'
import { STORY, START_SECTION } from '@/data/story'
import { CARDS } from '@/data/cards'
import { ITEMS } from '@/data/items'
import { EVENTS, EVENT_ORDER } from '@/data/events'
import { FISH, PEG_TABLES, PEGS } from '@/data/fish'
import { useProfileStore } from './profile'

const SAVE_KEY = 'ribarya-save-v1'
const COLLECTION_KEY = 'ribarya-collection-v1'
const STATS = ['skill', 'patience', 'luck', 'energy']

export const d6 = () => 1 + Math.floor(Math.random() * 6)
export const roll2 = () => [d6(), d6()]

function freshState () {
  return {
    version: 1,
    started: false,
    name: '',
    stats: { skill: 0, patience: 0, luck: 0, energy: 0 },
    initial: { skill: 0, patience: 0, luck: 0, energy: 0 },
    coins: 0,
    items: [],
    cards: [],
    flags: {},
    section: START_SECTION,
    entered: {},
    stepIndex: 0,
    stepResults: {},
    catches: [],
    hours: 0,
    comp: false,
    peg: null,
    nextFight: 0,
    nextWeight: 0,
    eventsDrawn: [],
    history: [],
    reveal: [] // queue of card ids to show in the "new card" dialog
  }
}

function weightedPick (table) {
  const total = table.reduce((s, [, w]) => s + w, 0)
  let r = Math.random() * total
  for (const [id, w] of table) {
    r -= w
    if (r <= 0) return id
  }
  return table[0][0]
}

export const useGameStore = defineStore('game', () => {
  const saved = LocalStorage.getItem(SAVE_KEY)
  const state = reactive(saved && saved.version === 1 ? { ...freshState(), ...saved } : freshState())
  const collection = reactive(LocalStorage.getItem(COLLECTION_KEY) || { cards: [], fish: [] })

  watch(state, v => LocalStorage.set(SAVE_KEY, v), { deep: true })
  watch(collection, v => LocalStorage.set(COLLECTION_KEY, v), { deep: true })

  // ---------- derived ----------
  const current = computed(() => STORY[state.section])

  const sources = computed(() => [
    ...state.cards.map(id => CARDS[id]).filter(Boolean),
    ...state.items.map(id => ITEMS[id]).filter(Boolean)
  ])

  function sumBonus (key) {
    return sources.value.reduce((s, src) => s + (src.bonus?.[key] || 0), 0)
  }

  function testBonus (stat) {
    return sources.value.reduce((s, src) => s + (src.bonus?.test?.[stat] || 0), 0)
  }

  const tensionMax = computed(() => 5 + sumBonus('tension'))
  const hasNet = computed(() => sources.value.some(s => s.bonus?.net))
  const hasMat = computed(() => sources.value.some(s => s.bonus?.mat))

  function fightBonus (fishId) {
    let b = sumBonus('fight') + state.nextFight
    if (state.comp) b += sumBonus('compFight')
    if (state.comp && state.peg && PEGS[state.peg]) b += PEGS[state.peg].fightMod
    if (fishId === 'king') b += sumBonus('king')
    return b
  }

  const score = computed(() =>
    Math.round(state.catches.filter(c => c.comp && c.counts).reduce((s, c) => s + c.weight, 0) * 10) / 10
  )

  // ---------- conditions ----------
  function check (cond) {
    if (!cond) return true
    if (cond.card && !state.cards.includes(cond.card)) return false
    if (cond.item && !state.items.includes(cond.item)) return false
    if (cond.flag && !state.flags[cond.flag]) return false
    if (cond.notFlag && state.flags[cond.notFlag]) return false
    if (cond.itemBonus && !sources.value.some(s => s.bonus?.[cond.itemBonus])) return false
    if (cond.notItemBonus && sources.value.some(s => s.bonus?.[cond.notItemBonus])) return false
    if (cond.any && !cond.any.some(check)) return false
    if (cond.all && !cond.all.every(check)) return false
    return true
  }

  // ---------- effects ----------
  function capStat (stat) {
    const max = stat === 'energy' ? state.initial.energy : state.initial[stat] + 3
    state.stats[stat] = Math.max(0, Math.min(max, state.stats[stat]))
  }

  /** applies effects, returns a list of human-readable change records for toasts */
  function applyEffects (list = []) {
    const out = []
    for (const e of list) {
      for (const [k, v] of Object.entries(e)) {
        if (STATS.includes(k)) {
          const before = state.stats[k]
          state.stats[k] += v
          capStat(k)
          const diff = state.stats[k] - before
          if (diff) out.push({ type: 'stat', stat: k, value: diff })
        } else if (k === 'card') {
          if (!state.cards.includes(v)) {
            state.cards.push(v)
            state.reveal.push(v)
            if (!collection.cards.includes(v)) collection.cards.push(v)
            useProfileStore().onCard(v, collection.cards.length)
            out.push({ type: 'card', id: v })
          }
        } else if (k === 'item') {
          if (!state.items.includes(v)) {
            state.items.push(v)
            out.push({ type: 'item', id: v })
          }
        } else if (k === 'removeItem') {
          state.items = state.items.filter(i => i !== v)
        } else if (k === 'flag') {
          state.flags[v] = true
          useProfileStore().onFlag(v)
        } else if (k === 'coins') {
          state.coins = Math.max(0, state.coins + v)
          out.push({ type: 'coins', value: v })
        } else if (k === 'hours') {
          state.hours = v
        } else if (k === 'compStart') {
          state.comp = true
          state.hours = 0
        } else if (k === 'restore') {
          state.stats[v] = state.initial[v]
        } else if (k === 'nextFight') {
          state.nextFight += v
          out.push({ type: 'nextFight', value: v })
        } else if (k === 'nextWeight') {
          state.nextWeight += v
          out.push({ type: 'nextWeight', value: v })
        } else if (k === 'logFish') {
          const f = FISH[v]
          if (v === 'king') {
            addCatch('king', f.weight[0])
          } else {
            addCatch(v, randomWeight(v))
          }
        } else if (k === 'uncount') {
          // e.g. the King released without weighing: keep it in the log, but it doesn't score
          const c = [...state.catches].reverse().find(x => x.fish === v)
          if (c) { c.counts = false; c.released = true }
        } else if (k === 'peg') {
          setPeg(v)
        }
      }
    }
    return out
  }

  // ---------- navigation ----------
  function newGame (name, rolled) {
    Object.assign(state, freshState())
    state.started = true
    state.name = name
    state.stats = { ...rolled }
    state.initial = { ...rolled }
    state.coins = 20
    useProfileStore().onNewGame(name)
    enter(START_SECTION)
  }

  function resetGame () {
    Object.assign(state, freshState())
  }

  /** enter a section; returns the effect records of onEnter */
  function enter (id, viaEffects = []) {
    const pre = applyEffects(viaEffects)
    const sec = STORY[id]
    if (!sec) return pre
    state.history.push(id)
    if (state.history.length > 200) state.history.shift()
    state.section = id
    state.stepIndex = 0
    state.stepResults = {}
    let rec = []
    if (!state.entered[id]) {
      state.entered[id] = true
      rec = applyEffects(sec.onEnter || [])
    }
    return [...pre, ...rec]
  }

  function completeStep (result = {}) {
    state.stepResults[state.stepIndex] = result
    state.stepIndex++
  }

  // ---------- tests ----------
  function rollTest (stat, mod = 0) {
    const dice = roll2()
    const sum = dice[0] + dice[1]
    const bonus = testBonus(stat) + mod
    const target = state.stats[stat] + bonus
    let success = sum <= target
    if (sum === 2) success = true
    if (sum === 12) success = false
    if (stat === 'luck') { state.stats.luck = Math.max(0, state.stats.luck - 1) }
    return { dice, sum, target, bonus, success, stat }
  }

  // ---------- fishing ----------
  function pickFish (spec) {
    if (spec === 'peg') return weightedPick(PEG_TABLES[state.peg] || PEG_TABLES.channel)
    return spec
  }

  function randomWeight (fishId) {
    const f = FISH[fishId]
    if (f.legendary) return f.weight[0]
    const [min, max] = f.weight
    // skew towards the lower half – big fish are rare
    let w = min + (max - min) * Math.pow(Math.random(), 1.6)
    if (state.comp) {
      if (state.peg && PEGS[state.peg]) w *= PEGS[state.peg].weightMod
      w *= 1 + sumBonus('compWeight')
    }
    w *= 1 + state.nextWeight
    return Math.round(w * 10) / 10
  }

  function addCatch (fishId, weight, meta = {}) {
    const f = FISH[fishId]
    state.catches.push({
      fish: fishId,
      weight,
      comp: state.comp,
      counts: !!(state.comp && f.counts),
      hour: state.comp ? state.hours : null,
      section: state.section
    })
    if (!collection.fish.includes(fishId)) collection.fish.push(fishId)
    useProfileStore().onCatch(fishId, weight, meta)
  }

  function consumeFightModifiers () {
    state.nextFight = 0
    state.nextWeight = 0
  }

  function spendEnergy (n = 1) {
    state.stats.energy = Math.max(0, state.stats.energy - n)
  }

  // ---------- marathon ----------
  function drawEvent () {
    let pool = EVENT_ORDER.filter(id => !state.eventsDrawn.includes(id))
    if (!pool.length) { state.eventsDrawn = []; pool = [...EVENT_ORDER] }
    const id = pool[Math.floor(Math.random() * pool.length)]
    state.eventsDrawn.push(id)
    const ev = EVENTS[id]
    let guarded = false
    if (ev.guard) {
      if (ev.guard.protect) guarded = sources.value.some(s => s.bonus?.protect?.includes(id))
      if (ev.guard.if) guarded = check(ev.guard.if)
    }
    const changes = applyEffects(guarded ? ev.guard.effects : ev.effects)
    return { id, guarded, changes }
  }

  function setPeg (id) {
    state.peg = id
    state.flags[`peg_${id}`] = true
  }

  // ---------- shop & items ----------
  function buy (id) {
    const it = ITEMS[id]
    if (!it || state.items.includes(id) || state.coins < it.price) return false
    state.coins -= it.price
    state.items.push(id)
    return true
  }

  function useItem (id) {
    const it = ITEMS[id]
    if (!it?.bonus?.consumable) return []
    state.items = state.items.filter(i => i !== id)
    return applyEffects([it.bonus.consumable])
  }

  function shiftReveal () {
    return state.reveal.shift()
  }

  return {
    state,
    collection,
    current,
    tensionMax,
    hasNet,
    hasMat,
    score,
    check,
    applyEffects,
    newGame,
    resetGame,
    enter,
    completeStep,
    rollTest,
    testBonus,
    fightBonus,
    sumBonus,
    pickFish,
    randomWeight,
    addCatch,
    consumeFightModifiers,
    spendEnergy,
    drawEvent,
    setPeg,
    buy,
    useItem,
    shiftReveal
  }
})
