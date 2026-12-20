// Stable handshake. Raise the minimum only after compatible clients are live.
// All endpoints, even retired ones, must check this before parsing the body.
export const apiVersion = 1;
export const supported = { min: 1, max: 1 };
export function incompatible(version, { min, max } = supported) {
  // Requests from before negotiation began use v1.
  if (version === null) version = "1";
  if (!/^[1-9]\d{0,5}$/.test(version)) return { error: "invalid_version" };
  if (+version < min) return { error: "update_client", min };
  if (+version > max) return { error: "update_server", max };
  return null;
}

export const pagesOrigin = "https://jussisaurio.github.io";
export const workerOrigin = "https://hsl-3d-journey.hsl3d.workers.dev";
export const countsPath = "/api/counts";
export const transitPaths = Object.freeze({
  journey: "/api/journey",
  departures: "/api/departures",
  alerts: "/api/alerts",
});
const operations = new Map(
  Object.entries(transitPaths).map(([name, path]) => [path, name]),
);
export function transitOperation(path) {
  return operations.get(path);
}

// VITE_JOURNEY_ENDPOINT may sit behind a reverse proxy with its own prefix.
// Never copy a planner query, fragment or the current page URL to a sibling.
export function transitURL(endpoint, name, base) {
  const url = new URL(endpoint, base);
  const path = url.pathname.replace(/\/$/, "");
  if (
    !Object.hasOwn(transitPaths, name) ||
    !path.endsWith(transitPaths.journey)
  )
    throw Error("Invalid transit endpoint or operation");
  url.pathname =
    path.slice(0, -transitPaths.journey.length) + transitPaths[name];
  url.search = url.hash = "";
  url.searchParams.set("api", apiVersion);
  return url;
}
