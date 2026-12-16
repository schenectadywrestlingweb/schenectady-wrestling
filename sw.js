/* Schenectady Patriots Wrestling — Service Worker v74
   Network-first for HTML + data JSON + JS/CSS (fresh deploys & archive), cache-first for static media.
   Offline fallback returns the app shell ONLY for navigation requests (never for scripts, styles, JSON, or images).
*/
const CACHE_PREFIX = 'schenectady-wrestling-';
const CACHE_NAME = `${CACHE_PREFIX}v74`;
const REQUIRED_ASSETS = ['/index.html', '/assets/css/patriots.css', '/assets/js/site-app.js'];
const CORE_ASSETS = [
  '/',
  '/index.html',
  '/tailwind.css',
  '/assets/css/patriots.css',
  '/assets/js/site-app.js',
  '/assets/js/offseason-dashboard.js',
  '/assets/js/site-shell.js',
  '/data/wrestler-career-history.json',
  '/data/news-latest.json',
  '/manifest.json',
  '/icon-192.png',
  '/icon-512.png',
  '/icon-maskable-512.png',
  '/404.html'
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    // Cache core files independently: one optional image/data file failing must
    // not prevent the app shell from being available offline.
    const results = await Promise.allSettled(
      CORE_ASSETS.map((asset) => cache.add(asset))
    );
    const failed = results
      .map((result, index) => result.status === 'rejected' ? CORE_ASSETS[index] : null)
      .filter(Boolean);
    const missingRequired = failed.filter((asset) => REQUIRED_ASSETS.includes(asset));
    if (missingRequired.length) {
      await caches.delete(CACHE_NAME);
      throw new Error(`Service worker install aborted; required assets unavailable: ${missingRequired.join(', ')}`);
    }
    if (failed.length) {
      console.warn('[Patriots PWA] Some optional offline assets were not cached:', failed);
    }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(
      keys
        // Never delete another app's caches on a shared origin.
        .filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
        .map((key) => caches.delete(key))
    )).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  if (
    event.request.method !== 'GET' ||
    url.origin !== self.location.origin ||
    url.pathname.startsWith('/api/') ||
    url.pathname.startsWith('/.netlify/')
  ) {
    return;
  }

  const isNavigate =
    event.request.mode === 'navigate' ||
    url.pathname === '/' ||
    url.pathname.endsWith('.html');

  const isDataJson = url.pathname.startsWith('/data/');

  if (isNavigate || isDataJson) {
    event.respondWith(
      fetch(event.request, { cache: 'no-cache' })
        .then((res) => {
          if (res && res.status === 200) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone)).catch(() => {});
          }
          return res;
        })
        .catch(async () => {
          const cache = await caches.open(CACHE_NAME);
          const cached = await cache.match(event.request);
          if (cached) return cached;
          return isNavigate ? (await cache.match('/index.html')) : Response.error();
        })
    );
    return;
  }

  // Scripts and styles use network-first so a normal deploy updates the app
  // even when the service-worker version has not changed. Cached copies remain
  // available when the device is offline.
  if (/\.(?:m?js|css)$/i.test(url.pathname)) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      try {
        const response = await fetch(event.request, { cache: 'no-cache' });
        if (response && response.status === 200) {
          await cache.put(event.request, response.clone()).catch(() => {});
        }
        return response;
      } catch (_) {
        const cached = await cache.match(event.request);
        return cached || Response.error();
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(event.request);
    if (cached) return cached;
    try {
      const response = await fetch(event.request);
      if (response && response.status === 200) {
        await cache.put(event.request, response.clone()).catch(() => {});
      }
      return response;
    } catch (_) {
      return Response.error();
    }
  })());
});
