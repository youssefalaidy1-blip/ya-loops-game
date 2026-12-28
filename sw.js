// YA Loops Game service worker
// Navigation: network-first (updates arrive without reinstalling), cache fallback offline.
// Static assets: stale-while-revalidate.
const CACHE = 'ya-loops-v18';
const ASSETS = ['./', './index.html', './style.css', './app.js', './english.css', './english-data.js', './english.js', './videos.css', './cpp-videos-data.js', './videos.js', './dhikr.css', './dhikr.js', './i18n.css', './i18n-data.js', './i18n.js', './theme.css', './theme.js', './back.css', './back.js', './video-offline.css', './video-offline.js', './topbar-compact.css', './install-hide.css', './install-hide.js', './cpp-advanced-data.js', './english-advanced-data.js', './english-hardest-data.js', './expansion.css', './expansion.js', './why-wrong.css', './why-wrong.js', './start-level.css', './start-level.js', './manifest.json', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  /* videos: network only (range requests must not go through cache) */
  if (url.pathname.includes('/videos/')) return;

  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put('./index.html', copy));
          return res;
        })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }

  e.respondWith(
    caches.match(req).then((cached) => {
      const network = fetch(req)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() => cached);
      return cached || network;
    })
  );
});
