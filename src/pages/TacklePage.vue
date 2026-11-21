<template>
  <q-page class="tackle-page">
    <div class="page-wide">
      <header class="page-head">
        <div class="page-kicker">{{ t('home.guideTitle') }}</div>
        <h1 class="page-title">{{ t('tackle.title') }}</h1>
        <p class="page-intro">{{ t('tackle.intro') }}</p>
      </header>

      <div class="filters">
        <q-input v-model="query" dense outlined rounded bg-color="white" :placeholder="t('tackle.search')" class="search" clearable>
          <template #prepend><q-icon name="search" /></template>
        </q-input>
        <div class="cat-chips" role="tablist">
          <button type="button" role="tab" :aria-selected="cat === 'all'" class="cat-chip" :class="{ active: cat === 'all' }" @click="cat = 'all'">
            <q-icon name="apps" size="16px" /> {{ t('tackle.all') }}
          </button>
          <button v-for="c in TACKLE_CATEGORIES" :key="c.id" type="button" role="tab" :aria-selected="cat === c.id"
            class="cat-chip" :class="{ active: cat === c.id }" @click="cat = c.id">
            <q-icon :name="c.icon" size="16px" /> {{ tr(c.name) }}
          </button>
        </div>
      </div>

      <section v-for="group in groups" :key="group.cat.id" class="tk-group">
        <h2 class="tk-group-title"><q-icon :name="group.cat.icon" /> {{ tr(group.cat.name) }}</h2>
        <div class="tk-grid">
          <button v-for="item in group.items" :key="item.id" type="button" class="tk-card" @click="open(item.id)">
            <div class="tk-art"><TackleIcon :id="item.id" size="100%" /></div>
            <div class="tk-body">
              <b>{{ tr(item.name) }}</b>
              <small>{{ tr(item.spec) }}</small>
              <p>{{ tr(item.desc) }}</p>
            </div>
          </button>
        </div>
      </section>
      <p v-if="!groups.length" class="text-center q-pa-xl">{{ t('common.notFound') }}</p>
    </div>
    <TackleDialog v-model="dialog" :id="current" />
  </q-page>
</template>

<script setup>
import { ref, computed } from 'vue'
import { TACKLE, TACKLE_CATEGORIES } from '@/data/tackle'
import { useTr } from '@/composables/useTr'
import TackleIcon from '@/components/TackleIcon.vue'
import TackleDialog from '@/components/TackleDialog.vue'

const { tr, t } = useTr()
const cat = ref('all')
const query = ref('')
const dialog = ref(false)
const current = ref(null)

const groups = computed(() => {
  const q = (query.value || '').toLowerCase().trim()
  return TACKLE_CATEGORIES
    .filter(c => cat.value === 'all' || c.id === cat.value)
    .map(c => ({
      cat: c,
      items: TACKLE.filter(i => i.cat === c.id && (!q || `${tr(i.name)} ${tr(i.desc)} ${tr(i.spec)}`.toLowerCase().includes(q)))
    }))
    .filter(g => g.items.length)
})

function open (id) {
  current.value = id
  dialog.value = true
}
</script>

<style lang="scss" scoped>
.tackle-page { padding-bottom: 40px; }
.filters { position: sticky; top: 0; z-index: 4; background: rgba(251, 246, 234, .94); backdrop-filter: blur(8px); padding: 8px 0; margin: 0 -16px 8px; padding-left: 16px; padding-right: 16px; }
.search { max-width: 420px; margin-bottom: 8px; }
.cat-chips { display: flex; gap: 6px; overflow-x: auto; scrollbar-width: none; &::-webkit-scrollbar { display: none; } }
.cat-chip {
  all: unset; cursor: pointer; flex: none; display: inline-flex; align-items: center; gap: 6px;
  padding: 8px 12px; border-radius: 99px; background: #fff; color: var(--ink); font: 700 13px var(--font-ui);
  box-shadow: inset 0 0 0 1px rgba(11, 42, 58, .12);
  &.active { background: var(--ink); color: var(--gold); box-shadow: none; }
  &:focus-visible { outline: 2px solid var(--sun); }
}
.tk-group { margin-top: 18px; }
.tk-group-title { font: 800 18px var(--font-ui); color: var(--ink); display: flex; align-items: center; gap: 8px; margin: 0 0 10px; .q-icon { color: var(--teal); } }
.tk-grid { display: grid; gap: 12px; grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr)); }
.tk-card {
  all: unset; box-sizing: border-box; cursor: pointer; display: grid; grid-template-columns: 96px 1fr; gap: 12px; align-items: start;
  background: #fff; border-radius: 18px; padding: 12px; box-shadow: 0 2px 0 rgba(11, 42, 58, .07);
  transition: transform .15s, box-shadow .15s;
  &:hover { transform: translateY(-3px); box-shadow: 0 10px 22px rgba(11, 42, 58, .12); }
  &:focus-visible { outline: 3px solid var(--sun); }
}
.tk-art { width: 96px; height: 96px; border-radius: 14px; padding: 6px; background: radial-gradient(circle at 50% 45%, #fff, #dcebe6); }
.tk-body {
  min-width: 0;
  b { display: block; font: 800 16px/1.2 var(--font-ui); color: var(--ink); }
  small { display: block; font: 700 12px var(--font-ui); color: var(--teal); margin: 3px 0 4px; }
  p { margin: 0; font: 14px/1.45 var(--font-ui); color: #4a5a60; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
}
</style>
