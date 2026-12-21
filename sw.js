// Service worker: makes the site installable and lets it load offline.
//
// There is no list of files to keep up to date here. The page sends the address of every file it
// loaded (see registerServiceWorker in js/main.js), and the worker keeps a copy of each. Files are
// always fetched from the network first, so visitors get the latest upload whenever they are
// online; the copies are only used offline. Nothing needs bumping when files change.
const CACHE = "eager";

// The page itself and the app icons, which the page never requests on its own.
const SHELL = ["/", "/manifest.webmanifest", "/icons/icon-192.png", "/icons/icon-512.png"];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(SHELL)));
  self.skipWaiting();
});

// Clear out caches left by older versions of this worker.
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
  );
  self.clients.claim();
});

// The page's list of files it loaded. Only this site's own files are kept, and one that fails
// to download doesn't stop the rest.
self.addEventListener("message", (event) => {
  if (event.data?.type !== "cache-files") return;
  const ownFiles = event.data.urls.filter((url) => new URL(url).origin === self.location.origin);
  event.waitUntil(caches.open(CACHE).then((cache) => Promise.allSettled(ownFiles.map((url) => cache.add(url)))));
});

// Network first, keeping a fresh copy of everything fetched; the cache is only for when offline.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        const copy = response.clone();
        caches.open(CACHE).then((cache) => cache.put(event.request, copy));
        return response;
      })
      .catch(() => caches.match(event.request).then((cached) => cached || caches.match("/")))
  );
});
