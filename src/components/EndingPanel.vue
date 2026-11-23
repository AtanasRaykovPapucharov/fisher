<template>
  <section class="ending">
    <div class="end-badge" :class="tierKey">
      <q-icon :name="tier.icon" size="44px" />
    </div>
    <h2 class="end-title">{{ tr(tier.title) }}</h2>
    <p class="end-text">{{ tr(tier.text) }}</p>

    <div class="end-score">
      <small>{{ t('ending.yourScore') }}</small>
      <strong>{{ game.score.toFixed(1) }} <span>{{ t('common.kg') }}</span></strong>
    </div>

    <h3 class="end-sub">{{ t('ending.standings') }}</h3>
    <ol class="end-table">
      <li v-for="row in standings" :key="row.id" :class="{ me: row.me, dq: row.dq }">
        <span class="pos">{{ row.dq ? '—' : row.place }}</span>
        <span class="team">{{ row.label }}</span>
        <span class="kg">{{ row.dq ? t('ending.dq') : row.kg.toFixed(1) + ' ' + t('common.kg') }}</span>
        <q-icon v-if="!row.dq && row.place === 1" name="emoji_events" class="cup" />
      </li>
    </ol>

    <div v-if="compCatches.length" class="end-catches">
      <h3 class="end-sub">{{ t('ending.fishCaught') }}</h3>
      <div class="end-fish-grid">
        <div v-for="(c, i) in compCatches" :key="i" class="end-fish" :class="{ counts: c.counts }">
          <FishArt :id="c.fish" />
          <b>{{ c.weight.toFixed(1) }} {{ t('common.kg') }}</b>
          <small>{{ tr(FISH[c.fish].name) }}</small>
        </div>
      </div>
    </div>

    <div class="end-epilogue">
      <p v-for="(e, i) in epilogue" :key="i">{{ tr(e.text) }}</p>
    </div>

    <div class="end-actions">
      <q-btn unelevated rounded no-caps color="accent" text-color="dark" size="lg" class="btn-strong" icon="replay" :label="t('ending.playAgain')" to="/new" />
      <q-btn outline rounded no-caps color="primary" size="lg" icon="style" :label="t('ending.viewCards')" to="/cards" />
    </div>
  </section>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useGameStore } from '@/stores/game'
import { useProfileStore } from '@/stores/profile'
import { confetti } from '@/composables/useFx'
import { sound } from '@/composables/useSound'
import { useTr } from '@/composables/useTr'
import { RIVALS, TIERS, EPILOGUE } from '@/data/endings'
import { FISH } from '@/data/fish'
import FishArt from './FishArt.vue'

const game = useGameStore()
const profile = useProfileStore()
const { tr, t } = useTr()

const standings = computed(() => {
  const dq = !!game.state.flags.goliathDQ
  const rows = RIVALS.map(r => ({ id: r.id, label: tr(r.name), kg: r.kg, dq: r.id === 'goliath' && dq }))
  rows.push({ id: 'me', label: t('ending.yourTeam', { name: game.state.name }), kg: game.score, me: true })
  const valid = rows.filter(r => !r.dq).sort((a, b) => b.kg - a.kg)
  valid.forEach((r, i) => { r.place = i + 1 })
  return [...valid, ...rows.filter(r => r.dq)]
})

const myPlace = computed(() => standings.value.find(r => r.me).place)

const tierKey = computed(() => {
  if (game.state.flags.kingFree) return 'legend'
  if (myPlace.value === 1) return 'champion'
  if (myPlace.value <= 3) return 'podium'
  return 'angler'
})
const tier = computed(() => TIERS[tierKey.value])
const epilogue = computed(() => EPILOGUE.filter(e => game.check(e.if)))
const compCatches = computed(() => game.state.catches.filter(c => c.comp))

onMounted(() => {
  if (myPlace.value === 1) game.applyEffects([{ card: 'silverCarp' }])
  // record the ending in the profile only once per playthrough
  if (!game.state.flags._endingRecorded) {
    game.state.flags._endingRecorded = true
    profile.onEnding(tierKey.value, game.score)
  }
  if (['legend', 'champion', 'podium'].includes(tierKey.value)) setTimeout(() => sound('fanfare'), 300)
  if (['legend', 'champion', 'podium'].includes(tierKey.value)) setTimeout(() => confetti(tierKey.value === 'podium' ? 70 : 150), 400)
})
</script>

<style lang="scss" scoped>
.ending { text-align: center; }
.end-badge {
  width: 92px; height: 92px; border-radius: 50%; margin: 0 auto 8px; display: grid; place-items: center;
  color: #fff; background: var(--teal); box-shadow: 0 0 0 6px rgba(233, 180, 76, .35);
  animation: pulse 2.4s ease-in-out infinite;
  &.legend { background: linear-gradient(135deg, #c98f2a, #ffe08a); color: #5a3d10; }
  &.champion { background: linear-gradient(135deg, #b0b8c0, #ffffff); color: #2a3a4a; }
  &.podium { background: linear-gradient(135deg, #c9875a, #f3c39a); color: #4a2a10; }
}
@keyframes pulse { 50% { box-shadow: 0 0 0 14px rgba(233, 180, 76, .12); } }
.end-title { font: 800 30px/1.1 var(--font-ui); color: var(--heading); margin: 8px 0; }
.end-text { font: 17px/1.7 var(--font-story); text-align: left; }
.end-score {
  display: inline-flex; flex-direction: column; padding: 12px 26px; border-radius: 18px; background: var(--ink); color: #fff; margin: 8px 0 18px;
  small { font: 700 12px var(--font-ui); opacity: .75; }
  strong { font: 800 38px/1.1 var(--font-ui); color: var(--gold); span { font-size: 18px; } }
}
.end-sub { font: 800 14px var(--font-ui); text-transform: uppercase; letter-spacing: .08em; margin: 18px 0 10px; color: var(--teal); }
.end-table {
  list-style: none; padding: 0; margin: 0; text-align: left; display: grid; gap: 6px;
  li { display: grid; grid-template-columns: 34px 1fr auto 20px; gap: 8px; align-items: center; background: var(--surface-2); border-radius: 12px; padding: 10px 12px; font: 600 14px var(--font-ui); }
  .pos { font: 800 16px var(--font-ui); color: var(--teal); }
  .kg { font-weight: 800; }
  .me { background: var(--gold); color: #2a1a00; .pos { color: #2a1a00; } }
  .dq { opacity: .55; text-decoration: line-through; }
  .cup { color: var(--sun); }
}
.end-fish-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); gap: 8px; }
.end-fish { background: var(--surface-2); border-radius: 12px; padding: 6px; opacity: .7; b { display: block; font: 800 15px var(--font-ui); } small { font: 600 11px var(--font-ui); } &.counts { opacity: 1; box-shadow: inset 0 0 0 2px #2e8b57; } }
.end-epilogue { text-align: left; margin-top: 18px; p { font: italic 16px/1.7 var(--font-story); } }
.end-actions { display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; margin-top: 16px; }
</style>
