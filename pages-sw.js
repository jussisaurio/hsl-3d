// The build supplies paths. Only cache this deployment's immutable URLs.
// HTML, the service worker itself and live traffic always use the network.
const scope = self.registration.scope;
const name = "hsl-immutable-v1:" + scope;
const eligible = new Set(paths.map(path => scope + path));
const store = caches.open(name);
self.addEventListener("install", event => event.waitUntil(self.skipWaiting()));
self.addEventListener("activate", event => event.waitUntil((async () => {
  await self.clients.claim();
  const cache = await store;
  for (const request of await cache.keys()) {
    if (!eligible.has(request.url)) await cache.delete(request);
  }
})()));
self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET" || !eligible.has(request.url) || request.headers.has("range")) return;
  let save;
  const result = (async () => {
    const hit = await store.then(cache => cache.match(request)).catch(() => undefined);
    if (hit) return hit;
    const response = await fetch(request);
    if (response.status === 200 && !response.redirected) {
      const copy = response.clone();
      save = store.then(cache => cache.put(request, copy)).catch(() => {});
    }
    return response;
  })();
  event.respondWith(result);
  event.waitUntil(result.then(() => save, () => {}));
});

// Speculative reads stay in the worker. No image decode, scene mutation
// or GPU upload until the camera actually needs the texture.
let warming = Promise.resolve();
self.addEventListener("message", event => {
  if (event.data?.type !== "warm-photo") return;
  const url = new URL(event.data.url, scope).href;
  if (!eligible.has(url) || !url.endsWith(".webp")) return;
  warming = warming.then(async () => {
    const cache = await store;
    if (await cache.match(url)) return;
    const r = await fetch(url, {priority:"low", signal:AbortSignal.timeout(12000)});
    if (r.status === 200 && !r.redirected) await cache.put(url,r);
  }).catch(() => {});
  event.waitUntil(warming);
});
