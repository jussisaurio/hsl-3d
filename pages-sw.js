// The generated manifest contains only immutable paths. HTML, the service
// worker and live traffic always use the network.
const scope = self.registration.scope;
const name = "hsl-immutable-v1:" + scope;
const eligible = new Set(paths.map((path) => scope + path));
for (const path of retained) eligible.add(scope + path);

// CacheStorage is optional. Concurrent events share an open attempt, but
// a rejected open or an invalidated handle must not poison future events.
let opening;
async function withStore(use) {
  const attempt = (opening ??= Promise.resolve().then(() => caches.open(name)));
  try {
    return await use(await attempt);
  } catch {
    if (attempt === opening) opening = undefined;
  }
}

function cacheable(response) {
  return response.status === 200 && !response.redirected;
}

self.addEventListener("install", (event) =>
  event.waitUntil(self.skipWaiting()),
);
self.addEventListener("activate", (event) => event.waitUntil(activate()));

async function activate() {
  await self.clients.claim();
  await withStore(async (cache) => {
    for (const request of await cache.keys()) {
      if (!eligible.has(request.url)) {
        // Failure to remove one stale entry must not strand the others.
        await cache.delete(request).catch(() => {});
      }
    }
  });
}

async function retainOpening(cache) {
  // The initial HTML starts the renderer before this worker controls the
  // page. Copy only existing HTTP cache hits, never download a miss.
  for (const path of bootstrap) {
    const url = scope + path;
    if (!eligible.has(url) || (await cache.match(url))) continue;
    let response;
    try {
      const request = new Request(url, {
        mode: "same-origin",
        cache: "only-if-cached",
      });
      if (request.cache !== "only-if-cached") return;
      response = await fetch(request);
    } catch {
      continue;
    }
    if (cacheable(response)) await cache.put(url, response);
  }
}

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (
    request.method !== "GET" ||
    !eligible.has(request.url) ||
    request.headers.has("range")
  )
    return;
  let save;
  const result = (async () => {
    let store;
    const hit = await withStore(async (cache) => {
      const match = await cache.match(request);
      store = cache;
      return match;
    });
    if (hit) return hit;
    const response = await fetch(request);
    if (store && cacheable(response)) {
      // Clone before responding. The page need not wait for the disk write.
      const copy = response.clone();
      save = Promise.resolve()
        .then(() => store.put(request, copy))
        .catch(() => {});
    }
    return response;
  })();
  event.respondWith(result);
  event.waitUntil(
    result.then(
      () => save,
      () => {},
    ),
  );
});

// Serial, low-priority reads stay in the worker until the camera needs them.
let warming = Promise.resolve();
async function warm(cache, url) {
  if (await cache.match(url)) return;
  let response;
  try {
    response = await fetch(url, {
      priority: "low",
      signal: AbortSignal.timeout(12000),
    });
  } catch {
    return;
  }
  if (cacheable(response)) await cache.put(url, response);
}

self.addEventListener("message", (event) => {
  if (event.data?.type === "retain-opening") {
    event.waitUntil(withStore(retainOpening));
    return;
  }
  if (event.data?.type !== "warm-photo" || typeof event.data.url !== "string")
    return;
  let url;
  try {
    url = new URL(event.data.url, scope).href;
  } catch {
    return;
  }
  if (!eligible.has(url) || !url.endsWith(".webp")) return;
  warming = warming.then(() => withStore((cache) => warm(cache, url)));
  event.waitUntil(warming);
});
