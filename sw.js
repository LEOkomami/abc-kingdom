const CACHE_NAME = 'abc-kingdom-v8';
const ASSETS = [
    './',
    './index.html',
    './style.css?v=8',
    './translations.js?v=8',
    './letters.js?v=8',
    './exam-prep.js?v=8',
    './manifest.json',
    './icon-512.png'
];

self.addEventListener('install', (e) => {
    // Force this new SW to become the active one, kicking out the old one
    self.skipWaiting();
    e.waitUntil(
        caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
    );
});

self.addEventListener('activate', (e) => {
    // Clean up old caches so the user doesn't see stale files
    e.waitUntil(
        caches.keys().then((keys) => {
            return Promise.all(
                keys.map((key) => {
                    if (key !== CACHE_NAME) {
                        return caches.delete(key);
                    }
                })
            );
        })
    );
    // Take control of all pages immediately
    self.clients.claim();
});

self.addEventListener('fetch', (e) => {
    const url = new URL(e.request.url);
    const isCodeAsset = e.request.mode === 'navigate' ||
        (url.origin === self.location.origin && /\.(html|js|css)$/i.test(url.pathname));

    // 1) For HTML, JS, and CSS on our origin, try Network first (updating cache),
    //    falling back to Cache when offline so files never mix across versions.
    if (isCodeAsset) {
        e.respondWith(
            fetch(e.request)
                .then((res) => {
                    if (res && res.ok) {
                        const copy = res.clone();
                        caches.open(CACHE_NAME).then((cache) => cache.put(e.request, copy));
                    }
                    return res;
                })
                .catch(() => caches.match(e.request))
        );
        return;
    }

    // 2) For static media/manifest, look in Cache first, then Network.
    e.respondWith(
        caches.match(e.request).then((res) => res || fetch(e.request))
    );
});
