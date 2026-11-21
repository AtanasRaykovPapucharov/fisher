<template>
  <div class="dice-pair" :class="{ 'is-rolling': rolling }" role="img" :aria-label="values.join(' + ')">
    <div v-for="(v, i) in shown" :key="i" class="die" :class="[`die--${variant}`]" :style="{ animationDelay: i * 60 + 'ms' }">
      <span v-for="p in PIPS[v]" :key="p" class="pip" :class="`p${p}`" />
    </div>
  </div>
</template>

<script setup>
import { ref, watch, onBeforeUnmount } from 'vue'

const props = defineProps({
  values: { type: Array, default: () => [6, 6] },
  rolling: { type: Boolean, default: false },
  variant: { type: String, default: 'light' } // light | dark | fish
})

// pip positions on a 3×3 grid (1..9)
const PIPS = { 1: [5], 2: [1, 9], 3: [1, 5, 9], 4: [1, 3, 7, 9], 5: [1, 3, 5, 7, 9], 6: [1, 3, 4, 6, 7, 9] }

const shown = ref([...props.values])
let timer = null

watch(() => props.rolling, (r) => {
  clearInterval(timer)
  if (r) {
    timer = setInterval(() => {
      shown.value = shown.value.map(() => 1 + Math.floor(Math.random() * 6))
    }, 70)
  } else {
    shown.value = [...props.values]
  }
})
watch(() => props.values, v => { if (!props.rolling) shown.value = [...v] })
onBeforeUnmount(() => clearInterval(timer))
</script>

<style lang="scss" scoped>
.dice-pair { display: inline-flex; gap: 10px; }
.die {
  width: 46px; height: 46px; border-radius: 11px;
  display: grid; grid-template: repeat(3, 1fr) / repeat(3, 1fr);
  padding: 7px; position: relative;
  box-shadow: 0 3px 0 rgba(0,0,0,.25), inset 0 -3px 0 rgba(0,0,0,.08);
  transition: transform .2s;
}
.die--light { background: #fffaf0; .pip { background: var(--ink); } }
.die--dark { background: var(--sun); .pip { background: #2a1606; } }
.die--fish { background: #2b5f6a; .pip { background: #e9f6f4; } }
.pip { width: 8px; height: 8px; border-radius: 50%; align-self: center; justify-self: center; }
.p1 { grid-area: 1 / 1; } .p2 { grid-area: 1 / 2; } .p3 { grid-area: 1 / 3; }
.p4 { grid-area: 2 / 1; } .p5 { grid-area: 2 / 2; } .p6 { grid-area: 2 / 3; }
.p7 { grid-area: 3 / 1; } .p8 { grid-area: 3 / 2; } .p9 { grid-area: 3 / 3; }
.is-rolling .die { animation: shake .35s infinite; }
@keyframes shake {
  0% { transform: rotate(0) translateY(0); }
  25% { transform: rotate(-14deg) translateY(-4px); }
  50% { transform: rotate(10deg) translateY(1px); }
  75% { transform: rotate(-6deg) translateY(-2px); }
  100% { transform: rotate(0) translateY(0); }
}
@media (prefers-reduced-motion: reduce) { .is-rolling .die { animation: none; } }
</style>
