<template>
  <div class="scene-art" :class="{ 'scene-art--rounded': rounded }" v-html="svg" aria-hidden="true" />
</template>

<script setup>
import { computed } from 'vue'
import { buildScene } from '@/art/sceneArt'

const props = defineProps({
  art: { type: Object, default: () => ({ time: 'day', parts: [] }) },
  rounded: { type: Boolean, default: true }
})

const cache = new Map()
const svg = computed(() => {
  const key = JSON.stringify(props.art)
  if (!cache.has(key)) cache.set(key, buildScene(props.art))
  return cache.get(key)
})
</script>

<style lang="scss" scoped>
.scene-art {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  background: #cfe6e6;
  :deep(svg) { display: block; width: 100%; height: 100%; }
}
.scene-art--rounded { border-radius: var(--radius-lg); }
</style>
