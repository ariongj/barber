/*
 * Privé Hair Studio: lets the site be installed as an app and open without a connection.
 * Network first: visitors always get the latest version, and the cache is only used
 * when the network is unavailable. Change CACHE to clear old copies after a big update.
 */
const CACHE = "prive-v2";
const CORE = [
  "./", "index.html", "book.html",
  "css/styles.css", "css/book.css",
  "js/config.js", "js/i18n.js", "js/main.js", "js/book.js",
  "assets/favicon.svg", "assets/icon-192.png", "site.webmanifest"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const sameOrigin = url.origin === self.location.origin;
  const font = url.hostname === "fonts.gstatic.com" || url.hostname === "fonts.googleapis.com";
  if (!sameOrigin && !font) return;

  e.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok && (res.type === "basic" || res.type === "cors")) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
        }
        return res;
      })
      .catch(async () => {
        const nav = req.mode === "navigate";
        const hit = await caches.match(req, { ignoreSearch: nav });
        if (hit) return hit;
        if (nav) return (await caches.match("index.html")) || Response.error();
        return Response.error();
      })
  );
});
