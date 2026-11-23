<template>
  <q-page class="page-narrow rules-page">
    <header class="page-head">
      <div class="page-kicker">{{ t('app.short') }}</div>
      <h1 class="page-title">{{ t('rules.title') }}</h1>
    </header>

    <nav class="toc" aria-label="toc">
      <a v-for="r in RULES" :key="r.id" :href="`#${r.id}`" class="toc-chip" @click.prevent="jump(r.id)">
        <q-icon :name="r.icon" size="16px" /> {{ tr(r.title) }}
      </a>
    </nav>

    <section v-for="(r, i) in RULES" :id="r.id" :key="r.id" class="rule-card">
      <div class="rule-head">
        <span class="rule-num">{{ i + 1 }}</span>
        <q-icon :name="r.icon" size="24px" class="rule-icon" />
        <h2>{{ tr(r.title) }}</h2>
      </div>
      <p v-for="(p, j) in r.body" :key="j">{{ tr(p) }}</p>

      <div v-if="r.stats" class="rule-stats">
        <div v-for="s in STATS" :key="s.key" class="rule-stat">
          <q-icon :name="s.icon" size="22px" :style="{ color: s.color }" />
          <b>{{ t(`stats.${s.key}`) }}</b>
          <span>{{ t(`stats.${s.key}Desc`) }}</span>
        </div>
      </div>

      <div v-if="r.id === 'tests'" class="rule-example game-panel">
        <DicePair :values="[2, 4]" />
        <div>
          <div class="ex-line">2 + 4 = <b>6</b> ≤ {{ t('stats.patience') }} <b>9</b></div>
          <div class="ex-ok"><q-icon name="check_circle" /> {{ t('test.success') }}</div>
        </div>
      </div>

      <div v-if="r.id === 'fight'" class="rule-example game-panel col-example">
        <div class="ex-line">{{ t('fight.tension') }}</div>
        <div class="ex-segs"><span v-for="n in 5" :key="n" :class="{ on: n <= 3, warn: n >= 4 && n <= 3 }" /></div>
        <div class="ex-line">{{ t('fight.stamina') }}</div>
        <q-linear-progress :value="0.4" rounded size="10px" color="accent" track-color="blue-grey-9" />
      </div>
    </section>

    <div class="rules-cta">
      <q-btn unelevated rounded no-caps color="accent" text-color="dark" size="lg" class="btn-strong" icon="phishing"
        :label="game.state.started ? t('home.continue', { n: game.state.section }) : t('home.start')" :to="game.state.started ? '/play' : '/new'" />
    </div>
  </q-page>
</template>

<script setup>
import { RULES } from '@/data/rules'
import { useTr } from '@/composables/useTr'
import { useGameStore } from '@/stores/game'
import DicePair from '@/components/DicePair.vue'

const { tr, t } = useTr()
const game = useGameStore()
const STATS = [
  { key: 'skill', icon: 'pan_tool', color: '#2f7fbf' },
  { key: 'patience', icon: 'hourglass_bottom', color: '#8e5ad1' },
  { key: 'luck', icon: 'star', color: '#e9a400' },
  { key: 'energy', icon: 'bolt', color: '#e4572e' }
]
function jump (id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
</script>

<style lang="scss" scoped>
.rules-page { padding-bottom: 40px; }
.toc { display: flex; gap: 6px; overflow-x: auto; padding: 4px 0 14px; scrollbar-width: none; &::-webkit-scrollbar { display: none; } }
.toc-chip {
  flex: none; display: inline-flex; align-items: center; gap: 6px; text-decoration: none;
  background: var(--surface); color: var(--heading); border-radius: 99px; padding: 8px 12px; font: 700 13px var(--font-ui);
  box-shadow: inset 0 0 0 1px var(--border);
}
.rule-card {
  background: var(--surface); border-radius: 22px; padding: 18px 18px 8px; margin-bottom: 14px; scroll-margin-top: 16px;
  box-shadow: 0 2px 0 rgba(11, 42, 58, .06);
  p { font: 17px/1.7 var(--font-story); color: var(--text); }
}
.rule-head { display: flex; align-items: center; gap: 10px; h2 { margin: 0; font: 800 20px/1.2 var(--font-ui); color: var(--heading); } }
.rule-num { width: 30px; height: 30px; border-radius: 50%; background: var(--ink); color: var(--gold); display: grid; place-items: center; font: 800 14px var(--font-ui); flex: none; }
.rule-icon { color: var(--teal); }
.rule-stats { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin: 4px 0 14px; }
.rule-stat { background: var(--surface-3); border-radius: 14px; padding: 10px 12px; display: flex; flex-direction: column; gap: 2px; b { font: 800 15px var(--font-ui); } span { font: 600 12.5px/1.35 var(--font-ui); color: var(--muted); } }
.rule-example { display: flex; align-items: center; gap: 16px; margin: 4px 0 14px; padding: 14px; }
.col-example { flex-direction: column; align-items: stretch; gap: 6px; }
.ex-line { font: 700 14px var(--font-ui); b { color: var(--gold); font-size: 18px; } }
.ex-ok { font: 800 15px var(--font-ui); color: #8ff0b5; display: flex; gap: 6px; align-items: center; }
.ex-segs { display: flex; gap: 4px; span { flex: 1; height: 12px; border-radius: 4px; background: #37505c; &.on { background: #ffd23f; } } }
.rules-cta { display: flex; justify-content: center; margin-top: 24px; }
</style>
