import { readFileSync } from "node:fs";
import { compileLayers } from "./compile-layers.js";
import { gzipSync } from "node:zlib";
import { tileProps } from "./tile-props.js";
import { byLane, numberLists } from "./tile-package.js";

const read = (path) => readFileSync("public/" + path);
const crossings = JSON.parse(read("crossings.json"));
const canopies = JSON.parse(read("canopies.json"));
const counts = JSON.parse(read("trees/index.json"));

export function packTile(key, source) {
  const rest = { ...tileProps(key) }, header = Buffer.alloc(8 + 4 * numberLists.length);
  // Places of trees and lamps: all the low bytes, then all the high ones.
  // Digits as text took a third more.
  const spots = Buffer.concat(numberLists.map(([name, lanes], k) => {
    const list = rest[name] ?? [], bytes = Buffer.alloc(list.length * 2);
    delete rest[name];
    header.writeUInt32LE(list.length, 8 + 4 * k);
    byLane(list.length, lanes, (from, to) => {
      const v = list[from];
      if (!(v >= -32768 && v < 32768 && Number.isInteger(v))) throw Error(name + " " + key);
      bytes[to] = v & 255;
      bytes[list.length + to] = (v >> 8) & 255;
    });
    return bytes;
  }));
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
  header.writeUInt32LE(props.length, 0);
  header.writeUInt32LE(trees.length, 4);
  return gzipSync(
    Buffer.concat([header, props, trees, spots, compileLayers(source)]),
    {
      level: 9,
    },
  );
}
