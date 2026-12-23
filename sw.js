const CACHE = 'cd-visualiser-pezet-v2';
const FILES = ['./', './index.html', './seed.js', './albums.js', './manifest.webmanifest', './icon-192.png', './icon-512.png', './pezet.js', './pezet-popularna.js', './pezet-muzyka-komercyjna-bg.mp4', './pezet-muzyka-popularna-bg.mp4'];
self.addEventListener('install', event => event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES))));
self.addEventListener('activate', event => event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key))))));
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (url.origin === self.location.origin && event.request.method === 'GET') {
    event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
      const copy = response.clone(); caches.open(CACHE).then(cache => cache.put(event.request, copy)); return response;
    })));
  }
});
