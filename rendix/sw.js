// Rendix: guarda uma cópia do site para abrir sem internet. Sempre tenta a internet primeiro, então atualizações aparecem na hora.
const V = "rendix-v1";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V).map(x => caches.delete(x)))).then(() => clients.claim())));
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== location.origin || u.pathname.startsWith("/api/")) return;
  e.respondWith(fetch(r).then(x => { if (x.ok) { const c = x.clone(); caches.open(V).then(h => h.put(r, c)); } return x; })
    .catch(() => caches.match(r).then(m => m || caches.match("index.html") || caches.match("/"))));
});
