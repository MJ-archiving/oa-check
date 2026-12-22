// 파일을 수정해 다시 올릴 때는 VERSION 숫자를 올리세요.
const VERSION = 'oa-check-10';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-180.png', 'icon-512.png', 'Wonju-Regular.woff2', 'Wonju-Bold.woff2',
  'st-chii.png', 'st-deer.png', 'st-gift.png', 'st-hachi.png', 'st-horse.png', 'st-momonga.png', 'st-reindeer.png', 'st-ribbon.png', 'st-snow.png', 'st-snowhachi.png', 'st-tannen.png', 'st-tree.png', 'st-wreathc.png', 'st-wreathh.png', 'st-wreathu.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION)
    .then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'}))))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('oa-check-') && k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, {ignoreSearch: true}).then(hit => hit || fetch(e.request)));
});
