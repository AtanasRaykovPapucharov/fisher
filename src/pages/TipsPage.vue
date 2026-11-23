<template>
  <q-page class="page-wide tips-page">
    <header class="page-head">
      <div class="page-kicker">{{ t('home.guideTitle') }}</div>
      <h1 class="page-title">{{ t('tips.title') }}</h1>
      <p class="page-intro">{{ t('tips.intro') }}</p>
    </header>

    <section v-for="g in TIP_GROUPS" :key="g.id" class="tip-group">
      <h2 class="tg-title"><q-icon :name="g.icon" /> {{ tr(g.name) }}</h2>
      <div class="tg-grid">
        <article v-for="id in tipsOf(g.id)" :key="id" class="tip-card">
          <TipArt :id="TIPS[id].art" class="tc-art" />
          <div class="tc-body">
            <h3>{{ tr(TIPS[id].title) }}</h3>
            <p>{{ tr(TIPS[id].text) }}</p>
          </div>
        </article>
      </div>
    </section>
  </q-page>
</template>

<script setup>
import { TIPS, TIP_GROUPS, TIP_ORDER } from '@/data/tips'
import { useTr } from '@/composables/useTr'
import TipArt from '@/components/TipArt.vue'

const { tr, t } = useTr()
const tipsOf = g => TIP_ORDER.filter(id => TIPS[id].group === g)
</script>

<style lang="scss" scoped>
.tips-page { padding-bottom: 40px; }
.tip-group { margin-top: 14px; }
.tg-title { font: 800 18px var(--font-ui); color: var(--heading); display: flex; align-items: center; gap: 8px; margin: 10px 0; .q-icon { color: var(--teal); } }
.tg-grid { display: grid; gap: 14px; grid-template-columns: repeat(auto-fill, minmax(min(100%, 340px), 1fr)); }
.tip-card { background: var(--surface); border-radius: 22px; overflow: hidden; box-shadow: 0 2px 0 rgba(11, 42, 58, .07); }
.tc-art :deep(.tip-art-icon), .tc-art :deep(.scene-art) { border-radius: 0; }
.tc-body { padding: 14px 16px 16px; h3 { margin: 0 0 6px; font: 800 18px var(--font-ui); color: var(--heading); } p { margin: 0; font: 15.5px/1.6 var(--font-story); color: var(--text); } }
</style>
