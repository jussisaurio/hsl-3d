import { PbfReader } from "pbf";
import { span } from "./surface.js";

export const layerFields = {
  building: ["render_height", "render_min_height", "hide_3d"],
  landcover: ["class"],
  landuse: ["class"],
  transportation: ["class", "subclass", "brunnel", "surface"],
  water: [],
  // Shops at street level only, with the name as it goes on the sign.
  poi: ["kind", "sign"],
};

function feature(i) {
  return this.features[i];
}
function loadGeometry() {
  return this.rings;
}
// Extrusion removes the closing vertex. The shadow pass needs it intact.
function buildingGeometry() {
  return this.rings.map((ring) => ring.slice());
}

// Coordinates are already in local metres for every consumer. Shared
// points must never be rescaled by a second visit to the same feature.
export function tileLayers(bytes) {
  const stream = new PbfReader(bytes),
    layers = {};
  for (const name of Object.keys(layerFields)) {
    const length = stream.readVarint();
    if (!length) continue;
    const k = span / stream.readVarint();
    const styles = JSON.parse(stream.readString());
    const r = new PbfReader(stream.readBytes());
    const features = new Array(length);
    const building = name === "building";
    for (let i = 0; i < length; i++) {
      const tag = r.readVarint();
      const id = building ? r.readVarint() : 0;
      const rings = new Array(r.readVarint());
      let x = 0,
        y = 0;
      for (let j = 0; j < rings.length; j++) {
        const header = r.readVarint(),
          count = header >>> 1;
        const ring = new Array(count + (header & 1));
        for (let n = 0; n < count; n++) {
          x += r.readSVarint();
          y += r.readSVarint();
          ring[n] = { x: x * k, y: y * k };
        }
        if (header & 1) ring[count] = ring[0];
        rings[j] = ring;
      }
      features[i] = {
        properties: styles[tag >>> 2],
        type: tag & 3,
        id: id ? id - 1 : undefined,
        extent: span,
        rings,
        loadGeometry: building ? buildingGeometry : loadGeometry,
      };
    }
    if (r.pos !== r.length) throw Error("Invalid tile layer " + name);
    layers[name] = { length, features, feature };
  }
  if (stream.pos !== stream.length) throw Error("Invalid tile layers");
  return layers;
}
