const cacheName = 'jeff-designs-cache-v1';
const filesToCache = [
  './',
  './index.html',
  './products.html',
  './cart.html',
  './payment.html',
  './order-receipt.html',
  './style.css',
  './script.js',
  './assets/logo.png'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(cacheName).then(cache => cache.addAll(filesToCache))
  );
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(response => response || fetch(e.request))
  );
});
