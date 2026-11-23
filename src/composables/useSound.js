/*
 * Very light sound effects, synthesised with the Web Audio API –
 * no audio files to download, a few hundred bytes of code per sound.
 *
 * The AudioContext is created on the first user gesture (browser rule),
 * so nothing plays and nothing is allocated before the player interacts.
 * Volume and mute live in the profile (profile.p.sound).
 */

let ctx = null
let master = null
let noiseBuf = null
let settings = { muted: false, volume: 0.5 }

// the loudest any effect gets – deliberately quiet
const CEILING = 0.55

export function configureSound ({ muted, volume }) {
  settings = { muted: !!muted, volume: Math.min(1, Math.max(0, volume ?? 0.5)) }
  if (master) master.gain.setTargetAtTime(settings.muted ? 0 : settings.volume * CEILING, ctx.currentTime, 0.02)
}

function ensure () {
  if (typeof window === 'undefined') return null
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext
    if (!AC) return null
    ctx = new AC()
    master = ctx.createGain()
    master.gain.value = settings.muted ? 0 : settings.volume * CEILING
    master.connect(ctx.destination)
    // one second of white noise, reused by every noisy sound
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate)
    const d = noiseBuf.getChannelData(0)
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1
  }
  if (ctx.state === 'suspended') ctx.resume()
  return ctx
}

// unlock audio on the first interaction (iOS / Chrome autoplay rules)
if (typeof window !== 'undefined') {
  const unlock = () => { ensure(); window.removeEventListener('pointerdown', unlock); window.removeEventListener('keydown', unlock) }
  window.addEventListener('pointerdown', unlock, { once: false, passive: true })
  window.addEventListener('keydown', unlock)
}

// ---------- building blocks ----------
function env (gainNode, t, attack, peak, decay) {
  const g = gainNode.gain
  g.cancelScheduledValues(t)
  g.setValueAtTime(0.0001, t)
  g.exponentialRampToValueAtTime(peak, t + attack)
  g.exponentialRampToValueAtTime(0.0001, t + attack + decay)
}

function tone ({ freq = 440, to = null, type = 'sine', at = 0, attack = 0.005, decay = 0.12, gain = 0.2 }) {
  const t = ctx.currentTime + at
  const o = ctx.createOscillator()
  const g = ctx.createGain()
  o.type = type
  o.frequency.setValueAtTime(freq, t)
  if (to) o.frequency.exponentialRampToValueAtTime(to, t + attack + decay)
  env(g, t, attack, gain, decay)
  o.connect(g).connect(master)
  o.start(t)
  o.stop(t + attack + decay + 0.05)
}

function noise ({ at = 0, attack = 0.005, decay = 0.15, gain = 0.2, type = 'bandpass', freq = 1200, to = null, q = 1 }) {
  const t = ctx.currentTime + at
  const src = ctx.createBufferSource()
  src.buffer = noiseBuf
  const f = ctx.createBiquadFilter()
  f.type = type
  f.frequency.setValueAtTime(freq, t)
  if (to) f.frequency.exponentialRampToValueAtTime(to, t + attack + decay)
  f.Q.value = q
  const g = ctx.createGain()
  env(g, t, attack, gain, decay)
  src.connect(f).connect(g).connect(master)
  src.start(t, Math.random() * 0.5)
  src.stop(t + attack + decay + 0.05)
}

// ---------- the sounds ----------
const SOUNDS = {
  // soft UI tick for choices and buttons
  tap: () => tone({ freq: 1400, to: 900, type: 'sine', decay: 0.05, gain: 0.08 }),
  // turning the page to a new section
  page: () => noise({ type: 'bandpass', freq: 900, to: 2600, q: 0.7, attack: 0.04, decay: 0.22, gain: 0.07 }),
  // dice rattling in a cup
  dice: () => {
    for (let i = 0; i < 7; i++) {
      noise({ at: i * 0.055 + Math.random() * 0.02, type: 'bandpass', freq: 2200 + Math.random() * 1800, q: 6, decay: 0.035, gain: 0.16 })
    }
    tone({ at: 0.42, freq: 520, to: 300, type: 'triangle', decay: 0.06, gain: 0.06 })
  },
  // the float bobbing under
  plop: () => {
    tone({ freq: 720, to: 180, type: 'sine', decay: 0.14, gain: 0.22 })
    noise({ at: 0.02, type: 'lowpass', freq: 1400, to: 300, decay: 0.18, gain: 0.06 })
  },
  // landing a fish / something hitting water
  splash: () => {
    noise({ type: 'lowpass', freq: 3200, to: 400, attack: 0.01, decay: 0.45, gain: 0.18 })
    noise({ at: 0.08, type: 'bandpass', freq: 1800, to: 700, q: 2, decay: 0.3, gain: 0.07 })
  },
  // reel clicking – the player won a round
  reel: () => {
    for (let i = 0; i < 5; i++) noise({ at: i * 0.045, type: 'highpass', freq: 3500, decay: 0.018, gain: 0.12 })
  },
  // the fish takes line – drag buzz
  drag: () => tone({ freq: 180, to: 140, type: 'sawtooth', attack: 0.01, decay: 0.22, gain: 0.04 }),
  // line snapping
  snap: () => {
    noise({ type: 'highpass', freq: 2500, decay: 0.05, gain: 0.25 })
    tone({ freq: 1600, to: 70, type: 'triangle', decay: 0.35, gain: 0.12 })
  },
  // a test passed / failed
  success: () => {
    tone({ freq: 659, type: 'triangle', decay: 0.12, gain: 0.12 })
    tone({ at: 0.09, freq: 988, type: 'triangle', decay: 0.22, gain: 0.12 })
  },
  fail: () => {
    tone({ freq: 392, type: 'triangle', decay: 0.14, gain: 0.1 })
    tone({ at: 0.11, freq: 294, type: 'triangle', decay: 0.26, gain: 0.1 })
  },
  // flipping a card
  flip: () => noise({ type: 'bandpass', freq: 1800, to: 4200, q: 1.4, attack: 0.01, decay: 0.09, gain: 0.1 }),
  // a new card in your hand
  card: () => [784, 988, 1319].forEach((f, i) => tone({ at: i * 0.08, freq: f, type: 'sine', decay: 0.45, gain: 0.09 })),
  // achievement / champion
  fanfare: () => [523, 659, 784, 1047].forEach((f, i) => {
    tone({ at: i * 0.09, freq: f, type: 'triangle', decay: 0.5, gain: 0.09 })
    tone({ at: i * 0.09, freq: f * 2, type: 'sine', decay: 0.3, gain: 0.03 })
  }),
  // buying something
  coin: () => {
    tone({ freq: 1319, type: 'square', decay: 0.06, gain: 0.04 })
    tone({ at: 0.07, freq: 1760, type: 'square', decay: 0.16, gain: 0.04 })
  }
}

/** Plays a named sound if sound is on. Never throws. */
export function sound (name) {
  if (settings.muted || settings.volume <= 0) return
  try {
    if (!ensure() || !SOUNDS[name]) return
    SOUNDS[name]()
  } catch (e) { /* audio is optional */ }
}

export const SOUND_NAMES = Object.keys(SOUNDS)
