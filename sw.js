const CACHE_NAME = 'fndr-main-v7';
const APP_FILES = ['./','./index.html','./styles.css','./theme.css','./functional.css','./support.css','./app.js','./interactions.js','./navigation.js','./manifest.webmanifest','./icons/icon.svg'];
const APP_URL = new URL('./', self.registration.scope).href;
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(APP_FILES.map(path => new URL(path, self.registration.scope).href));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith('fndr-') && key !== CACHE_NAME).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    if (event.request.mode === 'navigate') {
      try { const response = await fetch(event.request); if (response.ok) cache.put(event.request, response.clone()); return response; }
      catch { return (await cache.match(event.request)) || (await cache.match(APP_URL)) || Response.error(); }
    }
    const cached = await cache.match(event.request);
    if (cached) return cached;
    try { const response = await fetch(event.request); if (response.ok) cache.put(event.request, response.clone()); return response; }
    catch { return Response.error(); }
  })());
});
