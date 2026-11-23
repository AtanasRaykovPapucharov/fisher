<template>
  <q-page class="page-wide fish-page">
    <header class="page-head">
      <div class="page-kicker">{{ t('home.guideTitle') }}</div>
      <h1 class="page-title">{{ t('fish.title') }}</h1>
      <p class="page-intro">{{ t('fish.intro') }}</p>
    </header>

    <div class="fish-grid">
      <article v-for="id in GUIDE_ORDER" :key="id" class="fish-card" :class="{ secret: isSecret(id), legendary: FISH[id].legendary && !isSecret(id) }">
        <div class="fc-art">
          <FishArt :id="id" :silhouette="isSecret(id)" />
        </div>
        <div class="fc-body">
          <template v-if="!isSecret(id)">
            <div class="fc-head">
              <h2>{{ tr(FISH[id].name) }}</h2>
              <q-icon v-if="FISH[id].counts" name="emoji_events" class="fc-cup" :title="t('fish.counts')" />
            </div>
            <div class="fc-latin">{{ FISH[id].latin }}</div>
            <p>{{ tr(FISH[id].desc) }}</p>
            <dl class="fc-facts">
              <div><dt><q-icon name="restaurant" /> {{ t('fish.bait') }}</dt><dd>{{ tr(FISH[id].bait) }}</dd></div>
              <div><dt><q-icon name="schedule" /> {{ t('fish.when') }}</dt><dd>{{ tr(FISH[id].when) }}</dd></div>
              <div><dt><q-icon name="scale" /> {{ t('fish.weight') }}</dt><dd>{{ weightText(id) }}</dd></div>
            </dl>
            <div class="fc-stats">
              <div class="fc-stat"><span>{{ t('fish.strength') }}</span><q-linear-progress :value="FISH[id].strength / 15" color="negative" track-color="grey-3" rounded size="8px" /><b>{{ FISH[id].strength }}</b></div>
              <div class="fc-stat"><span>{{ t('fish.stamina') }}</span><q-linear-progress :value="FISH[id].stamina / 16" color="primary" track-color="grey-3" rounded size="8px" /><b>{{ FISH[id].stamina }}</b></div>
            </div>
          </template>
          <template v-else>
            <h2>{{ t('fish.secret') }}</h2>
            <p>{{ t('fish.secretText') }}</p>
          </template>
        </div>
      </article>
    </div>
  </q-page>
</template>

<script setup>
import { FISH, GUIDE_ORDER } from '@/data/fish'
import { useTr } from '@/composables/useTr'
import { useGameStore } from '@/stores/game'
import FishArt from '@/components/FishArt.vue'

const { tr, t } = useTr()
const game = useGameStore()
const isSecret = id => FISH[id].legendary && !game.collection.fish.includes(id)
const weightText = id => {
  const [a, b] = FISH[id].weight
  return a === b ? `${a} ${t('common.kg')}` : `${a}–${b} ${t('common.kg')}`
}
</script>

<style lang="scss" scoped>
.fish-page { padding-bottom: 40px; }
.fish-grid { display: grid; gap: 14px; grid-template-columns: repeat(auto-fill, minmax(min(100%, 340px), 1fr)); }
.fish-card { background: var(--surface); border-radius: 22px; overflow: hidden; box-shadow: 0 2px 0 rgba(11, 42, 58, .07); display: flex; flex-direction: column; }
.fc-art { background: linear-gradient(180deg, #cfe9e6 0%, #8fc6c3 100%); padding: 12px 18px; position: relative; }
.fc-art::after { content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: 18px; background: repeating-radial-gradient(circle at 10px -6px, transparent 0 10px, rgba(255, 255, 255, .25) 10px 11px); }
.fc-body { padding: 14px 16px 16px; h2 { margin: 0; font: 800 20px var(--font-ui); color: var(--heading); } p { font: 15px/1.55 var(--font-story); color: var(--text); margin: 8px 0; } }
.fc-head { display: flex; align-items: center; justify-content: space-between; }
.fc-cup { color: var(--sun); font-size: 22px; }
.fc-latin { font: italic 13px var(--font-story); color: var(--muted); }
.fc-facts { margin: 8px 0; display: grid; gap: 6px; div { display: grid; grid-template-columns: 96px 1fr; gap: 8px; } dt { font: 800 12px var(--font-ui); color: var(--teal); display: flex; gap: 4px; align-items: center; } dd { margin: 0; font: 600 13.5px var(--font-ui); } }
.fc-stats { display: grid; gap: 6px; margin-top: 8px; }
.fc-stat { display: grid; grid-template-columns: 96px 1fr 24px; align-items: center; gap: 8px; span { font: 700 12px var(--font-ui); color: var(--muted); } b { font: 800 14px var(--font-ui); text-align: right; } }
.secret .fc-art { background: linear-gradient(180deg, #1d3542, #0b2a3a); }
.secret .fc-body { background: #0f2633; color: #a9c3c8; flex: 1; h2 { color: var(--gold); } p { color: #a9c3c8; } }
.legendary { box-shadow: 0 0 0 3px var(--gold), 0 10px 26px rgba(233, 180, 76, .3); }
</style>
