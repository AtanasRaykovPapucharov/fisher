<template>
  <q-layout view="hhh lpR fFf" class="main-layout">
    <q-header class="app-header" :class="{ 'is-home': $route.name === 'home' }">
      <q-toolbar class="app-toolbar">
        <q-btn v-if="$q.screen.lt.md" flat round dense icon="menu" :aria-label="t('nav.more')" @click="drawer = !drawer" />
        <router-link to="/" class="brand" :aria-label="t('nav.home')">
          <span class="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="19" fill="#e9b44c" /><path d="M24 8 V24 Q24 32 17 32 Q11 32 11 26 L11 23" stroke="#0b2a3a" stroke-width="3.4" fill="none" stroke-linecap="round" /><circle cx="24" cy="7" r="2.6" fill="none" stroke="#0b2a3a" stroke-width="2.4" /><path d="M11 23 L8.5 19 L13.5 20Z" fill="#0b2a3a" /></svg>
          </span>
          <span class="brand-text">
            <b>{{ t('app.short') }}</b>
            <small>{{ t('app.subtitle') }}</small>
          </span>
        </router-link>
        <q-space />
        <nav v-if="$q.screen.gt.sm" class="top-nav" aria-label="main">
          <router-link v-for="n in TOP_NAV" :key="n.to" :to="n.to" class="top-link" active-class="active">
            {{ t(n.label) }}
          </router-link>
        </nav>
        <SoundControl />
        <ThemeToggle />
        <LangSwitch v-if="$q.screen.gt.xs" class="q-ml-xs" />
        <router-link to="/profile" class="hdr-avatar" :aria-label="t('nav.profile')">
          <UserAvatar :size="34" />
        </router-link>
      </q-toolbar>
    </q-header>

    <q-drawer v-model="drawer" side="left" overlay behavior="mobile" :width="290" class="app-drawer">
      <div class="drawer-head">
        <q-btn flat round dense icon="close" color="white" class="drawer-close" :aria-label="t('common.close')" @click="drawer = false" />
        <router-link :to="profile.p.name ? '/profile' : '/profile?edit=name'" class="drawer-me" @click="drawer = false">
          <UserAvatar :size="48" />
          <span v-if="profile.p.name" class="dm-name">{{ profile.p.name }}</span>
          <span v-else class="dm-add"><q-icon name="person_add" size="16px" /> {{ t('profile.addName') }}</span>
        </router-link>
        <b>{{ t('app.short') }}</b>
        <small>{{ t('app.subtitle') }}</small>
        <LangSwitch class="q-mt-md self-start" />
      </div>
      <q-list padding>
        <q-item v-for="n in NAV" :key="n.to" clickable v-ripple :to="n.to" :exact="n.to === '/'" active-class="drawer-active" @click="drawer = false">
          <q-item-section avatar><q-icon :name="n.icon" /></q-item-section>
          <q-item-section>{{ t(n.label) }}</q-item-section>
        </q-item>
      </q-list>
    </q-drawer>

    <q-page-container>
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </q-page-container>

    <q-footer v-if="$q.screen.lt.md" class="bottom-nav" bordered>
      <nav class="bn-inner" aria-label="tabs">
        <router-link v-for="n in TABS" :key="n.to" :to="n.to" class="bn-item" active-class="active">
          <UserAvatar v-if="n.avatar" :size="26" class="bn-avatar" />
          <q-icon v-else :name="n.icon" size="24px" />
          <span>{{ t(n.label) }}</span>
        </router-link>
      </nav>
    </q-footer>

    <CardReveal />
  </q-layout>
</template>

<script setup>
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import LangSwitch from '@/components/LangSwitch.vue'
import CardReveal from '@/components/CardReveal.vue'
import ThemeToggle from '@/components/ThemeToggle.vue'
import SoundControl from '@/components/SoundControl.vue'
import UserAvatar from '@/components/UserAvatar.vue'
import { useProfileStore } from '@/stores/profile'

const { t } = useI18n()
const drawer = ref(false)
const profile = useProfileStore()

const NAV = [
  { to: '/', label: 'nav.home', icon: 'home' },
  { to: '/play', label: 'nav.play', icon: 'auto_stories' },
  { to: '/rules', label: 'nav.rules', icon: 'menu_book' },
  { to: '/tackle', label: 'nav.tackle', icon: 'phishing' },
  { to: '/fish', label: 'nav.fish', icon: 'set_meal' },
  { to: '/tips', label: 'nav.tips', icon: 'lightbulb' },
  { to: '/cards', label: 'nav.cards', icon: 'style' },
  { to: '/sheet', label: 'nav.sheet', icon: 'backpack' },
  { to: '/profile', label: 'nav.profile', icon: 'person' }
]
const TOP_NAV = NAV.filter(n => !['/', '/profile'].includes(n.to))
const TABS = [
  { to: '/play', label: 'nav.play', icon: 'auto_stories' },
  { to: '/tackle', label: 'nav.tackle', icon: 'phishing' },
  { to: '/cards', label: 'nav.cards', icon: 'style' },
  { to: '/sheet', label: 'nav.sheet', icon: 'backpack' },
  { to: '/profile', label: 'nav.profile', icon: 'person', avatar: true }
]
</script>

<style lang="scss" scoped>
.app-header {
  background: var(--ink);
  background-image: radial-gradient(120% 140% at 100% 0, rgba(31, 111, 120, .55), transparent 60%);
  padding-top: env(safe-area-inset-top);
}
.app-toolbar { min-height: 58px; gap: 6px; max-width: 1180px; margin: 0 auto; width: 100%; }
.hdr-avatar { margin-left: 6px; display: inline-flex; border-radius: 50%; box-shadow: 0 0 0 2px var(--gold); transition: transform .15s; &:hover { transform: scale(1.06); } }
.bn-avatar { box-shadow: 0 0 0 1.5px currentColor; margin-bottom: -1px; }
.brand { display: inline-flex; align-items: center; gap: 10px; color: #fff; text-decoration: none; }
.brand-mark { width: 34px; height: 34px; svg { width: 100%; height: 100%; display: block; } }
.brand-text { display: flex; flex-direction: column; line-height: 1.05; b { font: 800 17px var(--font-ui); } small { font: 600 11px var(--font-ui); color: var(--gold); opacity: .95; } }
@media (max-width: 380px) { .brand-text small { display: none; } }
.top-nav { display: flex; gap: 2px; }
.top-link {
  color: rgba(255, 255, 255, .78); text-decoration: none; font: 700 14px var(--font-ui); padding: 8px 12px; border-radius: 99px;
  &:hover { color: #fff; background: rgba(255, 255, 255, .08); }
  &.active { color: var(--ink); background: var(--gold); }
}
.drawer-close { position: absolute; top: calc(8px + env(safe-area-inset-top)); right: 8px; }
.dm-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dm-add { display: inline-flex; align-items: center; gap: 6px; color: var(--gold); border: 1.5px dashed rgba(233, 180, 76, .7); border-radius: 999px; padding: 6px 12px; font-size: 14px; }
.drawer-me { display: flex; align-items: center; gap: 10px; color: #fff; text-decoration: none; font: 800 16px var(--font-ui); margin-bottom: 14px; padding-right: 40px; min-height: 48px;
  img { box-shadow: 0 0 0 2px var(--gold); } }
.drawer-head { position: relative; background: var(--ink); color: #fff; padding: calc(22px + env(safe-area-inset-top)) 18px 22px; display: flex; flex-direction: column; b { font: 800 20px var(--font-ui); } small { color: var(--gold); font: 600 13px var(--font-ui); } }
.drawer-active { color: var(--teal); background: var(--surface-3); font-weight: 800; }
.bottom-nav { background: var(--surface-2); color: var(--heading); padding-bottom: env(safe-area-inset-bottom); border-top: 1px solid var(--border); }
.bn-inner { display: grid; grid-template-columns: repeat(5, 1fr); }
.bn-item {
  display: flex; flex-direction: column; align-items: center; gap: 2px; padding: 7px 2px 6px;
  color: var(--muted); text-decoration: none; font: 700 10.5px var(--font-ui); position: relative;
  &.active { color: var(--teal); &::before { content: ''; position: absolute; top: 0; left: 28%; right: 28%; height: 3px; border-radius: 0 0 4px 4px; background: var(--sun); } }
}
</style>
