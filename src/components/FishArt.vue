<template>
  <div class="fish-art" v-html="svg" aria-hidden="true" />
</template>

<script setup>
import { computed } from 'vue'
import { FISH } from '@/data/fish'
import { fishSvg } from '@/art/fishArt'

const props = defineProps({
  id: { type: String, required: true },
  silhouette: { type: Boolean, default: false }
})

const svg = computed(() => fishSvg(FISH[props.id]?.art || {}, { silhouette: props.silhouette }))
</script>

<style scoped>
.fish-art :deep(svg) { width: 100%; height: auto; display: block; }
</style>
