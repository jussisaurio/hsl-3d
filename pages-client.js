import { DefaultLoadingManager } from "three";
import { assetURL } from "./asset-url.js";

DefaultLoadingManager.setURLModifier(assetURL);
if (import.meta.env?.BASE_URL && import.meta.env.BASE_URL !== "/" && "serviceWorker" in navigator) {
  // Delay the one-time transfer until after the first scene has settled.
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    setTimeout(() => navigator.serviceWorker.controller?.postMessage({type:"retain-opening"}), 3500);
  }, {once:true});
  // Keep the initial service worker handshake out of module evaluation.
  // An existing controller still handles the current navigation.
  setTimeout(() => navigator.serviceWorker.register(import.meta.env.BASE_URL + "sw.js", {
    updateViaCache: "none",
  }).catch(error => console.warn("Local asset cache unavailable", error)), 0);
}

// A zoom into a block normally needs one 4K orthophoto. Give the worker
// only the current tile and its closest neighbour across a nearby edge.
export function nearbyPhotos(x, z, distance) {
  const tile = 1216;
  const a = Math.floor(x / tile), b = Math.floor(z / tile);
  const u = x - a * tile, v = z - b * tile;
  const key = (i,j) => "/ortho/" + (9327 + i) + "-" + (4742 + j) + ".webp";
  const paths = distance >= 610 ? [key(a,b)] : [];
  const dx = Math.min(u,tile-u), dz = Math.min(v,tile-v);
  if (Math.min(dx,dz) < 280 && Math.min(dx,dz) > 55)
    paths.push(dx < dz ? key(a + (u < 608 ? -1 : 1), b) : key(a,b + (v < 608 ? -1 : 1)));
  return paths;
}

let previous, sent = 0, queued = false;
export function warmPhotos(x, z, distance, idle) {
  const connection = navigator.connection;
  if (queued || sent >= 2 || !window.requestIdleCallback ||
      !navigator.serviceWorker?.controller || !navigator.onLine ||
      connection?.saveData || (connection?.effectiveType && connection.effectiveType !== "4g") ||
      (connection?.downlink && connection.downlink < 5)) return;
  const cell = [Math.round(x/40),Math.round(z/40),distance >= 610].join();
  if (previous !== cell) {
    previous = cell;
    return;
  }
  queued = true;
  window.requestIdleCallback(deadline => {
    queued = false;
    if (deadline.timeRemaining() < 4 || !idle()) return;
    for (const path of nearbyPhotos(x,z,distance)) {
      const url = assetURL(path);
      if (!url.startsWith(import.meta.env.BASE_URL + "data/") || requested.has(url)) continue;
      requested.add(url);
      sent++;
      navigator.serviceWorker.controller?.postMessage({type:"warm-photo",url});
      break;
    }
  });
}
const requested = new Set();
