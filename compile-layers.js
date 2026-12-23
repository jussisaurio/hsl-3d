import { VectorTile } from "@mapbox/vector-tile";
import { PbfReader, PbfWriter } from "pbf";
import { layerFields } from "./tile-layers.js";
import { mapped } from "./domain/shop-kinds.js";

// Discard unused source tags and identifiers offline. Order matters for
// overlapping paint, building variants, lane joins and station platforms.
export function compileLayers(source) {
  const { layers } = new VectorTile(new PbfReader(source));
  const out = new PbfWriter();
  for (const [name, fields] of Object.entries(layerFields)) {
    const layer = layers[name], kept = [];
    for (let i = 0; i < (layer?.length ?? 0); i++) {
      const f = layer.feature(i);
      const shop = name === "poi" && mapped(f);
      if (shop) Object.assign(f.properties, shop);
      if (name !== "poi" || shop) kept.push(f);
    }
    out.writeVarint(kept.length);
    if (!kept.length) continue;
    out.writeVarint(layer.extent);
    const styles = new Map();
    const records = new PbfWriter();
    for (const f of kept) {
      const props = {};
      for (const field of fields)
        if (f.properties[field] !== undefined)
          props[field] = f.properties[field];
      const style = JSON.stringify(props);
      if (!styles.has(style)) styles.set(style, styles.size);
      records.writeVarint(styles.get(style) * 4 + f.type);
      if (name === "building") records.writeVarint(f.id == null ? 0 : f.id + 1);
      const rings = f.loadGeometry();
      records.writeVarint(rings.length);
      let x = 0,
        y = 0;
      for (const ring of rings) {
        const closed =
          ring.length > 1 &&
          ring[0].x === ring.at(-1).x &&
          ring[0].y === ring.at(-1).y;
        const count = ring.length - Number(closed);
        records.writeVarint(count * 2 + Number(closed));
        for (let j = 0; j < count; j++) {
          const p = ring[j];
          records.writeSVarint(p.x - x);
          records.writeSVarint(p.y - y);
          x = p.x;
          y = p.y;
        }
      }
    }
    out.writeString("[" + [...styles.keys()].join(",") + "]");
    out.writeBytes(records.finish());
  }
  return out.finish();
}
