import { coaches } from "./domain/coach.js";
import { carriageBounds } from "./carriage-view.js";
import { meshSphere } from "./mesh-sphere.js";
import { carModel } from "./car-model.js";
import { person } from "./pedestrian-model.js";
import { landmarkMeshes } from "./landmark-meshes.js";
import { layoutCarriage } from "./carriage-atlas.js";
import { closeModel, model } from "./vehicle-model.js";
import { indexVehicle } from "./fleet-buffers.js";

function build(kind, mode) {
  if (kind === "cabin") return closeModel(mode);
  if (mode === "cars") return { near: carModel(true), far: carModel(false) };
  if (mode === "pedestrians") return { near: person(true), far: person() };
  return { body: model(mode, kind === "shell") };
}

self.onmessage = ({ data: { kind, modes, grid } }) => {
  if (kind === "landmarks") {
    const { meshes, palette } = landmarkMeshes(grid);
    const transfers = [palette.buffer];
    for (const mesh of meshes) {
      transfers.push(mesh.index.buffer);
      for (const attr of Object.values(mesh.attributes))
        transfers.push(attr.array.buffer);
    }
    self.postMessage({ kind, meshes, palette }, transfers);
    return;
  }
  for (const mode of modes) {
    const transfer = [];
    const geometryByRole = build(kind, mode);
    const layout =
      kind === "cabin" && mode === "train"
        ? layoutCarriage(geometryByRole.body)
        : null;
    const parts = {};
    for (const [role, geometry] of Object.entries(geometryByRole)) {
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
      const boxes =
        kind === "cabin" && role === "body"
          ? carriageBounds(
              geometry.attributes.position,
              index,
              mode === "train" ? null : geometry.attributes.coat,
              coaches[mode],
            )
          : null;
      if (boxes) transfer.push(boxes.buffer);
      parts[role] = {
        boxes,
        index,
        attributes: packed,
        bounds: meshSphere(packed.position.array, 3),
      };
    }
    self.postMessage({ kind, mode, parts, layout }, transfer);
  }
};
