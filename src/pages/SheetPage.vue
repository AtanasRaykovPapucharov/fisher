<template>
  <q-page class="page-narrow sheet-page">
    <header class="page-head">
      <div class="page-kicker">{{ game.state.started ? game.state.name : '—' }}</div>
      <h1 class="page-title">{{ t('sheet.title') }}</h1>
    </header>

    <div v-if="!game.state.started" class="text-center q-pa-lg">
      <p>{{ t('play.noGameText') }}</p>
      <q-btn unelevated rounded no-caps color="accent" text-color="dark" size="lg" icon="casino" :label="t('play.create')" to="/new" />
    </div>

    <template v-else>
      <section class="sheet-block">
        <h2>{{ t('sheet.stats') }}</h2>
        <div class="stat-grid">
          <div v-for="s in STATS" :key="s.key" class="stat-card">
            <q-icon :name="s.icon" size="22px" :style="{ color: s.color }" />
            <span class="sc-name">{{ t(`stats.${s.key}`) }}</span>
            <span class="sc-val">{{ game.state.stats[s.key] }}<small>/{{ s.key === 'energy' ? game.state.initial.energy : game.state.initial[s.key] }}</small></span>
            <q-linear-progress :value="game.state.stats[s.key] / Math.max(1, (s.key === 'energy' ? game.state.initial.energy : game.state.initial[s.key] + 3))" rounded size="6px" color="primary" track-color="grey-3" />
          </div>
        </div>
        <div class="bonus-line">
          <q-chip dense icon="phishing" class="chip-soft">{{ t('sheet.fightBonus', { n: game.fightBonus('') }) }}</q-chip>
          <q-chip dense icon="gesture" class="chip-soft">{{ t('sheet.tensionMax', { n: game.tensionMax }) }}</q-chip>
          <q-chip dense icon="payments" class="chip-soft">{{ game.state.coins }} {{ t('shop.price', { n: '' }).trim() }}</q-chip>
          <q-chip v-if="game.state.peg" dense icon="map" class="chip-soft">{{ tr(PEGS[game.state.peg].name) }}</q-chip>
        </div>
      </section>

      <section class="sheet-block">
        <h2>{{ t('sheet.items') }}</h2>
        <p v-if="!game.state.items.length" class="muted">{{ t('sheet.noItems') }}</p>
        <div class="items">
          <div v-for="id in game.state.items" :key="id" class="item">
            <TackleIcon v-if="ITEMS[id].tackle" :id="ITEMS[id].tackle" size="52px" class="item-art" />
            <div v-else class="item-art item-art--icon"><q-icon :name="ITEMS[id].icon" size="28px" /></div>
            <div class="item-body">
              <b>{{ tr(ITEMS[id].name) }}</b>
              <small>{{ tr(ITEMS[id].bonusText) }}</small>
            </div>
            <q-btn v-if="ITEMS[id].bonus?.consumable" unelevated rounded no-caps dense color="accent" text-color="dark" :label="t('sheet.use')" class="q-px-md" @click="use(id)" />
          </div>
        </div>
      </section>

      <section class="sheet-block">
        <h2>{{ t('sheet.catches') }}</h2>
        <div v-if="game.state.comp" class="score-pill"><q-icon name="emoji_events" /> {{ t('sheet.score', { kg: game.score.toFixed(1) }) }}</div>
        <p v-if="!game.state.catches.length" class="muted">{{ t('sheet.noCatches') }}</p>
        <div class="catches">
          <div v-for="(c, i) in [...game.state.catches].reverse()" :key="i" class="catch" :class="{ counts: c.counts }">
            <FishArt :id="c.fish" class="catch-art" />
            <div>
              <b>{{ tr(FISH[c.fish].name) }}</b>
              <small>{{ c.weight.toFixed(1) }} {{ t('common.kg') }}<template v-if="c.hour !== null"> · {{ t('sheet.hour', { h: c.hour }) }}</template></small>
            </div>
          </div>
        </div>
      </section>

      <section class="sheet-block">
        <h2>{{ t('cards.hand') }}</h2>
        <div class="mini-cards">
          <GameCard v-for="id in game.state.cards" :key="id" :id="id" compact />
        </div>
      </section>
    </template>
  </q-page>
</template>

<script setup>
import { useQuasar } from 'quasar'
import { useGameStore } from '@/stores/game'
import { useTr } from '@/composables/useTr'
import { ITEMS } from '@/data/items'
import { FISH, PEGS } from '@/data/fish'
import TackleIcon from '@/components/TackleIcon.vue'
import FishArt from '@/components/FishArt.vue'
import GameCard from '@/components/GameCard.vue'

const $q = useQuasar()
const game = useGameStore()
const { tr, t } = useTr()
const STATS = [
  { key: 'skill', icon: 'pan_tool', color: '#2f7fbf' },
  { key: 'patience', icon: 'hourglass_bottom', color: '#8e5ad1' },
  { key: 'luck', icon: 'star', color: '#e9a400' },
  { key: 'energy', icon: 'bolt', color: '#e4572e' }
]
function use (id) {
  const ch = game.useItem(id)
  const e = ch.find(c => c.stat === 'energy')
  $q.notify({ message: `+${e ? e.value : 0} ${t('stats.energy')}`, color: 'positive', icon: 'bolt' })
}
</script>

<style lang="scss" scoped>
.sheet-page { padding-bottom: 40px; }
.sheet-block { background: var(--surface); border-radius: 22px; padding: 16px; margin-bottom: 14px; h2 { margin: 0 0 10px; font: 800 14px var(--font-ui); text-transform: uppercase; letter-spacing: .08em; color: var(--teal); } }
.stat-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.stat-card { background: var(--surface-3); border-radius: 14px; padding: 10px 12px; display: grid; grid-template-columns: auto 1fr auto; gap: 4px 8px; align-items: center; .q-linear-progress { grid-column: 1 / -1; } }
.sc-name { font: 700 13px var(--font-ui); }
.sc-val { font: 800 22px var(--font-ui); small { font-size: 12px; opacity: .55; } }
.bonus-line { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 8px; .q-chip { box-shadow: inset 0 0 0 1px var(--border); font-weight: 700; } }
.muted { color: var(--muted); margin: 0; }
.items { display: grid; gap: 8px; }
.item { display: flex; align-items: center; gap: 10px; background: var(--surface-3); border-radius: 14px; padding: 8px 10px; }
.item-art { border-radius: 10px; background: var(--surface); flex: none; }
.item-art--icon { width: 52px; height: 52px; display: grid; place-items: center; color: var(--sun); }
.item-body { flex: 1; b { display: block; font: 800 15px var(--font-ui); } small { font: 700 12px var(--font-ui); color: var(--teal); } }
.score-pill { display: inline-flex; align-items: center; gap: 6px; background: var(--ink); color: var(--gold); font: 800 15px var(--font-ui); padding: 8px 14px; border-radius: 99px; margin-bottom: 10px; }
.catches { display: grid; gap: 8px; grid-template-columns: repeat(auto-fill, minmax(min(100%, 200px), 1fr)); }
.catch { display: flex; gap: 8px; align-items: center; background: var(--surface-3); border-radius: 14px; padding: 6px 10px 6px 6px; b { display: block; font: 800 14px var(--font-ui); } small { font: 600 12px var(--font-ui); color: var(--muted); } &.counts { box-shadow: inset 0 0 0 2px #2e8b57; } }
.catch-art { width: 84px; flex: none; }
.mini-cards { display: grid; gap: 10px; grid-template-columns: repeat(auto-fill, minmax(130px, 1fr)); }
</style>
