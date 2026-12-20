import { tileKey, tileSize } from "./domain/grid.js";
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
  if (distance < 610) return [];
  const pageSize = tileSize / 4;
  const a = Math.floor(x / pageSize),
    b = Math.floor(z / pageSize);
  const u = x / pageSize - a,
    v = z / pageSize - b;
  const key = (i, j) =>
    "/ortho/pages/" +
    tileKey(Math.floor(i / 4), Math.floor(j / 4)) +
    "-" +
    ((i & 3) + 4 * (j & 3)) +
    ".webp";
  return [
    key(a, b),
    Math.abs(u - 0.5) > Math.abs(v - 0.5)
      ? key(a + (u < 0.5 ? -1 : 1), b)
      : key(a, b + (v < 0.5 ? -1 : 1)),
  ];
}

let previous,
  sent = 0,
  queued = false;
export function warmPhotos(x, z, distance, idle) {
  const connection = navigator.connection;
  if (
    distance < 610 ||
    queued ||
    sent >= 2 ||
    !window.requestIdleCallback ||
    !navigator.serviceWorker?.controller ||
    !navigator.onLine ||
    connection?.saveData ||
    (connection?.effectiveType && connection.effectiveType !== "4g") ||
    (connection?.downlink && connection.downlink < 5)
  )
    return;
  const cell = [Math.round(x / 40), Math.round(z / 40), distance >= 610].join();
  if (previous !== cell) {
    previous = cell;
    return;
  }
  queued = true;
  window.requestIdleCallback(async (deadline) => {
    try {
      if (deadline.timeRemaining() < 4 || !idle()) return;
      await (
        await import("./ortho-stream.js")
      ).prepareGround(Math.floor(x / tileSize), Math.floor(z / tileSize));
      if (!idle()) return;
    } catch {
      return;
    } finally {
      queued = false;
    }
    for (const path of nearbyPhotos(x, z, distance)) {
      const url = assetURL(path);
      if (
        !url.startsWith(import.meta.env.BASE_URL + "data/") ||
        requested.has(url)
      )
        continue;
      requested.add(url);
      sent++;
      navigator.serviceWorker.controller?.postMessage({
        type: "warm-photo",
        url,
      });
      break;
    }
  });
}
const requested = new Set();
