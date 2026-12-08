const CACHE_NAME = 'ofd-guardian-v1';
const ASSETS_TO_CACHE = [
  '/OFD-GUARDIAN/',
  '/OFD-GUARDIAN/index.html',
  '/OFD-GUARDIAN/manifest.json',
  '/OFD-GUARDIAN/geofence.js',
  '/OFD-GUARDIAN/app.js',
  '/OFD-GUARDIAN/icon-192.png',
  '/OFD-GUARDIAN/icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS_TO_CACHE))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  // Network-first for HTML/JS so boundary updates propagate immediately when online
  event.respondWith(
    fetch(event.request)
      .then((networkResponse) => {
        const responseClone = networkResponse.clone();
        caches.open(CACHE_NAME).then((cache) => {
          cache.put(event.request, responseClone);
        });
        return networkResponse;
      })
      .catch(() => caches.match(event.request))
  );
});
