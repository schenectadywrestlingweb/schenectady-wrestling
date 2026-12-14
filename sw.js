/* Schenectady Patriots Wrestling — Service Worker v58
   Network-first for HTML + data JSON (fresh results), cache-first for static assets.
   Offline fallback returns the shell so the PWA still opens.
*/
const CACHE_NAME = 'schenectady-wrestling-v58';
const CORE_ASSETS = [
  '/',
  '/index.html',
  '/tailwind.css',
  '/assets/css/patriots.css',
  '/assets/js/site-app.js',
  '/assets/js/offseason-dashboard.js',
  '/assets/js/site-status.js',
  '/assets/js/site-shell.js',
  '/data/cny-latest.json',
  '/data/cny-status.json',
  '/data/wrestler-index.json',
  '/data/wrestler-career-history.json',
  '/data/wrestler-career-history-status.json',
  '/data/wrestling-source-policy.json',
  '/data/news-latest.json',
  '/data/offseason-verified-results.json',
  '/manifest.json',
  '/icon-192.png',
  '/icon-512.png',
  '/icon-maskable-512.png',
  '/404.html'
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      cache.addAll(CORE_ASSETS).catch(() => {})
    )
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k !== CACHE_NAME)
          .map((k) => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  // Never intercept API / functions / non-GET / cross-origin
  if (
    event.request.method !== 'GET' ||
    url.origin !== self.location.origin ||
    url.pathname.startsWith('/api/') ||
    url.pathname.startsWith('/.netlify/')
  ) {
    return;
  }

  // Network-first for navigation + live data so coaches/parents see new results quickly
  const isNav =
    event.request.mode === 'navigate' ||
    url.pathname === '/' ||
    url.pathname.endsWith('.html') ||
    url.pathname.startsWith('/data/');

  if (isNav) {
    event.respondWith(
      fetch(event.request, { cache: 'no-cache' })
        .then((res) => {
          if (res && res.status === 200) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone)).catch(() => {});
          }
          return res;
        })
        .catch(() =>
          caches.match(event.request).then((hit) => hit || caches.match('/index.html'))
        )
    );
    return;
  }

  // Cache-first for static assets (CSS, icons, images) — faster repeat visits
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((res) => {
        if (res && res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone)).catch(() => {});
        }
        return res;
      }).catch(() => caches.match('/index.html'));
    })
  );
});
