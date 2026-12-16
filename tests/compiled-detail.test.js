import { flatDetail } from "../detail-flat.js";
import assert from "node:assert/strict";
import { readFileSync as read, readdirSync } from "node:fs";
import { gzipSync, gunzipSync } from "node:zlib";
import { createHash } from "node:crypto";
import { preparePage as original } from "../detail-mesh.js";
import { preparePage as compiled } from "../compiled-detail.js";
import { detailIndex } from "../detail-index.js";

const dir = "dist-pages/";
const assets = readdirSync(dir + "assets");
const table = (
  await import(
    "../" + dir + "assets/" + assets.find((n) => n.startsWith("data-"))
  )
).default;
const files = JSON.parse(gunzipSync(read(dir + table[detailIndex])));
const central = new Set(
  JSON.parse(read("public/city/detail/index.json")).map((p) => p.key),
);
const pages = [];
let bytes = 0,
  baseline = 0,
  triangles = 0,
  expanded = 0,
  rawBytes = 0;
const digest = createHash("sha256");

// Exercise the actual packaged worker including its transfer contract.
globalThis.self = {
  postMessage({ image, mesh, error }, transfer) {
    assert(!error, error);
    assert.deepEqual(transfer, [
      image,
      mesh.vertices.buffer,
      mesh.normals.buffer,
      mesh.boxes.buffer,
      ...(mesh.indices ? [mesh.indices.buffer] : []),
    ]);
    // Detach every transferred view as the browser does. A scratch view
    // leaking into the response would invalidate subsequent page decodes.
    output = structuredClone(mesh, {transfer: transfer.slice(1)});
  },
};
globalThis.createImageBitmap = async () => ({});
let output;
await import(
  "../" +
    dir +
    "assets/" +
    assets.find((n) => n.startsWith("decode-map.worker-"))
);
for (const file of readdirSync("public/city/detail").sort()) {
  if (!/^[0-9-]+\.bin$/.test(file)) continue;
  const key = file.slice(0, -4),
    path = "/city/detail/" + file;
  const raw = read("public" + path);
  const zipped = gzipSync(raw, { level: 9 });
  const old = zipped.length < raw.length * 0.95 ? zipped : raw;
  const packed = read(dir + files[path]);
  const unpacked = gunzipSync(packed);
  const centre = central.has(key);
  const page = { key, centre, source: new Blob([unpacked]) };
  const expected = await original({ key, centre, source: new Blob([raw]) });
  output = null;
  await self.onmessage({ data: { page } });
  assert.deepEqual(output, expected, key);
  const { vertices, normals, boxes, ...meta } = output;
  assert.equal(boxes.buffer.byteLength, boxes.byteLength);
  output = null;
  await self.onmessage({ data: { page: { ...page, flat: true } } });
  assert.deepEqual(output, { ...expected, ...flatDetail(expected, true) }, key);
  // Compare the historic digest after restoring only the placeholder
  // U values that now carry a packed finish. Verify these were untextured.
  for (let j = 3; j < vertices.length; j += 5) {
    if (vertices[j] >= -2) continue;
    const t = Math.floor(j/15)*15, u = raw.readFloatLE((t+3)*4);
    for(const d of [5,10]) {
      assert.equal(raw.readFloatLE((t+3+d)*4),u);
      assert.equal(raw.readFloatLE((t+4+d)*4),raw.readFloatLE((t+4)*4));
    }
    assert(Number.isInteger(vertices[j]) && vertices[j] <= -66);
    vertices[j] = -1-u;
  }
  digest
    .update(key)
    .update(vertices)
    .update(normals)
    .update(boxes)
    .update(JSON.stringify(meta));
  triangles += vertices.length / 15;
  baseline += old.length;
  bytes += packed.length;
  expanded += unpacked.length;
  rawBytes += raw.length;
  pages.push({ key, centre, old, packed });
}
const hash = digest.digest("hex");
console.log({
  pages: pages.length,
  triangles,
  baseline,
  bytes,
  rawBytes,
  expanded,
  hash,
});
// Reference digest independently generated using 83d6da7's worker.
assert.equal(
  hash,
  "6568cfc48bab24d58fbd65f4bbc0a29987bf75cbffe4fd3ae2894d71f445e0d8",
);
assert(expanded < 14_500_000);
assert.equal(pages.length, 305);
assert.equal(triangles, 694975);
assert(bytes < 10_000_000 && bytes < baseline * 0.72);

const first = gunzipSync(pages[0].packed);
for (const pos of [0, 4, 8, 12, first.length - 1]) {
  const broken = Buffer.from(first);
  if (pos === first.length - 1)
    await assert.rejects(
      compiled({ source: new Blob([first.subarray(0, pos)]) }),
    );
  else {
    broken.writeUInt32LE(0xffffffff, pos);
    await assert.rejects(compiled({ source: new Blob([broken]) }));
  }
}
if (process.argv.includes("--profile")) {
  const timings = [[], []];
  for (let i = 0; i < 10; i++)
    for (let j = 0; j < 2; j++) {
      const k = (i + j) % 2;
      global.gc?.();
      const start = performance.now();
      let count = 0;
      for (const { key, centre, old, packed } of pages) {
        const b = k ? packed : old;
        const data = b[0] === 31 && b[1] === 139 ? gunzipSync(b) : b;
        const result = await (k ? compiled : original)({
          key,
          centre,
          source: new Blob([data]),
        });
        count += result.vertices.length;
      }
      const ms = performance.now() - start;
      assert.equal(count, triangles * 15);
      if (i >= 3) timings[k].push(+ms.toFixed(2));
    }
  console.log(
    "Total ms across all pages, raw and compiled",
    timings.map((a) => a.sort((x, y) => x - y)),
  );
}
