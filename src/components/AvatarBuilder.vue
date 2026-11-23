<script setup>
import { computed, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useQuasar } from 'quasar'
import { useProfileStore } from '@/stores/profile'
import UserAvatar from './UserAvatar.vue'
import {
  AVATAR_OPTIONS,
  isColorPart,
  randomConfig,
  sanitizeConfig,
  seededConfig,
  fileToAvatarImage,
  avatarSrc
} from '@/art/avatar'

/* Build a face from parts, or upload a picture.
   Changes stay a draft until "Save". */
const open = defineModel({ type: Boolean, default: false })

const { t } = useI18n()
const $q = useQuasar()
const profile = useProfileStore()

// the controls, grouped as a person would think of them
const GROUPS = [
  { key: 'skin', parts: ['skin'] },
  { key: 'hair', parts: ['hair', 'hairColor'] },
  { key: 'eyes', parts: ['eyes', 'eyeColor'] },
  { key: 'face', parts: ['brows', 'browColor', 'nose', 'mouth'] },
  // four groups, so a hat and glasses can be worn at once
  { key: 'accessory', parts: ['headwear', 'eyewear', 'ears', 'extras'] },
  { key: 'clothes', parts: ['shirt', 'background'] }
]

const config = ref(seededConfig('ribarya'))
const image = ref(null) // data URL of an uploaded picture, or null
const fileInput = ref(null)
const busy = ref(false)

const seed = computed(() => profile.avatarSeed)
const draft = computed(() =>
  image.value ? { kind: 'image', src: image.value } : { kind: 'built', config: config.value }
)

/* Every change can be taken back, so trying things costs nothing. */
const history = ref([])

// start from what is saved each time the dialog opens
watch(open, (isOpen) => {
  if (!isOpen) return
  const saved = profile.p.avatar
  image.value = saved?.kind === 'image' ? saved.src : null
  config.value = sanitizeConfig(saved?.kind === 'built' ? saved.config : null, seed.value)
  history.value = []
}, { immediate: true })

const remember = () => {
  history.value.push({ config: config.value, image: image.value })
  if (history.value.length > 40) history.value.shift()
}
function undo () {
  const last = history.value.pop()
  if (!last) return
  config.value = last.config
  image.value = last.image
}

function set (part, value) {
  remember()
  image.value = null // choosing a part means building, not the photo
  config.value = { ...config.value, [part]: value }
}

/** A different choice for one part only, so a face can be nudged, not redone. */
function rollPart (part) {
  remember()
  image.value = null
  const list = AVATAR_OPTIONS[part]
  const others = list.filter((v) => v !== config.value[part])
  const value = others[Math.floor(Math.random() * others.length)] ?? list[0]
  config.value = { ...config.value, [part]: value }
}

function surprise () {
  remember()
  image.value = null
  config.value = randomConfig()
  profile.vibrate(15)
}

function reset () {
  remember()
  image.value = null
  config.value = seededConfig(seed.value)
}

/** Save the face as a picture, to use elsewhere. */
async function download () {
  const src = avatarSrc(draft.value, seed.value)
  try {
    const img = new Image()
    img.decoding = 'sync'
    await new Promise((resolve, reject) => {
      img.onload = resolve
      img.onerror = reject
      img.src = src
    })
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = 512
    canvas.getContext('2d').drawImage(img, 0, 0, 512, 512)
    const a = document.createElement('a')
    a.href = canvas.toDataURL('image/png')
    a.download = `${(profile.p.name || 'ribarya').replace(/[^\p{L}\p{N}_-]+/gu, '-')}-avatar.png`
    a.click()
  } catch {
    $q.notify({ message: t('avatar.downloadFailed'), color: 'warning' })
  }
}

async function upload (e) {
  const file = e.target.files?.[0]
  e.target.value = ''
  if (!file) return
  busy.value = true
  try {
    remember()
    image.value = await fileToAvatarImage(file)
  } catch {
    $q.notify({ message: t('avatar.badImage'), color: 'negative' })
  } finally {
    busy.value = false
  }
}

function save () {
  const ok = profile.setAvatar(draft.value)
  $q.notify({
    message: ok ? t('avatar.saved') : t('avatar.badImage'),
    color: ok ? 'positive' : 'negative',
    icon: ok ? 'check' : 'error'
  })
  if (ok) open.value = false
}

const optionLabel = (part, value, i) =>
  isColorPart(part) ? t('avatar.colorN', { n: i + 1 }) : t(`avatar.options.${part}.${value}`)
</script>

<template>
  <q-dialog v-model="open" :maximized="$q.screen.lt.sm" transition-show="slide-up" transition-hide="slide-down">
    <q-card class="avatar-builder">
      <q-card-section class="ab-head">
        <div class="ab-title">{{ t('avatar.title') }}</div>
        <q-btn v-close-popup flat round dense icon="close" :aria-label="t('common.close')" />
      </q-card-section>

      <q-card-section class="ab-body">
        <div class="ab-preview">
          <UserAvatar :avatar="draft" :size="148" :alt="t('avatar.preview')" class="ab-big" />
          <p class="ab-sizes">
            <UserAvatar :avatar="draft" :size="34" />
            <UserAvatar :avatar="draft" :size="22" />
            <span>{{ t('avatar.sizes') }}</span>
          </p>
          <div class="ab-preview-actions">
            <q-btn outline rounded no-caps dense color="accent" icon="casino" :label="t('avatar.surprise')" class="ab-act" @click="surprise" />
            <q-btn outline rounded no-caps dense color="accent" icon="undo" :label="t('avatar.undo')" class="ab-act" :disable="!history.length" @click="undo" />
            <q-btn outline rounded no-caps dense color="accent" icon="download" :label="t('avatar.download')" class="ab-act" @click="download" />
            <q-btn outline rounded no-caps dense color="accent" icon="photo_camera" :label="t('avatar.upload')" class="ab-act" :loading="busy" @click="fileInput?.click()" />
            <input ref="fileInput" type="file" accept="image/png,image/jpeg,image/webp" hidden @change="upload" />
            <button v-if="image" type="button" class="ab-link" @click="remember(); image = null">{{ t('avatar.removePhoto') }}</button>
            <button v-else type="button" class="ab-link" @click="reset">{{ t('avatar.reset') }}</button>
          </div>
          <p class="ab-note">{{ image ? t('avatar.photoNote') : t('avatar.builtNote') }}</p>
        </div>

        <div class="ab-controls" :class="{ 'is-muted': image }">
          <section v-for="g in GROUPS" :key="g.key" class="ab-group">
            <h3 class="ab-group-title">{{ t(`avatar.groups.${g.key}`) }}</h3>
            <div v-for="part in g.parts" :key="part" class="ab-part">
              <span v-if="g.parts.length > 1" class="ab-part-label">{{ t(`avatar.parts.${part}`) }}</span>
              <button
                type="button"
                class="ab-dice"
                :aria-label="t('avatar.rollPart', { part: t(`avatar.parts.${part}`) })"
                :title="t('avatar.rollPart', { part: t(`avatar.parts.${part}`) })"
                @click="rollPart(part)"
              >
                <q-icon name="casino" size="16px" />
              </button>
              <div class="ab-options" role="radiogroup" :aria-label="t(`avatar.parts.${part}`)">
                <button
                  v-for="(value, i) in AVATAR_OPTIONS[part]"
                  :key="value"
                  type="button"
                  role="radio"
                  :aria-checked="!image && config[part] === value"
                  :aria-label="optionLabel(part, value, i)"
                  :title="optionLabel(part, value, i)"
                  :class="[isColorPart(part) ? 'ab-swatch' : 'ab-pill', { 'is-on': !image && config[part] === value }]"
                  :style="isColorPart(part) ? { backgroundColor: value } : undefined"
                  @click="set(part, value)"
                >
                  <template v-if="!isColorPart(part)">{{ optionLabel(part, value, i) }}</template>
                </button>
              </div>
            </div>
          </section>
        </div>
      </q-card-section>

      <q-card-actions align="right" class="ab-actions">
        <q-btn v-close-popup flat rounded no-caps :label="t('common.cancel')" />
        <q-btn unelevated rounded no-caps color="accent" text-color="dark" icon="check" class="btn-strong q-px-lg" :label="t('avatar.save')" @click="save" />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<style scoped>
.avatar-builder {
  width: 860px;
  max-width: calc(100vw - 24px);
  background: var(--surface-2);
  color: var(--heading);
  font-family: var(--font-ui);
  border-radius: 22px;
  display: flex;
  flex-direction: column;
}

.ab-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 0;
}

.ab-title {
  font: 800 1.5rem/1.2 var(--font-ui);
}

.ab-body {
  display: grid;
  grid-template-columns: 220px minmax(0, 1fr);
  gap: 24px;
  max-height: 70vh;
  overflow-y: auto;
  overscroll-behavior: contain;
}

.ab-preview {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  position: sticky;
  top: 0;
  align-self: start;
}

.ab-big {
  box-shadow: 0 0 0 4px var(--surface-2), 0 0 0 7px var(--gold), 0 10px 24px var(--shadow);
}

.ab-dice {
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  border: 1px solid var(--border);
  border-radius: 50%;
  background: transparent;
  color: var(--muted);
  cursor: pointer;
}

.ab-dice:hover,
.ab-dice:focus-visible {
  border-color: var(--sun);
  color: var(--sun);
}

.ab-sizes {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 4px 0 0;
  font-size: 0.8rem;
  color: var(--muted);
}

.ab-preview-actions {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 8px;
  width: 100%;
}

.ab-act { font-weight: 700; }

.ab-link {
  align-self: center;
  border: 0;
  background: none;
  color: var(--teal);
  font: 700 0.88rem var(--font-ui);
  text-decoration: underline;
  cursor: pointer;
  padding: 6px;
}

.ab-note {
  margin: 0;
  font-size: 0.85rem;
  line-height: 1.4;
  color: var(--muted);
  text-align: center;
}

.ab-controls {
  display: flex;
  flex-direction: column;
  gap: 14px;
  transition: opacity 0.2s ease;
}

.ab-controls.is-muted {
  opacity: 0.55;
}

.ab-group-title {
  margin: 0 0 6px;
  font: 800 0.8rem var(--font-ui);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--teal);
}

.ab-part {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 12px;
  margin-bottom: 6px;
}

.ab-part-label {
  min-width: 4.5rem;
  font-size: 0.88rem;
  color: var(--muted);
}

.ab-options {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.ab-swatch {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 2px solid var(--border);
  cursor: pointer;
  padding: 0;
}

.ab-swatch.is-on {
  border-color: var(--heading);
  box-shadow: 0 0 0 3px var(--sun);
}

.ab-pill {
  min-height: 34px;
  padding: 4px 12px;
  border: 1.5px solid var(--border);
  border-radius: 999px;
  background: var(--surface);
  color: var(--heading);
  font: inherit;
  font-size: 0.9rem;
  cursor: pointer;
}

.ab-pill.is-on {
  border-color: var(--sun);
  background: var(--surface-3);
  font-weight: 800;
}

.ab-swatch:focus-visible,
.ab-pill:focus-visible {
  outline: 2px solid var(--sun);
  outline-offset: 2px;
}

.ab-actions {
  border-top: 1px solid var(--border);
  padding: 10px 16px calc(10px + env(safe-area-inset-bottom));
}

@media (max-width: 640px) {
  .avatar-builder { border-radius: 0; max-width: 100vw; }
  .ab-body {
    grid-template-columns: 1fr;
    max-height: none;
    flex: 1;
  }

  .ab-preview {
    position: static;
  }

  .ab-preview-actions {
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: center;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ab-controls {
    transition: none;
  }
}
</style>
