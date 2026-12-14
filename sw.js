/* Cache all local site backgrounds and page photographs for reliable repeat visits. */
const CACHE_NAME = "jme-site-images-v6";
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
  "./images/contact-us.png",
  "./images/ghgh.png",
  "./images/christmas-card-2027.png",
  "./images/posts-profile.webp"
];

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    // Cache each image independently so one missing asset cannot cancel installation.
    await Promise.allSettled(IMAGE_FILES.map(async file => {
      const response = await fetch(file, { cache: "reload" });
      if (response.ok) await cache.put(file, response);
    }));
    await self.skipWaiting();
  })());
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