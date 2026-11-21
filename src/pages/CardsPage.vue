<template>
  <q-page class="page-wide cards-page">
    <header class="page-head">
      <div class="page-kicker">{{ t('cards.found', { n: game.collection.cards.length, total: CARD_ORDER.length }) }}</div>
      <h1 class="page-title">{{ t('cards.title') }}</h1>
      <p class="page-intro">{{ t('cards.intro') }}</p>
      <q-linear-progress :value="game.collection.cards.length / CARD_ORDER.length" color="accent" track-color="grey-4" rounded size="10px" class="progress" />
    </header>

    <q-tabs v-model="tab" no-caps dense align="left" active-color="primary" indicator-color="accent" class="tabs">
      <q-tab name="hand" :label="`${t('cards.hand')} (${game.state.cards.length})`" />
      <q-tab name="all" :label="t('cards.collection')" />
    </q-tabs>

    <div v-if="tab === 'hand'">
      <p v-if="!game.state.cards.length" class="q-pa-lg text-center">{{ t('cards.emptyHand') }}</p>
      <div class="card-grid">
        <GameCard v-for="id in game.state.cards" :key="id" :id="id" />
      </div>
    </div>
    <div v-else class="card-grid">
      <GameCard v-for="id in CARD_ORDER" :key="id" :id="id" :unknown="!game.collection.cards.includes(id)" />
    </div>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import { CARD_ORDER } from '@/data/cards'
import { useGameStore } from '@/stores/game'
import { useI18n } from 'vue-i18n'
import GameCard from '@/components/GameCard.vue'

const { t } = useI18n()
const game = useGameStore()
const tab = ref(game.state.cards.length ? 'hand' : 'all')
</script>

<style lang="scss" scoped>
.cards-page { padding-bottom: 40px; }
.progress { max-width: 420px; }
.tabs { margin: 8px 0 16px; }
.card-grid { display: grid; gap: 14px; grid-template-columns: repeat(auto-fill, minmax(min(46%, 190px), 1fr)); }
</style>
