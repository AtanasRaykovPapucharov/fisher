<template>
  <section class="game-panel peg-draw">
    <header class="gp-head">
      <q-icon name="map" size="22px" />
      <h3>{{ t('peg.title') }}</h3>
    </header>

    <p v-if="!picked" class="gp-question">{{ t('peg.pick') }}</p>
    <div class="peg-cards">
      <button v-for="(peg, i) in deck" :key="i" type="button" class="peg-card"
        :class="{ flipped: picked !== null, chosen: picked === i, dim: picked !== null && picked !== i }"
        :disabled="picked !== null" @click="pick(i)">
        <span class="pc-face pc-back"><b>?</b></span>
        <span class="pc-face pc-front">
          <q-icon :name="PEG_ICONS[peg]" size="28px" />
          <b>{{ tr(PEGS[peg].name) }}</b>
        </span>
      </button>
    </div>

    <q-btn v-if="picked === null && game.check({ card: 'bottleMap' })" flat rounded no-caps color="accent" class="full-width q-mt-sm" icon="map"
      :label="t('peg.choose')" @click="pickWillow" />

    <transition name="pop">
      <div v-if="picked !== null" class="peg-result">
        <div class="peg-result-label">{{ t('peg.result') }}</div>
        <h4>{{ tr(PEGS[result].name) }}</h4>
        <p>{{ tr(PEGS[result].desc) }}</p>
        <q-btn unelevated rounded no-caps color="white" text-color="dark" size="lg" class="full-width btn-strong"
          icon-right="arrow_forward" :label="t('play.continue')" @click="emit('done', { peg: result })" />
      </div>
    </transition>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import { PEGS } from '@/data/fish'
import { useGameStore } from '@/stores/game'
import { useTr } from '@/composables/useTr'
import { sound } from '@/composables/useSound'

const emit = defineEmits(['done'])
const game = useGameStore()
const { tr, t } = useTr()
const PEG_ICONS = { willow: 'park', channel: 'waves', bay: 'wb_sunny' }

const deck = ref(['willow', 'channel', 'bay'].sort(() => Math.random() - 0.5))
const picked = ref(null)
const result = computed(() => deck.value[picked.value])

function pick (i) {
  picked.value = i
  game.setPeg(deck.value[i])
  sound('flip')
}
function pickWillow () {
  pick(deck.value.indexOf('willow'))
}
</script>

<style lang="scss" scoped>
.peg-cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; perspective: 900px; }
.peg-card {
  all: unset; position: relative; aspect-ratio: 3 / 4; cursor: pointer;
  transform-style: preserve-3d; transition: transform .6s cubic-bezier(.2, .8, .2, 1), opacity .3s;
  &:focus-visible { outline: 3px solid var(--gold); border-radius: 14px; }
  &.flipped { transform: rotateY(180deg); }
  &.chosen { transform: rotateY(180deg) scale(1.06); }
  &.dim { opacity: .45; }
}
.pc-face {
  position: absolute; inset: 0; border-radius: 14px; backface-visibility: hidden;
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; text-align: center; padding: 6px;
}
.pc-back { background: linear-gradient(135deg, #1f6f78, #0b2a3a); border: 3px solid var(--gold); b { font: 800 32px var(--font-ui); color: var(--gold); } }
.pc-front { transform: rotateY(180deg); background: #fffaf0; color: var(--ink); border: 3px solid var(--gold); b { font: 800 12px/1.2 var(--font-ui); } }
.peg-result { margin-top: 14px; text-align: center; h4 { font: 800 20px var(--font-ui); margin: 4px 0; color: var(--gold); } p { font: 15px/1.5 var(--font-story); } }
.peg-result-label { font: 700 12px var(--font-ui); opacity: .75; text-transform: uppercase; letter-spacing: .08em; }
</style>
