import { crowdRange } from "../domain/street.js";
import { createDoorMotion } from "../simulation/bus-door-motion.js";

// The local street simulation has a bounded footprint. Door state and
// existing riders continue across changes in detail and transport filters.
export function createStreetPlatform({ history, height, obstacles, roof },
  loadTransfers = () => import("../simulation/bus-transfer.js")) {
  const doors = createDoorMotion();
  let loading = false, retryAt = 0;
  const platform = {
    history, height, obstacles, roof,
    doors, sample,
    transfers: null,
    cars: undefined,
  };

  function sample(feed, clock, range, stops) {
    platform.online = feed.online;
    platform.time = feed.time;
    platform.clock = clock;
    platform.vehicles = feed.local;
    platform.stops = stops;
    platform.transfers?.begin(platform);
    if (!Number.isFinite(range)) return;
    platform.open = doors.sample(feed.local, clock);
    if (platform.transfers || loading || clock < retryAt ||
        !feed.online || range >= crowdRange || !platform.open.length) return;
    loading = true;
    loadTransfers().then(({ transfers }) => {
      platform.transfers = transfers();
    }).catch(() => {
      retryAt = platform.clock + 60;
    }).finally(() => { loading = false; });
  }
  return platform;
}
