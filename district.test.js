import assert from "node:assert/strict";
import { indexSurvey } from "./survey-index.js";
import { prepareMesh } from "./municipal.worker.js";
import { readFile } from "node:fs/promises";
import { setTimeout as sleep } from "node:timers/promises";
import * as T from "three";
import { updateCityDetail, disposeCityDetail } from "./city-detail.js";
const root = "public/city/";
const tiles = JSON.parse(await readFile(root + "index.json"));
assert.equal(Object.keys(tiles).length, 22);
let count = 0,
  triangles = 0,
  live = 0;
const old = global.fetch,
  bitmap = global.createImageBitmap;
global.fetch = async (p) => new Response(await readFile("public" + p));
global.createImageBitmap = async () => {
  live++;
  return {
    close() {
      live--;
    },
  };
};
try {
  for (const [key, meta] of Object.entries(tiles)) {
    if (key === "9327-4742") continue;
    const [a, b] = key.split("-").map(Number),
      x = a - 9327,
      y = b - 4742;
    const pages = JSON.parse(await readFile(root + "detail/" + key + ".json"));
    const city = [], originals = [],
      used = [];
    for (let i = 0; i < meta.parts; i++) {
      const bytes = await readFile(root + key + "-" + i + ".bin");
      const n = bytes.length / 20;
      const v = new Float32Array(bytes.buffer,bytes.byteOffset,n*5);
      const packed = indexSurvey(v,prepareMesh(v,true).normals);
      originals.push(packed.indices);
      used.push(new Uint8Array(n));
      const g = new T.BufferGeometry();
      g.setIndex(new T.BufferAttribute(packed.indices.slice(),1));
      g.setDrawRange(0,n);
      g.setAttribute(
        "position",
        new T.InterleavedBufferAttribute(new T.InterleavedBuffer(packed.vertices,5),3,0),
      );
      city.push(new T.Mesh(g, new T.ShaderMaterial()));
    }
    assert.ok(pages.length, key);
    for (const page of pages) {
      assert.ok(page.key.startsWith(key + "-"));
      const data = await readFile(root + "detail/" + page.key + ".bin");
      assert.ok(data.length && data.length % 60 === 0);
      const v = new Float32Array(data.buffer, data.byteOffset, data.length / 4);
      const [l, t, r, d] = page.bounds;
      assert.ok(
        l >= 1216 * x &&
          r <= 1216 * (x + 1) &&
          t >= 1216 * y &&
          d <= 1216 * (y + 1),
      );
      for (let i = 0; i < v.length; i += 5) {
        assert.ok(v[i] >= l && v[i] <= r && v[i + 2] >= t && v[i + 2] <= d);
        assert.ok(v[i + 1] > -10 && v[i + 1] < 200);
        assert.ok(
          v[i + 3] >= 0 && v[i + 3] <= 1 && v[i + 4] >= 0 && v[i + 4] <= 1,
        );
      }
      assert.equal(
        (await readFile(root + "detail/" + page.key + ".webp")).toString(
          "ascii",
          8,
          12,
        ),
        "WEBP",
      );
      for (const [part, start, n] of page.ranges) {
        assert.ok(
          start % 3 === 0 &&
            n > 0 &&
            n % 3 === 0 &&
            start + n <= used[part].length,
        );
        assert.ok(!used[part].subarray(start, start + n).some(Boolean));
        used[part].fill(1, start, start + n);
      }
      count++;
      triangles += v.length / 15;
    }
    const entry = { key, x, y, city, compact: true, group: new T.Group() };
    const [l, t, r, d] = pages[0].bounds;
    for (let i = 0; i < 80 && !entry.detailPhotos?.active.size; i++) {
      updateCityDetail(entry, (l + r) / 2, (t + d) / 2, 80);
      await sleep(5);
    }
    assert.equal(entry.detailPhotos.active.size, 1);
    assert.equal(live, 1);
    updateCityDetail(entry, 1216 * (x + 2), 1216 * (y + 2), 80);
    assert.equal(live, 0);
    assert.equal(entry.group.children.length, 0);
    for (const [i,mesh] of city.entries()) {
      assert.deepEqual(mesh.geometry.index.array,originals[i]);
      assert.equal(mesh.geometry.drawRange.count,originals[i].length);
    }
    disposeCityDetail(entry);
  }
} finally {
  global.fetch = old;
  global.createImageBitmap = bitmap;
}
console.log(
  "Verified",
  count,
  "district pages and",
  triangles,
  "replacement triangles",
);
