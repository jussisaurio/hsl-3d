import { readFileSync } from "node:fs";
import { compileLayers } from "./compile-layers.js";
import { gzipSync } from "node:zlib";
import { tileProps } from "./tile-props.js";

const read = (path) => readFileSync("public/" + path);
const crossings = JSON.parse(read("crossings.json"));
const canopies = JSON.parse(read("canopies.json"));
const counts = JSON.parse(read("trees/index.json"));

export function packTile(key, source) {
  const { grove, ...rest } = tileProps(key);
  // Tree positions in metres: all the low bytes, then all the high ones.
  // Digits as text took a third more.
  const spots = Buffer.alloc(grove.length * 2);
  for (const [i, v] of grove.entries()) {
    if (!(v >= 0 && v < 65536 && Number.isInteger(v))) throw Error("Grove " + key);
    spots[i] = v & 255;
    spots[grove.length + i] = v >> 8;
  }
  const props = Buffer.from(
    JSON.stringify({
      ...rest,
      crossings: crossings[key],
      canopies: canopies[key],
    }),
  );
  const trees = counts[key] ? read("trees/" + key + ".bin") : Buffer.alloc(0);
  if (trees.length !== (counts[key] || 0) * 6)
    throw Error("Tree register " + key);
  const header = Buffer.alloc(12);
  header.writeUInt32LE(props.length, 0);
  header.writeUInt32LE(trees.length, 4);
  header.writeUInt32LE(grove.length, 8);
  return gzipSync(
    Buffer.concat([header, props, trees, spots, compileLayers(source)]),
    {
      level: 9,
    },
  );
}
