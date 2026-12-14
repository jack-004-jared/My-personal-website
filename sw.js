/* Cache the site's local backgrounds and photos before activating the new worker. */
const CACHE_NAME = "jme-site-images-v2";

const IMAGE_FILES = [
  "./images/home-background.jpg",
  "./images/profile-background.jpg",
  "./images/about-background.jpg",
  "./images/skills-background.png",
  "./images/documents-background.png",
  "./images/friends-garden.jpg",
  "./images/home-profile.png",
  "./images/profile-photo.png",
  "./images/about-photo.png",
  "./images/skills.png",
  "./images/documents.png",
  "./images/family-sunset.webp",
  "./images/education.png",
  "./images/garsen-hometown.png",
  "./images/contact-us.png"
];

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);

    // Do not silently activate with missing images: wait until every local
    // background and page photo has been downloaded into the cache.
    await cache.addAll(IMAGE_FILES);

    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys
        .filter(key => key.startsWith("jme-site-images-") && key !== CACHE_NAME)
        .map(key => caches.delete(key))
    );
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  const imageExtensions = ["png", "jpg", "jpeg", "webp", "gif", "svg"];

  if (
    request.method !== "GET" ||
    url.origin !== self.location.origin ||
    !imageExtensions.includes(url.pathname.split(".").pop().toLowerCase())
  ) {
    return;
  }

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request, { ignoreSearch: true });

    // Serve saved images immediately; only fetch if an image is not cached yet.
    if (cached) return cached;

    const response = await fetch(request);
    if (response.ok) {
      await cache.put(request, response.clone());
    }
    return response;
  })());
});
