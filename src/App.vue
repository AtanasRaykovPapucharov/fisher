<template>
  <router-view />
</template>

<script setup>
import { useMeta } from 'quasar'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

// reactive meta: re-evaluates when the language changes
useMeta(() => ({
  title: t('app.title'),
  meta: { description: { name: 'description', content: t('app.description') } }
}))
</script>
