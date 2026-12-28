// Tiene in memoria il gioco: dopo la prima volta parte subito, anche senza rete.
// VERSIONE viene scritta a ogni compilazione (vite.config.ts).
const CACHE = 'coastliner-my7q1ioo'
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys()) if (key.startsWith('coastliner-') && key !== CACHE) await caches.delete(key)
      await self.clients.claim()
    })(),
  )
})
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url)
  if (event.request.method !== 'GET' || url.origin !== location.origin) return
  const page = event.request.mode === 'navigate'
  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE)
      const key = page ? new URL('./', self.registration.scope).href : url.href
      const kept = await cache.match(key)
      if (kept && !page) return kept
      try {
        const fresh = await fetch(event.request)
        if (fresh.ok) event.waitUntil(cache.put(key, fresh.clone()).catch(() => {}))
        return fresh
      } catch (error) {
        if (kept) return kept
        throw error
      }
    })(),
  )
})
