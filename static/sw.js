const CACHE_NAME = "smart-assistant-v2-20261228_dyn_btn";
const STATIC_ASSETS = [
  "/my_dart.css?v=20261228_dart_fast",
  "/my_dart.js?v=20261228_dart_fast",
  "/sec_10q.css?v=20261228_dart_fast",
  "/sec_10q.js?v=20261228_dart_fast",
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_ASSETS)).catch(() => {})
  );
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
      return caches.match(e.request).then((cached) => {
        if (cached) return cached;
        return new Response("오프라인 상태입니다.", {
          status: 503,
          statusText: "Service Unavailable",
        });
      });
    })
  );
});
