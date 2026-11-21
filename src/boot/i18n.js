import { defineBoot } from '#q-app'
import { createI18n } from 'vue-i18n'
import { Quasar, LocalStorage } from 'quasar'
import messages from '@/i18n'

export const LOCALE_KEY = 'ribarya-locale'
export const SUPPORTED = ['bg', 'en']

function detectLocale () {
  const saved = LocalStorage.getItem(LOCALE_KEY)
  if (SUPPORTED.includes(saved)) return saved
  const nav = (typeof navigator !== 'undefined' && navigator.language) || 'bg'
  return nav.toLowerCase().startsWith('bg') ? 'bg' : 'en'
}

export const i18n = createI18n({
  legacy: false,
  locale: 'bg',
  fallbackLocale: 'bg',
  globalInjection: true,
  messages
})

/** Change UI + content language and keep Quasar's own language pack in sync */
export async function setLocale (loc) {
  if (!SUPPORTED.includes(loc)) return
  i18n.global.locale.value = loc
  LocalStorage.set(LOCALE_KEY, loc)
  document.documentElement.setAttribute('lang', loc)
  const pack = loc === 'bg'
    ? await import('quasar/lang/bg.js')
    : await import('quasar/lang/en-US.js')
  Quasar.lang.set(pack.default)
}

export default defineBoot(({ app }) => {
  app.use(i18n)
  setLocale(detectLocale())
})
