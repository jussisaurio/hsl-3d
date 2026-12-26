import "../tools/in-turn.js";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { gzipSync, gunzipSync } from "node:zlib";
import { PbfReader } from "pbf";
import { VectorTile } from "@mapbox/vector-tile";
import { unpackTile } from "../tile-package.js";
import { tileProps } from "../tile-props.js";
import { tileLayers, layerFields } from "../tile-layers.js";
import { roads } from "../road-strips.js";
import { stationTile, tileSize } from "../domain/grid.js";
import { stationTracks } from "../station.js";
import { footways } from "../footways.js";
import { extrude } from "../buildings.js";
import { sampleTile } from "../surface.js";
import { packTile } from "../pack-tile.js";

const read = (path) => readFileSync("public/" + path);
const crossings = JSON.parse(read("crossings.json"));
const canopies = JSON.parse(read("canopies.json"));
const counts = JSON.parse(read("trees/index.json"));
const used = ["building", "landcover", "landuse", "transportation", "water"];
// Only shops are kept from this one. See shop-places.test.js.
const thinned = ["poi"];
const worker = readFileSync("tile.worker.js", "utf8");
for (const [, name] of worker.matchAll(/(?:paths\("|(?<!-)layers\.)(\w+)/g))
  assert([...used, ...thinned].includes(name), "Missing layer " + name);

const grid = sampleTile(
  0,
  0,
  (x, z) => Math.sin(x / 73) * 5 + Math.cos(z / 105) * 7,
);
let features = 0,
  points = 0;
function checkLayers(original, compiled, key, props) {
  for (const name of used) {
    const source = original[name],
      layer = compiled[name];
    assert.equal(layer?.length, source?.length);
    for (let i = 0; i < source?.length; i++) {
      const a = source.feature(i),
        b = layer.feature(i);
      assert.equal(a.type, b.type);
      if (name === "building") assert.equal(a.id, b.id);
      for (const field of layerFields[name])
        assert.equal(a.properties[field], b.properties[field]);
      const rings = a.loadGeometry(),
        result = b.loadGeometry();
      assert.equal(result.length, rings.length);
      const k = 1216 / a.extent;
      for (let j = 0; j < rings.length; j++) {
        assert.equal(result[j].length, rings[j].length);
        for (let n = 0; n < rings[j].length; n++) {
          const p = rings[j][n],
            q = result[j][n];
          assert.equal(p.x * k, q.x);
          assert.equal(p.y * k, q.y);
          points++;
        }
      }
      features++;
    }
  }
  function geometry(layers) {
    const buildings =
      layers.building &&
      extrude(layers.building, key, grid, undefined, props.canopies, props.finishes, props.ridges, props.roofs, { x: 0, z: 0, tops: props.heights });
    const tracks = key === stationTile && stationTracks(layers.transportation, tileSize);
    const { road, curb, rails, railway } = roads(
      layers.transportation,
      props.lamps, key, tracks,
    );
    const walks = footways(layers.transportation, key, buildings?.heights);
    return { buildings, road, curb, rails, railway, walks, tracks };
  }
  assert.deepEqual(geometry(compiled), geometry(original), key);
}
let before = 0,
  after = 0,
  tiles = 0;
for (const file of readdirSync("public/tiles").filter((f) =>
  f.endsWith(".pbf"),
)) {
  const key = file.slice(0, -4);
  const bytes = read("tiles/" + file);
  const packed = packTile(key, bytes);
  const { vector, props, trees } = unpackTile(
    Uint8Array.from(gunzipSync(packed)).buffer,
  );
  checkLayers(
    new VectorTile(new PbfReader(bytes)).layers,
    tileLayers(vector),
    key,
    props,
  );
  const { canopies: canopy, crossings: marks, ...rest } = props;
  assert.deepEqual(rest, tileProps(key));
  assert.deepEqual(marks, crossings[key]);
  assert.deepEqual(canopy, canopies[key]);
  if (counts[key])
    assert.deepEqual(
      Buffer.from(trees.buffer, trees.byteOffset, trees.byteLength),
      read("trees/" + key + ".bin"),
    );
  else assert.equal(trees, undefined);
  before += gzipSync(bytes, { level: 9 }).length;
  after += packed.length;
  if (key === "9327-4742") assert(packed.length < 100000);
  tiles++;
}
assert.equal(tiles, 56);
console.log(
  "Vector tiles alone",
  before,
  "with props, canopies, crossings and trees",
  after,
);
console.log({ features, points });
assert(after < 2500000);
