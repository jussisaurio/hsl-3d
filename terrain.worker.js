import { unpack } from "./terrain-grid.js";
self.onmessage = ({ data }) => {
  const result = unpack(data);
  const transfers = [result.heights.buffer];
  for (const patch of result.regions.values()) transfers.push(patch.buffer);
  self.postMessage(result, transfers);
};
