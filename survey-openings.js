import { grill, westHall } from "./domain/survey-sites.js";
import { clearCanopy } from "./kiosk-footprint.js";
import { openWestHall } from "./west-hall.js";

// Keep the original triangle ranges for replacement pages, window records
// and photo crops. The offline compiler also calls this on unfitted walls.
export function repairOpenings(vertices, key, level) {
  let changed = 0;
  if (key === grill[level]) changed += clearCanopy(vertices);
  if (key === westHall[level]) changed += openWestHall(vertices);
  return changed;
}
