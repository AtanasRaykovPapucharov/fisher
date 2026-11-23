<template>
  <q-btn flat round dense :icon="isDark ? 'light_mode' : 'dark_mode'" :aria-label="label" class="theme-toggle" @click="profile.toggleTheme()">
    <q-tooltip>{{ label }}</q-tooltip>
  </q-btn>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useProfileStore } from '@/stores/profile'

const { t } = useI18n()
const profile = useProfileStore()
const isDark = computed(() => profile.p.theme === 'dark')
// the button names the theme it switches to
const label = computed(() => `${t('profile.theme')}: ${t(isDark.value ? 'profile.themeLight' : 'profile.themeDark')}`)
</script>

<style scoped>
.theme-toggle { color: #fff; }
</style>
