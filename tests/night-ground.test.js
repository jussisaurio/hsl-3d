// One of the quick checks: npm run test:contracts
import test from "node:test";
import assert from "node:assert/strict";
import { Texture } from "three";
import { createNightGround, groundPixels, sideFor, uploadStrips } from "../presentation/night-ground.js";

function fixture() {
  const base = { value: {} };
  const tile = {
    key: "block",
    sun: {},
    tex: base.value,
    ground: { material: { uniforms: { base } } },
  };
  const renderer = { properties: { has: () => true }, initTexture() {}, copyTextureToTexture() {} };
  const images = [];
  let time = 0;
  const ground = createNightGround({
    now: () => time,
    decode: async (_, signal, side) => {
      const image = {
        signal,
        side,
        width: side ?? groundPixels,
        height: 600,
        closed: 0,
        close() {
          this.closed++;
        },
      };
      images.push(image);
      return image;
    },
    uploadSlot: async () => {},
  });
  const update = (range = 0) => ground.update(tile, range, 1, false, renderer);
  return {
    ground,
    tile,
    base,
    renderer,
    images,
    update,
    advance() {
      time += 30000;
    },
  };
}

test("eviction during upload cannot replace a new tile at the same address", async () => {
  const { ground, tile, base, images, update } = fixture();
  const first = update();
  await Promise.resolve();
  ground.release(tile);
  const replacement = { ...tile };
  await Promise.all([
    first,
    ground.update(replacement, 0, 1, false, {
      properties: { has: () => false },
    }),
  ]);
  assert.equal(images[0].closed, 1);
  assert.equal(base.value.image, images[1]);
  ground.release(replacement);
  assert.equal(images[1].closed, 1);
});

test("day cancels work, preserves cached detail and stays selected through eviction", async () => {
  const { ground, tile, base, images, update } = fixture();
  const first = update();
  ground.lighting(tile, true);
  await first;
  assert.equal(images[0].signal.aborted, true);
  assert.equal(images[0].closed, 1);
  assert.equal(base.value, tile.sun);
  ground.lighting(tile, false);
  await update();
  ground.lighting(tile, true);
  ground.lighting(tile, false);
  // The card has it, the page keeps only the size.
  assert.equal(base.value.image.width, 1536);
  assert.equal(images[1].closed, 1);
  ground.lighting(tile, true);
  update(2000);
  ground.release(tile);
  assert.equal(base.value, tile.sun);
  assert.equal(images[1].closed, 1);
});

test("failed GL upload releases both resources and retries after backoff", async (t) => {
  const { tile, base, images, renderer, update, advance } = fixture();
  const warn = t.mock.method(console, "warn", () => {});
  let disposed = 0;
  renderer.initTexture = (texture) => {
    texture.addEventListener("dispose", () => disposed++);
    throw Error("upload failed");
  };
  await update();
  assert.equal(warn.mock.callCount(), 1);
  assert.equal(disposed, 1);
  assert.equal(images[0].closed, 1);
  assert.equal(base.value, tile.tex);
  await update();
  assert.equal(images.length, 1);
  advance();
  renderer.initTexture = () => {};
  await update();
  // The card has it, the page keeps only the size.
  assert.equal(base.value.image.width, 1536);
  assert.equal(images[1].closed, 1);
  update(2000);
  assert.equal(base.value, tile.tex);
});

test("a picture goes up in rows, one per turn, and stays whole for a lost context", async () => {
  const texture = new Texture({ width: 1536, height: 600 }), rows = [];
  let turns = 0, reserved;
  await uploadStrips({
    initTexture() { reserved = !texture.source.dataReady; },
    copyTextureToTexture(from, to, { min, max }, at) {
      assert.equal(to, texture);
      assert.equal(from.image, texture.image);
      assert.equal(at.y, min.y);
      rows.push([min.y, max.y, turns, texture.mipmapsAutoUpdate]);
    },
  }, texture, async () => { turns++; });
  assert(reserved, "the memory is reserved without the picture");
  assert.deepEqual(rows, [[0, 256, 0, false], [256, 512, 1, false], [512, 600, 2, true]]);
  assert(texture.source.dataReady);
});

test("a block that leaves between two rows drops the half texture", async () => {
  const { ground, tile, base, images, renderer, update } = fixture();
  renderer.copyTextureToTexture = () => ground.release(tile);
  await update();
  assert.equal(base.value, tile.tex);
  assert.equal(images[0].closed, 1);
});

test("a phone high above gets half the picture, and the whole one on its way down", async () => {
  const { ground, tile, base, images, renderer } = fixture(), at = (pixel) => ground.update(tile, 0, 1, false, renderer, pixel);
  await at(2);
  assert.equal(images[0].side, groundPixels / 2);
  await at(1);
  assert.equal(images.length, 1, "nothing changes around the limit");
  await at(0.5);
  assert.equal(images[1].side, undefined);
  assert.equal(base.value.image.width, groundPixels);
  assert.deepEqual(images.map((image) => image.closed), [1, 1], "the card has both, the page neither");
  assert.equal(sideFor(0), groundPixels);
});
