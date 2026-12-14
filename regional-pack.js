import { PbfReader, PbfWriter } from "pbf";
import { layers } from "./regional-style.js";

const sources = new Set(layers.map(layer => layer["source-layer"]).filter(Boolean));

// Copy complete MVT layers. Feature IDs, ordering, tag dictionaries and
// quantized coordinates stay byte-identical to the municipal-area extract.
export function regionalPack(source) {
  const tile = new PbfWriter();
  new PbfReader(source).readFields((tag, _, reader) => {
    if (tag !== 3) throw Error("Unexpected vector tile field " + tag);
    const bytes = reader.readBytes();
    let name;
    new PbfReader(bytes).readFields((field, _, layer) => {
      if (field === 1) name = layer.readString();
    });
    if (!name) throw Error("Unnamed vector layer");
    if (sources.has(name)) tile.writeBytesField(3, bytes);
  });
  return Buffer.from(tile.finish());
}
