import { carriageBounds } from "./carriage-view.js";
import { meshSphere } from "./mesh-sphere.js";
import { carModel } from "./car-model.js";
import { person } from "./pedestrian-model.js";
import { landmarkMeshes } from "./landmark-meshes.js";
import { layoutCarriage } from "./carriage-atlas.js";
import { closeModel, model } from "./vehicle-model.js";
import { indexVehicle } from "./fleet-buffers.js";

self.onmessage = ({ data: modes }) => {
  if (modes.landmarks) {
    const meshes = landmarkMeshes(modes.landmarks);
    const transfers = [meshes[0].palette.buffer];
    for (const mesh of meshes) {
      transfers.push(mesh.index.buffer);
      for (const attr of Object.values(mesh.attributes))
        transfers.push(attr.array.buffer);
    }
    self.postMessage(meshes, transfers);
    return;
  }
  const opening = modes === "opening";
  const shells = modes === "shells" || opening;
  for (const mode of opening
    ? ["bus", "tram", "train", "ferry"]
    : shells
      ? ["train", "tram", "bus", "ferry", "cars", "pedestrians"]
      : modes) {
    const transfer = [];
    const pair =
      mode === "cars"
        ? [carModel(true), carModel(false)]
        : mode === "pedestrians"
          ? [person(true), person()]
          : shells
            ? [model(mode, !opening)]
            : closeModel(mode);
    const layout = !shells && mode === "train" ? layoutCarriage(pair[0]) : null;
    const parts = pair.map((geometry) => {
      const index = (
        mode === "pedestrians" && geometry.index
          ? geometry.index
          : indexVehicle(geometry).index
      ).array;
      transfer.push(index.buffer);
      const packed = {};
      for (const [name, { array, itemSize }] of Object.entries(
        geometry.attributes,
      )) {
        packed[name] = { array, itemSize };
        transfer.push(array.buffer);
      }
      const cabin = !shells && (mode === "bus" || mode === "tram" || mode === "train");
      const boxes = cabin && geometry === pair[0]
        ? carriageBounds(geometry.attributes.position, index, mode === "train" ? null : geometry.attributes.coat, mode === "tram")
        : null;
      if (boxes) transfer.push(boxes.buffer);
      return { boxes, index, attributes: packed, bounds: meshSphere(packed.position.array, 3) };
    });
    self.postMessage({ mode, parts, layout, opening }, transfer);
  }
};
