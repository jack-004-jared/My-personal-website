/* Preload every image used across the website so repeat visits show them immediately. */
const CACHE_NAME = "jme-site-assets-v23";
const SITE_IMAGES = [
  "./content.json",
  "./posts.json",
  "./posts.js",
  "./images/home-background.webp",
  "./images/home-profile.webp",
  "./images/profile-background.webp",
  "./images/profile-photo.webp",
  "./images/about-background.webp",
  "./images/about-photo.webp",
  "./images/skills-background.webp",
  "./images/skills.webp",
  "./images/documents-background.webp",
  "./images/documents.webp",
  "./images/friends-garden.webp",
  "./images/family-sunset.webp",
  "./images/education.webp",
  "./images/garsen-hometown.webp",
  "./images/contact-us.webp",
  "./images/christmas-card-2027.webp",
  "./images/post-camera.webp",
  "./images/safari-rally.webp",
  "./images/posts-profile.webp",
  "./images/posts-profile-piano.webp",
  "./images/posts-city-lights.webp"
];

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    // Cache each image independently so one missing image cannot block the others.
    await Promise.allSettled(SITE_IMAGES.map(async path => {
      const response = await fetch(path, { cache: "reload" });
      if (response.ok) await cache.put(path, response);
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter(key => (key.startsWith("jme-site-images-") || key.startsWith("jme-site-assets-")) && key !== CACHE_NAME)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  const extensions = ["png", "jpg", "jpeg", "webp", "gif", "svg", "json", "js"];
  if (request.method !== "GET" || url.origin !== self.location.origin ||
      !extensions.includes(url.pathname.split(".").pop().toLowerCase())) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const isPostsProfile = url.pathname.endsWith("/images/posts-profile.webp");
    const isDataAsset = /\.(json|js)$/.test(url.pathname);

    // Keep page data and scripts available from the saved cache for fast repeat and offline visits.
    if (isDataAsset) {
      const saved = await cache.match(request, { ignoreSearch: true });
      if (saved) return saved;
    }

    // Always check the latest Posts portrait online first, then refresh the saved copy.
    if (isPostsProfile) {
      try {
        const freshRequest = new Request(request, { cache: "no-store" });
        const freshResponse = await fetch(freshRequest);
        if (freshResponse.ok) {
          await cache.put(request, freshResponse.clone());
          return freshResponse;
        }
      } catch (_) {
        // If offline, use the last saved portrait below.
      }
    }

    const cached = await cache.match(request, { ignoreSearch: true });
    if (cached) return cached;
    const response = await fetch(request);
    if (response.ok) await cache.put(request, response.clone());
    return response;
  })());
});
