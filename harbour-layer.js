import { startAIS } from "./ais-feed.js";
import { createShips } from "./ais-ships.js";

// The map owns a single AIS subscription and model pool. Panels only
// borrow the tracks and remember the selected vessel across visits.
export function harbourLayer(
  scene,
  project,
  doc = document,
  subscribe = startAIS,
) {
  const ships = createShips(scene, project);
  let stop,
    disposed = false;
  const layer = {
    ships,
    status: "waiting",
    panel: false,
    id: null,
    priority: null,
    explicit: false,
    update: ships.update,
    dispose() {
      if (disposed) return;
      disposed = true;
      doc.removeEventListener("visibilitychange", visibility);
      stop?.();
      ships.dispose();
    },
  };
  function interrupt() {
    for (const track of ships.tracks.values()) track.interrupted = true;
  }
  function visibility() {
    if (stop) interrupt();
    stop?.();
    stop = null;
    layer.status = "waiting";
    if (!doc.hidden) {
      stop = subscribe({
        takePriority() {
          const id = layer.priority;
          layer.priority = null;
          return ships.tracks.has(id) ? id : null;
        },
        onLocation: ships.onLocation,
        onMetadata: ships.onMetadata,
        onStatus: (value) => {
          if (layer.status === "stream" && value !== "stream") interrupt();
          layer.status = value;
        },
      });
    }
  }
  doc.addEventListener("visibilitychange", visibility);
  visibility();
  return layer;
}
