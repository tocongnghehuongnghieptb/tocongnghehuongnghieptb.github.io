// Giữ vỏ app để mở nhanh; luôn lấy bản mới khi có mạng. Dữ liệu báo cáo KHÔNG lưu ở đây.
var BAN = 'bao-cao-to-v2';
var VO = ['./', './index.html', './link.js', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(BAN).then(function (c) { return c.addAll(VO); })); self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== BAN; }).map(function (k) { return caches.delete(k); })); })); self.clients.claim(); });
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(function (r) { var b = r.clone(); caches.open(BAN).then(function (c) { c.put(e.request, b); }); return r; })
    .catch(function () { return caches.match(e.request); }));
});
