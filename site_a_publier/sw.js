/* Service worker : l'appli marche sans Internet une fois ouverte une première fois. */
const CACHE = "revisions-v1";
const FILES = ["./", "index.html", "mentions-legales.html", "manifest.webmanifest", "lib/pdf.min.js", "lib/pdf.worker.min.js",
  "fonts/inter-latin-400-normal.woff2", "fonts/inter-latin-500-normal.woff2", "fonts/inter-latin-600-normal.woff2", "fonts/archivo-latin-standard-normal.woff2",
  "icons/favicon.svg", "icons/favicon-32.png", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  const page = req.mode === "navigate" || req.url.endsWith(".html");
  /* pages : réseau d'abord (pour avoir la dernière version), cache si pas de connexion ; le reste : cache d'abord */
  e.respondWith(page
    ? fetch(req).then(r => { const c = r.clone(); caches.open(CACHE).then(k => k.put(req, c)); return r; }).catch(() => caches.match(req).then(r => r || caches.match("index.html")))
    : caches.match(req).then(r => r || fetch(req).then(n => { if (n.ok) { const c = n.clone(); caches.open(CACHE).then(k => k.put(req, c)); } return n; })));
});
