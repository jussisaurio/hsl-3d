import { stopSource } from "./stop-source.js";
import { stopGrid, stopRetryMs } from "./stop-grid.js";
import { nearestStops } from "./domain/street-stop.js";
import { stopRadius, stopRefreshDistance } from "./domain/street.js";

// The renderer can retain old signs through zoom and hide distant furniture.
// Boarding and guidance must still use the current walking or riding position.
// Read-ahead for connections and label preparation never moves this window.
export function createStreetRegister(source) {
  let count = 0,
    pageRevision = 0,
    retryAt = Infinity;
  let local = [],
    localRevision = -1,
    centerX,
    centerZ;
  const grid =
    source.page &&
    stopGrid(source.page, (n) => {
      count += n;
      pageRevision++;
    });
  const revision = () => (grid ? pageRevision : source.revision);
  function load() {
    if (grid) return;
    retryAt = Infinity;
    return source.load().catch((error) => {
      retryAt = performance.now() + stopRetryMs;
      console.warn("Stop detail unavailable", error);
    });
  }
  function prepare(x, z) {
    if (grid) grid.prepare(x, z);
    else if (retryAt !== Infinity && performance.now() >= retryAt) load();
  }
  function candidates(x, z, radius, request = false) {
    return grid ? grid.nearby(x, z, radius, request) : source.rows;
  }
  // Rendering and boarding often refresh on the same camera cut. They
  // can share an exact query without moving each other's refresh centre.
  let exactX, exactZ, exactRevision, exactRows;
  function nearest(x, z) {
    const current = revision();
    if (exactRows && x === exactX && z === exactZ && current === exactRevision)
      return exactRows;
    const rows = nearestStops(candidates(x, z, stopRadius), x, z, stopRadius);
    exactX = x;
    exactZ = z;
    exactRevision = current;
    exactRows = rows;
    return rows;
  }
  function nearby(x, z) {
    prepare(x, z);
    if (
      localRevision !== revision() ||
      Math.hypot(centerX - x, centerZ - z) >= stopRefreshDistance
    ) {
      local = nearest(x, z);
      centerX = x;
      centerZ = z;
      localRevision = revision();
    }
    return local;
  }
  return {
    load,
    prepare,
    candidates,
    nearest,
    nearby,
    get count() {
      return grid ? count : source.rows.length;
    },
    get revision() {
      return revision();
    },
  };
}

export const streetRegister = createStreetRegister(stopSource);
