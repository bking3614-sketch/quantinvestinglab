const CACHE_NAME = "smart-assistant-v2-20261209_pastel_star_sprites";

self.addEventListener("install", (e) => {
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request).catch(() => {
      return new Response("오프라인 상태입니다.", {
        status: 503,
        statusText: "Service Unavailable"
      });
    })
  );
});
