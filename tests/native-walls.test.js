import { readFileSync as read, readdirSync } from "node:fs";
import { createHash } from "node:crypto";
import { gunzipSync } from "node:zlib";
import { compactIndex, detailIndex } from "../detail-index.js";
import assert from "node:assert/strict";
import * as T from "three";
import {
  bindWalls,
  rankWalls,
  forgetWalls,
  updateWalls,
} from "../native-walls.js";

import { clipSurvey, surveyBounds } from "../survey-view.js";
import { fitWalls } from "../wall-height.js";
const east = new Float32Array(
  read("public/city/detail/17-74619-37940.bin").buffer,
);
fitWalls(east);
assert(east[23505 + 3] < 0 && east[23505 + 4] > 0.7);
assert.equal(east[23505 + 4], east[23520 + 4]);
assert(east[23505 + 9] < 0.05);
const dir = "public/city/walls/";
const manifest = JSON.parse(read(dir + "index.json", "utf8"));
const blocks = JSON.parse(read(dir + "blocks.json", "utf8"));
assert.deepEqual(
  Object.keys(blocks).sort(),
  JSON.parse(read("block-pages.json")),
);
if (process.argv.includes("--pages")) {
  // Pages clients load only their current tile's wall directory. Check the
  // actual content-addressed artifacts on both device paths, including
  // which tile owns each page, independently of the build's grouping code.
  const root = "dist-pages/";
  const tables = readdirSync(root + "assets").filter((file) =>
    /^data-.*\.js$/.test(file),
  );
  assert.equal(tables.length, 1, "Expected one startup asset table");
  const startup = (await import("../dist-pages/assets/" + tables[0])).default;
  const wallKeys = (files) =>
    Object.keys(files).filter((path) => path.startsWith("/city/walls/"));
  assert.deepEqual(wallKeys(startup), [], "Wall assets must stay deferred");
  function payload(key, ext) {
    const bytes = read(root + key);
    const hash = createHash("sha256").update(bytes).digest("hex").slice(0, 24);
    assert.equal(key, "data/" + hash + ext);
    return bytes;
  }
  const unpack = (key) => JSON.parse(gunzipSync(payload(key, ".pack")));
  const desktop = unpack(startup[detailIndex]);
  const compact = unpack(startup[compactIndex]);
  const directories = new Map();
  for (const [page, groups] of Object.entries(blocks)) {
    const [, tile] = page.match(/^(\d+-\d+)-/);
    const path = "/city/walls/" + tile + ".json";
    if (!directories.has(path)) directories.set(path, {});
    directories.get(path)[page] = groups;
  }
  const expected = ["/city/walls/index.json", ...directories.keys()].sort();
  for (const files of [desktop, compact]) {
    assert.deepEqual(
      wallKeys(files)
        .filter((path) => path.endsWith(".json"))
        .sort(),
      expected,
    );
    for (const path of expected) assert.equal(files[path], desktop[path], path);
  }
  assert.deepEqual(
    JSON.parse(payload(desktop["/city/walls/index.json"], ".json")),
    manifest,
  );
  for (const [path, rows] of directories) {
    const {photos, groups} = unpack(desktop[path]);
    assert.deepEqual(groups, rows, path);
    const names = Object.values(rows).flat().map(({key}) => "/city/walls/" + key + ".webp");
    assert.deepEqual(Object.keys(photos).sort(), names.sort());
    for (const files of [desktop, compact]) {
      for (const name of names) assert(!(name in files));
      Object.assign(files, photos);
    }
  }
  for (const groups of Object.values({ ...manifest, ...blocks })) {
    for (const { key } of groups) {
      const path = "/city/walls/" + key + ".webp";
      assert.equal(compact[path], desktop[path], path);
      assert(
        payload(desktop[path], ".webp").equals(read("public" + path)),
        path,
      );
    }
  }
  console.log(directories.size, "packed district wall directories verified");
}
const storefronts = JSON.parse(read("storefronts.json"));
const types = ["display", "sign", "door", "lobby"];
let openings = 0,
  count = 0,
  total = 0,
  images = 0;
function createMesh(name) {
  const bytes = read("public/city/detail/" + name + ".bin");
  const data = new T.InterleavedBuffer(
    new Float32Array(bytes.buffer, bytes.byteOffset, bytes.byteLength / 4),
    5,
  );
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.InterleavedBufferAttribute(data, 3, 0));
  g.setAttribute("uv", new T.InterleavedBufferAttribute(data, 2, 3));
  const mesh = new T.Mesh(g, new T.ShaderMaterial());
  mesh.name = name;
  return mesh;
}
for (const [name, groups] of Object.entries({ ...manifest, ...blocks })) {
  const mesh = createMesh(name),
    g = mesh.geometry,
    mat = mesh.material;
  const source = g.attributes.uv;
  fitWalls(source.data.array);
  const boxes = surveyBounds(source.data.array);
  mesh.userData.refitWalls = clipSurvey(mesh, boxes);
  const touched = new Uint8Array(source.count);
  for (const group of groups) {
    const b = read(dir + group.key + ".webp");
    total += b.length;
    images++;
    assert.equal(b.toString("ascii", 8, 16), "WEBPVP8 ");
    assert.equal(b.readUInt16LE(26), group.width);
    assert(group.width <= 1536 && b.readUInt16LE(28) <= 1536);
    for (const [first, n, s, t, u, v, ...bounds] of group.spans) {
      count++;
      assert(
        first >= 0 &&
          first % 3 === 0 &&
          n > 0 &&
          n % 3 === 0 &&
          first + n <= source.count,
      );
      for (let i = first; i < first + n; i++) {
        assert(!touched[i]);
        touched[i] = 1;
        const x = source.getX(i) * s + u,
          y = source.getY(i) * t + v;
        assert(x > 0 && x < 1 && y > 0 && y < 1);
        const p = new T.Vector3()
          .fromBufferAttribute(g.attributes.position, i)
          .toArray();
        assert(
          p.every(
            (a, k) => a >= bounds[k] - 0.001 && a <= bounds[k + 3] + 0.001,
          ),
        );
      }
    }
  }
  if (!blocks[name]) {
    const data = read("public/city/openings/" + name + ".bin");
    assert.equal(data.byteLength % 32, 0);
    const values = new Float32Array(
      data.buffer,
      data.byteOffset,
      data.length / 4,
    );
    const expected = Object.values(storefronts[name] ?? {}).flat();
    let retail = 0;
    for (let i = 0; i < values.length; i += 8) {
      const [group, x, y, z, nx, nz, w, h] = values.subarray(i, i + 8);
      assert(Math.abs(Math.hypot(nx, nz) - 1) < 0.001);
      assert(w > 0 && h > 0);
      if (group < 0) {
        assert(Number.isInteger(group));
        const matched = expected.findIndex(
          ([, , width, height, type = "display"]) =>
            types[~group & 3] === type &&
            Math.abs(width / 16 - w) < 1e-5 &&
            Math.abs(height / 16 - h) < 1e-5,
        );
        assert(matched >= 0, name);
        expected.splice(matched, 1);
        retail++;
      }
      assert(
        groups[group < 0 ? ~group >> 2 : group].spans.some((span) =>
          [x, y, z].every(
            (v, k) => v >= span[k + 6] - 0.05 && v <= span[k + 9] + 0.05,
          ),
        ),
        name + " " + i,
      );
      openings++;
    }
    assert.equal(expected.length, 0, name);
    if (retail) assert(storefronts[name]);
  }
  const loaded = groups.map((group) => ({
    group,
    material: new T.ShaderMaterial(),
  }));
  for (const batch of [
    loaded.slice(0, 5),
    loaded.slice(-2),
    [],
    loaded.slice(0, 1),
    [],
  ]) {
    bindWalls(mesh, batch);
    // Every visible corner must survive both levels of culling after
    // switching wall photos. In particular, groups at the tail no longer
    // contain the original page's last triangles.
    const expected = surveyBounds(source.data.array, 5, g.index.array);
    assert.deepEqual(boxes, expected, name);
    const reference = new T.Mesh(g, mesh.material);
    clipSurvey(reference, expected);
    const view = new T.PerspectiveCamera(74, 16 / 9, 0.169, 2000);
    const draws = (m) => {
      const result = [];
      const record = () => result.push(g.drawRange.start, g.drawRange.count);
      m.onBeforeRender(null, null, view);
      record();
      m.onAfterRender({ renderBufferDirect: record }, null, view);
      return result;
    };
    for (let i = 0; i < 8; i++) {
      const span = groups[i % groups.length].spans[0];
      const x = span[6],
        z = span[8];
      view.position.set(x + 20 * Math.sin(i), 5, z + 20 * Math.cos(i));
      view.lookAt(x, 10, z);
      view.updateMatrixWorld();
      assert.deepEqual(draws(mesh), draws(reference), name + " batch bounds");
    }
    const seen = new Uint8Array(source.count);
    let length = 0;
    for (const { start, count, materialIndex } of g.groups) {
      assert.equal(start, length);
      assert(materialIndex <= batch.length);
      length += count;
      for (let i = start; i < length; i += 3) {
        const k = g.index.getX(i);
        assert.equal(k % 3, 0);
        assert(!seen[k]);
        seen[k] = 1;
        assert.equal(g.index.getX(i + 1), k + 1);
        assert.equal(g.index.getX(i + 2), k + 2);
      }
    }
    assert.equal(length, source.count);
    if (!batch.length) {
      assert.equal(mesh.material, mat);
      for (let i = 0; i < source.count; i++) {
        assert.equal(g.index.getX(i), i);
        assert.equal(g.attributes.uv.getX(i), source.getX(i));
        assert.equal(g.attributes.uv.getY(i), source.getY(i));
      }
    }
  }
}
const camera = new T.PerspectiveCamera(45, 1.56, 1, 1000);
camera.position.set(424, 5, 737);
camera.lookAt(423, 12, 719);
camera.updateMatrixWorld();
const frustum = new T.Frustum().setFromProjectionMatrix(
  new T.Matrix4().multiplyMatrices(
    camera.projectionMatrix,
    camera.matrixWorldInverse,
  ),
);
const name = "17-74618-37940";
const hits = rankWalls(
  manifest[name].map((group) => ({ group })),
  camera,
  frustum,
);
assert(hits.length > 0 && hits[0].group.spans.some((span) => span[8] > 713));
const oldFetch = globalThis.fetch,
  oldDecode = globalThis.createImageBitmap;
let bitmaps = 0;
try {
  globalThis.fetch = async (path) => new Response(read("public" + path));
  globalThis.createImageBitmap = async () => {
    bitmaps++;
    return {
      close() {
        bitmaps--;
      },
    };
  };
  for (const compact of [false, true]) {
    const mesh = createMesh(name),
      base = mesh.material;
    const state = {
      controller: new AbortController(),
      active: new Map([[name, mesh]]),
      wallIndex: manifest,
    };
    const update = (d) => updateWalls(state, compact, d, camera, frustum);
    for (let i = 0; i < 7; i++) {
      update(18);
      await new Promise((resolve) => setTimeout(resolve, 2));
    }
    assert.equal(bitmaps, Math.min(hits.length, compact ? 2 : 5));
    const panes = mesh.getObjectByName("Recessed windows");
    assert(panes?.count > 0);
    assert.equal(panes.geometry.index.count, 84);
    const m = new T.Matrix4();
    for (let i = 0; i < panes.count; i++) {
      panes.getMatrixAt(i, m);
      assert(m.determinant() > 0);
    }
    update(180);
    assert.equal(panes.parent, null);
    assert.equal(bitmaps, 0);
    assert.equal(mesh.material, base);
    update(18);
    forgetWalls(mesh);
    await new Promise((resolve) => setTimeout(resolve, 10));
    assert.equal(bitmaps, 0);
    assert.equal(mesh.material, base);
  }
} finally {
  globalThis.fetch = oldFetch;
  globalThis.createImageBitmap = oldDecode;
}
console.log(
  Object.keys(manifest).length + Object.keys(blocks).length,
  "pages",
  openings,
  "openings",
  count,
  "wall islands",
  images,
  "images",
  total,
  "bytes",
);
