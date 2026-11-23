<template>
  <div class="stat-bar" role="group" :aria-label="t('sheet.stats')">
    <button v-for="s in STATS" :key="s.key" type="button" class="sb-chip" :class="[s.key, { flash: flashing[s.key] }]" @click="showInfo(s.key)">
      <q-icon :name="s.icon" size="16px" />
      <b>{{ game.state.stats[s.key] }}</b>
      <span class="sb-label">{{ t(`stats.${s.key}`) }}</span>
    </button>
    <button type="button" class="sb-chip coins" @click="$router.push('/sheet')">
      <q-icon name="payments" size="16px" />
      <b>{{ game.state.coins }}</b>
    </button>
    <div v-if="game.state.comp" class="sb-clock" :aria-label="`${t('stats.hours')} ${game.state.hours}`">
      <q-circular-progress :value="game.state.hours" :max="100" size="34px" :thickness="0.22" color="accent" track-color="blue-grey-8" show-value class="text-white">
        <span class="sb-clock-val">{{ game.state.hours }}</span>
      </q-circular-progress>
      <span class="sb-label">/100 {{ t('stats.hoursShort') }}</span>
    </div>
  </div>
</template>

<script setup>
import { reactive, watch } from 'vue'
import { useQuasar } from 'quasar'
import { useGameStore } from '@/stores/game'
import { useI18n } from 'vue-i18n'

const game = useGameStore()
const { t } = useI18n()
const $q = useQuasar()

const STATS = [
  { key: 'skill', icon: 'pan_tool' },
  { key: 'patience', icon: 'hourglass_bottom' },
  { key: 'luck', icon: 'star' },
  { key: 'energy', icon: 'bolt' }
]

const flashing = reactive({})
watch(() => ({ ...game.state.stats }), (n, o) => {
  for (const k of Object.keys(n)) {
    if (o && n[k] !== o[k]) {
      flashing[k] = true
      setTimeout(() => { flashing[k] = false }, 900)
    }
  }
})

function showInfo (key) {
  $q.notify({ message: `${t(`stats.${key}`)}: ${t(`stats.${key}Desc`)}`, icon: STATS.find(s => s.key === key).icon, color: 'secondary', timeout: 2500 })
}
</script>

<style lang="scss" scoped>
.stat-bar {
  display: flex; gap: 6px; align-items: center; overflow-x: auto; scrollbar-width: none;
  padding: 8px 12px; margin: 0 -12px;
  &::-webkit-scrollbar { display: none; }
}
.sb-chip {
  all: unset; cursor: pointer; flex: none;
  display: inline-flex; align-items: center; gap: 5px;
  padding: 6px 10px; border-radius: 99px;
  background: var(--surface-2); color: var(--heading);
  box-shadow: 0 1px 0 rgba(11, 42, 58, .12), inset 0 0 0 1px var(--border);
  font: 600 12px var(--font-ui);
  b { font: 800 15px var(--font-ui); }
  &:focus-visible { outline: 2px solid var(--teal); }
  &.skill .q-icon { color: #2f7fbf; }
  &.patience .q-icon { color: #8e5ad1; }
  &.luck .q-icon { color: #e9a400; }
  &.energy .q-icon { color: #e4572e; }
  &.coins .q-icon { color: #2e8b57; }
  &.flash { animation: flash .9s ease; }
}
.sb-label { opacity: .7; }
@media (max-width: 420px) { .sb-chip .sb-label { display: none; } }
.sb-clock { display: inline-flex; align-items: center; gap: 4px; margin-left: auto; padding-left: 6px; flex: none; font: 700 12px var(--font-ui); color: var(--heading); }
.sb-clock :deep(.q-circular-progress) { background: var(--ink); border-radius: 50%; }
.sb-clock-val { font: 800 11px var(--font-ui); }
@media (max-width: 480px) { .sb-clock .sb-label { display: none; } .stat-bar { gap: 4px; } .sb-chip { padding: 6px 8px; } }
@keyframes flash { 30% { transform: scale(1.15); background: var(--gold); } }
</style>
