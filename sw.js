// Only cache the exact static app files in this installation. Credentials,
// GitHub responses, weather, remote icons and shortcuts bypass Cache Storage.
const prefix = 'startpage-shell:' + self.registration.scope;
const version = prefix + '7';
const asset = path => new URL(path, self.registration.scope).href;
const shell = ['index.html', 'style.css?v=7', 'profile.js?v=7', 'features.js?v=7',
    'github-sync.js?v=7', 'startpage.js?v=7', 'assets/inter-latin.woff2', 'assets/blue-hour.webp'].map(asset);

self.addEventListener('install', event => {
    event.waitUntil(caches.open(version).then(cache =>
        cache.addAll(shell.map(url => new Request(url, { cache: 'reload' })))));
});
self.addEventListener('message', event => {
    if (event.data === 'activate') event.waitUntil(self.skipWaiting());
});
self.addEventListener('activate', event => {
    event.waitUntil((async () => {
        for (const key of await caches.keys()) {
            if (key.startsWith(prefix) && key !== version) await caches.delete(key);
        }
        await self.clients.claim();
    })());
});
self.addEventListener('fetch', event => {
    if (event.request.method !== 'GET') return;
    const url = new URL(event.request.url);
    if (url.origin !== self.location.origin) return;
    const page = event.request.mode === 'navigate' &&
        [asset(''), asset('index.html')].includes(url.origin + url.pathname);
    if (!page && !shell.includes(url.href)) return;
    event.respondWith((async () => {
        const cached = await (await caches.open(version)).match(page ? asset('index.html') : url.href);
        return cached || fetch(event.request);
    })());
});
