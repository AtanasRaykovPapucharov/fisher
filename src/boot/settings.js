import { defineBoot } from '#q-app'
import { useProfileStore } from '@/stores/profile'

// Apply theme / text size / motion from the profile before the first paint,
// and register the service worker (offline play, installable app) in production.
export default defineBoot(({ store }) => {
  useProfileStore(store).apply()

  if (import.meta.env.PROD && 'serviceWorker' in navigator) {
    // под пътя на хъба (gamebookhub.com/theangler/) работникът е само за /theangler/, не за целия хъб
    const base = import.meta.env.BASE_URL || '/'
    const register = () => navigator.serviceWorker.register(`${base}sw.js`, { scope: base }).catch(() => { /* offline support is optional */ })
    // boot-ът често се пуска СЛЕД 'load' – тогава регистрираме веднага (иначе работникът никога не се включваше)
    if (document.readyState === 'complete') register()
    else window.addEventListener('load', register)
  }

  // keep the PWA install prompt for the profile page
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault()
    window.__ribaryaInstall = e
    window.dispatchEvent(new Event('ribarya-installable'))
  })
})
