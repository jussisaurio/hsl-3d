import test from "node:test";
import assert from "node:assert/strict";
import { levelsOf, stepsOf } from "../gpu/blocks.js";
import { letPictureGo } from "../presentation/card-only.js";
import { streetPhoto } from "../street-photo.js";
import { createSmallerPictures } from "../presentation/smaller-pictures.js";

test("every level has its own place in the buffer, in rows the card can copy", () => {
  const { list, bytes } = levelsOf(768, 768, 10, 8);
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
  const cards = new Map(), frames = [], log = [], context = {};
  const [a, b, c] = ["a", "b", "c"].map((name) => ({ name }));
  const card = (one, format = "rgba8unorm", w = 512) => cards.set(one, { name: one.name, gpu: {}, levels: 10, format, w, h: 512 });
  const renderer = { getContext: () => context, properties: { get: (texture) => ({ __webglTexture: cards.get(texture) }) } };
  const blocks = { ready: false, *shrink(t) { log.push("begin " + t.name); yield; log.push("end " + t.name); t.format = "small"; } };
  let hand = false;
  const work = createSmallerPictures(renderer, { blocks, busy: () => hand, next: (step) => frames.push(step) }), frame = () => { assert(frames.length < 2); frames.shift()?.(); };
  work.add(b);
  assert.equal(frames.length, 0, "one that is not on the card keeps nobody awake");
  card(a); card(c); work.add(a); work.add(c);
  assert.equal(context.large, 2);
  frame();
  assert.deepEqual(log, [], "the shader is not built yet");
  blocks.ready = true;
  work.leave(c);
  for (let i = 0; i < 4; i++) frame();
  assert.deepEqual(log, ["begin a", "end a"]);
  assert.equal(context.large, 0);
  work.add(a);
  assert.equal(frames.length, 0, "it is small already");
  const odd = { name: "odd" };
  card(odd, "rgba8unorm", 510); work.add(odd);
  assert.equal(frames.length, 0, "blocks do not fill its sides");
  card(b); work.add(b);
  frame();
  hand = true;
  for (let i = 0; i < 3; i++) frame();
  assert.deepEqual(log.slice(2), ["begin b"], "a hand in the middle of one");
  hand = false;
  frame();
  assert.deepEqual(log.slice(2), ["begin b", "end b"]);
});

test("a photograph from a file is packed", () => {
  const photo = streetPhoto("/none.jpg", true), { onUpdate } = photo;
  photo.dispose();
  assert.notEqual(onUpdate, letPictureGo, "its upload is heard");
  assert.match(String(onUpdate), /add\(texture\)/);
});
