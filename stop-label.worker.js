import { stopCard } from "./presentation/stop-card.js";
import { paintLabel } from "./stop-label.js";
self.onmessage = ({ data }) => {
  const ctx = new OffscreenCanvas(stopCard.width, stopCard.height).getContext(
    "2d",
    {
      alpha: false,
      willReadFrequently: true,
    },
  );
  const colors = new Map(),
    scratch = stopCard.scratch();
  const layers = data.map((row) => [
    row.code,
    stopCard.pack(paintLabel(ctx, row), colors, scratch),
  ]);
  const palette = Uint32Array.from(colors.keys());
  self.postMessage({ layers, palette }, [
    palette.buffer,
    ...layers.map(([, layer]) => layer.buffer),
  ]);
};
