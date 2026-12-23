const CACHE = 'cd-visualiser-shell-v9';
const FILES = ['./', './index.html', './seed.js', './albums.js', './manifest.webmanifest', './icon-192.png', './icon-512.png', './covers/100-dni-do-matury.png', './covers/2038-warszawa.png', './covers/2039-zlote-piaski.png', './covers/mata2040.png'];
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
