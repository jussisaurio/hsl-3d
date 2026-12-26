// One of the quick checks: npm run test:contracts
import { test } from "node:test";
import assert from "node:assert/strict";
import { Group, MeshBasicMaterial } from "three";
import { hazeGLSL } from "../sky-uniforms.js";
import { edgeRange, hazeEnd, reachOut, regionalBackdrop } from "../presentation/regional-backdrop.js";
import { regionSheets, regionSpan } from "../domain/region-grid.js";
import { bounds, tileSize } from "../domain/grid.js";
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
    settled: () => false,
    patience: Infinity,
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
      update({ x: sheet.dx * tileSize + regionSpan / 2, y: 1, z: sheet.dz * tileSize + regionSpan / 2 });
      return layer.children[0];
    },
    leave() {
      update({ x: 1e6, y: 1, z: 1e6 });
    },
    look(camera, at, pixel) {
      time = at;
      update(camera, pixel);
      return layer.children;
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

const at = (ground) => sheets.find((s) => s.dx * tileSize === ground.position.x && s.dz * tileSize === ground.position.z);
const sheets = regionSheets();

test("the haze closes where the backdrop believes it does", () => {
  assert(hazeGLSL.includes("smoothstep(.45,.94,-ray.y)*smoothstep(600.,2600.,height)"));
  assert(hazeGLSL.includes("mix(haze,1.,smoothstep(4200.,9400.,rangeXZ)*(1.-aerial))"));
  // A ray less steep than .45 meets the ground beyond this many heights.
  assert(Math.sqrt(1 / 0.45 ** 2 - 1) <= 2);
  assert.equal(hazeEnd(100), 9400);
  assert.equal(hazeEnd(6000), 12000);
});

test("no patch is missing inside the haze from anywhere over the city", () => {
  let looked = 0;
  for (let x = bounds.west * tileSize; x <= bounds.east * tileSize; x += 1900)
    for (let z = bounds.north * tileSize; z <= bounds.south * tileSize; z += 1900)
      for (const y of [30, 600, 5000]) {
        const map = fixture({ settled: () => true, decode: async () => image() });
        let time = 0, grounds;
        for (let i = 0; i < sheets.length; i++) grounds = map.look({ x, y, z }, time += 200);
        const there = new Set(grounds.map(at));
        for (const s of sheets) if (edgeRange(s, x, z) < hazeEnd(y)) assert(there.has(s), `${s.key} from ${x},${y},${z}`);
        map.leave();
        assert.equal(map.layer.children.length, 0);
        looked++;
      }
  assert(looked > 100);
});

test("far patches wait for the streets, come one by one, small, and grow when near", async () => {
  let settled = false;
  const sizes = [];
  const map = fixture({
    settled: () => settled,
    decode: async (path, _, pixels) => { sizes.push([path, pixels]); return image(); },
  });
  const here = { x: 2800, y: 60, z: -2000 };
  const first = map.look(here, 0).length;
  assert(map.layer.children.every((g) => edgeRange(at(g), here.x, here.z) < 3000));
  map.look(here, 5000);
  assert.equal(map.layer.children.length, first);
  settled = true;
  map.look(here, 5016);
  map.look(here, 5032);
  assert.equal(map.layer.children.length, first + 1);
  for (let t = 5300; t < 9000; t += 100) { map.look(here, t); await settle(); }
  const far = sheets.filter((s) => edgeRange(s, here.x, here.z) > 6000 && edgeRange(s, here.x, here.z) < 9400);
  assert(far.length);
  for (const s of far) assert.deepEqual(sizes.filter(([p]) => p.includes(s.key)).map(([, n]) => n), [512]);
  // Fly to one of them.
  const goal = far[0];
  map.look({ x: goal.dx * tileSize + 4000, y: 60, z: goal.dz * tileSize + 4000 }, 10000);
  await settle();
  assert.deepEqual(sizes.filter(([p]) => p.includes(goal.key)).map(([, n]) => n), [512, undefined]);
});

test("from a street a patch two kilometres away is small, from above it is whole", async () => {
  const sizes = [], pixel = 2 * Math.tan(Math.PI / 8) / 628;
  const map = fixture({ settled: () => true, decode: async (path, _, pixels) => { sizes.push([path, pixels]); return image(); } });
  const eye = { x: 245, y: 25, z: 420 };
  const [next] = sheets.filter((s) => edgeRange(s, eye.x, eye.z) > 1900 && edgeRange(s, eye.x, eye.z) < 3000);
  const asked = () => sizes.filter(([p]) => p.includes(next.key)).map(([, n]) => n);
  map.look(eye, 0, pixel);
  await settle();
  assert.deepEqual(asked(), [512]);
  map.look({ ...eye, y: 1370 }, 100, pixel);
  await settle();
  assert.deepEqual(asked(), [512, undefined]);
});
