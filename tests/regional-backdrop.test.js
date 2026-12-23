import { test } from "node:test";
import assert from "node:assert/strict";
import { Group, MeshBasicMaterial } from "three";
import { reachOut, regionalBackdrop } from "../presentation/regional-backdrop.js";
import { regionSheets, regionSpan } from "../domain/region-grid.js";
import { tileSize } from "../domain/grid.js";
import { flatRegion, openingRegions } from "../opening-region.js";
import { regionSteps } from "../terrain-grid.js";

const settle = () => new Promise((resolve) => setImmediate(resolve));
const image = () => ({
  closed: 0,
  close() {
    this.closed++;
  },
});
const sheet = regionSheets().find((s) => openingRegions[s.key]);
function fixture(options = {}) {
  const layer = new Group();
  let time = 0;
  let changes = 0;
  const errors = [];
  const update = regionalBackdrop({
    layer,
    material: (map) => new MeshBasicMaterial({ map }),
    imagery: Promise.resolve(),
    boot: () => null,
    partial: () => true,
    upload: async () => {},
    invalidate: () => changes++,
    now: () => time,
    failed: (key, error) => errors.push([key, error.message]),
    ...options,
  });
  return {
    layer,
    errors,
    get changes() {
      return changes;
    },
    visit(at = 0) {
      time = at;
      update(
        sheet.dx * tileSize + regionSpan / 2,
        sheet.dz * tileSize + regionSpan / 2,
        1,
      );
      return layer.children[0];
    },
    leave() {
      update(1e6, 1e6, 1);
    },
  };
}

test("a failed decode stays retryable while stationary and only publishes complete imagery", async () => {
  let attempts = 0;
  const full = image();
  const map = fixture({
    decode: async () => {
      if (++attempts === 1) throw Error("offline");
      return full;
    },
  });
  const ground = map.visit();
  await settle();
  assert.equal(ground.visible, false);
  assert.deepEqual(map.errors, [[sheet.key, "offline"]]);
  map.visit(14999);
  assert.equal(attempts, 1);
  map.visit(15000);
  map.visit(15001);
  await settle();
  assert.equal(attempts, 2);
  assert.equal(ground.visible, true);
  assert.equal(ground.material.map.image, full);
  assert.equal(map.changes, 1);
  map.leave();
  assert.equal(full.closed, 1);
});

test("preview is synchronous, survives relief replacement and a failed full upload", async () => {
  let flat = true,
    attempts = 0;
  const preview = image(),
    bad = image(),
    full = image();
  const map = fixture({
    partial: () => flat,
    boot: (path) => (path.startsWith("/opening/") ? { image: preview } : null),
    decode: async () => (attempts ? full : bad),
    upload: async () => {
      if (++attempts === 1) throw Error("upload");
    },
  });
  const ground = map.visit();
  const texture = ground.material.map;
  assert.equal(texture.image, preview);
  let disposed = 0;
  ground.geometry.addEventListener("dispose", () => disposed++);
  flat = false;
  map.visit();
  assert.equal(disposed, 1);
  const uv = ground.geometry.attributes.uv;
  assert.equal(uv.count, (regionSteps + 1) ** 2);
  const sample = regionSteps / 2;
  assert.notEqual(uv.getX(sample), 0.5);
  await settle();
  assert.equal(bad.closed, 1);
  assert.equal(preview.closed, 0);
  assert.equal(texture.image, preview);
  map.visit(15000);
  await settle();
  assert.equal(texture.image, full);
  assert.equal(preview.closed, 1);
  assert.equal(uv.getX(sample), 0.5);
  assert.equal(map.changes, 3);
  map.leave();
  assert.equal(full.closed, 1);
});

for (const stage of ["boot", "decode", "upload"])
  test(
    "eviction during " +
      stage +
      " releases images once and isolates a replacement",
    async () => {
      const wait = Promise.withResolvers();
      let signal;
      const old = image(),
        fresh = image();
      let original = true;
      const map = fixture({
        boot: (path) =>
          stage === "boot" && original && path.startsWith("/opening/")
            ? wait.promise
            : null,
        decode: async (path, s) => {
          if (!original) return fresh;
          signal = s;
          return stage === "decode" ? wait.promise : old;
        },
        upload: () =>
          stage === "upload" && original ? wait.promise : Promise.resolve(),
      });
      const first = map.visit();
      let disposed = 0;
      for (const item of [first.geometry, first.material, first.material.map])
        item.addEventListener("dispose", () => disposed++);
      await settle();
      map.leave();
      assert.equal(disposed, 3);
      if (signal) assert(signal.aborted);
      if (stage === "upload") assert.equal(old.closed, 1);
      original = false;
      const second = map.visit();
      await settle();
      wait.resolve(old);
      await settle();
      assert.equal(old.closed, 1);
      assert.equal(second.material.map.image, fresh);
      assert.equal(map.layer.children.length, 1);
      assert.deepEqual(map.errors, []);
      map.leave();
      assert.equal(fresh.closed, 1);
    },
  );

test("failed assembly and scene insertion roll back before retrying", async () => {
  let rejected = 0,
    released = 0;
  const full = image();
  const map = fixture({
    material(texture) {
      texture.addEventListener("dispose", () => released++);
      if (!rejected++) throw Error("material");
      return new MeshBasicMaterial({ map: texture });
    },
    decode: async () => full,
  });
  const fail = ({ child }) => {
    child.material.addEventListener("dispose", () => released++);
    child.geometry.addEventListener("dispose", () => released++);
    throw Error("attach");
  };
  map.layer.addEventListener("childadded", fail);
  assert.equal(map.visit(), undefined);
  assert.equal(released, 1);
  assert.equal(map.visit(15000), undefined);
  assert.equal(released, 4);
  assert.deepEqual(map.errors, [
    [sheet.key, "material"],
    [sheet.key, "attach"],
  ]);
  map.layer.removeEventListener("childadded", fail);
  const ground = map.visit(30000);
  await settle();
  assert.equal(ground.material.map.image, full);
  map.leave();
  assert.equal(full.closed, 1);
});

test("the open sea runs on past the last sheet and stays in view there", () => {
  const span = regionSpan, sheets = regionSheets();
  const last = Math.max(...sheets.map((s) => s.dz));
  const reach = (dz) => {
    const geo = reachOut(flatRegion(span), { dz });
    geo.computeBoundingBox();
    return { far: geo.boundingBox.max.z, geo };
  };
  assert.equal(reach(last - 8).far, span);
  const { far, geo } = reach(last);
  assert(far > span + 50000);
  assert(geo.boundingSphere.radius > 25000);
});
