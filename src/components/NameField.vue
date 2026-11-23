<template>
  <div class="name-field" :class="[`nf--${variant}`, { 'is-editing': editing }]">
    <!-- reading mode -->
    <template v-if="!editing">
      <button v-if="profile.p.name" type="button" class="nf-display" :aria-label="t('profile.editName')" @click="startEdit">
        <span class="nf-name">{{ profile.p.name }}</span>
        <span class="nf-pen"><q-icon name="edit" size="16px" /></span>
      </button>
      <button v-else type="button" class="nf-empty" @click="startEdit">
        <q-icon name="person_add" size="20px" />
        <span>{{ t('profile.addName') }}</span>
      </button>
    </template>

    <!-- editing mode -->
    <form v-else class="nf-form" @submit.prevent="save">
      <label :for="inputId" class="nf-label">{{ t('profile.nameLabel') }}</label>
      <div class="nf-input-wrap">
        <input
          :id="inputId"
          ref="input"
          v-model="draft"
          class="nf-input"
          type="text"
          maxlength="20"
          autocomplete="nickname"
          autocapitalize="words"
          enterkeyhint="done"
          spellcheck="false"
          :placeholder="t('profile.nameEmpty')"
          @keydown.esc.prevent="cancel"
        >
        <button type="button" class="nf-dice" :title="t('profile.nameSuggest')" :aria-label="t('profile.nameSuggest')" @mousedown.prevent @click="suggest">
          <q-icon name="casino" size="18px" />
        </button>
      </div>
      <div class="nf-meta">
        <span>{{ t('profile.nameHint') }}</span>
        <span :class="{ full: draft.length >= 20 }">{{ draft.length }}/20</span>
      </div>
      <div class="nf-actions">
        <q-btn flat rounded no-caps :label="t('common.cancel')" class="nf-cancel" @mousedown.prevent @click="cancel" />
        <q-btn type="submit" unelevated rounded no-caps color="accent" text-color="dark" icon="check" class="btn-strong nf-save"
          :label="t('common.save')" :disable="!clean" />
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref, computed, nextTick, onMounted } from 'vue'
import { useQuasar } from 'quasar'
import { useI18n } from 'vue-i18n'
import { useProfileStore } from '@/stores/profile'
import { useGameStore } from '@/stores/game'
import { sound } from '@/composables/useSound'

const props = defineProps({
  variant: { type: String, default: 'hero' }, // hero (on dark card) | plain
  autoEdit: { type: Boolean, default: false }
})
const $q = useQuasar()
const { t, locale } = useI18n()
const profile = useProfileStore()
const game = useGameStore()

const inputId = `nf-${Math.random().toString(36).slice(2, 8)}`
const editing = ref(false)
const draft = ref('')
const input = ref(null)
const clean = computed(() => draft.value.replace(/\s+/g, ' ').trim())

const SUGGESTIONS = {
  bg: ['Алекс', 'Ники', 'Мишо', 'Краси', 'Деси', 'Теди', 'Ванко', 'Мира', 'Сашо', 'Ема', 'Шаранджията', 'Тихата кука', 'Нощната сова', 'Капитан Плувка'],
  en: ['Alex', 'Niki', 'Sam', 'Jamie', 'Robin', 'Max', 'Ellie', 'Finn', 'The Carp Whisperer', 'Captain Float', 'Night Owl', 'Silent Hook']
}

async function startEdit () {
  draft.value = profile.p.name || ''
  editing.value = true
  sound('tap')
  await nextTick()
  input.value?.focus()
  input.value?.select()
}

function cancel () {
  editing.value = false
}

function suggest () {
  const list = SUGGESTIONS[locale.value] || SUGGESTIONS.bg
  const others = list.filter(n => n !== draft.value)
  draft.value = others[Math.floor(Math.random() * others.length)]
  sound('dice')
  input.value?.focus()
}

function save () {
  if (!clean.value) return
  const name = profile.setName(clean.value)
  // the hero of the current story gets the new name too
  if (game.state.started) game.state.name = name
  editing.value = false
  sound('success')
  $q.notify({ message: t('profile.nameSaved'), icon: 'check', color: 'positive', timeout: 1500 })
}

onMounted(() => { if (props.autoEdit) startEdit() })
</script>

<style lang="scss" scoped>
.name-field { width: 100%; max-width: 360px; margin: 12px auto 0; }

// ---------- reading mode ----------
.nf-display, .nf-empty {
  all: unset; box-sizing: border-box; cursor: pointer;
  display: inline-flex; align-items: center; justify-content: center; gap: 10px;
  min-height: 48px; max-width: 100%; padding: 6px 8px 6px 18px; border-radius: 999px;
  transition: background .15s, transform .15s;
  &:focus-visible { outline: 3px solid var(--gold); outline-offset: 3px; }
}
.nf-display:hover { background: rgba(255, 255, 255, .08); }
.nf-name { font: 800 clamp(22px, 6vw, 28px)/1.15 var(--font-ui); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; letter-spacing: -.01em; }
.nf-pen {
  width: 34px; height: 34px; border-radius: 50%; flex: none; display: grid; place-items: center;
  background: rgba(255, 255, 255, .14); color: var(--gold);
}
.nf-empty {
  padding: 10px 20px; gap: 8px; font: 800 16px var(--font-ui);
  border: 2px dashed rgba(233, 180, 76, .7); color: var(--gold);
  &:hover { background: rgba(233, 180, 76, .1); transform: translateY(-1px); }
}

// ---------- editing mode ----------
.nf-form { text-align: left; animation: nfIn .25s cubic-bezier(.2, .8, .2, 1); }
@keyframes nfIn { from { opacity: 0; transform: translateY(6px); } }
.nf-label { display: block; font: 800 11px var(--font-ui); text-transform: uppercase; letter-spacing: .12em; color: var(--gold); margin: 0 0 6px 4px; }
.nf-input-wrap { position: relative; }
.nf-input {
  box-sizing: border-box; width: 100%; height: 54px; padding: 0 52px 0 18px;
  border-radius: 16px; border: 2px solid rgba(255, 255, 255, .25);
  background: rgba(255, 255, 255, .08); color: #fff;
  font: 800 20px var(--font-ui); outline: none;
  transition: border-color .15s, background .15s;
  &::placeholder { color: rgba(255, 255, 255, .45); font-weight: 700; }
  &:focus { border-color: var(--gold); background: rgba(255, 255, 255, .12); }
}
.nf-dice {
  all: unset; cursor: pointer; position: absolute; right: 8px; top: 50%; transform: translateY(-50%);
  width: 38px; height: 38px; border-radius: 12px; display: grid; place-items: center;
  color: var(--gold); background: rgba(255, 255, 255, .08);
  &:hover { background: rgba(255, 255, 255, .16); }
  &:focus-visible { outline: 2px solid var(--gold); }
}
.nf-meta { display: flex; justify-content: space-between; gap: 10px; margin: 6px 4px 0; font: 600 12px var(--font-ui); color: rgba(255, 255, 255, .6); .full { color: var(--gold); font-weight: 800; } }
.nf-actions { display: flex; justify-content: flex-end; gap: 8px; margin-top: 12px; }
.nf-cancel { color: rgba(255, 255, 255, .8); }
.nf-save { min-width: 130px; }

// plain variant (on a light/dark page surface instead of the dark hero card)
.nf--plain {
  .nf-display:hover { background: var(--surface-3); }
  .nf-pen { background: var(--surface-3); color: var(--sun); }
  .nf-name { color: var(--heading); }
  .nf-empty { color: var(--sun); border-color: var(--sun); }
  .nf-label { color: var(--teal); }
  .nf-input { border-color: var(--border); background: var(--surface); color: var(--heading); &::placeholder { color: var(--muted); } &:focus { border-color: var(--sun); } }
  .nf-dice { background: var(--surface-3); color: var(--sun); }
  .nf-meta { color: var(--muted); .full { color: var(--sun); } }
  .nf-cancel { color: var(--muted); }
}

@media (max-width: 599px) {
  .nf-actions { > * { flex: 1; } }
  .nf-input { font-size: 18px; } // ≥16px avoids iOS zoom on focus
}
</style>
