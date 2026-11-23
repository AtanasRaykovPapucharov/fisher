<template>
  <aside class="tip-box" :class="{ open }">
    <button type="button" class="tip-head" :aria-expanded="open" @click="open = !open">
      <span class="tip-avatar" aria-hidden="true">
        <svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="20" fill="#7a5a3a" /><circle cx="20" cy="22" r="11" fill="#e8b48f" /><path d="M8 18 Q10 6 22 7 Q33 8 33 18 L35 20 Q20 16 8 18Z" fill="#6b6b6b" /><path d="M15 26 q5 3 10 0" stroke="#eee" stroke-width="3" fill="none" stroke-linecap="round" /><circle cx="16.5" cy="21" r="1.3" fill="#222" /><circle cx="23.5" cy="21" r="1.3" fill="#222" /></svg>
      </span>
      <span class="tip-titles">
        <small>{{ t('play.tipTitle') }}</small>
        <b>{{ tr(tip.title) }}</b>
      </span>
      <q-icon :name="open ? 'expand_less' : 'expand_more'" size="24px" />
    </button>
    <q-slide-transition>
      <div v-show="open" class="tip-body">
        <TipArt :id="tip.art" class="tip-art" />
        <p>{{ tr(tip.text) }}</p>
      </div>
    </q-slide-transition>
  </aside>
</template>

<script setup>
import { ref, computed } from 'vue'
import { TIPS } from '@/data/tips'
import { useTr } from '@/composables/useTr'
import TipArt from './TipArt.vue'

const props = defineProps({ id: { type: String, required: true }, startOpen: { type: Boolean, default: false } })
const { tr, t } = useTr()
const tip = computed(() => TIPS[props.id])
const open = ref(props.startOpen)
</script>

<style lang="scss" scoped>
.tip-box {
  border-radius: var(--radius-lg); background: var(--tip-bg); border: 1px solid var(--tip-border); overflow: hidden;
}
.tip-head {
  all: unset; box-sizing: border-box; width: 100%; cursor: pointer;
  display: flex; align-items: center; gap: 12px; padding: 10px 14px; color: var(--heading);
  &:focus-visible { outline: 2px solid var(--teal); outline-offset: -2px; }
}
.tip-avatar { width: 40px; height: 40px; flex: none; svg { width: 100%; height: 100%; } }
.tip-titles { flex: 1; display: flex; flex-direction: column; small { font: 700 11px var(--font-ui); color: var(--teal); text-transform: uppercase; letter-spacing: .06em; } b { font: 800 15px var(--font-ui); } }
.tip-body { padding: 0 14px 14px; display: grid; gap: 10px; grid-template-columns: 1fr; p { margin: 0; font: 15px/1.6 var(--font-story); color: var(--text); } }
.tip-art { max-width: 220px; }
@media (min-width: 600px) { .tip-body { grid-template-columns: 160px 1fr; align-items: start; } }
</style>
