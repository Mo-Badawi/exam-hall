// Keeps a copy of the app on the phone, so that it opens without internet. Online, the newest version always wins.
const NAME = "examhall-10";
const FILES = ["./", "app.css", "vocab.js", "lessons.js", "practice.js", "mock.js", "mock2.js", "mock3.js", "mini.js", "toefl.js", "toefl2.js", "toefl3.js", "toeflmini.js", "det.js", "det2.js", "det3.js", "detmini.js", "shadow.js", "hub.js", "marking.js", "lesson.js", "plan.js", "i18n.js", "art.js", "app.js", "icon.svg", "icon-180.png", "icon-192.png", "app.webmanifest",
  "fonts/nunito-latin-wght-normal.woff2", "fonts/nunito-latin-ext-wght-normal.woff2", "fonts/baloo-bhaijaan-2-arabic-wght-normal.woff2",
  "fonts/noto-sans-latin-500-normal.woff2", "fonts/noto-sans-latin-ext-500-normal.woff2", "fonts/noto-sans-greek-500-normal.woff2"];
self.addEventListener("install", e => e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("examhall-") && k !== NAME).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(NAME), stop = new AbortController(), t = setTimeout(() => stop.abort(), 4000);
    try {
      const r = await fetch(e.request, { signal: stop.signal, cache: "no-cache" }); if (r.ok && !r.redirected) await c.put(e.request, r.clone()); return r;
    } catch (err) { return await c.match(e.request, { ignoreSearch: true }) || (e.request.mode === "navigate" && await c.match("./")) || Response.error(); }
    finally { clearTimeout(t); }
  })());
});
