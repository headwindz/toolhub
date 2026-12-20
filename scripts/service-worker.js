// Let existing tabs finish using their build before replacing its assets.
self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(cacheName).then((cache) =>
    cache.addAll(urls.map((url) => new Request(url, { cache: 'reload' })))
  ))
})

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const names = await caches.keys()
    await Promise.all(names
      .filter((name) => name.startsWith('toolhub-') && name !== cacheName)
      .map((name) => caches.delete(name)))
    await self.clients.claim()
  })())
})

self.addEventListener('fetch', (event) => {
  const { request } = event
  const url = new URL(request.url)
  if (request.method !== 'GET' || url.origin !== self.location.origin) return
  if (!urls.includes(url.pathname)) return

  if (url.pathname.startsWith('/_next/static/')) {
    event.respondWith(caches.match(url.pathname, { cacheName }).then((hit) => hit || fetch(request)))
    return
  }

  // Next falls back to full navigation when an RSC request receives HTML.
  const page = request.mode === 'navigate' || request.headers.has('rsc')
  if (!page && request.destination !== 'image' && request.destination !== 'manifest') return
  event.respondWith(fetch(request).catch(async (error) => {
    const hit = await caches.match(url.pathname, { cacheName, ignoreVary: true })
    if (!hit) throw error
    return hit
  }))
})
