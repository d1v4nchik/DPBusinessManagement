/* Offline support: pages are fetched fresh when online and kept for offline use.
   Scripts and fonts carry a version in their address, so a kept copy is always the right one. */
var CACHE = 'ib-bm-notes';
function keep(req, res) { if (res && res.ok) { var c = res.clone(); caches.open(CACHE).then(function (k) { k.put(req, c); }); } return res; }
self.addEventListener('install', function (e) {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(function (k) {
    return fetch('./', { cache: 'no-store' }).then(function (res) {
      return res.clone().text().then(function (html) {
        var list = ['./', 'about.html', 'favicon.svg', 'manifest.webmanifest'];
        var f = html.match(/var F=(\[[^\]]*\])/), v = html.match(/\?v=([0-9a-f]{6,})/);
        if (f && v) JSON.parse(f[1]).forEach(function (n) { list.push('assets/js/' + n + '?v=' + v[1]); });
        (html.match(/assets\/fonts\/[\w.-]+\.woff2/g) || []).forEach(function (n) { if (list.indexOf(n) < 0) list.push(n); });
        return k.put('./', res).then(function () { return k.addAll(list.slice(1)); });
      });
    });
  }).catch(function () {}));
});
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  var r = e.request;
  if (r.method !== 'GET') return;
  var u = new URL(r.url);
  if (u.origin !== location.origin) return;
  var fresh = r.mode === 'navigate' || /(\/|\.html|version\.json|\.webmanifest)$/.test(u.pathname);
  if (fresh) {
    e.respondWith(fetch(r).then(function (res) { return keep(r, res); }).catch(function () {
      return caches.match(r).then(function (m) { return m || caches.match('./'); });
    }));
  } else {
    e.respondWith(caches.match(r).then(function (m) { return m || fetch(r).then(function (res) { return keep(r, res); }); }));
  }
});
