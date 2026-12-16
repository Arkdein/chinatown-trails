// Offline support for the learning journey. Caches the app's own files only.
const CACHE = 'chinatown-trails-v3';
const CORE = [
  './', 'index.html', 'css/app.css', 'fonts/fonts.css', 'manifest.webmanifest',
  'js/app.js', 'js/data.js', 'js/map.js', 'js/scene.js', 'js/walk.js', 'js/storage.js',
  'vendor/three.module.min.js', 'vendor/addons/controls/OrbitControls.js', 'vendor/addons/utils/BufferGeometryUtils.js',
  'icons/icon.svg', 'icons/icon-192.png',
  // landmark photos (about 0.6 MB in all)
  ...['thianhockkeng', 'buddhatooth', 'mariamman', 'jamae', 'fuktakchi'].flatMap(n => [`textures/${n}.jpg`, `textures/${n}-a.jpg`]),
  'textures/yuehhaiching.jpg', 'textures/shophouse.jpg'
];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  // network first for the page itself so updates arrive; cache first for everything else
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.match('index.html')));
    return;
  }
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return r;
  })));
});
