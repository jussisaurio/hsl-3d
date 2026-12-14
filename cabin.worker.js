import { layoutCarriage } from "./carriage-atlas.js";
import { closeModel, model } from "./vehicle-model.js";

self.onmessage = ({ data: modes }) => {
  const shells = modes === "shells";
  for (const mode of shells ? ["train", "tram", "bus", "ferry"] : modes) {
    const transfer = [];
    const pair = shells ? [model(mode, true)] : closeModel(mode);
    const layout = !shells && mode === "train" ? layoutCarriage(pair[0]) : null;
    const parts = pair.map((geometry) => {
      const packed = {};
      for (const [name, { array, itemSize }] of Object.entries(
        geometry.attributes,
      )) {
        packed[name] = { array, itemSize };
        transfer.push(array.buffer);
      }
      return packed;
    });
    self.postMessage({ mode, parts, layout }, transfer);
  }
};
