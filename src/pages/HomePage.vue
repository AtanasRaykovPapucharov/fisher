<template>
  <q-page class="home">
    <section class="hero">
      <SceneArt :art="HERO_ART" :rounded="false" class="hero-art" />
      <div class="hero-fade" aria-hidden="true" />
      <div class="hero-content page-wide">
        <div class="page-kicker hero-kicker">{{ t('home.kicker') }}</div>
        <h1 class="hero-title">
          <span>{{ t('app.short') }}</span>
          <small>{{ t('app.subtitle') }}</small>
        </h1>
        <p class="hero-tagline">{{ t('home.tagline') }}</p>
        <div class="hero-actions">
          <q-btn v-if="game.state.started" unelevated rounded no-caps color="accent" text-color="dark" size="lg" class="btn-strong"
            icon="auto_stories" :label="t('home.continue', { n: game.state.section })" to="/play" />
          <q-btn v-else unelevated rounded no-caps color="accent" text-color="dark" size="lg" class="btn-strong"
            icon="phishing" :label="t('home.start')" to="/new" />
          <q-btn v-if="game.state.started" flat rounded no-caps color="white" size="lg" icon="restart_alt" :label="t('home.newGame')" @click="confirmNew" />
          <q-btn v-else flat rounded no-caps color="white" size="lg" icon="menu_book" :label="t('nav.rules')" to="/rules" />
        </div>
      </div>
    </section>

    <section class="page-wide q-py-xl">
      <h2 class="section-title">{{ t('home.howTitle') }}</h2>
      <div class="features">
        <div v-for="f in FEATURES" :key="f.key" class="feature">
          <span class="f-icon" :style="{ background: f.bg }"><q-icon :name="f.icon" size="26px" /></span>
          <span class="f-text">{{ t(`home.features.${f.key}`) }}</span>
        </div>
      </div>
    </section>

    <section class="cards-band">
      <div class="page-wide cards-band-inner">
        <div class="cb-text">
          <div class="page-kicker" style="color: var(--gold)">{{ t('nav.cards') }}</div>
          <h2 class="section-title light">{{ t('cards.title') }}</h2>
          <p>{{ t('cards.intro') }}</p>
          <q-btn outline rounded no-caps color="white" icon="style" :label="t('cards.collection')" to="/cards" />
        </div>
        <div class="cb-fan" aria-hidden="true">
          <GameCard v-for="(id, i) in FAN" :key="id" :id="id" compact class="fan-card" :style="{ '--i': i - 1 }" />
        </div>
      </div>
    </section>

    <section class="page-wide q-py-xl">
      <h2 class="section-title">{{ t('home.guideTitle') }}</h2>
      <p class="page-intro">{{ t('home.guideText') }}</p>
      <div class="guide-grid">
        <router-link to="/tackle" class="guide-tile">
          <div class="gt-art tackle-mosaic">
            <TackleIcon v-for="id in MOSAIC" :key="id" :id="id" size="100%" />
          </div>
          <b>{{ t('tackle.title') }}</b>
        </router-link>
        <router-link to="/fish" class="guide-tile">
          <div class="gt-art fish-tile"><FishArt id="mirror" /></div>
          <b>{{ t('fish.title') }}</b>
        </router-link>
        <router-link to="/tips" class="guide-tile">
          <div class="gt-art"><SceneArt :art="{ time: 'dusk', parts: ['reeds', 'tent', 'campfire', 'vito'] }" :rounded="false" /></div>
          <b>{{ t('tips.title') }}</b>
        </router-link>
      </div>
    </section>
  </q-page>
</template>

<script setup>
import { useQuasar } from 'quasar'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useGameStore } from '@/stores/game'
import SceneArt from '@/components/SceneArt.vue'
import GameCard from '@/components/GameCard.vue'
import TackleIcon from '@/components/TackleIcon.vue'
import FishArt from '@/components/FishArt.vue'

const $q = useQuasar()
const router = useRouter()
const { t } = useI18n()
const game = useGameStore()

const HERO_ART = { time: 'dawn', parts: ['mist', 'willow', 'reeds', 'heroRod', 'king'] }
const FEATURES = [
  { key: 'dice', icon: 'casino', bg: '#2f7fbf' },
  { key: 'fight', icon: 'phishing', bg: '#1f6f78' },
  { key: 'cards', icon: 'style', bg: '#8e5ad1' },
  { key: 'mystery', icon: 'search', bg: '#d1495b' },
  { key: 'marathon', icon: 'timer', bg: '#f29e4c' },
  { key: 'guide', icon: 'menu_book', bg: '#2e8b57' }
]
const FAN = ['palomar', 'brassHook', 'bottleMap']
const MOSAIC = ['hook_single', 'reel_spin', 'float_waggler', 'lure_wobbler', 'bait_boilie', 'sinker_method']

function confirmNew () {
  $q.dialog({
    title: t('home.confirmNewTitle'),
    message: t('home.confirmNew'),
    cancel: { label: t('common.cancel'), flat: true, noCaps: true },
    ok: { label: t('home.newGame'), color: 'negative', noCaps: true, unelevated: true },
    persistent: true
  }).onOk(() => {
    game.resetGame()
    router.push('/new')
  })
}
</script>

<style lang="scss" scoped>
.hero { position: relative; overflow: hidden; background: var(--ink); display: flex; flex-direction: column; }
.hero-art { width: 100%; }
.hero-fade { position: absolute; left: 0; right: 0; top: 0; aspect-ratio: 16 / 9; background: linear-gradient(180deg, rgba(11, 42, 58, 0) 55%, rgba(11, 42, 58, 1) 100%); pointer-events: none; }
.hero-content { position: relative; padding-bottom: 32px; margin-top: -48px; color: #fff; width: 100%; }
@media (min-width: 800px) {
  .hero { min-height: min(80vh, 680px); justify-content: flex-end; }
  .hero-art { position: absolute !important; inset: 0; aspect-ratio: auto !important; height: 100%; }
  .hero-fade { inset: 0; aspect-ratio: auto; background: linear-gradient(90deg, rgba(11, 42, 58, .92) 0%, rgba(11, 42, 58, .55) 45%, rgba(11, 42, 58, 0) 75%), linear-gradient(180deg, transparent 60%, rgba(11, 42, 58, .6)); }
  .hero-content { margin-top: 0; padding-top: 120px; padding-bottom: 56px; max-width: 1180px; }
  .hero-content > * { max-width: 560px; }
}
.hero-kicker { color: var(--gold); }
.hero-title {
  margin: 6px 0 10px; display: flex; flex-direction: column;
  span { font: 800 clamp(48px, 13vw, 92px)/.95 var(--font-ui); letter-spacing: -.02em; text-shadow: 0 4px 24px rgba(0, 0, 0, .3); }
  small { font: italic 600 clamp(20px, 5vw, 30px)/1.2 var(--font-story); color: var(--gold); }
}
.hero-tagline { font: 18px/1.6 var(--font-story); max-width: 560px; color: #e6f1ef; margin: 0 0 20px; }
.hero-actions { display: flex; flex-wrap: wrap; gap: 10px; }
.section-title { font: 800 clamp(24px, 5vw, 32px)/1.15 var(--font-ui); color: var(--heading); margin: 0 0 16px; &.light { color: #fff; } }
.features { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 12px; }
.feature { display: flex; align-items: center; gap: 14px; background: var(--surface); border-radius: 16px; padding: 14px; box-shadow: 0 2px 0 rgba(11, 42, 58, .06); }
.f-icon { width: 48px; height: 48px; border-radius: 14px; display: grid; place-items: center; color: #fff; flex: none; }
.f-text { font: 700 15px/1.35 var(--font-ui); color: var(--heading); }
.cards-band { background: var(--ink); color: #dcebe8; padding: 40px 0; overflow: hidden; }
.cards-band-inner { display: grid; gap: 24px; align-items: center; grid-template-columns: 1fr; }
@media (min-width: 800px) { .cards-band-inner { grid-template-columns: 1fr 1fr; } }
.cb-text p { font: 17px/1.6 var(--font-story); }
.cb-fan { position: relative; height: 300px; display: flex; justify-content: center; align-items: center; }
.fan-card {
  position: absolute; width: 170px;
  transform: translateX(calc(var(--i) * 92px)) rotate(calc(var(--i) * 9deg)) translateY(calc(var(--i) * var(--i) * 14px));
  transition: transform .3s ease;
}
.cb-fan:hover .fan-card { transform: translateX(calc(var(--i) * 110px)) rotate(calc(var(--i) * 12deg)) translateY(calc(var(--i) * var(--i) * 18px - 8px)); }
.guide-grid { display: grid; gap: 14px; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); }
.guide-tile {
  text-decoration: none; color: var(--heading); background: var(--surface); border-radius: 20px; overflow: hidden;
  box-shadow: 0 6px 18px rgba(11, 42, 58, .1); transition: transform .2s;
  &:hover { transform: translateY(-4px); }
  b { display: block; padding: 14px 16px; font: 800 17px var(--font-ui); }
}
.gt-art { aspect-ratio: 16 / 9; background: var(--surface-3); overflow: hidden; }
.tackle-mosaic { display: grid; grid-template-columns: repeat(3, 1fr); gap: 4px; padding: 10px 20px; background: var(--art-bg); }
.fish-tile { display: grid; place-items: center; padding: 10px; background: linear-gradient(180deg, #bfe3e0, #6fb7b0); }
</style>
