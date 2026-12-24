import assert from "node:assert/strict";
import { test } from "node:test";
import { readFile } from "node:fs/promises";
import { readSheet } from "../survey-sheet.js";
import { wallFrames } from "../wall-frames.js";
import { dressRoofs, nearEdges, segmentRoofs, roofFrames } from "../roof-frames.js";
import { edges, kinds, kitTexels, parts, roofCells, roofNear, roofTexels } from "../roof-kinds.js";

// A 20 by 10 m house, 6 m to the eaves and 9 m to the ridge, with a flat
// roofed annexe against one gable.
const corners = {
  a: [100, 6, 100], b: [120, 6, 100], c: [120, 6, 110], d: [100, 6, 110], r: [100, 9, 105], s: [120, 9, 105],
  e: [120, 4, 100], f: [132, 4, 100], g: [132, 4, 110], h: [120, 4, 110],
};
function house() {
  const faces = ["ars", "asb", "dcs", "dsr", "ehg", "egf"];
  const vertices = [], normals = [], indices = [];
  for (const face of faces) {
    let [p, q, r] = [...face].map((k) => corners[k]);
    const u = q.map((v, i) => v - p[i]), w = r.map((v, i) => v - p[i]);
    let n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]];
    if (n[1] < 0) { [q, r] = [r, q]; n = n.map((v) => -v); }
    const l = Math.hypot(...n);
    for (const v of [p, q, r]) {
      indices.push(indices.length);
      vertices.push(...v, 0.5, 0.5);
      normals.push(...n.map((c) => Math.round((c / l) * 127)), 0);
    }
  }
  return {
    vertices: new Float32Array(vertices), normals: new Int8Array(normals), indices: new Uint16Array(indices),
    wall: new Float32Array(indices.length).fill(-1),
  };
}
const image = (r, g, b) => {
  const data = new Uint8ClampedArray(512 * 512 * 4);
  for (let i = 0; i < data.length; i += 4) data.set([r, g, b, 255], i);
  return { data, width: 512, height: 512 };
};

test("a gabled house becomes two slopes and a flat roof, measured in metres", () => {
  const { planes } = segmentRoofs(house());
  assert.equal(planes.length, 3);
  const slopes = planes.filter((plane) => !plane.flat);
  assert.equal(slopes.length, 2);
  for (const plane of slopes) {
    const types = plane.edges.map((edge) => edge.type);
    assert(types.includes(edges.eave) && types.includes(edges.ridge) && types.includes(edges.verge));
    assert(Math.abs(plane.width - 20) < 0.05, "eaves run the length of the house");
    assert(Math.abs(plane.length - Math.hypot(5, 3)) < 0.05, "measured up the slope");
  }
});

test("records name every roof vertex and keep their edges inside the table", () => {
  const { roofs, wall, planes } = roofFrames(house(), image(120, 45, 38));
  assert.equal(planes, 3);
  const used = new Set();
  for (const id of wall) {
    assert(id <= -2);
    used.add(-2 - id);
  }
  assert.deepEqual([...used].sort(), [0, 1, 2]);
  for (let i = 0; i < planes; i++) {
    const at = i * roofTexels * 4, link = roofs[at + 11], count = link % 32, first = (link - count) / 32;
    assert(count >= 3 && first >= planes * roofTexels);
    assert((first + count) * 4 <= roofs.length);
    const kind = Math.floor(roofs[at + 7]);
    assert(Object.values(kinds).includes(kind));
  }
});

test("every cell of a roof knows the edges beside it, and no more than the shader can take", async () => {
  const sheet = readSheet(Uint8Array.from(await readFile("public/city/9327-4742-0.bin")).buffer, "9327-4742", "9327-4742-0");
  const { planes } = segmentRoofs({ ...sheet, ...wallFrames(sheet, image(120, 118, 112)) });
  let looked = 0;
  for (const plane of planes) {
    const across = roofCells(plane.width), down = roofCells(plane.length), cells = nearEdges(plane);
    assert.equal(cells.length, across * down > 1 || plane.edges.length > roofNear ? across * down : 0);
    for (const [k, bits] of cells.entries()) {
      const known = plane.edges.filter((_, i) => Math.floor(bits / 2 ** i) % 2);
      assert(bits < 2 ** 24 && known.length <= roofNear);
      if (known.length === roofNear) continue;
      // An edge that ends or passes inside the cell is always among them.
      for (const edge of plane.edges) for (const share of [0, 0.25, 0.5, 0.75, 1]) {
        const x = edge.p[0] + (edge.q[0] - edge.p[0]) * share, y = edge.p[1] + (edge.q[1] - edge.p[1]) * share;
        if (Math.floor(x / plane.width * across) !== k % across || Math.floor(y / plane.length * down) !== Math.floor(k / across)) continue;
        looked++;
        assert(known.includes(edge));
      }
    }
  }
  assert(looked > 1000);
});

test("survey sheets keep roofs, equipment and record numbers consistent", async () => {
  for (const name of ["9327-4742-0", "9326-4741-0", "9329-4744-0"]) {
    const bytes = await readFile("public/city/" + name + ".bin");
    const key = name.slice(0, 9);
    const sheet = readSheet(Uint8Array.from(bytes).buffer, key, name), photo = image(120, 118, 112);
    const framed = { ...sheet, ...wallFrames(sheet, photo) };
    const { wall, planes, roofs, kit, vertices = framed.vertices } = roofFrames(framed, photo);
    assert(planes > 100, name);
    assert.equal(wall.length, vertices.length / 5);
    assert(roofs.every(Number.isFinite));
    for (const id of wall) assert(id >= -1 || -2 - id < planes);
    assert.equal(kit.length % (kitTexels * 4), 0);
    assert(kit.every(Number.isFinite));
    const known = new Set(Object.values(parts));
    for (let i = 15; i < kit.length; i += kitTexels * 4) assert(known.has(kit[i]));
  }
});

test("the long roof across Kaivokatu is copper in any photograph", async () => {
  const found = [];
  for (const name of ["9327-4742-0", "9327-4742-2"]) {
    const bytes = await readFile("public/city/" + name + ".bin");
    const sheet = readSheet(Uint8Array.from(bytes).buffer, "9327-4742", name), photo = image(90, 90, 90);
    const framed = { ...sheet, ...wallFrames(sheet, photo) }, { planes } = segmentRoofs(framed);
    dressRoofs(planes, framed, photo);
    found.push(...planes.filter((p) => p.area > 100 && p.y0 > 33 && Math.abs(p.x + p.tx * p.width / 2 - 152) < 42 &&
      Math.abs(p.z + p.tz * p.width / 2 - 463) < 5));
  }
  assert(found.length >= 3);
  for (const plane of found) assert.equal(plane.kind, kinds.copper);
});

test("a photograph decides the colour of a roof, and nothing is made up without one", () => {
  const dress = (photo) => {
    const mesh = house(), { vertices: v } = mesh;
    // The house as it lies in the photograph.
    for (let o = 0; o < v.length; o += 5) { v[o + 3] = (v[o] - 90) / 50; v[o + 4] = (v[o + 2] - 90) / 50; }
    const { planes } = segmentRoofs(mesh);
    dressRoofs(planes, mesh, photo);
    return planes;
  };
  const slope = (photo) => dress(photo).find((plane) => !plane.flat);
  const dark = slope(image(60, 62, 66)), light = slope(image(190, 191, 193));
  assert(light.color[1] > dark.color[1] + 0.15);
  for (const { color, kind } of [dark, light]) {
    assert.equal(kind, kinds.steel);
    assert(Math.max(...color) - Math.min(...color) < 0.08, "grey stays grey");
  }
  const green = slope(image(120, 145, 128)), red = slope(image(150, 75, 60));
  assert.equal(green.kind, kinds.copper);
  assert(green.color[1] > green.color[0] && red.color[0] > 1.5 * red.color[2]);
  for (const { kind, color } of dress()) {
    assert([kinds.steel, kinds.felt, kinds.gravel].includes(kind));
    assert(Math.max(...color) < 0.36 && Math.max(...color) - Math.min(...color) < 0.04);
  }
});
