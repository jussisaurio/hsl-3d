import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { packMasts, squareMasts } from "../bake-squares.js";
import { tileProps, readTopic } from "../tile-props.js";
import { stationTile, tileKey, localTile, tileSize } from "../domain/grid.js";
import { eachPool, mast, mastKinds, mastLanes, poolAt } from "../domain/squares.js";
import { kauppatori } from "../domain/kauppatori.js";
import { huts, spruce, statue } from "../domain/christmas-square.js";
import { lampUniforms } from "../street-irradiance.js";
import { relight } from "../lamp-field.js";
import { full, less, mastDetail, mastForm, mastGeometry, mastGrowth, mastMeshes, none, plain } from "../masts.js";

const stored = readTopic("masts");
const world = (key) => {
  const [column, row] = localTile(key), list = stored[key] ?? [], out = [];
  for (let i = 0; i < list.length; i += mastLanes)
    out.push({ x: column * tileSize + list[i] / 10, z: row * tileSize + list[i + 1] / 10, yaw: list[i + 2] / 100, kind: list[i + 3] });
  return out;
};

test("a second bake places the same lamps", () => {
  // The first tile of the bake knows no lamps of its neighbours.
  const key = Object.keys(stored).sort()[0];
  assert.deepEqual(packMasts(squareMasts(key)), stored[key]);
  assert.deepEqual(tileProps(key).masts, stored[key]);
});

test("the great squares have lamps, clear of stalls, huts, the spruce and the statue", () => {
  const lamps = world(stationTile).concat(world(tileKey(-1, 0)), world(tileKey(0, -1)));
  for (const [name, x, z, reach, least] of [["Rautatientori", 300, 345, 75, 4], ["Senaatintori", 736, 533, 65, 4], ["Kauppatori", 807, 788, 90, 3],
    ["Narinkkatori", -202, 527, 60, 3], ["Kansalaistori", -123, 108, 90, 4], ["Hakaniemi", 689, -620, 80, 3]])
    assert(lamps.filter((l) => Math.hypot(l.x - x, l.z - z) < reach).length >= least, name);
  for (const { x, z } of lamps) {
    for (const s of kauppatori.stalls) assert(Math.hypot(s.x - x, s.z - z) > 3);
    for (const h of huts) assert(Math.hypot(h.x - x, h.z - z) > 3);
    assert(Math.hypot(statue.x - x, statue.z - z) > statue.radius + 2);
    assert(Math.hypot(spruce.x - x, spruce.z - z) > 3);
  }
});

test("lamps keep their distance from each other", () => {
  const all = Object.keys(stored).flatMap(world);
  for (const [i, a] of all.entries())
    for (const b of all.slice(i + 1))
      assert(Math.hypot(a.x - b.x, a.z - b.z) > 0.7 * [34, 21, 27][Math.max(a.kind, b.kind) === mast.lantern ? 1 : 2] - 0.5 || a.kind !== b.kind, JSON.stringify([a, b]));
});

test("the field near the eye has the pools of the ground maps", () => {
  const { image } = lampUniforms.lampField.value, corner = lampUniforms.lampCorner.value;
  for (const kind of mastKinds.keys()) {
    const pools = [], shapes = [];
    eachPool(100, 100, 0.4, kind, (u, v, height, ...shape) => { pools.push(u, height, v, ...shape); shapes.push([u, v, ...shape]); });
    // The head itself is in the points for the mirrors, not for the field.
    relight(100, 100, [100, mastKinds[kind].head, 100], 1, pools, 0, 1);
    for (const [x, z] of [[101, 101], [107, 95], [93, 113], [119, 101]]) {
      const i = 4 * (Math.floor((z - corner.y) / 2) * image.width + Math.floor((x - corner.x) / 2));
      const painted = shapes.reduce((sum, [u, v, ...shape]) => sum + poolAt(Math.hypot(u - x, v - z), ...shape), 0);
      assert(Math.abs(image.data[i + 3] / 128 - painted) < 0.01, `kind ${kind} at ${x}, ${z}: ${image.data[i + 3] / 128} and ${painted}`);
    }
  }
  relight(100, 100, [], 0);
});

test("a lamp stays below 700 vertices and stands on the ground", () => {
  for (const kind of mastKinds.keys()) {
    const { position } = mastGeometry(kind).attributes;
    assert(mastGeometry(kind).userData.count < 700);
    let low = Infinity, high = 0;
    for (let i = 0; i < position.count; i++) { low = Math.min(low, position.getY(i)); high = Math.max(high, position.getY(i)); }
    assert.equal(low, 0);
    assert(Math.abs(high - mastKinds[kind].head) < 1);
  }
});

test("a phone draws plain masts from above and none from high above, a computer all of them", () => {
  assert.equal(mastDetail(5000, 757, false), full);
  assert.deepEqual([50, 300, 720].map((above) => mastDetail(above, 757, true)), [full, plain, none]);
  assert.equal(mastGrowth(5000, 757, false), 1);
  assert.deepEqual([300, 606].map((above) => Math.round(100 * mastGrowth(above, 757, true))), [100, 0]);
  for (const kind of mastKinds.keys()) {
    const geometry = mastGeometry(kind, plain), { position } = geometry.attributes;
    assert(geometry.index.count / 3 <= 20);
    const high = Math.max(...Array.from({ length: position.count }, (_, i) => position.getY(i)));
    assert(Math.abs(high - mastKinds[kind].head) < 1);
  }
});

test("a change of detail keeps the masts that stand", async () => {
  const { meshes, show, seen } = await mastMeshes({ add() {} }), eye = { x: 0, y: 300, z: 0 };
  show([1, 2, 3, 1, 0, 0, 4, 5, 6, 1, 0, 0], 2, 6);
  const standing = () => meshes.filter(({ visible }) => visible).map(({ geometry }) => geometry.instanceCount);
  assert.deepEqual(standing(), [2]);
  seen({ eye, focal: 757 });
  assert.deepEqual(standing(), [2]);
  seen({ eye: { x: 0, y: 5, z: 0 }, focal: 757 });
  assert.deepEqual(standing(), [2]);
});

test("from the street a lamp far away has fewer sides, and none stands behind the eye or a house", async () => {
  const eye = { x: 0, y: 5, z: 0 }, view = { eye, focal: 757 };
  for (const kind of mastKinds.keys()) {
    const [a, b] = [full, less].map((detail) => mastGeometry(kind, detail).index.count / 3);
    assert(b < 0.42 * a, `${b} of ${a}`);
    // The same outline from every side, within four centimetres.
    const wide = (detail) => { const { position } = mastGeometry(kind, detail).attributes, rows = {};
      for (let i = 0; i < position.count; i++) { const k = position.getY(i) > mastKinds[kind].head - 0.5 ? "head" : "stem"; rows[k] = Math.max(rows[k] ?? 0, Math.hypot(position.getX(i), position.getZ(i))); } return rows; };
    const [p, q] = [full, less].map(wide);
    for (const k of ["head", "stem"]) assert(Math.abs(p[k] - q[k]) < 0.045, `${kind} ${k} ${p[k]} ${q[k]}`);
  }
  assert.equal(mastForm(50, 0, 0, 0, full, view), full);
  assert.equal(mastForm(100, 0, 0, 0, full, view), less);
  assert.equal(mastForm(85, 0, 0, 0, full, view), full);
  assert.equal(mastForm(85, 0, 0, 0, less, view), less, "stays as it is near the border");
  assert.equal(mastForm(50, 0, 0, 0, full, { ...view, hidden: () => true }), none);
  assert.equal(mastForm(50, 0, 0, 0, full, { ...view, eye: { x: 0, y: 200, z: 0 }, hidden: () => true }), less, "a picture from above may be kept");
  const { meshes, show, seen } = await mastMeshes({ add() {} });
  show([50, 0, 0, 1, 0, 0, 300, 0, 0, 1, 0, 0, 0, 0, 80, 1, 0, 1], 3, 6);
  const counts = () => meshes.map(({ geometry, visible }) => visible ? geometry.instanceCount : 0);
  seen(view);
  assert.deepEqual(counts(), [1, 1, 0, 1, 0, 0]);
  const { version } = meshes[0].geometry.attributes.anchor.data;
  seen(view);
  assert.equal(meshes[0].geometry.attributes.anchor.data.version, version, "nothing is sent again");
  seen({ ...view, hidden: (x) => x === 50 });
  assert.deepEqual(counts(), [0, 1, 0, 1, 0, 0]);
});
