// Minimal service worker — just enough to satisfy PWA installability
// checks (Chrome/PWABuilder require one to be registered). This does
// not cache anything itself; every request just passes straight
// through to the network as normal.
self.addEventListener("install", (event) => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (event) => {
  event.respondWith(fetch(event.request));
});
