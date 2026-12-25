import { person } from "./pedestrian-model.js";
import { sendFleetParts } from "./fleet-packet.js";
import { lateRequest } from "./domain/fleet-assets.js";

// People. Nobody sees them from the height of the opening, so the page starts
// this worker once its first picture is up.
self.onmessage = ({ data: { kind, modes } }) => {
  if (kind !== lateRequest.kind) throw Error("Unexpected late request " + kind);
  for (const mode of modes) {
    if (!lateRequest.modes.includes(mode)) throw Error("Unexpected late mode " + mode);
    sendFleetParts(kind, mode, { near: person(true), far: person() });
  }
};
