const VERSION = 'campuseats-v2' // change this on every deploy

const SHELL = [
  '/', '/index.html', '/manifest.webmanifest',
  '/icons/pwa-192x192.png', '/icons/pwa-512x512.png',
]

// 1. INSTALL: cache the shell, then Vite's hashed /assets/ files
self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(VERSION)
    await cache.addAll(SHELL)
    const html = await (await fetch('/index.html')).text()
    const assets = [...html.matchAll(/\/assets\/[^"']+/g)].map((m) => m[0])
    await cache.addAll(assets)
  })())
})

// 2. ACTIVATE: delete old caches, take control of open tabs
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys()
    await Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k)))
    await self.clients.claim()
  })())
})

// 3. FETCH: answer every request
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url)

  // Leave alone: non-GET, other sites (Firebase), and /__/ (Google sign-in)
  if (event.request.method !== 'GET'
      || url.origin !== self.location.origin
      || url.pathname.startsWith('/__/')) return

  // Pages: network first, cached index.html as fallback
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request).catch(() => caches.match('/index.html', { ignoreVary: true })),
    )
    return
  }

  // Other files: cache first, and never leave the promise rejected
  event.respondWith(
    caches.match(event.request, { ignoreVary: true }).then((cached) => {
      if (cached) return cached
      return fetch(event.request).catch(() => Response.error())
    }),
  )
})