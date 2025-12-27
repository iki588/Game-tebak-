const CACHE_NAME = 'tebak-hewan-v1';
const ASSETS = [
  './',
  './index.html',
  './style.css',
  './questions.js',
  './script.js',
  './manifest.json',
  'https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap'
];

// Install Service Worker
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
    .then(cache => {
      console.log('Caching assets...');
      return cache.addAll(ASSETS);
    })
  );
});

// Fetch Assets (Gunakan cache jika offline)
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
    .then(response => {
      return response || fetch(event.request);
    })
  );
});