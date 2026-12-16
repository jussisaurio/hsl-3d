import assert from "node:assert/strict";

// Check before the first reload. A second visit would let the service
// worker intercept modules it missed when the initial page was parsed.
export async function checkOpeningCache(page, requests) {
  const { required, cached, scope } = await page.evaluate(async () => {
    const { scope } = await navigator.serviceWorker.ready;
    const cache = await caches.open("hsl-immutable-v1:" + scope);
    const links = document.querySelectorAll(
      "script[src], link[rel=modulepreload], link[rel=stylesheet]",
    );
    const required = new Set([
      ...Array.from(links, (e) => e.src || e.href),
      ...openingFiles.map((path) => new URL(path, location.href).href),
    ]);
    // A module worker's static imports need not appear in the HTML.
    for (const { name } of performance.getEntriesByType("resource"))
      if (/\/assets\/(cabin\.worker|landmark-meshes)-.*\.js$/.test(name)) required.add(name);
    return {
      required: [...required],
      cached: (await cache.keys()).map((r) => r.url),
      scope,
    };
  });
  assert(required.length >= 11, "Incomplete opening inventory");
  for (const asset of required) {
    assert(cached.includes(asset), "Missing first-visit cache entry " + asset);
    if (requests)
      assert.equal(
        requests.get(asset.slice(scope.length)),
        1,
        "Duplicate opening download " + asset,
      );
  }
  // Bypass the HTTP cache. Only the service worker can return these bytes.
  await page.context().setOffline(true);
  try {
    await page.evaluate(async (urls) => {
      for (const url of urls) {
        const r = await fetch(url, { cache: "no-store" });
        if (!r.ok || !(await r.arrayBuffer()).byteLength)
          throw Error("Offline miss " + url);
      }
    }, required);
  } finally {
    await page.context().setOffline(false);
  }
  console.log("Verified first-visit offline assets", required.length);
}
