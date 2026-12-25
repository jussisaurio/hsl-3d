import assert from "node:assert/strict";
import test from "node:test";
import { BufferAttribute, BufferGeometry, Mesh } from "three";
import { bankHeight, kerbRows, packKerbs, unpackKerb } from "../domain/snow-kerbs.js";
import { isStreet, section } from "../snow-banks.js";
import { streetName, strip, stripCode } from "../domain/street-strips.js";
import { precipitation } from "../precipitation.mjs";
import { sample } from "../weather-state.mjs";

// Streets along x: quads from x0 to x1, z0 to z1 around an axis.
function banks(...quads) {
  const road = [], index = [];
  for (const [kind, half, x0, x1, axis = 0, low = -half, high = half] of quads) {
    const n = road.length / 6, code = stripCode(kind, half);
    for (const [x, u] of [[x0, low], [x0, high], [x1, high], [x1, low]]) {
      road.push(x, 0, axis + u, u, x, code);
    }
    index.push(n, n + 1, n + 2, n + 2, n + 3, n);
  }
  return kerbRows(new Float32Array(road), new Uint16Array(index)).map((run) => Array.from({ length: run.length / 6 }, (_, i) => run.slice(6 * i, 6 * i + 6)));
}
const snow = (runs) => runs.flat().filter((row) => row[5]);

test("ploughed banks follow both kerbs and leave crossings open", () => {
  const rows = snow(banks([strip.road, 5, 0, 300], [strip.zebra, 5, 128, 132]));
  for (const side of [-5, 5]) assert(rows.filter(([, z]) => Math.abs(z - side) < 1e-4).length > 100, String(side));
  for (const [x, z, , nx, nz] of rows) {
    assert(z * nz > 0.99 && Math.abs(nx) < 1e-6, "banks lean away from the road");
    assert(x < 128 || x > 132, "a crossing stays walkable");
  }
  assert.equal(banks([strip.road, 2, 0, 300]).length, 0, "yards have no banks");
});

test("no bank on a painted sign, and none from the lines for views from the air", () => {
  // A roundel that ends 30 cm before the kerb.
  const rows = snow(banks([strip.road, 5, 0, 300], [strip.speed30, 1.9, 150, 153, 2.8]));
  assert(rows.some(([, z]) => z > 0));
  for (const [x, z] of rows) assert(z < 0 || x < 150 || x > 153, `${x} ${z}`);
  // Both meshes hold the strips. The second has only some of their triangles.
  const geometry = new BufferGeometry().setAttribute("lane", new BufferAttribute(new Float32Array(9), 3));
  const mesh = (name) => Object.assign(new Mesh(geometry), { name });
  assert.equal(isStreet(mesh(streetName)), true);
  assert.equal(isStreet(mesh("City lines")), false);
});

test("asphalt that widens a road moves its bank to the new edge", () => {
  // Kaivokatu: a traced carriageway with three lanes lies over the mapped road.
  const traced = snow(banks([strip.road, 5, 0, 300], [strip.junction, 8, 0, 300], [strip.speed30, 1, 100, 103, 6.4]));
  assert(traced.length > 200);
  for (const [, z] of traced) assert(Math.abs(Math.abs(z) - 8) < 1e-4, "the bank lies at the edge of the widest asphalt");
});

test("a mapped kerb behind open asphalt carries the bank", () => {
  // The kerb strip runs from 0.66 m of asphalt to 0.95 m of paving.
  const kerb = [strip.kerb, 4, 0, 300, 5, 3.34, 4.95];
  const rows = snow(banks([strip.road, 5, 0, 300], [strip.junction, 5, 0, 300, 0, 4.3, 5.8], kerb));
  const far = rows.filter(([, z]) => z > 0);
  assert(far.length > 100);
  for (const [, z, , , nz] of far) assert(Math.abs(z - 9) < 1e-4 && nz > 0.99);
  // Beside the kerb of a road it would be a second bank.
  const single = snow(banks([strip.road, 5, 0, 300], [strip.kerb, 4, 0, 300, 1.6, 3.34, 4.95]));
  assert(single.every(([, z]) => Math.abs(Math.abs(z) - 5) < 1e-4));
});

test("a bank runs out at both ends and has no smooth back", () => {
  const runs = banks([strip.road, 5, 0, 400], [strip.zebra, 5, 200, 204]);
  assert(runs.length >= 4);
  for (const run of runs) {
    assert(run[0][5] < 0.05 && run.at(-1)[5] < 0.05, `${run[0][5]} ${run.at(-1)[5]}`);
    for (let i = 1; i < run.length; i++) assert(Math.abs(run[i][5] - run[i - 1][5]) < 0.2, `no cut ends ${run[i - 1][5]} ${run[i][5]}`);
  }
  const run = runs.reduce((a, b) => a.length > b.length ? a : b), flat = Float32Array.from(run.flatMap((row) => [...row]));
  const out = new Float32Array(27), crest = [];
  for (let i = 4; i < run.length - 4; i++) {
    section(flat, i, out, 0);
    crest.push(out[10] / run[i][5]);
    const side = Math.sign(run[i][1]);
    // The foot stays in the gutter: no closer than 0.7 m to the lane.
    for (let k = 0; k < 9; k++) assert((out[3 * k + 2] - run[i][1]) * side > -0.7);
  }
  assert(Math.max(...crest) - Math.min(...crest) > 0.15, "lumps");
});

test("the page gets the rows of a kerb as the worker found them", () => {
  const run = Float32Array.from([[-30, 1230, 12.34, 0.6, -0.8, 0.312], [600.5, 0, -1.5, -1, 0, 0]].flat());
  const kerbs = packKerbs([new Float32Array(6), run], 24320, -1216);
  assert.deepEqual([...kerbs.starts], [0, 1, 3]);
  const back = unpackKerb(kerbs, 1, 3);
  run.forEach((v, i) => assert(Math.abs(back[i] - v - [24320, -1216, 0, 0, 0, 0][i % 6]) < 0.011, `${i}: ${back[i]} ${v}`));
});

test("banks stay below a car bonnet and have gaps", () => {
  let gaps = 0, highest = 0;
  for (let i = 0; i < 4000; i++) {
    const h = bankHeight(i * 1.7, i * 0.9);
    assert(h >= 0);
    if (!h) gaps++;
    highest = Math.max(highest, h);
  }
  assert(gaps > 100 && gaps < 2000);
  assert(highest > 0.3 && highest < 0.65);
});

test("rain hits the ground only while it rains near the street", () => {
  const layer = precipitation({ compact: true });
  const wet = { rate: 4, snow: 0, windX: 1, windZ: 0, source: "a" };
  const splash = layer.mesh.children[0];
  layer.update(0, wet, 800, 600, 1.7);
  assert(splash.visible);
  assert(splash.geometry.instanceCount <= 420);
  layer.update(100, wet, 800, 600, 60);
  assert(!splash.visible);
  layer.dispose();
  const flakes = precipitation({ compact: true });
  flakes.update(0, { ...wet, snow: 1 }, 800, 600, 1.7);
  assert(!flakes.mesh.children[0].visible);
  flakes.dispose();
});

test("northern lights need a clear sky and no snowfall", () => {
  const cache = { station: null, grid: null }, eye = { x: 0, y: 2, z: 0 };
  const frost = sample("frost", cache, eye, 0, false);
  assert.equal(frost.cover + frost.mist + frost.rate, 0);
  assert(sample("snow", cache, eye, 0, false).rate > 0);
});
