/* Рибаря – service worker: offline play + fast repeat visits.
   - navigations: network first, fall back to the cached app shell
   - hashed build assets (/assets/*): cache first (they never change)
   - everything else same-origin: stale-while-revalidate */
const VERSION = 'ribarya-v4'
// BASE = папката на sw.js (/theangler/ в хъба) – всичко е спрямо нея
const BASE = new URL('./', self.location).pathname
const SHELL = ['', 'index.html', 'manifest.webmanifest', 'icons/favicon.svg', 'icons/icon-192.png'].map((p) => BASE + p)

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()))
})

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  )
})

self.addEventListener('fetch', (e) => {
  const req = e.request
  if (req.method !== 'GET') return
  const url = new URL(req.url)
  if (url.origin !== self.location.origin) return

  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then(res => { const copy = res.clone(); caches.open(VERSION).then(c => c.put(BASE + 'index.html', copy)); return res })
        .catch(() => caches.match(BASE + 'index.html'))
    )
    return
  }

  if (url.pathname.startsWith(BASE + 'assets/')) {
    e.respondWith(
      caches.match(req).then(hit => hit || fetch(req).then(res => {
        if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)) }
        return res
      }))
    )
    return
  }

  e.respondWith(
    caches.match(req).then(hit => {
      const net = fetch(req).then(res => {
        if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)) }
        return res
      }).catch(() => hit)
      return hit || net
    })
  )
})
