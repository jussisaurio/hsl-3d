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
