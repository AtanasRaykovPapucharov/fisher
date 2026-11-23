<template>
  <article class="game-card" :class="[`r-${card?.rarity || 'common'}`, { 'is-unknown': unknown, 'is-compact': compact }]">
    <div class="gc-inner">
      <template v-if="!unknown && card">
        <header class="gc-head">
          <span class="gc-type">{{ t(`cards.types.${card.type}`) }}</span>
          <span class="gc-rarity" :title="t(`cards.rarity.${card.rarity}`)">
            <q-icon v-for="n in stars" :key="n" name="star" size="12px" />
          </span>
        </header>
        <div class="gc-art">
          <TackleIcon :id="card.art" source="card" size="100%" />
        </div>
        <h3 class="gc-name">{{ tr(card.name) }}</h3>
        <p v-if="!compact" class="gc-text">{{ tr(card.text) }}</p>
        <footer class="gc-bonus">{{ tr(card.bonusText) }}</footer>
      </template>
      <template v-else>
        <div class="gc-unknown">
          <q-icon name="help_outline" size="40px" />
          <span>{{ t('cards.unknown') }}</span>
        </div>
      </template>
    </div>
  </article>
</template>

<script setup>
import { computed } from 'vue'
import { CARDS } from '@/data/cards'
import { useTr } from '@/composables/useTr'
import TackleIcon from './TackleIcon.vue'

const props = defineProps({
  id: { type: String, required: true },
  unknown: { type: Boolean, default: false },
  compact: { type: Boolean, default: false }
})
const { tr, t } = useTr()
const card = computed(() => CARDS[props.id])
const stars = computed(() => ({ common: 1, rare: 2, epic: 3, legendary: 4 }[card.value?.rarity] || 1))
</script>

<style lang="scss" scoped>
.game-card {
  --frame: linear-gradient(145deg, #b9c2c9, #eef1f3 45%, #8d99a4);
  padding: 4px;
  border-radius: 16px;
  background: var(--frame);
  box-shadow: 0 8px 20px rgba(11, 42, 58, .18);
  aspect-ratio: 5 / 7;
  width: 100%;
  transition: transform .2s ease, box-shadow .2s ease;
  &.r-rare { --frame: linear-gradient(145deg, #2f7fbf, #9fd3ff 45%, #1f4f8f); }
  &.r-epic { --frame: linear-gradient(145deg, #7b3fbf, #e0b3ff 45%, #4a1f8f); }
  &.r-legendary { --frame: linear-gradient(145deg, #c98f2a, #fff0b3 40%, #b0701a 70%, #ffe08a); }
  &.is-unknown { --frame: repeating-linear-gradient(45deg, #24414f 0 8px, #1d3542 8px 16px); }
}
.gc-inner {
  height: 100%;
  border-radius: 12px;
  background: linear-gradient(180deg, #fffaf0, #f3ead6);
  display: flex; flex-direction: column;
  padding: 8px 10px 10px;
  overflow: hidden;
}
.gc-head { display: flex; justify-content: space-between; align-items: center; }
.gc-type {
  font: 800 10px/1 var(--font-ui); letter-spacing: .08em; text-transform: uppercase;
  color: #fff; background: var(--ink); padding: 4px 7px; border-radius: 99px;
}
.gc-rarity { color: var(--gold); display: inline-flex; }
.gc-art {
  flex: none; aspect-ratio: 16 / 11;
  margin: 6px 0;
  border-radius: 10px;
  background: radial-gradient(circle at 50% 40%, #fff 0, #e7f1ef 70%);
  display: grid; place-items: center;
  padding: 6px; overflow: hidden;
  > * { height: 100% !important; width: auto !important; aspect-ratio: 1; max-width: 100%; }
}
.gc-name { font: 800 15px/1.15 var(--font-ui); margin: 2px 0 4px; color: var(--ink); }
.gc-text { font: italic 12.5px/1.35 var(--font-story); color: #4a4a40; margin: 0 0 6px; display: -webkit-box; -webkit-line-clamp: 4; -webkit-box-orient: vertical; overflow: hidden; flex: 1 1 auto; min-height: 0; }
.gc-bonus {
  font: 700 11.5px/1.2 var(--font-ui); color: var(--teal);
  border-top: 1px dashed #d8ccb0; padding-top: 6px; margin-top: auto;
}
.is-compact {
  .gc-art { aspect-ratio: 1; }
  .gc-name { font-size: 13px; }
  .gc-bonus { font-size: 10.5px; }
}
.gc-unknown {
  flex: 1; display: grid; place-items: center; align-content: center; gap: 6px;
  color: #6f8a93; font: 700 12px var(--font-ui); text-align: center;
}
.is-unknown .gc-inner { background: #0f2633; }
</style>
