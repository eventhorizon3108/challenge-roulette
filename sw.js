/* Offline support. The page is fetched fresh when online (so updates show up),
   and the saved copy is used when offline or when the network is slow. */
const V = "roulette-v2";
const CORE = ["./", "index.html", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  /* the page's own update check (?fresh=) always goes straight to the network */
  if (r.method !== "GET" || u.origin !== location.origin || u.searchParams.has("fresh")) return;

  if (r.mode === "navigate") {
    e.respondWith(new Promise(res => {
      let done = false;
      const fromCache = () => caches.match("index.html").then(m => m || caches.match("./"));
      const slow = setTimeout(() => fromCache().then(m => { if (m && !done) { done = true; res(m); } }), 3000);
      /* no-cache: always ask the server, so a new version is never held back by the browser's own cache */
      fetch(r.url, { cache: "no-cache" }).then(x => {
        if (x.ok) { const c = x.clone(); caches.open(V).then(z => z.put("index.html", c)); }
        if (!done) { done = true; clearTimeout(slow); res(x); }
      }).catch(() => fromCache().then(m => {
        if (!done) { done = true; clearTimeout(slow); res(m || Response.error()); }
      }));
    }));
    return;
  }

  e.respondWith(caches.match(r).then(m => m || fetch(r).then(x => {
    if (x.ok) { const c = x.clone(); caches.open(V).then(z => z.put(r, c)); }
    return x;
  })));
});
