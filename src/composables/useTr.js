import { useI18n } from 'vue-i18n'
import { useGameStore } from '@/stores/game'

/** Translate a { bg, en } content object for the current locale ({name} → hero name) */
export function useTr () {
  const { locale, t } = useI18n()
  const game = useGameStore()
  const tr = (o) => {
    if (o == null) return ''
    if (typeof o === 'string') return o
    const s = o[locale.value] ?? o.bg ?? ''
    return s.replace(/\{name\}/g, game.state.name || t('newGame.defaultName'))
  }
  return { tr, locale, t }
}
