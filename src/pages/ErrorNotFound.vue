<template>
  <div class="not-found">
    <SceneArt :art="{ time: 'night', parts: ['stars', 'moon', 'reeds', 'brokenLine'] }" :rounded="false" class="nf-art" />
    <div class="nf-body">
      <div class="nf-code">404</div>
      <p>{{ t('common.notFound') }}</p>
      <q-btn unelevated rounded no-caps color="accent" text-color="dark" size="lg" icon="home" :label="t('common.goHome')" to="/" />
    </div>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import SceneArt from '@/components/SceneArt.vue'
const { t } = useI18n()
</script>

<style scoped>
.not-found { min-height: 100vh; background: var(--ink); color: #fff; display: flex; flex-direction: column; }
.nf-art { max-height: 55vh; }
.nf-body { text-align: center; padding: 24px; }
.nf-code { font: 800 72px var(--font-ui); color: var(--gold); }
.nf-body p { font: 18px var(--font-story); }
</style>
