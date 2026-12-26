const CACHE = 'game-v1';
const FILES = ["./", "index.html", "manifest.json", "icon-v2.png", "sounds/bear.mp3", "sounds/bee.mp3", "sounds/cat.mp3", "sounds/cow.mp3", "sounds/dog.mp3", "sounds/duck.mp3", "sounds/frog.mp3", "sounds/horse.mp3", "sounds/lion.mp3", "sounds/mouse.mp3", "sounds/owl.mp3", "sounds/pig.mp3", "sounds/rooster.mp3", "sounds/sheep.mp3", "sounds/wolf.mp3"];
self.addEventListener('install', e => {
  self.skipWaiting();
  // по одному, чтобы отсутствующий файл не ломал всё
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(FILES.map(f => c.add(f).catch(() => {})))));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
// сначала сеть (чтобы обновления приходили), без сети берём из кэша
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || r.headers.has('range') || !r.url.startsWith(self.location.origin)) return;
  e.respondWith(fetch(r).then(res => {
    if (res.status === 200) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(r, copy)); }
    return res;
  }).catch(() => caches.match(r, { ignoreSearch: true })));
});
