<template>
  <q-dialog v-model="open" persistent transition-show="scale" transition-hide="fade" @hide="next">
    <div class="card-reveal">
      <div class="cr-rays" aria-hidden="true" />
      <div class="cr-title">{{ t('play.newCard') }}</div>
      <div class="cr-card" :class="current && `r-${CARDS[current]?.rarity}`"><GameCard v-if="current" :id="current" /></div>
      <q-btn unelevated rounded no-caps color="accent" text-color="dark" size="lg" class="btn-strong cr-btn" icon="check"
        :label="t('play.continue')" v-close-popup autofocus />
    </div>
  </q-dialog>
</template>

<script setup>
import { ref, watch, nextTick } from 'vue'
import { useI18n } from 'vue-i18n'
import { useGameStore } from '@/stores/game'
import GameCard from './GameCard.vue'
import { CARDS } from '@/data/cards'
import { useProfileStore } from '@/stores/profile'
import { confetti } from '@/composables/useFx'
import { sound } from '@/composables/useSound'

const game = useGameStore()
const profile = useProfileStore()
const { t } = useI18n()
const open = ref(false)
const current = ref(null)

function next () {
  current.value = null
  nextTick(() => {
    const id = game.shiftReveal()
    if (id) {
      current.value = id
      sound('card')
      open.value = true
      const r = CARDS[id]?.rarity
      profile.vibrate(r === 'legendary' ? [40, 40, 40, 40, 90] : 30)
      if (r === 'epic' || r === 'legendary') setTimeout(() => confetti(r === 'legendary' ? 140 : 60), 300)
    }
  })
}

watch(() => game.state.reveal.length, (len) => {
  if (len && !open.value && !current.value) next()
}, { immediate: true })
</script>

<style lang="scss" scoped>
.card-reveal { position: relative; display: flex; flex-direction: column; align-items: center; gap: 16px; padding: 10px; overflow: visible; }
.cr-rays {
  position: absolute; inset: -40% -60%; z-index: -1; pointer-events: none;
  background: repeating-conic-gradient(from 0deg, rgba(233, 180, 76, .22) 0 10deg, transparent 10deg 20deg);
  mask: radial-gradient(circle, #000 20%, transparent 65%);
  animation: spin 18s linear infinite;
}
.cr-title { font: 800 28px var(--font-ui); color: var(--gold); text-shadow: 0 2px 0 #5a3d10; letter-spacing: .02em; }
.cr-card { width: min(260px, 72vw); animation: cardIn .8s cubic-bezier(.2, 1.3, .4, 1); }
.cr-btn { min-width: 200px; }
.cr-card.r-legendary, .cr-card.r-epic { filter: drop-shadow(0 0 22px rgba(233, 180, 76, .65)); }
.cr-card.r-legendary :deep(.game-card) { animation: holo 3s linear infinite; }
@keyframes holo { 0%, 100% { filter: hue-rotate(0) brightness(1); } 50% { filter: hue-rotate(-12deg) brightness(1.08); } }
@keyframes spin { to { transform: rotate(360deg); } }
@keyframes cardIn { 0% { transform: rotateY(180deg) scale(.4); opacity: 0; } 100% { transform: none; opacity: 1; } }
@media (prefers-reduced-motion: reduce) { .cr-rays, .cr-card { animation: none; } }
</style>
