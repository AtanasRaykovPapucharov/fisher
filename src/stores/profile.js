import { defineStore } from 'pinia'
import { reactive, computed, watch } from 'vue'
import { LocalStorage, Dark, Notify } from 'quasar'
import { ACHIEVEMENTS, RANKS } from '@/data/achievements'
import { FISH } from '@/data/fish'
import { CARD_ORDER } from '@/data/cards'
import { i18n } from '@/boot/i18n'
import { sanitizeAvatar, seededConfig } from '@/art/avatar'
import { configureSound, sound } from '@/composables/useSound'

const KEY = 'ribarya-profile-v1'

// first visit: start from the device preference, afterwards it's the user's choice
function systemTheme () {
  return typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function fresh () {
  return {
    version: 1,
    name: '',
    avatar: null, // { kind: 'built', config } | { kind: 'image', src } – see src/art/avatar.js
    theme: systemTheme(), // light | dark
    textSize: 'm', // s | m | l | xl
    motion: true,
    haptics: true,
    sound: { muted: false, volume: 0.5 },
    stats: { started: 0, finished: 0, fish: 0, biggest: null, bestScore: 0, kings: 0 },
    endings: [],
    achievements: {}
  }
}

export const useProfileStore = defineStore('profile', () => {
  const saved = LocalStorage.getItem(KEY)
  const p = reactive(saved?.version === 1
    ? { ...fresh(), ...saved, stats: { ...fresh().stats, ...saved.stats }, sound: { ...fresh().sound, ...saved.sound } }
    : fresh())
  // migrate older saves: 'auto' theme and preset avatar ids ('a1'…)
  if (!['light', 'dark'].includes(p.theme)) p.theme = systemTheme()
  if (p.avatar !== null && typeof p.avatar !== 'object') p.avatar = null
  watch(p, v => LocalStorage.set(KEY, v), { deep: true })

  // ---------- sound ----------
  watch(() => [p.sound.muted, p.sound.volume], () => configureSound(p.sound), { immediate: true })
  function toggleMute () {
    p.sound.muted = !p.sound.muted
    configureSound(p.sound) // apply now, so the confirmation tap is heard
    if (!p.sound.muted) sound('tap')
  }
  function setVolume (v) {
    p.sound.volume = Math.min(1, Math.max(0, v))
    if (p.sound.volume > 0) p.sound.muted = false
    configureSound(p.sound)
  }
  /** cleans and stores the angler's name (shared by the profile and new games) */
  function setName (name) {
    p.name = String(name ?? '').replace(/\s+/g, ' ').trim().slice(0, 20)
    return p.name
  }

  /** the seed for the default face: the angler's name */
  const avatarSeed = computed(() => p.name || 'ribarya')
  /** always a valid avatar (built from the name when none is saved) */
  const avatar = computed(() => sanitizeAvatar(p.avatar, avatarSeed.value) ?? { kind: 'built', config: seededConfig(avatarSeed.value) })

  /** saves a cleaned avatar; false when it can't be trusted (e.g. a broken image) */
  function setAvatar (draft) {
    const clean = sanitizeAvatar(draft, avatarSeed.value)
    if (!clean) return false
    p.avatar = clean
    unlock('new_face')
    return true
  }

  const unlockedCount = computed(() => Object.keys(p.achievements).length)
  const rank = computed(() => [...RANKS].reverse().find(r => unlockedCount.value >= r.min))

  // ---------- settings ----------
  function apply () {
    if (typeof document === 'undefined') return
    Dark.set(p.theme === 'dark')
    const b = document.body.classList
    b.remove('text-s', 'text-l', 'text-xl')
    if (p.textSize !== 'm') b.add(`text-${p.textSize}`)
    b.toggle('motion-off', !p.motion)
    syncThemeColor()
  }
  function syncThemeColor () {
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', Dark.isActive ? '#08161d' : '#0b2a3a')
  }
  watch(() => [p.theme, p.textSize, p.motion], apply)
  watch(() => Dark.isActive, syncThemeColor)

  function vibrate (pattern = 20) {
    if (p.haptics && typeof navigator !== 'undefined' && navigator.vibrate) {
      try { navigator.vibrate(pattern) } catch (e) { /* ignore */ }
    }
  }

  // ---------- achievements ----------
  function unlock (id) {
    if (!ACHIEVEMENTS[id] || p.achievements[id]) return
    p.achievements[id] = Date.now()
    sound('fanfare')
    const a = ACHIEVEMENTS[id]
    const loc = i18n.global.locale.value
    vibrate([30, 40, 30])
    Notify.create({
      message: a.name[loc] || a.name.bg,
      caption: loc === 'bg' ? 'Ново постижение!' : 'Achievement unlocked!',
      icon: a.icon,
      color: 'secondary',
      textColor: 'white',
      classes: 'achievement-toast',
      timeout: 3200
    })
  }

  // ---------- hooks called by the game store ----------
  function onNewGame (name) {
    p.stats.started++
    if (name) setName(name)
  }

  function onCatch (fishId, weight, { netless = false } = {}) {
    p.stats.fish++
    if (!p.stats.biggest || weight > p.stats.biggest.weight) p.stats.biggest = { fish: fishId, weight }
    unlock('first_fish')
    if (weight >= 10) unlock('big_fish')
    if (netless && weight > 6) unlock('bare_hands')
    if (fishId === 'catfish') unlock('catfish')
    if (fishId === 'king') { p.stats.kings++; unlock('king') }
    if (FISH[fishId]?.legendary) vibrate([60, 40, 60, 40, 120])
  }

  function onFlag (flag) {
    if (flag === 'goliathDQ') unlock('detective')
    if (flag === 'nikiFriend') unlock('friend')
    if (flag === 'kingFree') unlock('legend')
  }

  function onCard (id, collectionSize) {
    if (id === 'vitoHook') unlock('reunion')
    if (collectionSize >= CARD_ORDER.length) unlock('collector')
  }

  function onEnding (tier, score) {
    p.stats.finished++
    p.stats.bestScore = Math.max(p.stats.bestScore, score)
    if (!p.endings.includes(tier)) p.endings.push(tier)
    unlock('finisher')
    if (tier === 'champion') unlock('champion')
  }

  function resetAll () {
    Object.assign(p, fresh())
  }

  function toggleTheme () {
    p.theme = p.theme === 'dark' ? 'light' : 'dark'
  }

  return { p, rank, avatar, avatarSeed, setAvatar, toggleTheme, toggleMute, setVolume, setName, unlockedCount, apply, vibrate, unlock, onNewGame, onCatch, onFlag, onCard, onEnding, resetAll }
})
