<template>
  <q-dialog v-model="model" :maximized="$q.screen.lt.sm" transition-show="slide-up" transition-hide="slide-down">
    <q-card v-if="item" class="tackle-dialog">
      <div class="td-hero">
        <TackleIcon :id="item.id" size="min(52vw, 220px)" />
        <q-btn round flat icon="close" class="td-close" :aria-label="t('common.close')" v-close-popup />
      </div>
      <q-card-section>
        <div class="td-cat">{{ tr(cat?.name) }}</div>
        <h2 class="td-title">{{ tr(item.name) }}</h2>
        <div class="td-spec"><q-icon name="straighten" /> {{ tr(item.spec) }}</div>
        <p class="td-desc">{{ tr(item.desc) }}</p>
        <h3 class="td-sub">{{ t('tackle.tips') }}</h3>
        <ul class="td-tips">
          <li v-for="(tip, i) in item.tips[locale] || item.tips.bg" :key="i"><q-icon name="lightbulb" color="accent" /> {{ tip }}</li>
        </ul>
      </q-card-section>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { computed } from 'vue'
import { useQuasar } from 'quasar'
import { tackleById, TACKLE_CATEGORIES } from '@/data/tackle'
import { useTr } from '@/composables/useTr'
import TackleIcon from './TackleIcon.vue'

const props = defineProps({ modelValue: Boolean, id: { type: String, default: null } })
const emit = defineEmits(['update:modelValue'])
const $q = useQuasar()
const { tr, t, locale } = useTr()

const model = computed({ get: () => props.modelValue, set: v => emit('update:modelValue', v) })
const item = computed(() => props.id && tackleById(props.id))
const cat = computed(() => item.value && TACKLE_CATEGORIES.find(c => c.id === item.value.cat))
</script>

<style lang="scss" scoped>
.tackle-dialog { width: 560px; max-width: 100vw; border-radius: 22px; background: var(--surface-2); }
.td-hero {
  position: relative; display: grid; place-items: center; padding: 28px 0 18px;
  background: var(--art-bg-lg);
}
.td-close { position: absolute; top: 8px; right: 8px; background: rgba(255, 255, 255, .7); color: var(--ink); }
.td-cat { font: 800 11px var(--font-ui); text-transform: uppercase; letter-spacing: .1em; color: var(--teal); }
.td-title { font: 800 26px/1.15 var(--font-ui); margin: 4px 0 8px; color: var(--heading); }
.td-spec { display: inline-flex; gap: 6px; align-items: center; font: 700 13px var(--font-ui); background: var(--surface); border-radius: 99px; padding: 6px 12px; color: var(--muted); }
.td-desc { font: 16px/1.65 var(--font-story); margin: 14px 0; color: var(--text); }
.td-sub { font: 800 14px var(--font-ui); text-transform: uppercase; letter-spacing: .06em; color: var(--heading); margin: 0 0 8px; }
.td-tips { list-style: none; padding: 0; margin: 0; display: grid; gap: 8px; li { display: flex; gap: 8px; font: 15px/1.5 var(--font-ui); background: var(--surface); border-radius: 12px; padding: 10px 12px; } }
</style>
