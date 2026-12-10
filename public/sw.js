const CACHE_VERSION = 'system-design-academy-v1'
const APP_CACHE = `${CACHE_VERSION}-app`
const STATIC_CACHE = `${CACHE_VERSION}-static`
const OFFLINE_URL = '/offline.html'
const PRECACHE_URLS = [
  OFFLINE_URL,
  '/manifest.webmanifest',
  '/pwa-icon-192.png',
  '/pwa-icon-512.png',
  '/pwa-icon-maskable-512.png',
]

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(APP_CACHE)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting()),
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key.startsWith('system-design-academy-') && key !== APP_CACHE && key !== STATIC_CACHE)
          .map((key) => caches.delete(key)),
      ))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (event) => {
  const request = event.request
  if (request.method !== 'GET') return

  const url = new URL(request.url)
  if (url.origin !== self.location.origin) return

  if (request.mode === 'navigate') {
    const networkResponse = fetch(request)
    event.waitUntil(
      networkResponse.then((response) => {
        if (!response.ok || response.type !== 'basic') return
        return caches.open(APP_CACHE).then((cache) => cache.put(request, response.clone()))
      }).catch((error) => {
        console.error('Unable to cache the visited page:', error)
      }),
    )
    event.respondWith(
      networkResponse.catch(async () => {
        const cachedPage = await caches.match(request)
        if (cachedPage) return cachedPage
        const offlinePage = await caches.match(OFFLINE_URL)
        if (offlinePage) return offlinePage
        return Response.error()
      }),
    )
    return
  }

  if (
    url.pathname.startsWith('/_next/static/')
    || url.pathname === '/manifest.webmanifest'
    || url.pathname.startsWith('/pwa-icon-')
    || url.pathname === '/favicon.png'
  ) {
    event.respondWith(
      caches.open(STATIC_CACHE).then(async (cache) => {
        const cached = await cache.match(request)
        if (cached) return cached

        const response = await fetch(request)
        if (response.ok && response.type === 'basic') {
          await cache.put(request, response.clone())
        }
        return response
      }),
    )
  }
})
