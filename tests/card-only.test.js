// One of the quick checks: npm run test:contracts
import test from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import { cardOnly } from "../presentation/card-only.js";
import { clearings, stationWalls } from "../domain/monuments.js";
import { site } from "../domain/great-hall.js";
import { stations } from "../domain/surface-stations.js";

// What Three.js does with an attribute in WebGLAttributes.
const upload = (a) => a.onUploadCallback();
const grid = () => new T.PlaneGeometry(10, 10, 20, 20);

test("A shape leaves the page once the card has it, but for what describes it", () => {
  const g = grid(), { position } = g.attributes, { count } = position, bytes = position.array.byteLength;
  cardOnly(g);
  assert.equal(position.array.byteLength, bytes, "nothing goes before the card has it");
  const { radius } = g.boundingSphere;
  for (const a of [g.index, ...Object.values(g.attributes)]) upload(a);
  assert(position.array.byteLength < bytes / 10);
  assert(position.array instanceof Float32Array && g.index.array instanceof Uint16Array);
  assert.equal(position.count, count);
  assert.equal(g.boundingSphere.radius, radius);
  // A disposed shape may be drawn once more to link a program: one triangle.
  assert(g.index.array.length >= 3 && g.index.array.every((i) => i === 0));
});

test("Two attributes in one buffer go together", () => {
  const g = new T.BufferGeometry(), both = new T.InterleavedBuffer(new Float32Array(6 * 300), 6);
  g.setAttribute("position", new T.InterleavedBufferAttribute(both, 3, 0));
  g.setAttribute("lane", new T.InterleavedBufferAttribute(both, 3, 3));
  cardOnly(g);
  upload(both);
  assert(both.array.length < 100);
  assert.equal(g.attributes.lane.count, 300);
});

test("What somebody still reads stays until he is done, and a late change is sent first", () => {
  const g = grid(), { position } = g.attributes, size = position.array.length;
  const release = cardOnly(g, true);
  upload(position);
  assert.equal(position.array.length, size);
  g.index.needsUpdate = position.needsUpdate = true;
  release();
  release();
  assert.equal(position.array.length, size, "the card has not seen the change yet");
  upload(position);
  assert(position.array.length < size);
  const still = grid(), done = cardOnly(still, true);
  upload(still.attributes.position);
  done();
  assert(still.attributes.position.array.length < size, "nothing changed, so it goes at once");
});

test("Every place where a survey gives way is known beforehand", () => {
  assert.deepEqual(stationWalls.survey, site);
  for (const { origin: [x, z], clearing } of stations) if (clearing)
    assert(clearings.some((c) => c.survey.x === x && c.survey.z === z && JSON.stringify(c.clearing) === JSON.stringify(clearing)));
  const places = clearings.map(({ survey }) => survey.x + "," + survey.z);
  assert.equal(new Set(places).size, places.length);
});
