import { readFileSync } from "node:fs";
import { compileLayers } from "./compile-layers.js";
import { gzipSync } from "node:zlib";

const read = (path) => readFileSync("public/" + path);
const crossings = JSON.parse(read("crossings.json"));
const canopies = JSON.parse(read("canopies.json"));
const counts = JSON.parse(read("trees/index.json"));

export function packTile(key, source) {
  const props = Buffer.from(
    JSON.stringify({
      ...JSON.parse(read("props/" + key + ".json")),
      crossings: crossings[key],
      canopies: canopies[key],
    }),
  );
  const trees = counts[key] ? read("trees/" + key + ".bin") : Buffer.alloc(0);
  if (trees.length !== (counts[key] || 0) * 6)
    throw Error("Tree register " + key);
  const header = Buffer.alloc(8);
  header.writeUInt32LE(props.length, 0);
  header.writeUInt32LE(trees.length, 4);
  return gzipSync(
    Buffer.concat([header, props, trees, compileLayers(source)]),
    {
      level: 9,
    },
  );
}
