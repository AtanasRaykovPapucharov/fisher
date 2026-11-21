<template>
  <div class="tackle-icon" :style="{ width: size, height: size }" v-html="svg" aria-hidden="true" />
</template>

<script setup>
import { computed } from 'vue'
import { TACKLE_ART } from '@/art/tackleArt'
import { CARD_ART } from '@/art/cardArt'

const props = defineProps({
  id: { type: String, required: true },
  size: { type: String, default: '96px' },
  source: { type: String, default: 'tackle' } // 'tackle' | 'card'
})

const svg = computed(() => {
  const inner = (props.source === 'card' ? CARD_ART : TACKLE_ART)[props.id] || ''
  return `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`
})
</script>

<style scoped>
.tackle-icon { flex: none; }
.tackle-icon :deep(svg) { width: 100%; height: 100%; display: block; overflow: visible; }
</style>
