/* Cache all local site backgrounds and page photographs for reliable repeat visits. */
const CACHE_NAME = "jme-site-images-v9";


self.addEventListener("install", event => {
  // Activate quickly. Images are cached as visitors open each page, not all at once.
  event.waitUntil(self.skipWaiting());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter(key => key.startsWith("jme-site-images-") && key !== CACHE_NAME)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  const extensions = ["png", "jpg", "jpeg", "webp", "gif", "svg"];
  if (request.method !== "GET" || url.origin !== self.location.origin ||
      !extensions.includes(url.pathname.split(".").pop().toLowerCase())) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request, {ignoreSearch:true});
    if (cached) return cached;
    const response = await fetch(request);
    if (response.ok) await cache.put(request, response.clone());
    return response;
  })());
});