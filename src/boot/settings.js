import { defineBoot } from '#q-app'
import { useProfileStore } from '@/stores/profile'

// Apply theme / text size / motion from the profile before the first paint,
// and register the service worker (offline play, installable app) in production.
export default defineBoot(({ store }) => {
  useProfileStore(store).apply()

  if (import.meta.env.PROD && 'serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js').catch(() => { /* offline support is optional */ })
    })
  }

  // keep the PWA install prompt for the profile page
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault()
    window.__ribaryaInstall = e
    window.dispatchEvent(new Event('ribarya-installable'))
  })
})
