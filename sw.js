const CACHE_NAME = 'knee-routine-v9';
// nano-edge-tts English voice (af_heart): the vendored runtime + voice
// style (./vendor/nano-tts/) are precached below. The ONNX models download
// on first English TTS use from Hugging Face and are then cached by the
// nano runtime in its own Cache API bucket ('nano-tts-v1') — never
// re-downloaded on open. Cross-origin requests pass through this worker
// untouched (see the fetch handler), so the runtime owns that cache.
const APP_SHELL = [
  './',
  './index.html',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './assets/man-calf-raises.webp',
  './assets/man-gentle-stretch-rest.webp',
  './assets/man-pillow-squeeze.webp',
  './assets/man-seated-leg-straightening.webp',
  './assets/man-seated-marching.webp',
  './assets/man-standing-hamstring-curl.webp',
  './assets/man-straight-leg-raise.webp',
  './vendor/nano-tts/nano-tts.js',
  './vendor/nano-tts/af_heart.bin',];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(key => key !== CACHE_NAME && key.startsWith('knee-routine-')).map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const requestUrl = new URL(event.request.url);
  if (requestUrl.origin !== self.location.origin) return;
  if (!requestUrl.pathname.startsWith(new URL(self.registration.scope).pathname)) return;

  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request)
        .then(response => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put('./index.html', copy));
          return response;
        })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
      const copy = response.clone();
      caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
      return response;
    }))
  );
});
