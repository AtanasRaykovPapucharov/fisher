<template>
  <section class="game-panel shop-panel">
    <header class="gp-head">
      <q-icon name="storefront" size="22px" />
      <h3>{{ t('shop.title') }}</h3>
      <q-space />
      <span class="shop-coins"><q-icon name="payments" /> {{ game.state.coins }} {{ t('shop.price', { n: '' }).trim() }}</span>
    </header>

    <div class="shop-grid">
      <article v-for="id in SHOP" :key="id" class="shop-item" :class="{ owned: owned(id) }">
        <TackleIcon v-if="ITEMS[id].tackle" :id="ITEMS[id].tackle" size="64px" class="shop-art" />
        <div v-else class="shop-art shop-art--icon"><q-icon :name="ITEMS[id].icon" size="36px" /></div>
        <div class="shop-body">
          <h4>{{ tr(ITEMS[id].name) }}</h4>
          <p>{{ tr(ITEMS[id].text) }}</p>
          <div class="shop-bonus"><q-icon name="add_circle" size="14px" /> {{ tr(ITEMS[id].bonusText) }}</div>
        </div>
        <q-btn v-if="!owned(id)" unelevated rounded no-caps size="md" class="shop-buy"
          :color="canBuy(id) ? 'accent' : 'grey-7'" :text-color="canBuy(id) ? 'dark' : 'white'"
          :disable="!canBuy(id)" :label="t('shop.price', { n: ITEMS[id].price })" :aria-label="`${t('shop.buy')} ${tr(ITEMS[id].name)}`"
          @click="buy(id)" />
        <q-chip v-else dense color="positive" text-color="white" icon="check" class="shop-buy">{{ t('shop.owned') }}</q-chip>
      </article>
    </div>

    <div class="gp-actions">
      <q-btn unelevated rounded no-caps color="white" text-color="dark" size="lg" class="full-width btn-strong"
        icon-right="arrow_forward" :label="t('play.continue')" @click="emit('done', {})" />
    </div>
  </section>
</template>

<script setup>
import { ITEMS, SHOP } from '@/data/items'
import { useGameStore } from '@/stores/game'
import { useTr } from '@/composables/useTr'
import TackleIcon from './TackleIcon.vue'
import { sound } from '@/composables/useSound'

const emit = defineEmits(['done'])
const game = useGameStore()
const { tr, t } = useTr()

const owned = id => game.state.items.includes(id)
const canBuy = id => game.state.coins >= ITEMS[id].price
function buy (id) {
  if (game.buy(id)) sound('coin')
}
</script>

<style lang="scss" scoped>
.shop-coins { font: 800 15px var(--font-ui); color: var(--gold); display: inline-flex; gap: 4px; align-items: center; }
.shop-grid { display: grid; gap: 10px; grid-template-columns: 1fr; }
@media (min-width: 700px) { .shop-grid { grid-template-columns: 1fr 1fr; } }
.shop-item {
  display: grid; grid-template-columns: 64px 1fr; gap: 6px 12px; align-items: center;
  background: var(--surface-2); color: var(--heading); border-radius: 14px; padding: 10px 12px;
  &.owned { background: var(--owned-bg); }
}
.shop-art { grid-row: span 2; background: var(--art-bg); border-radius: 12px; }
.shop-art--icon { width: 64px; height: 64px; display: grid; place-items: center; color: var(--sun); }
.shop-body h4 { font: 800 15px/1.2 var(--font-ui); margin: 0; }
.shop-body p { font: 13px/1.35 var(--font-ui); margin: 2px 0; color: var(--muted); }
.shop-bonus { font: 700 12px var(--font-ui); color: var(--teal); }
.shop-buy { justify-self: end; grid-column: 2; min-width: 84px; }
</style>
