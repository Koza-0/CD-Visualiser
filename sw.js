const CACHE = 'cd-visualiser-kukon-v7';
const FILES = ['./', './index.html', './seed.js', './albums.js', './manifest.webmanifest', './icon-192.png', './icon-512.png', './pezet.js', './kukon.js', './pezet-popularna.js', './media/pezet-muzyka-komercyjna-bg.mp4', './media/pezet-muzyka-popularna-bg.mp4', './kukon-looks.js', './media/kukon-redroom.mp4', './media/kukon-sheraton.mp4', './media/kukon-diler.mp4', './media/kukon-zima.mp4', './media/kukon-baseball.mp4', './media/kukon-cover-ogrody-1.jpg', './media/kukon-cover-ogrody-2.jpg', './media/kukon-cover-ogrody-3.jpg', './media/kukon-cover-pauza.jpg', './media/kukon-cover-rough.jpg', './media/kukon-cover-organic.jpg', './media/pezet-muzyka-komercyjna.webp'];
self.addEventListener('install', event => event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES))));
self.addEventListener('activate', event => event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key))))));
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (url.origin === self.location.origin && event.request.method === 'GET') {
    const range = event.request.headers.get('range');
    if (range) {
      // iPhone Safari asks for video in pieces, so cut the piece out of the cached file.
      event.respondWith(caches.match(url.href).then(async cached => {
        if (!cached) return fetch(event.request);
        const data = await cached.arrayBuffer(), m = /bytes=(\d*)-(\d*)/.exec(range);
        const start = m[1] ? +m[1] : data.byteLength - +m[2];
        const end = m[1] && m[2] ? Math.min(+m[2], data.byteLength - 1) : data.byteLength - 1;
        return new Response(data.slice(start, end + 1), { status: 206, headers: {
          'Content-Type': cached.headers.get('Content-Type') || 'video/mp4',
          'Content-Range': `bytes ${start}-${end}/${data.byteLength}`, 'Content-Length': end - start + 1, 'Accept-Ranges': 'bytes' } });
      }));
      return;
    }
    event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
      const copy = response.clone(); caches.open(CACHE).then(cache => cache.put(event.request, copy)); return response;
    })));
  }
});
