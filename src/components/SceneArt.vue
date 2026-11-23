<template>
  <div ref="el" class="scene-art" :class="{ 'scene-art--rounded': rounded, 'is-paused': paused, 'kb': kenBurns }" aria-hidden="true">
    <div class="scene-inner" v-html="svg" />
    <div v-if="vignette" class="scene-vignette" />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { buildScene } from '@/art/sceneArt'

const props = defineProps({
  art: { type: Object, default: () => ({ time: 'day', parts: [] }) },
  rounded: { type: Boolean, default: true },
  kenBurns: { type: Boolean, default: false },
  vignette: { type: Boolean, default: true }
})

// module-level cache: scenes are pure functions of their config
const cache = (globalThis.__sceneCache ||= new Map())
const svg = computed(() => {
  const key = JSON.stringify(props.art)
  if (!cache.has(key)) cache.set(key, buildScene(props.art))
  return cache.get(key)
})

// pause SVG animations while off-screen (saves battery on phones)
const el = ref(null)
const paused = ref(false)
let io = null
onMounted(() => {
  if (!('IntersectionObserver' in window)) return
  io = new IntersectionObserver(([e]) => { paused.value = !e.isIntersecting }, { rootMargin: '80px' })
  io.observe(el.value)
})
onBeforeUnmount(() => io?.disconnect())
</script>

<style lang="scss" scoped>
.scene-art {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  background: #cfe6e6;
  isolation: isolate;
  contain: paint;
}
.scene-inner { position: absolute; inset: 0; filter: var(--scene-filter); }
.scene-inner :deep(svg) { display: block; width: 100%; height: 100%; }
.kb .scene-inner { animation: kenburns 1.6s cubic-bezier(.2, .8, .2, 1) both; }
@keyframes kenburns { from { transform: scale(1.08) translateY(4px); filter: var(--scene-filter) blur(2px); } to { transform: none; } }
.scene-vignette {
  position: absolute; inset: 0; pointer-events: none;
  background: radial-gradient(120% 90% at 50% 40%, transparent 60%, rgba(0, 0, 0, .18) 100%);
}
.scene-art--rounded { border-radius: var(--radius-lg); }
</style>
