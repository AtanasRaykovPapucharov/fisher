<template>
  <q-btn flat round dense :icon="icon" :aria-label="label" class="theme-toggle" @click="cycle">
    <q-tooltip>{{ label }}</q-tooltip>
  </q-btn>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useProfileStore } from '@/stores/profile'

const { t } = useI18n()
const profile = useProfileStore()
const ORDER = ['auto', 'light', 'dark']
const icon = computed(() => ({ auto: 'brightness_auto', light: 'light_mode', dark: 'dark_mode' }[profile.p.theme]))
const label = computed(() => `${t('profile.theme')}: ${t(`profile.theme${profile.p.theme[0].toUpperCase()}${profile.p.theme.slice(1)}`)}`)
function cycle () {
  profile.p.theme = ORDER[(ORDER.indexOf(profile.p.theme) + 1) % ORDER.length]
}
</script>

<style scoped>
.theme-toggle { color: #fff; }
</style>
