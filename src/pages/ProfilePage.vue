<template>
  <q-page class="page-narrow profile-page">
    <!-- identity card -->
    <section class="id-card">
      <div class="id-bg" aria-hidden="true"><SceneArt :art="{ time: isDark ? 'night' : 'dawn', parts: isDark ? ['stars', 'moon', 'reeds'] : ['mist', 'reeds', 'float'] }" :rounded="false" :vignette="false" /></div>
      <button type="button" class="id-avatar" :aria-label="t('profile.avatar')" @click="pickOpen = !pickOpen">
        <AvatarImg :id="profile.p.avatar" size="96px" />
        <span class="id-edit"><q-icon name="edit" size="14px" /></span>
      </button>
      <q-input v-model="profile.p.name" dense borderless :placeholder="t('profile.namePlaceholder')" maxlength="20" class="id-name" input-class="text-center" />
      <div class="id-rank"><q-icon name="military_tech" /> {{ tr(profile.rank.name) }}</div>
      <div class="id-progress">
        <q-linear-progress :value="profile.unlockedCount / ACHIEVEMENT_ORDER.length" rounded size="8px" color="accent" track-color="blue-grey-8" />
        <small>{{ t('profile.unlocked', { n: profile.unlockedCount, total: ACHIEVEMENT_ORDER.length }) }}</small>
      </div>
    </section>

    <q-slide-transition>
      <div v-show="pickOpen" class="avatar-grid" role="radiogroup" :aria-label="t('profile.avatar')">
        <button v-for="id in AVATAR_IDS" :key="id" type="button" role="radio" :aria-checked="profile.p.avatar === id"
          class="avatar-opt" :class="{ active: profile.p.avatar === id }" @click="choose(id)">
          <AvatarImg :id="id" size="100%" />
        </button>
      </div>
    </q-slide-transition>

    <!-- statistics -->
    <section class="block">
      <h2>{{ t('profile.stats') }}</h2>
      <div class="stat-tiles">
        <div class="tile"><q-icon name="play_circle" /><b>{{ s.started }}</b><span>{{ t('profile.started') }}</span></div>
        <div class="tile"><q-icon name="flag" /><b>{{ s.finished }}</b><span>{{ t('profile.finished') }}</span></div>
        <div class="tile"><q-icon name="set_meal" /><b>{{ s.fish }}</b><span>{{ t('profile.fish') }}</span></div>
        <div class="tile"><q-icon name="emoji_events" /><b>{{ s.bestScore ? s.bestScore.toFixed(1) : '—' }}</b><span>{{ t('profile.best') }}<template v-if="s.bestScore"> ({{ t('common.kg') }})</template></span></div>
        <div class="tile wide">
          <div v-if="s.biggest" class="big-fish"><FishArt :id="s.biggest.fish" /></div>
          <div>
            <span>{{ t('profile.biggest') }}</span>
            <b>{{ s.biggest ? `${s.biggest.weight.toFixed(1)} ${t('common.kg')}` : '—' }}</b>
            <small v-if="s.biggest">{{ tr(FISH[s.biggest.fish].name) }}</small>
          </div>
          <div v-if="s.kings" class="kings"><q-icon name="workspace_premium" /> ×{{ s.kings }}</div>
        </div>
      </div>
    </section>

    <!-- endings -->
    <section class="block">
      <h2>{{ t('profile.endings') }} <small>{{ profile.p.endings.length }}/{{ ENDING_ORDER.length }}</small></h2>
      <div class="endings">
        <div v-for="e in ENDING_ORDER" :key="e" class="ending" :class="[e, { got: profile.p.endings.includes(e) }]">
          <q-icon :name="profile.p.endings.includes(e) ? TIERS[e].icon : 'lock'" size="26px" />
          <span>{{ profile.p.endings.includes(e) ? tr(TIERS[e].title) : t('profile.endingLocked') }}</span>
        </div>
      </div>
    </section>

    <!-- achievements -->
    <section class="block">
      <h2>{{ t('profile.achievements') }} <small>{{ profile.unlockedCount }}/{{ ACHIEVEMENT_ORDER.length }}</small></h2>
      <div class="ach-grid">
        <div v-for="id in ACHIEVEMENT_ORDER" :key="id" class="ach" :class="{ got: profile.p.achievements[id] }">
          <span class="ach-icon" :style="profile.p.achievements[id] ? { background: ACHIEVEMENTS[id].color } : null">
            <q-icon :name="profile.p.achievements[id] ? ACHIEVEMENTS[id].icon : 'lock'" size="22px" />
          </span>
          <div>
            <b>{{ tr(ACHIEVEMENTS[id].name) }}</b>
            <small>{{ tr(ACHIEVEMENTS[id].text) }}</small>
          </div>
        </div>
      </div>
    </section>

    <!-- settings -->
    <section class="block settings">
      <h2>{{ t('profile.settings') }}</h2>

      <div class="set-row">
        <div class="set-label"><q-icon name="contrast" /> {{ t('profile.theme') }}</div>
        <q-btn-toggle v-model="profile.p.theme" no-caps rounded unelevated spread class="seg" toggle-color="secondary" toggle-text-color="white"
          :options="[
            { value: 'auto', icon: 'brightness_auto', label: t('profile.themeAuto') },
            { value: 'light', icon: 'light_mode', label: t('profile.themeLight') },
            { value: 'dark', icon: 'dark_mode', label: t('profile.themeDark') }
          ]" />
      </div>

      <div class="set-row inline">
        <div class="set-label"><q-icon name="translate" /> {{ t('profile.language') }}</div>
        <LangSwitch class="lang-dark" />
      </div>

      <div class="set-row">
        <div class="set-label"><q-icon name="format_size" /> {{ t('profile.textSize') }}</div>
        <q-btn-toggle v-model="profile.p.textSize" no-caps rounded unelevated spread class="seg" toggle-color="secondary" toggle-text-color="white"
          :options="[{ value: 's', label: 'A−' }, { value: 'm', label: 'A' }, { value: 'l', label: 'A+' }, { value: 'xl', label: 'A++' }]" />
        <p class="preview story-text-preview">{{ t('profile.preview') }}</p>
      </div>

      <q-item tag="label" class="set-switch">
        <q-item-section avatar><q-icon name="animation" /></q-item-section>
        <q-item-section>
          <q-item-label>{{ t('profile.motion') }}</q-item-label>
          <q-item-label caption>{{ t('profile.motionHint') }}</q-item-label>
        </q-item-section>
        <q-item-section side><q-toggle v-model="profile.p.motion" color="accent" /></q-item-section>
      </q-item>

      <q-item v-if="canVibrate" tag="label" class="set-switch">
        <q-item-section avatar><q-icon name="vibration" /></q-item-section>
        <q-item-section>
          <q-item-label>{{ t('profile.haptics') }}</q-item-label>
          <q-item-label caption>{{ t('profile.hapticsHint') }}</q-item-label>
        </q-item-section>
        <q-item-section side><q-toggle v-model="profile.p.haptics" color="accent" @update:model-value="v => v && profile.vibrate(30)" /></q-item-section>
      </q-item>

      <q-item v-if="installable" clickable class="set-switch" @click="install">
        <q-item-section avatar><q-icon name="install_mobile" color="accent" /></q-item-section>
        <q-item-section>
          <q-item-label>{{ t('profile.install') }}</q-item-label>
          <q-item-label caption>{{ t('profile.installHint') }}</q-item-label>
        </q-item-section>
        <q-item-section side><q-icon name="chevron_right" /></q-item-section>
      </q-item>

      <q-btn flat rounded no-caps color="negative" icon="delete_forever" :label="t('profile.reset')" class="q-mt-md full-width" @click="reset" />
    </section>
  </q-page>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { useQuasar } from 'quasar'
import { useProfileStore } from '@/stores/profile'
import { useGameStore } from '@/stores/game'
import { useTr } from '@/composables/useTr'
import { ACHIEVEMENTS, ACHIEVEMENT_ORDER, ENDING_ORDER } from '@/data/achievements'
import { TIERS } from '@/data/endings'
import { FISH } from '@/data/fish'
import { AVATAR_IDS } from '@/art/avatarArt'
import AvatarImg from '@/components/AvatarImg.vue'
import SceneArt from '@/components/SceneArt.vue'
import FishArt from '@/components/FishArt.vue'
import LangSwitch from '@/components/LangSwitch.vue'

const $q = useQuasar()
const profile = useProfileStore()
const game = useGameStore()
const { tr, t } = useTr()

const s = computed(() => profile.p.stats)
const isDark = computed(() => $q.dark.isActive)
const pickOpen = ref(false)
const canVibrate = typeof navigator !== 'undefined' && 'vibrate' in navigator

function choose (id) {
  profile.p.avatar = id
  profile.vibrate(15)
  pickOpen.value = false
}

// PWA install prompt (captured in boot/settings.js)
const installable = ref(!!window.__ribaryaInstall)
const onInstallable = () => { installable.value = true }
onMounted(() => window.addEventListener('ribarya-installable', onInstallable))
onBeforeUnmount(() => window.removeEventListener('ribarya-installable', onInstallable))
async function install () {
  const e = window.__ribaryaInstall
  if (!e) return
  e.prompt()
  await e.userChoice.catch(() => null)
  window.__ribaryaInstall = null
  installable.value = false
}

function reset () {
  $q.dialog({
    title: t('profile.reset'),
    message: t('profile.resetConfirm'),
    cancel: { label: t('common.cancel'), flat: true, noCaps: true },
    ok: { label: t('profile.reset'), color: 'negative', noCaps: true, unelevated: true },
    persistent: true
  }).onOk(() => {
    profile.resetAll()
    game.resetGame()
    game.collection.cards.splice(0)
    game.collection.fish.splice(0)
    $q.notify({ message: t('profile.resetDone'), icon: 'check', color: 'positive' })
  })
}
</script>

<style lang="scss" scoped>
.profile-page { padding-top: 16px; padding-bottom: 40px; }
.id-card {
  position: relative; overflow: hidden; border-radius: 26px; text-align: center; padding: 90px 16px 18px;
  background: var(--ink); color: #fff; box-shadow: 0 14px 34px var(--shadow);
}
.id-bg { position: absolute; left: 0; right: 0; top: 0; height: 150px; opacity: .9; }
.id-bg :deep(.scene-art) { height: 150px; aspect-ratio: auto; }
.id-bg::after { content: ''; position: absolute; inset: 0; background: linear-gradient(180deg, transparent 30%, var(--ink) 100%); }
.id-avatar {
  all: unset; position: relative; cursor: pointer; display: inline-block; border-radius: 50%;
  box-shadow: 0 0 0 4px var(--ink), 0 0 0 7px var(--gold), 0 10px 24px rgba(0, 0, 0, .4);
  transition: transform .2s;
  &:hover { transform: scale(1.04); }
  &:focus-visible { outline: 3px solid #fff; outline-offset: 8px; }
}
.id-edit { position: absolute; right: -2px; bottom: -2px; width: 28px; height: 28px; border-radius: 50%; background: var(--gold); color: var(--ink); display: grid; place-items: center; }
.id-name { max-width: 280px; margin: 10px auto 0; :deep(input) { color: #fff; font: 800 24px var(--font-ui); } :deep(input::placeholder) { color: rgba(255, 255, 255, .5); } }
.id-rank { display: inline-flex; align-items: center; gap: 6px; font: 800 13px var(--font-ui); color: var(--gold); text-transform: uppercase; letter-spacing: .08em; }
.id-progress { max-width: 260px; margin: 10px auto 0; small { display: block; margin-top: 4px; opacity: .7; font: 700 12px var(--font-ui); } }
.avatar-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; padding: 14px 6px 4px; }
.avatar-opt {
  all: unset; cursor: pointer; aspect-ratio: 1; border-radius: 50%; transition: transform .15s;
  box-shadow: 0 0 0 3px transparent;
  &.active { box-shadow: 0 0 0 3px var(--gold); transform: scale(1.06); }
  &:focus-visible { outline: 3px solid var(--sun); outline-offset: 3px; }
}
.block {
  background: var(--surface); border-radius: 22px; padding: 16px; margin-top: 14px; box-shadow: 0 2px 0 var(--shadow);
  h2 { margin: 0 0 12px; font: 800 14px var(--font-ui); text-transform: uppercase; letter-spacing: .08em; color: var(--teal); display: flex; align-items: baseline; gap: 6px; small { color: var(--muted); font-size: 12px; } }
}
.stat-tiles { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; }
@media (min-width: 600px) { .stat-tiles { grid-template-columns: repeat(4, 1fr); } }
.tile {
  background: var(--surface-3); border-radius: 16px; padding: 12px; display: flex; flex-direction: column; gap: 2px;
  .q-icon { color: var(--sun); font-size: 20px; }
  b { font: 800 26px/1.1 var(--font-ui); color: var(--heading); }
  span { font: 700 12px var(--font-ui); color: var(--muted); }
  &.wide { grid-column: 1 / -1; flex-direction: row; align-items: center; gap: 12px; b { display: block; } small { color: var(--muted); font: 600 12px var(--font-ui); } }
}
.big-fish { width: 120px; flex: none; }
.kings { margin-left: auto; font: 800 18px var(--font-ui); color: var(--gold); display: flex; align-items: center; gap: 4px; }
.endings { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; }
.ending {
  display: flex; align-items: center; gap: 10px; padding: 12px; border-radius: 14px; background: var(--locked-bg); color: var(--locked-text);
  font: 800 14px/1.2 var(--font-ui); border: 1.5px dashed var(--border);
  &.got { border-style: solid; color: var(--heading); background: var(--surface-3); }
  &.got.legend .q-icon { color: var(--gold); }
  &.got.champion .q-icon { color: #8a96a3; }
  &.got.podium .q-icon { color: #c9875a; }
  &.got.angler .q-icon { color: var(--teal); }
}
.ach-grid { display: grid; gap: 8px; grid-template-columns: 1fr; }
@media (min-width: 600px) { .ach-grid { grid-template-columns: 1fr 1fr; } }
.ach {
  display: flex; align-items: center; gap: 12px; padding: 10px; border-radius: 14px; background: var(--surface-3); opacity: .55;
  b { display: block; font: 800 14px var(--font-ui); color: var(--heading); }
  small { font: 600 12px/1.3 var(--font-ui); color: var(--muted); }
  &.got { opacity: 1; }
}
.ach-icon { width: 42px; height: 42px; border-radius: 12px; display: grid; place-items: center; flex: none; background: var(--locked-chip); color: #fff; }
.set-row { margin-bottom: 14px; &.inline { display: flex; align-items: center; justify-content: space-between; } }
.set-label { font: 800 14px var(--font-ui); color: var(--heading); display: flex; align-items: center; gap: 8px; margin-bottom: 8px; .inline & { margin: 0; } }
.seg { width: 100%; background: var(--surface-3); :deep(.q-btn) { font-weight: 800; } }
.lang-dark { background: var(--ink); }
.preview { margin: 10px 0 0; padding: 10px 12px; border-radius: 12px; background: var(--surface-3); font: italic var(--story-size)/1.6 var(--font-story); color: var(--text); transition: font-size .2s; }
.set-switch { border-radius: 14px; padding-left: 4px; padding-right: 4px; :deep(.q-item__label) { font-weight: 800; } }
</style>
