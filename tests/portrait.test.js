import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { head } from "../pedestrian-head.js";
import { features, portraits, loadPortraits } from "../portrait.js";

let bytes = 0;
for (const name of ["commuters", "outerwear"]) {
  const data = readFileSync(
    new URL("../public/" + name + ".webp", import.meta.url),
  );
  assert.equal(data.toString("ascii", 8, 16), "WEBPVP8 ");
  assert.equal(data.readUInt16LE(26), 1254);
  assert.equal(data.readUInt16LE(28), 1254);
  bytes += data.length;
}
assert(bytes <= 640 * 1024);
assert.equal(features.length, 64);
for (let id = 0; id < 16; id++) {
  const [x, y, spacing, lip] = features.slice(4 * id, 4 * id + 4);
  const size = 1254 / 4;
  const localX = x - (id % 4) * size,
    localY = y - Math.floor(id / 4) * size;
  assert(localX - spacing / 2 > 8 && localX + spacing / 2 < size - 8);
  assert(
    localY > 8 && y + 100 < lip && lip - Math.floor(id / 4) * size < size - 8,
  );
}
function meshes(indexed) {
  const shapes = [];
  head({
    indexed,
    oval() {},
    add(g, x, y, z, kind) {
      const { position, normal } = g.attributes;
      assert.equal(normal.count, position.count);
      assert(
        position.array.every(Number.isFinite) &&
          normal.array.every(Number.isFinite),
      );
      assert(!g.index || g.index.array.every((i) => i < position.count));
      shapes.push([kind, g.index?.count ?? position.count, position.count]);
    },
  });
  return shapes;
}
const detailed = meshes(true);
assert.deepEqual(
  detailed.filter(([k]) => k !== 15 && k !== 17).map(([k, n]) => [k, n]),
  meshes(false).map(([k, n]) => [k, n]),
);
assert(detailed.some(([kind]) => kind === 17));
assert(detailed[0][2] < detailed[0][1] / 4);
loadPortraits();
assert(!portraits.faceReady.value && !portraits.fabricReady.value);
console.log(
  "Checked portrait landmarks, indexed heads and texture budget",
  bytes,
);
