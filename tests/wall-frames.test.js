// One of the quick checks: npm run test:contracts
import test from "node:test";
import assert from "node:assert/strict";
import { groundWalls, plumbCorners, segmentWalls, wallFrames } from "../wall-frames.js";
import { balconyColumns, layoutWall, material, recordFloats, recordTexels, shopBays, styles, unpack } from "../wall-layout.js";

// A closed box: two triangles per side, five floats per vertex, no photograph.
function house(w, h, d) {
  const quads = [
    [[0, 0, 0], [0, h, 0], [w, h, 0], [w, 0, 0]], [[w, 0, 0], [w, h, 0], [w, h, d], [w, 0, d]],
    [[w, 0, d], [w, h, d], [0, h, d], [0, 0, d]], [[0, 0, d], [0, h, d], [0, h, 0], [0, 0, 0]],
    [[0, h, 0], [0, h, d], [w, h, d], [w, h, 0]],
  ];
  // Corners are shared between walls, as in an indexed sheet.
  const vertices = [], ids = new Map(), indices = [];
  const at = (p) => {
    const key = p.join();
    if (!ids.has(key)) { ids.set(key, ids.size); vertices.push(...p, -1, 0); }
    return ids.get(key);
  };
  for (const [a, b, c, e] of quads) for (const p of [a, b, c, a, c, e]) indices.push(at(p));
  return { vertices: new Float32Array(vertices), indices: new Uint16Array(indices),
    normals: new Int8Array((vertices.length / 5) * 4) };
}

test("triangles join into whole walls and roofs stay out", () => {
  const { owner, walls } = segmentWalls(house(20, 15, 12));
  assert.equal(walls.length, 4);
  assert.deepEqual(walls.map((w) => Math.round(w.u1 - w.u0)).sort((a, b) => a - b), [12, 12, 20, 20]);
  assert(walls.every((w) => w.y0 === 0 && w.y1 === 15 && w.members.length === 2));
  assert.deepEqual([...owner.slice(8)], [-1, -1]);
});

test("each vertex belongs to one wall and keeps its position", () => {
  const mesh = house(20, 15, 12), result = wallFrames(mesh);
  assert(result.indices instanceof Uint16Array);
  for (let i = 0; i < mesh.indices.length; i++)
    for (let k = 0; k < 3; k++)
      assert.equal(result.vertices[result.indices[i] * 5 + k], mesh.vertices[mesh.indices[i] * 5 + k]);
  for (let i = 0; i < result.indices.length; i += 3) {
    const ids = [0, 1, 2].map((k) => result.wall[result.indices[i + k]]);
    assert.equal(new Set(ids).size, 1);
  }
});

test("records place a wall in metres and one house shares its dress", () => {
  const { records } = wallFrames(house(20, 15, 12));
  const rows = [0, 1, 2, 3].map((i) => [...records.slice(i * recordTexels * 4, (i + 1) * recordTexels * 4)]);
  for (const r of rows) {
    assert(Math.abs(Math.hypot(r[4], r[5]) - 1) < 1e-6);
    // Both ends of the wall land on the footprint.
    for (const u of [0, r[6]]) {
      const x = r[0] + r[4] * u, z = r[1] + r[5] * u;
      assert([0, 20].some((v) => Math.abs(x - v) < 1e-3) && [0, 12].some((v) => Math.abs(z - v) < 1e-3));
    }
    assert.equal(r[7], 15);
    assert.deepEqual(r.slice(8), rows[0].slice(8));
    assert.notEqual(r[11], styles.blank);
  }
});

test("storeys start at the pavement and penthouses keep their height", () => {
  const street = wallFrames(house(20, 15, 12)), roof = wallFrames(house(20, 15, 12));
  groundWalls(street, () => 1);
  groundWalls(roof, () => -30);
  assert.equal(street.records[2], 1);
  assert.equal(street.records[7], 14);
  assert.equal(street.records[21], 0);
  assert.equal(roof.records[2], 0);
  assert.equal(roof.records[21], 30);
  assert.equal(roof.records[12], 0, "no shops on a roof");
});

test("ribbon balconies cover the front without gaps", () => {
  const r = new Float32Array(recordFloats);
  let ribbons = 0;
  for (let i = 0; i < 200; i++) {
    r.set([0, 0, 0, (i * 0.61803) % 1, 1, 0, 40, 20, 1, 1, 1, styles.panel]);
    layoutWall(r, 0);
    if (Math.floor(r[23] / 16) % 16 !== 1) continue;
    ribbons++;
    const decks = [];
    balconyColumns(r, 0, (x, y, z, code, nx, nz, wide) => decks.push([x - wide / 2, x + wide / 2]));
    assert(decks.length < r[16] && decks[0][0] >= 0 && decks.at(-1)[1] <= 40);
    for (let k = 1; k < decks.length; k++) assert(Math.abs(decks[k][0] - decks[k - 1][1]) < 0.1);
  }
  assert(ribbons > 20 && ribbons < 150);
});

test("no house invents a shop", () => {
  // Only a place on the map may turn a ground floor into a shopfront.
  const r = new Float32Array(recordFloats);
  for (const style of Object.values(styles)) for (let i = 0; i < 200; i++) {
    r.set([0, 0, 0, (i * 0.61803) % 1, 1, 0, 3 + (i % 45), 12 + (i % 20), 1, 1, 1, style]);
    layoutWall(r, 0);
    shopBays(r, 0, () => assert.fail("a shop without a place"));
    assert.equal(r[11], r[11] & 15);
  }
});

test("every plan fits its wall", () => {
  const r = new Float32Array(recordFloats);
  for (const style of Object.values(styles)) for (let i = 0; i < 400; i++) {
    const width = 1 + (i % 47), height = 2 + (i * 7) % 41;
    r.set([0, 0, 0, (i * 0.61803) % 1, 1, 0, width, height, 1, 1, 1, style]);
    layoutWall(r, 0, i % 5 ? 0 : 9);
    if (r[11] === styles.blank) {
      // Closed: no openings. Timber keeps its boards, the rest is a bare wall.
      assert.equal(unpack(r[22], "material"), style === styles.timber ? material.boards : material.blank);
      assert(r[18] === 0 && r[19] === 0);
      continue;
    }
    const [street, floors, floorH, crown, bays, bay, half, tall] = r.subarray(12, 20);
    assert(Math.abs(street + floors * floorH + crown - height) < 1e-3);
    // Only a facet too slender for a window goes without one.
    assert(bays * bay <= width + 1e-4 && (half > 0 || width < 1.25) && half <= bay / 2, [style, width, height].join());
    assert(tall > 0 && 2 * tall <= floorH);
    assert(Number.isInteger(r[22]) && r[22] < 2 ** 24 && Number.isInteger(r[23]));
  }
});

test("no balcony grows through the glass of the Palace", () => {
  for (const [x, rails] of [[743.07, 0], [763, 1]]) {
    let seen = 0;
    for (let i = 0; i < 40; i++) {
      const r = new Float32Array(recordFloats);
      r.set([x, 1044, 0, i / 40, 0, -1, 80, 24, 1, 1, 1, styles.stucco]);
      groundWalls({ records: r, whole: [1] }, () => 0);
      seen += r[23] % 2048 >= 512;
    }
    assert.equal(seen > 0, Boolean(rails));
  }
});

test("a front cut in the middle of an edge stays one wall, neighbours stay two", () => {
  // Below a slanted cut the front is one triangle, above it two that meet
  // halfway along the cut.
  const at = [[0, 0], [20, 0], [0, 16], [20, 6], [20, 16], [10, 11]];
  const vertices = new Float32Array(at.flatMap(([x, y]) => [x, y, 0, 0, 0]));
  const cut = { vertices, indices: Uint16Array.from([0, 1, 3, 0, 3, 2, 2, 5, 4, 5, 3, 4]) };
  assert.equal(segmentWalls(cut).walls.length, 1);
  assert.deepEqual([...new Set(segmentWalls(cut).owner)], [0]);
  const beside = new Float32Array([0, 20].flatMap((x) => [[x, 0], [x + 20, 0], [x + 20, 15], [x, 15]].flatMap(([u, y]) => [u, y, 0, 0, 0])));
  for (let i = 4; i < 8; i++) beside[i * 5 + 1] += 0.5;
  assert.equal(segmentWalls({ vertices: beside, indices: Uint16Array.from([0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7]) }).walls.length, 2);
});

test("a steep face that reaches the pavement is wall, not roof", () => {
  const box = house(20, 15, 12), n = box.vertices.length / 5;
  // It leans from one corner at the street to the eaves, five metres out.
  const with_ = (points) => ({ ...box, vertices: new Float32Array([...box.vertices, ...points.flatMap((p) => [...p, -1, 0])]),
    indices: Uint16Array.from([...box.indices, n, n + 1, n + 2]), normals: new Int8Array((n + 3) * 4) });
  const steep = segmentWalls(with_([[4, 0, -4], [14, 0, -4], [9, 14, 0]])), last = steep.owner.at(-1);
  assert(last >= 0 && steep.walls[last].lean);
  assert.equal(segmentWalls(with_([[4, 15, -4], [14, 15, -4], [9, 29, 0]])).owner.at(-1), -1, "a steep roof stays a roof");
});

test("the foot of a cut corner moves under its eaves", () => {
  // As on Tehtaankatu: one foot stands 1.7 m out from its eaves, so that two
  // tall triangles lean between fronts that are upright.
  const mesh = house(20, 15, 12), out = Float32Array.from(mesh.vertices), foot = [0, 1, 2, 3, 4, 5, 6, 7].find((i) => out[i * 5] === 20 && out[i * 5 + 1] === 0 && out[i * 5 + 2] === 0);
  out[foot * 5 + 2] = -1.7;
  const leaning = { ...mesh, vertices: out }, plumb = plumbCorners(leaning);
  assert.deepEqual(plumb.vertices, mesh.vertices);
  assert.equal(out[foot * 5 + 2], Math.fround(-1.7), "the sheet itself stays as it was");
  assert.equal(segmentWalls(plumb).walls.length, 4);
  // Each vertex of a wall faces along the plane of that wall.
  const { normals, wall, records } = wallFrames(leaning), stride = normals.length / wall.length;
  for (const [i, id] of wall.entries()) if (id >= 0)
    assert(Math.abs(normals[i * stride] * records[id * recordTexels * 4 + 4] + normals[i * stride + 2] * records[id * recordTexels * 4 + 5]) < 2 && normals[i * stride + 1] === 0);
  // A house without a cut corner keeps its very mesh.
  assert.equal(plumbCorners(mesh), mesh);
});
