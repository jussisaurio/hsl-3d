import { routePath } from "./domain/route-assets.js";
import { assetFetch } from "./asset-url.js";
import files from "./asset-index.js";
import { detailLoader } from "./detail-index.js";
import { routeIndex, unpackRoute } from "./route-codec.js";

const load =
  files?.[routeIndex] &&
  detailLoader(
    files,
    (path) => assetFetch(path, { priority: "low" }),
    routeIndex,
  );

// Replay lines and the overview metro network are always directly indexed.
// Fetch the rest once live reports arrive. Retry a failed warmup on demand.
export function warmRoutes() {
  load?.().catch(() => {});
}
const geographic = (lat, lon) => [lat, lon];
export async function routeData(key, project = geographic) {
  const path = routePath(key);
  if (load && !files[path]) {
    await load();
    if (!files[path]) return [];
  }
  const response = await assetFetch(path);
  if (!response.ok) throw Error("Route HTTP " + response.status);
  if (load)
    return unpackRoute(new Uint8Array(await response.arrayBuffer()), project);
  const patterns = await response.json();
  if (project !== geographic)
    for (const p of patterns) {
      p.line = p.line.map(([lat, lon]) => project(lat, lon));
      p.stops = p.stops.map(([lat, lon, name]) => [...project(lat, lon), name]);
    }
  return patterns;
}
