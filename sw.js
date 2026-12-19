/* App de Señoras del Bangtan: guarda una copia de las páginas para que abran rápido
   y se vean aunque falle el internet. Siempre intenta primero la versión nueva. */
// Avisos al celular (OneSignal): este mismo archivo también recibe las notificaciones
importScripts("https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js");

var CACHE = "sdb-v3";
var BASICO = ["/", "/assets/style.css", "/assets/nav.js", "/assets/logo.png"];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(BASICO); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener("fetch", function (e) {
  var r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return; // los datos (Apps Script) no se tocan
  e.respondWith(
    // cache: "no-cache" = siempre pregunta si hay versión nueva (si no cambió, igual sale rapidito)
    fetch(r, { cache: "no-cache" }).then(function (res) {
      if (res.ok) { var copia = res.clone(); caches.open(CACHE).then(function (c) { c.put(r, copia); }); }
      return res;
    }).catch(function () {
      return caches.match(r).then(function (m) { return m || caches.match("/"); });
    })
  );
});
