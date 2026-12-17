import { createHash } from "node:crypto";
import assert from "node:assert/strict";
import { readFileSync as read, readdirSync } from "node:fs";
import { gunzipSync, gzipSync } from "node:zlib";
import { packWindows, readWindows } from "../window-records.js";
import { detailIndex, compactIndex } from "../detail-index.js";

const pages = process.argv.includes("--pages");
const root = "dist-pages/";
const load = (key) =>
  key.endsWith(".pack") ? gunzipSync(read(root + key)) : read(root + key);
let files, compact;
if (pages) {
  const index = readdirSync(root + "assets").find((s) =>
    /^data-.*\.js$/.test(s),
  );
  files = (await import("../dist-pages/assets/" + index)).default;
  compact = JSON.parse(load(files[compactIndex]));
  Object.assign(files, JSON.parse(load(files[detailIndex])));
}
assert.throws(() => packWindows(new Uint8Array(31)));
assert.throws(() => readWindows(new ArrayBuffer(33)));
assert.throws(() => readWindows(new ArrayBuffer(36)));
let baseline = 0,
  actual = 0,
  instances = 0;
for (const kind of ["openings", "night"]) {
  for (const name of readdirSync("public/city/" + kind).filter((f) =>
    f.endsWith(".bin"),
  )) {
    const path = "/city/" + kind + "/" + name;
    const source = read("public" + path);
    const raw = Uint8Array.from(source).buffer;
    assert.equal(readWindows(raw).buffer, raw);
    const encoded = packWindows(source);
    assert.deepEqual(
      Buffer.from(readWindows(encoded.buffer).buffer),
      source,
      path,
    );
    const gz = gzipSync(source, { level: 9 }).length;
    const original = gz < source.length * 0.95 ? gz : source.length;
    let size = Math.min(original, gzipSync(encoded, { level: 9 }).length);
    if (pages) {
      const key = files[path];
      if (kind === "openings") assert.equal(compact[path], key);
      size = read(root + key).length;
      const records = readWindows(Uint8Array.from(load(key)).buffer);
      assert.deepEqual(Buffer.from(records.buffer), source, path);
    }
    assert(size <= original, path);
    baseline += original;
    actual += size;
    instances += source.length / 32;
  }
}
console.log({ instances, baseline, actual, saved: baseline - actual });
assert(actual < baseline * 0.88);

// The original records are anchors. Check that the inferred suffix is
// reproducible and never draws a second pane on top of a surveyed one.
const infill = JSON.parse(read("window-infill.json"));
let added = 0;
for (const [page, [base, digest]] of Object.entries(infill)) {
  const bytes = read("public/city/openings/" + page + ".bin");
  assert.equal(createHash("sha256").update(bytes).digest("hex"), digest, page);
  const data = readWindows(Uint8Array.from(bytes).buffer);
  assert(Number.isInteger(base) && base > 0 && base < data.length / 8);
  for (let i = base * 8; i < data.length; i += 8) {
    added++;
    const [, x, y, z, nx, nz, w, h] = data.subarray(i, i + 8);
    for (let j = 0; j < i; j += 8) {
      const dx = x - data[j + 1],
        dz = z - data[j + 3];
      if (
        Math.abs(y - data[j + 2]) >= (h + data[j + 7]) / 2 - 0.09 ||
        Math.abs(dx * nz - dz * nx) >= (w + data[j + 6]) / 2 - 0.09 ||
        Math.abs(dx * nx + dz * nz) >= 0.09
      )
        continue;
      assert(
        nx * data[j + 4] + nz * data[j + 5] <= 0.98,
        page + " duplicate at " + i / 8,
      );
    }
  }
}
console.log("New panes checked", added);
assert(added >= 2750);
