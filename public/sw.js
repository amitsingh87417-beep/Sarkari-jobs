/* Sarkari Jobs Fast v3.5 Pro — PWA Service Worker (Fast Mobile & Installable App) */
const CACHE_NAME = "sju-v73-pro-static";
const CORE_ASSETS = [
  "/",
  "/styles.css?v=5.6",
  "/favicon-192x192.png",
  "/favicon-512x512.png",
  "/site.webmanifest",
  "/v20-advance-bar.js",
  "/jkbose.html"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // Always network-first for live APIs and HTML pages so jobs/admit cards stay fresh
  if (url.pathname.startsWith("/api/") || req.headers.get("accept")?.includes("text/html")) {
    event.respondWith(
      fetch(req).catch(() => caches.match(req).then((r) => r || caches.match("/")))
    );
    return;
  }

  // Cache-first with background refresh for CSS/JS/Icons
  event.respondWith(
    caches.match(req).then((cached) => {
      const net = fetch(req)
        .then((res) => {
          if (res && res.status === 200 && url.origin === self.location.origin) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => cached);
      return cached || net;
    })
  );
});
