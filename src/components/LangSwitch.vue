<template>
  <div class="lang-switch" role="radiogroup" :aria-label="t('nav.language')">
    <button v-for="l in LANGS" :key="l.id" type="button" role="radio" :aria-checked="locale === l.id"
      :class="{ active: locale === l.id }" @click="setLocale(l.id)">
      {{ l.label }}
    </button>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import { setLocale } from '@/boot/i18n'

const { locale, t } = useI18n()
const LANGS = [{ id: 'bg', label: 'БГ' }, { id: 'en', label: 'EN' }]
</script>

<style lang="scss" scoped>
.lang-switch {
  display: inline-flex; padding: 3px; border-radius: 99px; background: rgba(255, 255, 255, .12);
  button {
    all: unset; cursor: pointer; font: 800 12px var(--font-ui); letter-spacing: .04em;
    padding: 6px 10px; border-radius: 99px; color: rgba(255, 255, 255, .75); min-width: 24px; text-align: center;
    &.active { background: var(--gold); color: var(--ink); }
    &:focus-visible { outline: 2px solid #fff; }
  }
}
</style>
