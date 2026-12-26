import { coaches } from "./domain/coach.js";
import { carriageBounds } from "./carriage-view.js";
import { leafLayout } from "./domain/metro-leaves.js";
import { layoutCarriage } from "./carriage-atlas.js";
import { closeModel } from "./cabin-model.js";
import { sendFleetParts } from "./fleet-packet.js";

self.onmessage = ({ data: { kind, modes } }) => {
  if (kind !== "cabin") throw Error("Unexpected cabin request " + kind);
  for (const mode of modes) {
    const geometry = closeModel(mode);
    sendFleetParts(kind, mode, geometry, {
      // Only the commuter train has light traced for it.
      layout: mode === "train" ? layoutCarriage(geometry.body) : null,
      clip: ({ position, coat }, index) =>
        carriageBounds(position, index, mode === "train" ? null : coat, mode === "metro" ? leafLayout : coaches[mode]),
    });
  }
};
