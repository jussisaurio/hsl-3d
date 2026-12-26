import { modes } from "./transit-modes.js";

// Asset names use the public line, not a GTFS route ID. Validate each
// field before concatenation so a malformed mode cannot alias another line.
export function routeKey(mode, line) {
  if (!modes.includes(mode)) return;
  if (typeof line !== "string" && !Number.isSafeInteger(line)) return;
  if (/^[a-z0-9]+$/i.test(line)) return mode + line;
}

export function parseRouteFile(name) {
  if (!name.endsWith(".json")) return;
  const key = name.slice(0, -5);
  const mode = modes.find((id) => key.startsWith(id));
  if (!mode) return;
  const line = key.slice(mode.length);
  if (routeKey(mode, line) === key) return { mode, line, key };
}
export function routePath(key) {
  return "/routes/" + key + ".json";
}

// The overview displays the two trunk lines.
export const overviewRoutes = ["M1", "M2"].map((line) =>
  routeKey("metro", line),
);
