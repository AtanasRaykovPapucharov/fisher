<template>
  <q-page class="page-narrow new-game">
    <header class="page-head">
      <div class="page-kicker">§ 0</div>
      <h1 class="page-title">{{ t('newGame.title') }}</h1>
      <p class="page-intro">{{ t('newGame.intro') }}</p>
    </header>

    <q-input v-model="name" outlined rounded counter :label="t('newGame.nameLabel')" maxlength="20" autocomplete="nickname" autocapitalize="words" enterkeyhint="done" class="name-input field-surface">
      <template #prepend><q-icon name="person" /></template>
    </q-input>

    <section class="game-panel q-mt-lg">
      <div class="roll-grid">
        <div v-for="s in STATS" :key="s.key" class="roll-stat" :class="s.key">
          <q-icon :name="s.icon" size="22px" class="rs-icon" />
          <div class="rs-name">{{ t(`stats.${s.key}`) }}</div>
          <div class="rs-val" :class="{ rolling }">{{ rolled ? rolled[s.key] : '–' }}</div>
          <div class="rs-desc">{{ t(`stats.${s.key}Desc`) }}</div>
        </div>
      </div>
      <div class="roll-dice">
        <DicePair :values="lastDice" :rolling="rolling" variant="dark" />
      </div>
      <p class="gp-rule text-center">{{ t('newGame.formula') }}</p>
      <div class="gp-actions roll-actions">
        <q-btn v-if="!rolled" unelevated rounded no-caps color="accent" text-color="dark" size="lg" class="btn-strong full-width"
          icon="casino" :label="t('newGame.roll')" :loading="rolling" @click="roll" />
        <template v-else>
          <q-btn outline rounded no-caps color="white" size="lg" icon="casino" :disable="rerolls === 0 || rolling"
            :label="t('newGame.reroll', { n: rerolls })" @click="reroll" />
          <q-btn unelevated rounded no-caps color="accent" text-color="dark" size="lg" class="btn-strong" icon-right="arrow_forward"
            :disable="rolling" :label="t('newGame.start')" @click="start" />
        </template>
      </div>
    </section>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useGameStore, d6 } from '@/stores/game'
import DicePair from '@/components/DicePair.vue'
import { useProfileStore } from '@/stores/profile'
import { sound } from '@/composables/useSound'

const { t } = useI18n()
const router = useRouter()
const game = useGameStore()
const profile = useProfileStore()

const STATS = [
  { key: 'skill', icon: 'pan_tool' },
  { key: 'patience', icon: 'hourglass_bottom' },
  { key: 'luck', icon: 'star' },
  { key: 'energy', icon: 'bolt' }
]
const name = ref(profile.p.name || t('newGame.defaultName'))
const rolled = ref(null)
const rolling = ref(false)
const rerolls = ref(3)
const lastDice = ref([6, 6])

function roll () {
  rolling.value = true
  sound('dice')
  setTimeout(() => {
    const e1 = d6()
    const e2 = d6()
    rolled.value = { skill: d6() + 6, patience: d6() + 6, luck: d6() + 6, energy: e1 + e2 + 12 }
    lastDice.value = [e1, e2]
    rolling.value = false
  }, 900)
}
function reroll () {
  if (rerolls.value <= 0) return
  rerolls.value--
  roll()
}
function start () {
  game.newGame((name.value || '').trim() || t('newGame.defaultName'), rolled.value)
  router.push('/play')
}
</script>

<style lang="scss" scoped>
.new-game { padding-bottom: 40px; }
.name-input :deep(.q-field__control) { font: 700 18px var(--font-ui); }
.roll-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.roll-stat {
  background: rgba(255, 255, 255, .06); border-radius: 16px; padding: 12px; position: relative;
  .rs-icon { position: absolute; top: 12px; right: 12px; opacity: .8; }
  &.skill .rs-icon { color: #7fb8ff; } &.patience .rs-icon { color: #c9a2ff; } &.luck .rs-icon { color: var(--gold); } &.energy .rs-icon { color: #ff9a7a; }
}
.rs-name { font: 800 13px var(--font-ui); text-transform: uppercase; letter-spacing: .06em; opacity: .85; }
.rs-val { font: 800 44px/1.1 var(--font-ui); color: var(--gold); &.rolling { animation: blink .2s infinite; } }
.rs-desc { font: 600 12px/1.3 var(--font-ui); opacity: .7; }
.roll-dice { display: flex; justify-content: center; margin: 16px 0 4px; }
.roll-actions { display: flex; gap: 10px; flex-wrap: wrap; > * { flex: 1 1 200px; } }
@keyframes blink { 50% { opacity: .4; } }
</style>
