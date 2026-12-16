/**
 * OpenBrick Offline Service Worker (sw.js)
 * ----------------------------------------
 * LEARNING NOTE:
 * A "Service Worker" is a tiny background script that tells Safari on your iPhone
 * to save a local copy of index.html, styles.css, and app.js.
 * That way, your OpenBrick Home Screen app opens instantaneously — even in
 * Airplane Mode or when Safari itself is blocked by Strict Mode!
 */

const CACHE_NAME = "openbrick-pwa-v2";
const ASSETS_TO_CACHE = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./manifest.webmanifest",
  "./icon.svg"
];

// 1. Install event: download and cache our core files once
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS_TO_CACHE))
  );
  self.skipWaiting();
});

// 2. Activate event: clean up any older cache versions when we update the app
self.addEventListener("activate", (event) => {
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

// 3. Fetch event: serve cached files offline, while refreshing in the background
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      const networkFetch = fetch(event.request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const clone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return networkResponse;
        })
        .catch(() => cachedResponse);
      return cachedResponse || networkFetch;
    })
  );
});
