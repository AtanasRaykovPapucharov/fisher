<template>
  <section class="game-panel event-draw">
    <header class="gp-head">
      <q-icon name="style" size="22px" />
      <h3>{{ t('event.title') }}</h3>
    </header>

    <div class="ev-stage">
      <div class="ev-card" :class="{ flipped: !!drawn, [ev?.tone || '']: !!drawn }" @click="!drawn && draw()" role="button" :tabindex="drawn ? -1 : 0" @keyup.enter="!drawn && draw()">
        <div class="ev-face ev-back">
          <div class="ev-back-pattern"><q-icon name="phishing" size="46px" /></div>
        </div>
        <div class="ev-face ev-front">
          <template v-if="ev">
            <q-icon :name="ev.icon" size="40px" class="ev-icon" />
            <h4>{{ tr(ev.name) }}</h4>
            <p>{{ tr(drawn.guarded ? ev.guard.text : ev.text) }}</p>
            <div v-if="drawn.guarded && ev.guard.protect" class="ev-protected"><q-icon name="shield" /> {{ t('event.protected') }}</div>
            <div class="ev-changes">
              <ChangeChip v-for="(c, i) in drawn.changes" :key="i" :change="c" />
            </div>
          </template>
        </div>
      </div>
    </div>

    <div class="gp-actions">
      <q-btn v-if="!drawn" unelevated rounded no-caps color="accent" text-color="dark" size="lg" class="full-width btn-strong"
        icon="style" :label="t('event.draw')" @click="draw" />
      <q-btn v-else unelevated rounded no-caps color="white" text-color="dark" size="lg" class="full-width btn-strong"
        icon-right="arrow_forward" :label="t('play.continue')" @click="emit('done', { event: drawn.id })" />
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import { EVENTS } from '@/data/events'
import { useGameStore } from '@/stores/game'
import { useTr } from '@/composables/useTr'
import ChangeChip from './ChangeChip.vue'
import { sound } from '@/composables/useSound'

const emit = defineEmits(['done'])
const game = useGameStore()
const { tr, t } = useTr()
const drawn = ref(null)
const ev = computed(() => drawn.value && EVENTS[drawn.value.id])

function draw () {
  drawn.value = game.drawEvent()
  sound('flip')
}
</script>

<style lang="scss" scoped>
.ev-stage { perspective: 1000px; display: grid; place-items: center; padding: 10px 0 4px; }
.ev-card {
  width: min(280px, 82vw); aspect-ratio: 5 / 7; position: relative; cursor: pointer;
  transform-style: preserve-3d; transition: transform .7s cubic-bezier(.2, .8, .2, 1);
  &.flipped { transform: rotateY(180deg); cursor: default; }
  &:not(.flipped):hover { transform: translateY(-4px) rotate(-1deg); }
}
.ev-face {
  position: absolute; inset: 0; backface-visibility: hidden; border-radius: 18px; overflow: hidden;
  box-shadow: 0 14px 30px rgba(0, 0, 0, .35);
}
.ev-back {
  background: linear-gradient(135deg, #1f6f78, #0b2a3a); border: 4px solid var(--gold);
  display: grid; place-items: center; color: var(--gold);
}
.ev-back-pattern {
  width: 70%; aspect-ratio: 1; border-radius: 50%; border: 2px dashed rgba(233, 180, 76, .6);
  display: grid; place-items: center;
}
.ev-front {
  transform: rotateY(180deg);
  background: linear-gradient(180deg, #fffaf0, #f3ead6); color: var(--ink);
  border: 4px solid #c9ccd1; padding: 18px 16px; display: flex; flex-direction: column; text-align: center; align-items: center;
  h4 { font: 800 20px/1.2 var(--font-ui); margin: 8px 0; }
  p { font: 15px/1.5 var(--font-story); margin: 0 0 10px; }
}
.good .ev-front { border-color: #2e8b57; .ev-icon { color: #2e8b57; } }
.bad .ev-front { border-color: #d1495b; .ev-icon { color: #d1495b; } }
.neutral .ev-front { border-color: var(--teal); .ev-icon { color: var(--teal); } }
.ev-protected { font: 800 12px var(--font-ui); color: #2e8b57; margin-bottom: 6px; }
.ev-changes { display: flex; flex-wrap: wrap; gap: 4px; justify-content: center; margin-top: auto; }
@media (prefers-reduced-motion: reduce) { .ev-card { transition: none; } }
</style>
