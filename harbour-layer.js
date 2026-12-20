import { startAIS } from "./ais-feed.js";
import { createShips } from "./ais-ships.js";
import { ferryLink } from "./ferry-link.js";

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
  let selected, card;
  function dismiss() {
    if (!selected) return false;
    selected = null;
    card?.dispose();
    card = null;
    return true;
  }
  const layer = {
    ships,
    ferry: ferryLink(ships.tracks, project),
    status: "waiting",
    panel: false,
    id: null,
    priority: null,
    explicit: false,
    dismiss,
    inspect(camera, x, y, blocked, follow) {
      const vessel = ships.pick(camera, x, y, blocked);
      if (!vessel) return dismiss();
      dismiss();
      layer.id = vessel.fix.mmsi;
      if (layer.selectHull) {
        layer.selectHull(vessel);
        return true;
      }
      const request = (selected = { vessel });
      import("./ship-card.js")
        .then(({ shipCard }) => {
          if (selected !== request) return;
          card = shipCard(vessel, camera, dismiss, (create, view) => {
            if (selected !== request || !vessel.visible) return;
            dismiss();
            follow(create, vessel, ships.tracks, view);
          });
        })
        .catch(() => {
          if (selected === request) dismiss();
        });
      return true;
    },
    update(camera, vehicles, now) {
      ships.update(camera, vehicles, now);
      if (!selected) return;
      const { vessel } = selected;
      if (!vessel.visible || ships.tracks.get(vessel.fix.mmsi) !== vessel)
        dismiss();
      else card?.update();
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      dismiss();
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
