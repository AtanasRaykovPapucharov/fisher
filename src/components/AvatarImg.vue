<template>
  <span class="avatar-img" :style="{ width: size, height: size }" v-html="svg" aria-hidden="true" />
</template>

<script setup>
import { computed } from 'vue'
import { avatarSvg } from '@/art/avatarArt'

const props = defineProps({ id: { type: String, default: 'a1' }, size: { type: String, default: '40px' } })
const svg = computed(() => avatarSvg(props.id))
</script>

<style scoped>
.avatar-img { display: inline-block; border-radius: 50%; overflow: hidden; flex: none; }
.avatar-img :deep(svg) { width: 100%; height: 100%; display: block; }
</style>
