<template>
  <q-page class="play-page">
    <!-- no game yet -->
    <div v-if="!game.state.started" class="page-narrow empty-state">
      <SceneArt :art="{ time: 'dawn', parts: ['mist', 'reeds', 'float'] }" />
      <h1>{{ t('play.noGameTitle') }}</h1>
      <p>{{ t('play.noGameText') }}</p>
      <q-btn unelevated rounded no-caps color="accent" text-color="dark" size="lg" class="btn-strong" icon="casino" :label="t('play.create')" to="/new" />
    </div>

    <template v-else-if="sec">
      <div class="stat-sticky">
        <div class="page-narrow"><StatBar /></div>
      </div>

      <transition name="page-turn" mode="out-in">
        <article :key="game.state.section" class="page-narrow section">
          <div class="sec-meta">
            <span class="sec-chapter">{{ t('play.chapter', { n: sec.chapter }) }} · {{ tr(CHAPTERS[sec.chapter]) }}</span>
            <span class="sec-num">{{ t('play.section', { n: game.state.section }) }}</span>
          </div>
          <h1 class="sec-title">{{ tr(sec.title) }}</h1>

          <SceneArt :art="sec.art" class="sec-art" />

          <div class="story-text">
            <p v-for="(p, i) in paragraphs" :key="i" :class="{ dropcap: i === 0 }">{{ tr(p) }}</p>
          </div>

          <TipBox v-if="sec.tip" :id="sec.tip" class="q-mt-lg" />

          <div v-if="sec.tackle?.length" class="gear-strip">
            <div class="gear-title">{{ t('play.gearTitle') }}</div>
            <div class="gear-list">
              <button v-for="id in sec.tackle" :key="id" type="button" class="gear-chip" @click="openTackle(id)">
                <TackleIcon :id="id" size="40px" />
                <span>{{ tr(tackleById(id)?.name) }}</span>
              </button>
            </div>
          </div>

          <!-- interactive step -->
          <div v-if="step" class="step-wrap" :key="`${game.state.section}-${game.state.stepIndex}`">
            <StatTest v-if="step.type === 'test'" :stat="step.stat" :label="step.label" @done="onStepDone" />
            <FishFight v-else-if="step.type === 'fight'" :spec="step.fish" @done="onStepDone" />
            <EventDraw v-else-if="step.type === 'event'" @done="onStepDone" />
            <PegDraw v-else-if="step.type === 'peg'" @done="onStepDone" />
            <ShopPanel v-else-if="step.type === 'shop'" @done="onStepDone" />
          </div>

          <!-- ending -->
          <EndingPanel v-else-if="sec.ending" class="q-mt-xl" />

          <!-- choices -->
          <nav v-else-if="choices.length" class="choices" :aria-label="t('play.whatNow')">
            <h2 class="choices-title">{{ t('play.whatNow') }}</h2>
            <button v-for="(c, i) in choices" :key="i" type="button" class="choice"
              :class="{ locked: !c.ok, test: !!c.test }" :disabled="!c.ok" @click="choose(c)">
              <span class="choice-num">{{ c.ok ? i + 1 : '' }}<q-icon v-if="!c.ok" name="lock" size="16px" /></span>
              <span class="choice-body">
                <span class="choice-label">{{ tr(c.label) }}</span>
                <span v-if="!c.ok && c.need" class="choice-need">{{ t('play.requires', { what: c.need }) }}</span>
                <span v-else-if="c.test" class="choice-need test"><q-icon name="casino" size="14px" /> {{ t('test.title', { stat: t(`stats.${c.test.stat}`) }) }}</span>
              </span>
              <q-icon :name="c.ok ? 'arrow_forward' : 'lock'" class="choice-arrow" />
            </button>
          </nav>
        </article>
      </transition>

      <!-- test triggered by a choice -->
      <q-dialog v-model="testOpen" persistent :maximized="$q.screen.lt.sm" transition-show="slide-up">
        <div class="test-dialog">
          <StatTest v-if="pendingTest" :stat="pendingTest.stat" :label="pendingChoice?.label" @done="onChoiceTest" />
        </div>
      </q-dialog>

      <TackleDialog v-model="tackleOpen" :id="tackleId" />
    </template>
  </q-page>
</template>

<script setup>
import { ref, computed, nextTick } from 'vue'
import { useQuasar } from 'quasar'
import { useGameStore } from '@/stores/game'
import { useTr } from '@/composables/useTr'
import { STORY, CHAPTERS } from '@/data/story'
import { CARDS } from '@/data/cards'
import { ITEMS } from '@/data/items'
import { tackleById } from '@/data/tackle'
import SceneArt from '@/components/SceneArt.vue'
import StatBar from '@/components/StatBar.vue'
import TipBox from '@/components/TipBox.vue'
import TackleIcon from '@/components/TackleIcon.vue'
import TackleDialog from '@/components/TackleDialog.vue'
import StatTest from '@/components/StatTest.vue'
import FishFight from '@/components/FishFight.vue'
import EventDraw from '@/components/EventDraw.vue'
import PegDraw from '@/components/PegDraw.vue'
import ShopPanel from '@/components/ShopPanel.vue'
import EndingPanel from '@/components/EndingPanel.vue'

const $q = useQuasar()
const game = useGameStore()
const { tr, t } = useTr()

const sec = computed(() => STORY[game.state.section])
const paragraphs = computed(() => (sec.value?.text || []).filter(p => game.check(p.if)))
const step = computed(() => (sec.value?.steps || [])[game.state.stepIndex] || null)

// ---------- choices ----------
function describe (cond) {
  if (!cond) return null
  if (cond.card) return tr(CARDS[cond.card]?.name)
  if (cond.item) return tr(ITEMS[cond.item]?.name)
  if (cond.itemBonus === 'mat') return tr(ITEMS.mat.name)
  if (cond.any) return cond.any.map(describe).filter(Boolean).join(' / ') || null
  if (cond.all) return cond.all.map(describe).filter(Boolean).join(' + ') || null
  return null
}

const choices = computed(() => (sec.value?.choices || [])
  .map(c => ({ ...c, ok: game.check(c.if), need: describe(c.if) }))
  // hide locked choices that depend only on hidden flags
  .filter(c => c.ok || c.need))

// ---------- navigation ----------
function notifyChanges (changes) {
  const shown = changes.filter(c => c.type !== 'card')
  if (!shown.length) return
  const sign = v => (v > 0 ? `+${v}` : `${v}`)
  const parts = shown.map(c => {
    if (c.type === 'stat') return `${sign(c.value)} ${t(`stats.${c.stat}`)}`
    if (c.type === 'item') return `🎒 ${tr(ITEMS[c.id]?.name)}`
    if (c.type === 'coins') return `${sign(c.value)} ${t('stats.coins')}`
    if (c.type === 'nextFight') return `${sign(c.value)} ${t('fight.title')}`
    if (c.type === 'nextWeight') return `+${Math.round(c.value * 100)}% ${t('common.kg')}`
    return ''
  }).filter(Boolean)
  const negative = shown.every(c => (c.value ?? 1) < 0)
  $q.notify({ message: parts.join(' · '), color: negative ? 'negative' : 'positive', icon: negative ? 'trending_down' : 'trending_up' })
}

function go (to, effects = []) {
  const changes = game.enter(to, effects)
  notifyChanges(changes)
  nextTick(() => window.scrollTo({ top: 0, behavior: 'smooth' }))
}

const testOpen = ref(false)
const pendingChoice = ref(null)
const pendingTest = computed(() => pendingChoice.value?.test)

function choose (c) {
  if (!c.ok) return
  if (c.test) {
    pendingChoice.value = c
    testOpen.value = true
    return
  }
  go(c.to, c.effects || [])
}

function onChoiceTest (res) {
  const tst = pendingTest.value
  testOpen.value = false
  const to = res.success ? tst.success : tst.fail
  const eff = [...(pendingChoice.value.effects || []), ...((res.success ? tst.successEffects : tst.failEffects) || [])]
  pendingChoice.value = null
  go(to, eff)
}

function onStepDone (res = {}) {
  const s = step.value
  if (s.type === 'test' && (s.success || s.fail)) return go(res.success ? s.success : s.fail)
  if (s.type === 'fight' && (s.win || s.lose)) return go(res.won ? s.win : s.lose)
  game.completeStep(res)
}

// ---------- tackle dialog ----------
const tackleOpen = ref(false)
const tackleId = ref(null)
function openTackle (id) {
  tackleId.value = id
  tackleOpen.value = true
}
</script>

<style lang="scss" scoped>
.play-page { padding-bottom: 40px; }
.stat-sticky {
  position: sticky; top: 0; z-index: 5;
  background: rgba(251, 246, 234, .92); backdrop-filter: blur(8px);
  border-bottom: 1px solid rgba(11, 42, 58, .06);
}
.section { padding-top: 14px; }
.sec-meta { display: flex; justify-content: space-between; align-items: baseline; gap: 10px; }
.sec-chapter { font: 800 11px var(--font-ui); text-transform: uppercase; letter-spacing: .1em; color: var(--teal); }
.sec-num { font: 800 14px var(--font-ui); color: var(--sun); background: var(--ink); padding: 3px 10px; border-radius: 99px; flex: none; }
.sec-title { font: 800 clamp(26px, 6vw, 38px)/1.1 var(--font-ui); color: var(--ink); margin: 6px 0 14px; letter-spacing: -.01em; }
.sec-art { box-shadow: 0 10px 30px rgba(11, 42, 58, .18); }
.story-text { margin-top: 18px; }
.gear-strip { margin-top: 18px; }
.gear-title { font: 800 11px var(--font-ui); text-transform: uppercase; letter-spacing: .1em; color: #6a7a7f; margin-bottom: 8px; }
.gear-list { display: flex; gap: 8px; overflow-x: auto; padding-bottom: 6px; scrollbar-width: thin; }
.gear-chip {
  all: unset; cursor: pointer; flex: none; display: inline-flex; align-items: center; gap: 8px;
  background: #fff; border-radius: 14px; padding: 6px 12px 6px 6px; font: 700 13px var(--font-ui); color: var(--ink);
  box-shadow: 0 1px 0 rgba(11, 42, 58, .1), inset 0 0 0 1px rgba(11, 42, 58, .06);
  transition: transform .15s;
  &:hover { transform: translateY(-2px); }
  &:focus-visible { outline: 2px solid var(--teal); }
}
.step-wrap { margin-top: 22px; }
.choices { margin-top: 26px; display: grid; gap: 10px; }
.choices-title { font: 800 13px var(--font-ui); text-transform: uppercase; letter-spacing: .1em; color: var(--teal); margin: 0 0 2px; }
.choice {
  all: unset; box-sizing: border-box; cursor: pointer;
  display: flex; align-items: center; gap: 12px;
  min-height: 60px; padding: 12px 14px; border-radius: 16px;
  background: #fff; color: var(--ink);
  box-shadow: 0 2px 0 rgba(11, 42, 58, .12), inset 0 0 0 1.5px rgba(11, 42, 58, .1);
  transition: transform .15s ease, box-shadow .15s ease, background .15s;
  &:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 6px 16px rgba(11, 42, 58, .14), inset 0 0 0 2px var(--teal); }
  &:active:not(:disabled) { transform: translateY(0); }
  &:focus-visible { outline: 3px solid var(--sun); outline-offset: 2px; }
  &.locked { cursor: not-allowed; background: #f1ece0; color: #8a8a80; box-shadow: inset 0 0 0 1.5px dashed rgba(0, 0, 0, .08); }
}
.choice-num {
  flex: none; width: 32px; height: 32px; border-radius: 50%; display: grid; place-items: center;
  background: var(--ink); color: var(--gold); font: 800 15px var(--font-ui);
  .locked & { background: #d8d2c4; color: #8a8a80; }
}
.choice-body { flex: 1; display: flex; flex-direction: column; gap: 3px; }
.choice-label { font: 700 16px/1.35 var(--font-ui); }
.choice-need { font: 700 12px var(--font-ui); color: #a3283a; &.test { color: var(--teal); display: inline-flex; align-items: center; gap: 4px; } }
.choice-arrow { color: var(--teal); flex: none; .locked & { color: #b0a890; } }
.empty-state { text-align: center; padding-top: 24px; h1 { font: 800 28px var(--font-ui); margin: 18px 0 6px; } p { font: 17px var(--font-story); } }
.test-dialog { width: 520px; max-width: 100vw; padding: 12px; display: flex; align-items: center; }
</style>
