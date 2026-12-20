import files from "./asset-index.js";
import { assetFetch } from "./asset-url.js";
import { decodeStops } from "./street-stop-codec.js";
import { stopGrid } from "./stop-grid.js";
import { nearestStops } from "./domain/street-stop.js";
import { stopRadius, stopRefreshDistance } from "./domain/street.js";

// The renderer can retain old signs through zoom and hide distant furniture.
// Boarding and guidance must still use the current walking or riding position.
// Read-ahead for connections and label preparation never moves this window.
export function createStreetRegister(manifest, fetch) {
  let index = [],
    count = 0,
    revision = 0,
    loading;
  let local = [],
    localRevision = -1,
    centerX,
    centerZ;
  async function json(path) {
    const response = await fetch(path);
    if (!response.ok) throw Error(path + " " + response.status);
    return response.json();
  }
  const grid =
    manifest &&
    stopGrid(
      (path) => (manifest[path] ? json(path) : Promise.resolve([])),
      (n) => {
        count += n;
        revision++;
      },
    );
  async function unpacked() {
    const rows = decodeStops(await json("/stops.json"));
    index = rows;
    count = rows.length;
    revision++;
    const ids = await json("/stop-ids.json");
    for (const stop of rows) stop.poleId = ids[stop.code];
    revision++;
  }
  function load() {
    if (!grid)
      return (loading ??= unpacked().catch((error) => {
        loading = undefined;
        console.warn("Stop detail unavailable", error);
      }));
  }
  function prepare(x, z) {
    grid?.prepare(x, z);
  }
  function candidates(x, z, radius, request = false) {
    return grid ? grid.nearby(x, z, radius, request) : index;
  }
  function nearby(x, z) {
    prepare(x, z);
    if (
      localRevision !== revision ||
      Math.hypot(centerX - x, centerZ - z) >= stopRefreshDistance
    ) {
      local = nearestStops(candidates(x, z, stopRadius), x, z, stopRadius);
      centerX = x;
      centerZ = z;
      localRevision = revision;
    }
    return local;
  }
  return {
    load,
    prepare,
    candidates,
    nearby,
    get count() {
      return count;
    },
    get revision() {
      return revision;
    },
  };
}

export const streetRegister = createStreetRegister(files, assetFetch);
