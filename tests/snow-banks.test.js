import assert from "node:assert/strict";
import test from "node:test";
import { BufferAttribute } from "three";
import { bankHeight, kerbs } from "../snow-banks.js";
import { strip, stripCode } from "../domain/street-strips.js";
import { precipitation } from "../precipitation.mjs";
import { auroraNight } from "../aurora.js";

// A straight road along x with a zebra on part of it.
function street(half) {
  const position = [], lane = [], index = [];
  const quad = (x0, x1, kind) => {
    const n = position.length / 3, code = stripCode(kind, half);
    for (const [x, z] of [[x0, -half], [x0, half], [x1, half], [x1, -half]]) {
      position.push(x, 0, z);
      lane.push(z, x, code);
    }
    index.push(n, n + 1, n + 2, n + 2, n + 3, n);
  };
  quad(0, 60, strip.road);
  quad(28, 32, strip.zebra);
  return kerbs(new BufferAttribute(new Float32Array(position), 3),
    new BufferAttribute(new Uint16Array(index), 1),
    new BufferAttribute(new Float32Array(lane), 3), { x: 0, y: 0, z: 0 });
}

test("ploughed banks follow both kerbs and leave crossings open", () => {
  const { lines, clear } = street(5);
  assert.equal(lines.length, 2);
  for (const { az, nz } of lines) assert(az * nz > 0, "banks lean away from the road");
  assert(clear(10, 5, 0, 1));
  assert(!clear(30, 5, 0, 1), "a crossing stays walkable");
  assert(!clear(10, 0, 0, 1), "nothing stands in the carriageway");
  assert.equal(street(2).lines.length, 0, "yards have no banks");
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

test("northern lights are rare and last one whole night", () => {
  const evening = Date.UTC(2026, 11, 24, 19);
  assert.equal(auroraNight(evening), auroraNight(evening + 8 * 3600e3));
  let nights = 0;
  for (let i = 0; i < 365; i++) nights += auroraNight(evening + i * 86400e3);
  assert(nights > 60 && nights < 150);
});
