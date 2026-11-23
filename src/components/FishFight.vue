<template>
  <section ref="root" class="game-panel fish-fight" :class="{ legendary: fish.legendary, 'fx-shake': shaking }">
    <header class="gp-head">
      <q-icon name="phishing" size="22px" />
      <h3>{{ t('fight.title') }}</h3>
      <q-space />
      <span v-if="fish.legendary" class="ff-legend">{{ t('fight.legendary') }}</span>
    </header>

    <!-- arena -->
    <div ref="arena" class="ff-arena" :style="{ '--bend': bend }">
      <svg viewBox="0 0 320 130" class="ff-svg" aria-hidden="true">
        <defs>
          <linearGradient id="ffWater" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#2b6f78" />
            <stop offset="1" stop-color="#0b2a3a" />
          </linearGradient>
        </defs>
        <rect x="0" y="52" width="320" height="78" fill="url(#ffWater)" />
        <g stroke="#fff" stroke-opacity=".15" stroke-linecap="round">
          <path d="M20 70 h30 M90 86 h40 M190 74 h26 M250 96 h40 M40 110 h30" />
        </g>
        <!-- fish shadow -->
        <g v-if="phase !== 'strike'" class="ff-fish" :style="{ transform: `translate(${fishX}px, ${fishY}px)` }"><g class="ff-fish-body" :key="round" :class="{ pulling: lastOutcome === 'lose', tired: staminaPct < .35 }">
          <ellipse cx="0" cy="0" :rx="18 + fishSize * 10" :ry="7 + fishSize * 3" fill="#06121f" opacity=".55" />
          <path :d="`M${16 + fishSize * 10} 0 l${10 + fishSize * 4} -${7 + fishSize * 2} v${14 + fishSize * 4}z`" fill="#06121f" opacity=".55" />
          <ellipse cx="0" cy="-2" :rx="24 + fishSize * 12" ry="3" fill="none" stroke="#fff" stroke-opacity=".25" />
        </g></g>
        <!-- rod & line -->
        <path :d="rodPath" stroke="#1d1d1d" stroke-width="4" fill="none" stroke-linecap="round" />
        <path v-if="phase !== 'strike'" :d="linePath" :stroke="tensionColor" stroke-width="1.6" fill="none" />
        <path v-else d="M200 20 Q205 40 160 62" stroke="#e9f6f4" stroke-width="1.2" fill="none" opacity=".7" />
        <rect x="6" y="104" width="34" height="10" rx="5" fill="#c9955a" transform="rotate(-38 23 109)" />
        <circle cx="34" cy="100" r="7" fill="#c9ccd1" stroke="#555" stroke-width="1.5" />
      </svg>
      <div v-if="phase === 'fight' && lastOutcome" class="ff-toast" :class="lastOutcome" :key="round">{{ outcomeText }}</div>

      <!-- strike mini-game -->
      <div v-if="phase === 'strike'" class="ff-strike" :class="strikeState">
        <svg viewBox="0 0 120 90" class="ff-float" aria-hidden="true">
          <g class="ripples"><ellipse cx="60" cy="62" rx="16" ry="3" /><ellipse cx="60" cy="62" rx="28" ry="5" /><ellipse cx="60" cy="62" rx="42" ry="8" /></g>
          <g class="float-body">
            <path d="M60 62 V82" stroke="#cfe" stroke-width="1" opacity=".5" />
            <path d="M55 58 Q60 68 65 58 L63 44 L57 44Z" fill="#f2f2f2" />
            <path d="M57 44 L63 44 L61.5 26 L58.5 26Z" fill="#ff6a2b" />
          </g>
        </svg>
        <div class="ff-strike-now" v-if="strikeState === 'dip'">{{ t('fight.now') }}</div>
      </div>
    </div>

    <div v-if="phase === 'strike'" ref="strikeUi" class="ff-strike-ui">
      <p class="gp-question">{{ strikeMsg || t('fight.strikeHint') }}</p>
      <q-btn v-if="!strikeResult" unelevated rounded no-caps size="xl" class="full-width btn-strong ff-strike-btn"
        :color="strikeState === 'dip' ? 'positive' : 'accent'" text-color="dark" icon="bolt" :label="t('fight.strike')"
        @pointerdown.prevent="strike" @keyup.enter="strike" />
    </div>

    <!-- meters -->
    <div v-show="phase !== 'strike'" class="ff-meters">
      <div class="ff-meter">
        <div class="ff-meter-label"><span>{{ t('fight.tension') }}</span><b>{{ tension }} / {{ tensionMax }}</b></div>
        <div class="ff-segs">
          <span v-for="n in tensionMax" :key="n" class="seg" :class="{ on: n <= tension, warn: n >= tensionMax - 1 }" />
        </div>
      </div>
      <div class="ff-meter">
        <div class="ff-meter-label"><span>{{ t('fight.stamina') }}</span><b>{{ Math.max(0, stamina) }} / {{ fish.stamina }}</b></div>
        <q-linear-progress :value="staminaPct" rounded size="12px" color="accent" track-color="blue-grey-9" />
      </div>
    </div>

    <div v-show="phase !== 'strike'" class="ff-stats">
      <div><q-icon name="pan_tool" /> {{ t('stats.skill') }} {{ game.state.stats.skill }}<b v-if="bonus" class="bonus"> {{ bonus > 0 ? '+' : '' }}{{ bonus }}</b></div>
      <div><q-icon name="bolt" /> {{ t('stats.energy') }} {{ game.state.stats.energy }}</div>
      <div><q-icon name="fitness_center" /> {{ t('fight.strength') }} {{ hidden ? '?' : fish.strength }}</div>
    </div>

    <!-- dice -->
    <div v-if="phase === 'fight' && (rolling || lastRoll)" class="ff-dice">
      <div class="ff-side">
        <small>{{ t('fight.attack') }}</small>
        <DicePair :values="lastRoll ? lastRoll.you : [1, 1]" :rolling="rolling" variant="dark" />
        <b v-if="!rolling && lastRoll">{{ lastRoll.youTotal }}</b>
      </div>
      <span class="vs">vs</span>
      <div class="ff-side">
        <small>{{ t('fight.defense') }}</small>
        <DicePair :values="lastRoll ? lastRoll.fish : [1, 1]" :rolling="rolling" variant="fish" />
        <b v-if="!rolling && lastRoll">{{ lastRoll.fishTotal }}</b>
      </div>
    </div>

    <!-- actions -->
    <div v-if="phase === 'fight'" class="ff-actions">
      <q-btn unelevated rounded no-caps color="accent" text-color="dark" size="lg" class="btn-strong" icon="sync" :disable="rolling" @click="reel">
        <div class="col text-left q-ml-sm">
          <div>{{ t('fight.reel') }}</div>
          <div class="btn-hint">{{ t('fight.reelHint') }}</div>
        </div>
      </q-btn>
      <q-btn outline rounded no-caps color="white" size="lg" class="btn-strong" icon="south_west" :disable="rolling || tension === 0" @click="giveLine">
        <div class="col text-left q-ml-sm">
          <div>{{ t('fight.give') }}</div>
          <div class="btn-hint">{{ t('fight.giveHint') }}</div>
        </div>
      </q-btn>
      <div class="ff-keys gt-sm"><q-icon name="keyboard" /> {{ t('fight.keys') }}</div>
    </div>

    <!-- landing without net -->
    <div v-if="phase === 'net'" class="q-mt-md">
      <p class="gp-question">{{ t('fight.netCheck') }}</p>
      <StatTest stat="luck" @done="onNetTest" />
    </div>

    <!-- result -->
    <transition name="pop">
      <div v-if="phase === 'won' || phase === 'lost'" class="ff-result" :class="phase">
        <template v-if="phase === 'won'">
          <FishArt :id="fishId" class="ff-result-fish" />
          <h4>{{ t('fight.landed', { fish: tr(fish.name) }) }}</h4>
          <div class="ff-weight">{{ t('fight.weight', { kg: weight.toFixed(1) }) }}</div>
          <q-chip v-if="game.state.comp" dense :color="fish.counts ? 'positive' : 'blue-grey-7'" text-color="white"
            :icon="fish.counts ? 'emoji_events' : 'block'">{{ fish.counts ? t('fight.counts') : t('fight.notCounts') }}</q-chip>
          <p class="ff-release"><q-icon name="water" /> {{ t('fight.release') }}</p>
        </template>
        <template v-else>
          <q-icon name="link_off" size="42px" />
          <h4>{{ lostText }}</h4>
        </template>
        <q-btn unelevated rounded no-caps color="white" text-color="dark" size="lg" class="full-width btn-strong q-mt-sm"
          icon-right="arrow_forward" :label="t('fight.continue')" @click="finish" />
      </div>
    </transition>
  </section>
</template>

<script setup>
import { ref, computed, watch, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { FISH } from '@/data/fish'
import { useGameStore, roll2 } from '@/stores/game'
import { useProfileStore } from '@/stores/profile'
import { confetti } from '@/composables/useFx'
import { sound } from '@/composables/useSound'
import { useTr } from '@/composables/useTr'
import DicePair from './DicePair.vue'
import StatTest from './StatTest.vue'
import FishArt from './FishArt.vue'

const props = defineProps({ spec: { type: String, required: true } })
const emit = defineEmits(['done'])
const game = useGameStore()
const profile = useProfileStore()
const { tr, t } = useTr()

const fishId = game.pickFish(props.spec)
const fish = FISH[fishId]
const hidden = fish.strength >= 10 // big fish stay a mystery until landed
const fishSize = Math.min(1.6, fish.weight[1] / 12)

const stamina = ref(fish.stamina)
const tension = ref(0)
const phase = ref('strike')
const rolling = ref(false)
const lastRoll = ref(null)
const lastOutcome = ref(null)
const round = ref(0)
const weight = ref(0)
const reason = ref(null)
const root = ref(null)
const shaking = ref(false)
const netless = ref(false)

// ---------- strike mini-game: tap when the float dips ----------
const strikeState = ref('wait') // wait | dip | done
const strikeResult = ref(null)
const strikeMsg = ref('')
let dipAt = 0
let timers = []
const later = (fn, ms) => timers.push(setTimeout(fn, ms))

function startStrike () {
  strikeState.value = 'wait'
  const delay = 1200 + Math.random() * 2300
  later(() => {
    if (strikeResult.value) return
    strikeState.value = 'dip'
    dipAt = performance.now()
    sound('plop')
    profile.vibrate(40)
    later(() => { if (!strikeResult.value) resolveStrike('late') }, fish.legendary ? 650 : 900)
  }, delay)
}

function strike () {
  if (strikeResult.value) return
  if (strikeState.value !== 'dip') return resolveStrike('early')
  const rt = performance.now() - dipAt
  resolveStrike(rt < 380 ? 'perfect' : 'good')
}

function resolveStrike (kind) {
  strikeResult.value = kind
  strikeState.value = 'done'
  if (kind === 'perfect') { stamina.value -= 2; profile.vibrate([20, 30, 20]) }
  if (kind === 'early' || kind === 'late') tension.value += 1
  strikeMsg.value = t(`fight.strike_${kind}`)
  sound(kind === 'perfect' || kind === 'good' ? 'reel' : 'fail')
  later(() => { phase.value = 'fight' }, 1300)
}

function onKey (e) {
  if (e.target?.closest?.('input, textarea')) return
  if (e.code === 'Space' || e.key === ' ') {
    if (phase.value === 'strike') { e.preventDefault(); strike() } else if (phase.value === 'fight' && !rolling.value) { e.preventDefault(); reel() }
  }
  if ((e.key === 'g' || e.key === 'G') && phase.value === 'fight' && !rolling.value && tension.value > 0) giveLine()
}
// the float only starts to nibble once the player can actually see it
const arena = ref(null)
const strikeUi = ref(null)
let io = null
onMounted(() => {
  window.addEventListener('keydown', onKey)
  if (!('IntersectionObserver' in window)) return startStrike()
  io = new IntersectionObserver(([e]) => {
    if (e.isIntersecting) { io.disconnect(); io = null; startStrike() }
  }, { threshold: 1, rootMargin: '0px 0px -72px 0px' }) // 72px ≈ bottom navigation
  io.observe(strikeUi.value || arena.value)
})
onBeforeUnmount(() => { timers.forEach(clearTimeout); io?.disconnect(); window.removeEventListener('keydown', onKey) })

watch(phase, (p) => {
  if (p === 'fight' || p === 'strike') return
  nextTick(() => setTimeout(() => {
    const el = root.value?.querySelector(p === 'net' ? '.stat-test' : '.ff-result')
    el?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }, 80))
})

const bonus = computed(() => game.fightBonus(fishId))
const tensionMax = computed(() => game.tensionMax)
const staminaPct = computed(() => Math.max(0, stamina.value) / fish.stamina)
const bend = computed(() => Math.min(1, tension.value / tensionMax.value))
const tensionColor = computed(() => bend.value > 0.75 ? '#ff5a5a' : bend.value > 0.45 ? '#ffd23f' : '#e9f6f4')

const fishX = computed(() => 120 + staminaPct.value * 150)
const fishY = computed(() => 92 + (round.value % 2 ? 6 : -4))
const tip = computed(() => {
  const b = bend.value
  return { x: 200 - b * 60, y: 20 + b * 40 }
})
const rodPath = computed(() => {
  const b = bend.value
  return `M34 100 Q${110 + b * 10} ${40 - b * 10} ${tip.value.x} ${tip.value.y}`
})
const linePath = computed(() => `M${tip.value.x} ${tip.value.y} Q${(tip.value.x + fishX.value) / 2} ${70 - bend.value * 20} ${fishX.value} ${fishY.value}`)

const outcomeText = computed(() => ({
  win: t('fight.roundWin'),
  lose: t('fight.roundLose'),
  tie: t('fight.roundTie'),
  give: t('fight.gave')
}[lastOutcome.value]))

const lostText = computed(() => ({
  snapped: t('fight.snapped'),
  exhausted: t('fight.exhausted'),
  escaped: t('fight.escaped')
}[reason.value]))

function reel () {
  rolling.value = true
  sound('dice')
  const you = roll2()
  const fd = roll2()
  setTimeout(() => {
    const youTotal = you[0] + you[1] + game.state.stats.skill + bonus.value
    const fishTotal = fd[0] + fd[1] + fish.strength
    lastRoll.value = { you, fish: fd, youTotal, fishTotal }
    round.value++
    if (youTotal > fishTotal) {
      stamina.value -= 2
      lastOutcome.value = 'win'
      sound('reel')
    } else if (youTotal < fishTotal) {
      // the fish wins line, but tires itself pulling against the drag
      tension.value += 2
      stamina.value -= 1
      game.spendEnergy(1)
      profile.vibrate(25)
      sound('drag')
      lastOutcome.value = 'lose'
    } else {
      stamina.value -= 1
      lastOutcome.value = 'tie'
    }
    rolling.value = false
    evaluate()
  }, 750)
}

function giveLine () {
  tension.value = Math.max(0, tension.value - 2)
  stamina.value = Math.min(fish.stamina, stamina.value + 1)
  lastRoll.value = null
  lastOutcome.value = 'give'
  sound('drag')
  round.value++
  evaluate()
}

function evaluate () {
  if (tension.value >= tensionMax.value) return lose('snapped')
  if (game.state.stats.energy <= 0) return lose('exhausted')
  if (stamina.value <= 0) {
    weight.value = game.randomWeight(fishId)
    if (weight.value > 6 && !game.hasNet) {
      phase.value = 'net'
      return
    }
    win()
  }
}

function onNetTest (res) {
  if (res.success) { netless.value = true; win() }
  else lose('escaped')
}

function win () {
  game.addCatch(fishId, weight.value, { netless: netless.value })
  game.consumeFightModifiers()
  phase.value = 'won'
  profile.vibrate([30, 30, 60])
  sound('splash')
  later(() => sound('success'), 350)
  if (fish.legendary || weight.value >= 10) later(() => confetti(fish.legendary ? 160 : 80), 250)
}

function lose (r) {
  reason.value = r
  sound(r === 'snapped' ? 'snap' : r === 'escaped' ? 'splash' : 'fail')
  if (r === 'snapped') {
    shaking.value = true
    profile.vibrate([80, 50, 80])
    later(() => { shaking.value = false }, 500)
  }
  game.consumeFightModifiers()
  phase.value = 'lost'
}

function finish () {
  emit('done', { won: phase.value === 'won', fish: fishId, weight: weight.value, reason: reason.value })
}
</script>

<style lang="scss" scoped>
.ff-strike { position: absolute; inset: 0; display: grid; place-items: center; background: linear-gradient(180deg, rgba(143, 198, 207, .0) 0%, rgba(11, 42, 58, .15) 100%); }
.ff-float { width: 46%; max-width: 200px; overflow: visible; }
.ff-float .ripples ellipse { fill: none; stroke: #fff; stroke-opacity: .5; transform-box: fill-box; transform-origin: center; opacity: 0; }
.ff-float .float-body { transform-box: fill-box; transform-origin: 50% 100%; animation: ffBob 1.4s ease-in-out infinite; }
.ff-strike.wait .float-body { animation: ffNibble 1.1s ease-in-out infinite; }
.ff-strike.dip .float-body { animation: none; transform: translateY(16px); transition: transform .08s ease-in; }
.ff-strike.dip .ripples ellipse { animation: ffRipple .6s ease-out infinite; }
.ff-strike.dip .ripples ellipse:nth-child(2) { animation-delay: .12s; }
.ff-strike.dip .ripples ellipse:nth-child(3) { animation-delay: .24s; }
.ff-strike-now { position: absolute; top: 10px; font: 900 22px var(--font-ui); color: #fff; background: #2e8b57; padding: 4px 14px; border-radius: 99px; animation: ffNow .3s ease infinite alternate; }
.ff-strike-ui { margin-top: 4px; }
.ff-strike-btn { min-height: 64px; font-size: 20px !important; touch-action: manipulation; user-select: none; }
@keyframes ffBob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(3px); } }
@keyframes ffNibble { 0%, 70%, 100% { transform: translateY(0) rotate(0); } 75% { transform: translateY(3px) rotate(-4deg); } 85% { transform: translateY(1px) rotate(3deg); } }
@keyframes ffRipple { from { transform: scale(.5); opacity: 1; } to { transform: scale(1.6); opacity: 0; } }
@keyframes ffNow { from { transform: scale(1); } to { transform: scale(1.12); } }
.fish-fight.legendary { box-shadow: 0 0 0 2px var(--gold), 0 12px 30px rgba(233, 180, 76, .35); }
.ff-legend { font: 800 11px var(--font-ui); letter-spacing: .1em; color: var(--ink); background: var(--gold); padding: 4px 8px; border-radius: 99px; }
.ff-arena { position: relative; border-radius: 14px; overflow: hidden; background: #8fc6cf; margin: 6px 0 12px; }
.ff-svg { display: block; width: 100%; height: auto; }
.ff-fish { transition: transform .5s cubic-bezier(.3, 1.4, .5, 1); }
.ff-fish-body { transform-box: fill-box; transform-origin: center; }
.ff-fish-body.pulling { animation: thrash .25s 3; }
.ff-fish-body.tired { opacity: .75; }
@keyframes thrash { 25% { transform: rotate(-10deg) translateX(-4px); } 75% { transform: rotate(10deg) translateX(4px); } }
.ff-toast {
  position: absolute; left: 50%; top: 10px; transform: translateX(-50%);
  font: 800 13px var(--font-ui); padding: 6px 12px; border-radius: 99px; white-space: nowrap;
  animation: toastIn .35s ease;
  &.win { background: #2e8b57; color: #fff; }
  &.lose { background: #d1495b; color: #fff; }
  &.tie, &.give { background: #fffaf0; color: var(--ink); }
}
@keyframes toastIn { from { opacity: 0; transform: translate(-50%, -8px); } }
.ff-meters { display: grid; gap: 10px; }
.ff-meter-label { display: flex; justify-content: space-between; font: 700 12px var(--font-ui); opacity: .9; margin-bottom: 4px; }
.ff-segs { display: flex; gap: 4px; }
.seg { flex: 1; height: 12px; border-radius: 4px; background: #37505c; transition: background .3s; }
.seg.on { background: #ffd23f; }
.seg.on.warn { background: #ff5a5a; }
.ff-stats { display: flex; flex-wrap: wrap; gap: 6px 14px; margin: 12px 0 4px; font: 700 13px var(--font-ui); opacity: .92; .bonus { color: var(--gold); } }
.ff-dice { display: flex; align-items: center; justify-content: center; gap: 14px; margin: 12px 0; }
.ff-side { display: flex; flex-direction: column; align-items: center; gap: 4px; small { opacity: .75; font: 700 11px var(--font-ui); } b { font: 800 22px var(--font-ui); color: var(--gold); } }
.vs { font: 800 14px var(--font-ui); opacity: .6; }
.ff-actions { display: grid; grid-template-columns: 1fr; gap: 10px; margin-top: 10px; }
@media (min-width: 600px) { .ff-actions { grid-template-columns: 1fr 1fr; } }
.btn-hint { font: 600 11px/1.2 var(--font-ui); opacity: .75; }
.ff-keys { grid-column: 1 / -1; text-align: center; font: 600 12px var(--font-ui); opacity: .6; }
.ff-result {
  text-align: center; margin-top: 14px; padding: 16px; border-radius: 16px;
  background: rgba(255, 255, 255, .06);
  h4 { font: 800 20px var(--font-ui); margin: 6px 0; }
  &.won { background: radial-gradient(circle at 50% 0, rgba(233, 180, 76, .3), rgba(255, 255, 255, .04)); }
  &.lost { color: #ffd0d6; }
}
.ff-result-fish { max-width: 260px; margin: 0 auto; filter: drop-shadow(0 6px 10px rgba(0, 0, 0, .35)); animation: flop .8s ease; }
@keyframes flop { 0% { transform: scale(.6) rotate(-12deg); opacity: 0; } 60% { transform: scale(1.06) rotate(4deg); } 100% { transform: none; } }
.ff-weight { font: 800 34px var(--font-ui); color: var(--gold); }
.ff-release { font: 600 12px var(--font-ui); opacity: .8; margin: 8px 0 0; }
</style>
