import { readFileSync } from "node:fs";
import { PbfReader, PbfWriter } from "pbf";
import { gzipSync } from "node:zlib";

const read = (path) => readFileSync("public/" + path);
const crossings = JSON.parse(read("crossings.json"));
const canopies = JSON.parse(read("canopies.json"));
const counts = JSON.parse(read("trees/index.json"));
const layers = new Set([
  "building",
  "landcover",
  "landuse",
  "transportation",
  "water",
]);

export function packTile(key, source) {
  const out = new PbfWriter();
  new PbfReader(source).readFields((tag, _, reader) => {
    if (tag !== 3) return;
    const bytes = reader.readBytes();
    let name;
    new PbfReader(bytes).readFields((field, _, layer) => {
      if (field === 1) name = layer.readString();
    });
    if (layers.has(name)) out.writeBytesField(3, bytes);
  });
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
  return gzipSync(Buffer.concat([header, props, trees, out.finish()]), {
    level: 9,
  });
}
