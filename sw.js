const CACHE = "story-puzzle-v3";
const ROOT = new URL("./", self.location.href).href;
const ASSETS = ["./", "./index.html", "./manifest.webmanifest", "./icon-180.png", "./icon-192.png", "./icon-512.png"];
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith("story-puzzle-") && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET" || !request.url.startsWith(ROOT)) return;
  if (request.mode === "navigate") {
    event.respondWith(fetch(request).then(response => {
      if (response.ok) {
        const copy = response.clone();
        caches.open(CACHE).then(cache => cache.put(new URL("index.html", ROOT).href, copy));
      }
      return response;
    }).catch(() => caches.match(new URL("index.html", ROOT).href)));
    return;
  }
  if (ASSETS.some(path => new URL(path, ROOT).href === request.url)) {
    event.respondWith(caches.match(request).then(cached => cached || fetch(request)));
  }
});
