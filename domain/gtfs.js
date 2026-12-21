// The HSL stop register and departures endpoint use numeric pole IDs.
// GTFS references in routes, planner legs and notices include the feed.
const prefix = "HSL:";
export function gtfsStop(id) {
  if (Number.isInteger(id) && id >= 1000000 && id <= 9999999)
    return prefix + id;
}
export function stopId(ref) {
  if (typeof ref !== "string") return;
  const id = Number(ref.slice(prefix.length));
  if (gtfsStop(id) === ref) return id;
}

// HFP carries the local route ID. GTFS boards and service notices use
// the feed-qualified ID. Keep distinct branches with the same line apart.
export function gtfsRoute(route) {
  if (route) return prefix + route;
}

// HFP often omits the board’s intermediate waypoint. Keep Finnish letters
// distinct and avoid prefix matches between different termini.
export function terminus(text) {
  return (text || "")
    .normalize("NFC")
    .trim()
    .toLowerCase()
    .split(/\s+via\s+/, 1)[0]
    .replace(/\s+/g, " ");
}
