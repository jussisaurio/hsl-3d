import test from "node:test";
import assert from "node:assert/strict";
import { levelsOf, stepsOf } from "../gpu/etc2.js";
import { createSmallerPictures } from "../presentation/smaller-pictures.js";

test("every level has its own place in the buffer, in rows the card can copy", () => {
  const { list, bytes } = levelsOf(768, 768, 10);
  assert.deepEqual(list[0], { level: 0, across: 192, down: 192, row: 1536, at: 0 });
  assert.equal(list[9].across, 1);
  for (const [i, one] of list.entries()) {
    assert.equal(one.row % 256, 0);
    assert.equal(one.at + one.row * one.down, list[i + 1]?.at ?? bytes);
  }
  const steps = stepsOf(list, 48);
  assert.equal(steps.length, 5);
  assert.deepEqual(steps.slice(0, 4).map(([{ from, to }]) => [from, to]), [[0, 48], [48, 96], [96, 144], [144, 192]]);
  assert.equal(steps[4].length, 9);
});

test("one picture at a time, once it is on the card, and none that has gone", () => {
  const cards = new Map(), frames = [], log = [];
  const picture = (name) => {
    const texture = { name, addEventListener: (_, gone) => { texture.dispose = gone; } };
    return texture;
  };
  const renderer = { properties: { get: (texture) => ({ __webglTexture: cards.get(texture) }) } };
  const etc2 = { ready: false, *shrink(t) { log.push("begin " + t.name); yield; log.push("end " + t.name); } };
  const smaller = createSmallerPictures(renderer, { etc2, next: (step) => frames.push(step) });
  const [a, b, c] = ["a", "b", "c"].map(picture), frame = () => { assert(frames.length < 2); frames.shift()?.(); };
  let letGo = 0;
  b.onUpdate = () => { letGo++; };
  cards.set(a, { name: "a", gpu: {}, levels: 10, format: "rgba8unorm" });
  cards.set(c, { name: "c", gpu: {}, levels: 10, format: "rgba8unorm" });
  for (const one of [a, b, c]) smaller(one);
  frame();
  assert.deepEqual(log, [], "the kernel is not built yet");
  etc2.ready = true;
  c.dispose();
  for (let i = 0; i < 4; i++) frame();
  assert.deepEqual(log, ["begin a", "end a"]);
  frame();
  assert.equal(frames.length, 0, "one that is not on the card keeps nobody awake");
  cards.set(b, { name: "b", gpu: {}, levels: 10, format: "rgba8unorm" });
  b.onUpdate(b);
  assert.equal(letGo, 1);
  for (let i = 0; i < 4; i++) frame();
  assert.deepEqual(log.slice(2), ["begin b", "end b"]);
  assert.equal(frames.length, 0);
});

test("a card that cannot read it keeps its pictures", () => {
  createSmallerPictures({}, { etc2: null, next: () => assert.fail() })({ addEventListener: () => assert.fail() });
});
