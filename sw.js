// Bump this version string every time you push an update to index.html —
// that's what tells devices that already have the app installed to fetch
// the new version instead of quietly continuing to serve the old cached one.
const CACHE_NAME = 'pwa-cache-v2';
const ASSETS = ['./index.html', './manifest.json', './icon.png'];
 
// Install: cache the current set of assets, and activate this new service
// worker immediately instead of waiting for every open tab to be closed.
self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
});
 
// Activate: delete any caches left over from older versions, and take
// control of already-open tabs right away.
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((names) =>
      Promise.all(names.filter((n) => n !== CACHE_NAME).map((n) => caches.delete(n)))
    ).then(() => self.clients.claim())
  );
});
 
// Serve cached content when offline
self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((response) => {
      return response || fetch(e.request);
    })
  );
});
 
