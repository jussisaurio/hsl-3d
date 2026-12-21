import {
  detailDistance,
  pageSize,
  worldPagePath,
} from "./domain/ortho-pages.js";
import { tileSize } from "./domain/grid.js";
import { DefaultLoadingManager } from "three";
import { assetURL } from "./asset-url.js";

DefaultLoadingManager.setURLModifier(assetURL);
if (
  import.meta.env?.BASE_URL &&
  import.meta.env.BASE_URL !== "/" &&
  "serviceWorker" in navigator
) {
  // Delay the one-time transfer until after the first scene has settled.
  navigator.serviceWorker.addEventListener(
    "controllerchange",
    () => {
      setTimeout(
        () =>
          navigator.serviceWorker.controller?.postMessage({
            type: "retain-opening",
          }),
        3500,
      );
    },
    { once: true },
  );
  // Keep the initial service worker handshake out of module evaluation.
  // An existing controller still handles the current navigation.
  setTimeout(
    () =>
      navigator.serviceWorker
        .register(import.meta.env.BASE_URL + "sw.js", {
          updateViaCache: "none",
        })
        .catch((error) => console.warn("Local asset cache unavailable", error)),
    0,
  );
}

// Warm just the page under the target and its closest neighbour.
export function nearbyPhotos(x, z, distance) {
  if (distance < detailDistance) return [];
  const a = Math.floor(x / pageSize),
    b = Math.floor(z / pageSize);
  const u = x / pageSize - a,
    v = z / pageSize - b;
  return [
    worldPagePath(a, b),
    Math.abs(u - 0.5) > Math.abs(v - 0.5)
      ? worldPagePath(a + (u < 0.5 ? -1 : 1), b)
      : worldPagePath(a, b + (v < 0.5 ? -1 : 1)),
  ];
}

// A single map owns its speculative request budget. Check both the view
// and the connection on every async boundary before starting another fetch.
export function createPhotoWarmup({
  client = navigator,
  load = () => import("./ortho-stream.js"),
  resolve = assetURL,
  base = import.meta.env?.BASE_URL,
} = {}) {
  const requested = new Set();
  let previous,
    loading = false;
  function eligible() {
    const link = client.connection;
    return (
      client.onLine &&
      client.serviceWorker?.controller &&
      !link?.saveData &&
      (!link?.effectiveType || link.effectiveType === "4g") &&
      (!link?.downlink || link.downlink >= 5)
    );
  }
  return async function warmPhotos(x, z, distance, current) {
    if (
      loading ||
      distance < detailDistance ||
      requested.size >= 2 ||
      !eligible() ||
      !current()
    )
      return;
    const cell = [Math.round(x / 40), Math.round(z / 40)].join();
    if (previous !== cell) {
      previous = cell;
      return;
    }
    loading = true;
    try {
      const { prepareGround } = await load();
      if (!current() || !eligible()) return;
      await prepareGround(Math.floor(x / tileSize), Math.floor(z / tileSize));
      if (!current() || !eligible()) return;
      // Ground preparation populates the hashed URLs for this region.
      const url = nearbyPhotos(x, z, distance)
        .map((path) => resolve(path))
        .find((url) => url.startsWith(base + "data/") && !requested.has(url));
      if (!url) return;
      client.serviceWorker.controller.postMessage({ type: "warm-photo", url });
      requested.add(url);
    } catch {
      // A new controller or a later idle interval may retry.
    } finally {
      loading = false;
    }
  };
}
