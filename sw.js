const CACHE = 'cd-visualiser-kukon-v6';
const FILES = ['./', './index.html', './seed.js', './albums.js', './manifest.webmanifest', './icon-192.png', './icon-512.png', './pezet.js', './kukon.js', './pezet-popularna.js', './pezet-muzyka-komercyjna-bg.mp4', './pezet-muzyka-popularna-bg.mp4', './kukon-looks.js', './kukon-redroom.mp4', './kukon-sheraton.mp4', './kukon-diler.mp4', './kukon-zima.mp4', './kukon-baseball.mp4', './kukon-cover-ogrody-1.jpg', './kukon-cover-ogrody-2.jpg', './kukon-cover-ogrody-3.jpg', './kukon-cover-pauza.jpg', './kukon-cover-rough.jpg', './kukon-cover-organic.jpg', './pezet-muzyka-komercyjna.webp'];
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
