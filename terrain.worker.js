import { unpack, packHeights } from "./terrain-grid.js";
self.onmessage = ({ data }) => {
  const { heights, regions } = unpack(data);
  const blocks = packHeights(heights);
  const transfers = Object.values(blocks).map((a) => a.buffer);
  for (const patch of regions.values()) transfers.push(patch.buffer);
  self.postMessage({ blocks, regions }, transfers);
};
