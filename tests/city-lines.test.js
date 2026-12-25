import test from "node:test";
import assert from "node:assert/strict";
import { roadWidths, strip, stripCode, stripType, stripWidth, tracks, vertexStride } from "../domain/street-strips.js";
import { ownCorners, roadMesh } from "../tile-bounds.js";
import { sampleTile } from "../surface.js";

const band = (kind, half, z) => {
  const code = stripCode(kind, half);
  return [[100, -1], [340, -1], [340, 1], [340, 1], [100, 1], [100, -1]]
    .flatMap(([x, s]) => [x, 0.012, z + s * half, s * half, x - 100, code]);
};
const grid = sampleTile(0, 0, (x) => 4 + x / 200);
const flat = (x, z) => 4 + x / 200;
const kinds = (road, index) => new Set(Array.from(index, (i) => road[i * vertexStride + 5]));

test("views from the air keep tracks and the marks of large roads, and nothing else", () => {
  const strips = new Float32Array([
    ...band(strip.railway, tracks.railway.halfWidth, 200), ...band(strip.terminal, tracks.railway.halfWidth, 210),
    ...band(strip.road, roadWidths.primary / 2, 300), ...band(strip.road, roadWidths.minor / 2, 400),
    ...band(strip.road, roadWidths.service / 2, 500), ...band(strip.pavement, 6, 300), ...band(strip.tram, 1.62, 600),
    ...band(strip.junction, 6, 300), ...band(strip.zebra, 2, 300),
  ]);
  const { road, index, lines } = roadMesh(strips, grid, flat);
  const kept = [...kinds(road, lines)].map((code) => [stripType(code), stripWidth(code)]);
  assert.deepEqual(kept.sort((a, b) => a[0] - b[0] || a[1] - b[1]),
    [[strip.road, 6], [strip.railway, 1.55], [strip.terminal, 1.55]]);
  // Whole triangles of the strips, in their order.
  assert.equal(lines.length % 3, 0);
  const whole = new Set();
  for (let i = 0; i < index.length; i += 3) whole.add(index.slice(i, i + 3).join());
  for (let i = 0; i < lines.length; i += 3) assert(whole.has(lines.slice(i, i + 3).join()));
  assert.equal(lines.constructor, index.constructor);
});

test("a tile without tracks or large roads sends an empty list", () => {
  const { lines } = roadMesh(new Float32Array(band(strip.road, 3.5, 300)), grid, flat);
  assert.equal(lines.length, 0);
});

test("two tracks on one line before a turnout are drawn once", () => {
  const code = stripCode(strip.railway, tracks.railway.halfWidth), half = tracks.railway.halfWidth;
  // From (100, 200), 200 m long, ending `apart` metres beside the straight one.
  const track = (apart, start = 0) => {
    const d = Math.hypot(200, apart), nx = -apart / d, nz = 200 / d;
    return [[0, -1], [1, -1], [1, 1], [1, 1], [0, 1], [0, -1]]
      .flatMap(([t, s]) => [100 + 200 * t + nx * s * half, 0.012, 200 + apart * t + nz * s * half, s * half, start + d * t, code]);
  };
  const lines = (...all) => roadMesh(new Float32Array(all.flat()), grid, flat);
  const one = lines(track(0)).lines.length, two = lines(track(0), track(0, 40)).lines.length;
  assert(one > 0);
  assert.equal(two, one);
  // They part by 8 m: the last three quarters and more have both.
  const { road, lines: fork } = lines(track(0), track(8, 40));
  assert(fork.length > 1.8 * one * 0.8);
  let first = Infinity;
  for (const i of fork) if (road[i * vertexStride + 4] >= 40 && Math.abs(road[i * vertexStride + 2] - 200) > 1.8)
    first = Math.min(first, road[i * vertexStride]);
  assert(first < 160, `the second track begins at ${first}`);
});

test("tracks come first, and only they are drawn at night and on a phone", async () => {
  const { BufferAttribute, BufferGeometry, Group } = await import("three"), { mountCityLines, showCityLines } = await import("../presentation/city-lines.js");
  const { sky } = await import("../lighting.js");
  const strips = new Float32Array([...band(strip.road, roadWidths.primary / 2, 300), ...band(strip.railway, tracks.railway.halfWidth, 200)]);
  const { road, lines } = roadMesh(strips, grid, flat), kindOf = (i) => stripType(road[lines[i] * vertexStride + 5]);
  const street = new BufferGeometry(), n = road.length / vertexStride, pick = (from) => new BufferAttribute(Float32Array.from({ length: 3 * n }, (_, i) => road[Math.floor(i / 3) * vertexStride + from + i % 3]), 3);
  street.setAttribute("position", pick(0));
  street.setAttribute("lane", pick(3));
  const entry = { ground: new Group(), group: new Group() };
  mountCityLines(entry, street, lines);
  const { tracks: count } = entry.lines.userData, was = sky.dayMix.value;
  assert(count > 0 && count < lines.length);
  for (let i = 0; i < lines.length; i++) assert.equal(kindOf(i) === strip.road, i >= count);
  const drawn = (day, touch) => { sky.dayMix.value = day; showCityLines(entry.lines, 700, touch); return entry.lines.geometry.drawRange.count; };
  assert.deepEqual([drawn(1, false), drawn(1, true), drawn(0, false)], [Infinity, count, count]);
  sky.dayMix.value = was;
});

test("the lines have their own few corners, and draw the same", () => {
  const strips = new Float32Array([...band(strip.road, roadWidths.primary / 2, 300), ...band(strip.pavement, 6, 300), ...band(strip.railway, tracks.railway.halfWidth, 200)]);
  const { road, lines } = roadMesh(strips, grid, flat), own = ownCorners(road, lines, vertexStride);
  assert.equal(own.index.length, lines.length);
  assert(own.corners.length < road.length);
  lines.forEach((from, i) => assert.deepEqual(own.corners.slice(own.index[i] * vertexStride, (own.index[i] + 1) * vertexStride), road.slice(from * vertexStride, (from + 1) * vertexStride)));
  assert.equal(ownCorners(road, new Uint16Array(), vertexStride).corners.length, 0);
});
