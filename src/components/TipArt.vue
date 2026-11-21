<template>
  <div class="tip-art-wrap" :class="{ scene: !!def.scene }">
    <SceneArt v-if="def.scene" :art="def.scene" />
    <div v-else class="tip-art-icon">
      <TackleIcon :id="def.tackle || def.card" :source="def.card ? 'card' : 'tackle'" size="100%" />
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { TIP_ART } from '@/art/cardArt'
import SceneArt from './SceneArt.vue'
import TackleIcon from './TackleIcon.vue'

const props = defineProps({ id: { type: String, required: true } })
const def = computed(() => TIP_ART[props.id] || { tackle: 'hook_single' })
</script>

<style scoped>
.tip-art-icon {
  aspect-ratio: 16 / 9; border-radius: 12px; padding: 8px;
  background: radial-gradient(circle at 50% 45%, #fff, #dcebe6);
  display: grid; place-items: center;
}
.tip-art-icon > * { height: 100%; max-width: 140px; aspect-ratio: 1; }
</style>
