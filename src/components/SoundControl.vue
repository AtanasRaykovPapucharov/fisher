<template>
  <!-- compact: a header button that opens a small mixer; inline: the same controls inside a settings list -->
  <q-btn v-if="!inline" flat round dense :icon="icon" class="sound-btn" :aria-label="t('sound.title')">
    <q-tooltip>{{ t('sound.title') }}</q-tooltip>
    <q-menu anchor="bottom right" self="top right" :offset="[0, 8]" class="sound-menu" transition-show="jump-down" transition-hide="jump-up">
      <div class="sc-pop">
        <div class="sc-head">
          <b>{{ t('sound.title') }}</b>
          <span class="sc-val">{{ muted ? t('sound.muted') : `${percent}%` }}</span>
        </div>
        <div class="sc-row">
          <q-btn round unelevated :color="muted ? 'negative' : 'secondary'" text-color="white" :icon="icon" size="md"
            :aria-label="muted ? t('sound.unmute') : t('sound.mute')" :aria-pressed="muted" @click="profile.toggleMute()" />
          <q-slider :model-value="volume" :min="0" :max="100" :step="5" color="accent" track-size="6px" thumb-size="22px"
            :aria-label="t('sound.volume')" class="sc-slider" @update:model-value="setVol" @change="preview" />
        </div>
        <p class="sc-hint">{{ t('sound.hint') }}</p>
      </div>
    </q-menu>
  </q-btn>

  <div v-else class="sc-inline">
    <q-item tag="label" class="sc-item">
      <q-item-section avatar><q-icon :name="icon" /></q-item-section>
      <q-item-section>
        <q-item-label>{{ t('sound.title') }}</q-item-label>
        <q-item-label caption>{{ t('sound.hint') }}</q-item-label>
      </q-item-section>
      <q-item-section side><q-toggle :model-value="!muted" color="accent" :aria-label="muted ? t('sound.unmute') : t('sound.mute')" @update:model-value="profile.toggleMute()" /></q-item-section>
    </q-item>
    <div class="sc-row sc-row--inline" :class="{ 'is-off': muted }">
      <q-icon name="volume_mute" size="20px" />
      <q-slider :model-value="volume" :min="0" :max="100" :step="5" color="accent" track-size="6px" thumb-size="22px" label :label-value="`${percent}%`"
        :aria-label="t('sound.volume')" class="sc-slider" @update:model-value="setVol" @change="preview" />
      <q-icon name="volume_up" size="20px" />
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useProfileStore } from '@/stores/profile'
import { sound } from '@/composables/useSound'

defineProps({ inline: { type: Boolean, default: false } })
const { t } = useI18n()
const profile = useProfileStore()

const muted = computed(() => profile.p.sound.muted || profile.p.sound.volume === 0)
const volume = computed(() => Math.round(profile.p.sound.volume * 100))
const percent = computed(() => volume.value)
const icon = computed(() => muted.value ? 'volume_off' : volume.value < 45 ? 'volume_down' : 'volume_up')

function setVol (v) { profile.setVolume(v / 100) }
function preview () { sound('reel') }
</script>

<style lang="scss" scoped>
.sound-btn { color: #fff; }
.sc-pop { width: 280px; padding: 14px 16px 10px; background: var(--surface-2); color: var(--heading); }
.sc-head { display: flex; justify-content: space-between; align-items: baseline; b { font: 800 15px var(--font-ui); } }
.sc-val { font: 800 13px var(--font-ui); color: var(--sun); }
.sc-row { display: flex; align-items: center; gap: 14px; margin-top: 10px; }
.sc-slider { flex: 1; }
.sc-hint { margin: 8px 0 0; font: 600 12px/1.35 var(--font-ui); color: var(--muted); }
.sc-item { border-radius: 14px; padding-left: 4px; padding-right: 4px; :deep(.q-item__label) { font-weight: 800; } }
.sc-row--inline { margin: 0 8px 10px 56px; color: var(--muted); transition: opacity .2s; &.is-off { opacity: .45; } }
</style>
