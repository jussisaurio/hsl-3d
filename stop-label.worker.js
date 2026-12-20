import { paintLabel, packLabel } from "./stop-label.js";
self.onmessage = ({ data }) => {
  const ctx = new OffscreenCanvas(128, 128).getContext("2d", {
    alpha: false,
    willReadFrequently: true,
  });
  const colors = new Map(),
    scratch = new Uint32Array(16387);
  const layers = data.map((row) => [
    row.code,
    packLabel(paintLabel(ctx, row), colors, scratch),
  ]);
  const palette = Uint32Array.from(colors.keys());
  self.postMessage({ layers, palette }, [
    palette.buffer,
    ...layers.map(([, layer]) => layer.buffer),
  ]);
};
