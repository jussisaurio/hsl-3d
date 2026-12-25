import { coaches } from "./domain/coach.js";
import { carriageBounds } from "./carriage-view.js";
import { layoutCarriage } from "./carriage-atlas.js";
import { closeModel } from "./cabin-model.js";
import { sendFleetParts } from "./fleet-packet.js";
import { vehicleProfiles } from "./domain/fleet-assets.js";

self.onmessage = ({ data: { kind, modes } }) => {
  if (kind !== "cabin") throw Error("Unexpected cabin request " + kind);
  for (const mode of modes) {
    const geometry = closeModel(mode);
    const rail = !!vehicleProfiles[mode].carriage;
    sendFleetParts(kind, mode, geometry, {
      // Only the commuter train has light traced for it.
      layout: mode === "train" ? layoutCarriage(geometry.body) : null,
      clip: ({ position, coat }, index) =>
        carriageBounds(position, index, rail ? null : coat, coaches[mode]),
    });
  }
};
