<template>
  <span class="change-chip" :class="positive ? 'up' : 'down'">
    <q-icon :name="icon" size="14px" />
    <span>{{ label }}</span>
  </span>
</template>

<script setup>
import { computed } from 'vue'
import { CARDS } from '@/data/cards'
import { ITEMS } from '@/data/items'
import { useTr } from '@/composables/useTr'

const props = defineProps({ change: { type: Object, required: true } })
const { tr, t } = useTr()

const ICONS = { skill: 'pan_tool', patience: 'hourglass_bottom', luck: 'star', energy: 'bolt' }

const positive = computed(() => (props.change.value ?? 1) > 0)
const icon = computed(() => {
  const c = props.change
  if (c.type === 'stat') return ICONS[c.stat]
  if (c.type === 'card') return 'style'
  if (c.type === 'item') return ITEMS[c.id]?.icon || 'backpack'
  if (c.type === 'coins') return 'payments'
  if (c.type === 'nextFight') return 'phishing'
  if (c.type === 'nextWeight') return 'scale'
  return 'info'
})
const sign = v => (v > 0 ? `+${v}` : `${v}`)
const label = computed(() => {
  const c = props.change
  if (c.type === 'stat') return `${sign(c.value)} ${t(`stats.${c.stat}`)}`
  if (c.type === 'card') return tr(CARDS[c.id]?.name)
  if (c.type === 'item') return tr(ITEMS[c.id]?.name)
  if (c.type === 'coins') return `${sign(c.value)} ${t('stats.coins')}`
  if (c.type === 'nextFight') return `${sign(c.value)} ${t('fight.title')}`
  if (c.type === 'nextWeight') return `${sign(Math.round(c.value * 100))}% ${t('common.kg')}`
  return ''
})
</script>

<style scoped>
.change-chip {
  display: inline-flex; align-items: center; gap: 4px;
  font: 800 12px/1 var(--font-ui); padding: 5px 9px; border-radius: 99px;
}
.up { background: #def3e6; color: #1f6a43; }
.down { background: #fbe0e4; color: #a3283a; }
</style>
