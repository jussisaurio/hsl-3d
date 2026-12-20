import assert from "node:assert/strict";
import { readFileSync as read, readdirSync } from "node:fs";
import { gzipSync, gunzipSync } from "node:zlib";
import { readSheet as original } from "../../survey-sheet.js";
import { readSheet as compiled, headerSize } from "../../compiled-sheet.js";
import { packSurvey } from "../../survey-codec.js";

const dir = "dist-pages/";
const index = readdirSync(dir + "assets").find((n) => n.startsWith("data-"));
const files = (await import("../../" + dir + "assets/" + index)).default;
const sheets = [];
let input = 0,
  bytes = 0,
  station = 0,
  stationInput = 0,
  triangles = 0,
  wallTriangles = 0;
for (const name of readdirSync("public/city").sort()) {
  const match = name.match(/^(\d+-\d+)-\d+\.bin$/);
  if (!match) continue;
  const key = match[1],
    path = "/city/" + name;
  const raw = read("public" + path);
  const old = packSurvey(raw);
  const packed = read(dir + files[path]);
  const source = Uint8Array.from(gunzipSync(packed)).buffer;
  input += gzipSync(old, { level: 9 }).length;
  bytes += packed.length;
  if (key === "9327-4742") {
    station += packed.length;
    stationInput += source.byteLength;
  }
  const ref = original(Uint8Array.from(raw).buffer, key, name.slice(0,-4));
  // A worker hands off every output buffer. A view into scratch memory
  // would detach the cache and break the next read, even at a smaller size.
  const result = compiled(source);
  const transfer = [result.vertices, result.normals, result.indices, result.boxes]
    .map((a) => a.buffer);
  const sent = structuredClone(result, { transfer });
  for (const k of ["vertices", "normals", "indices", "boxes"]) {
    assert.equal(sent[k].constructor, ref[k].constructor);
    assert(Buffer.from(sent[k].buffer).equals(Buffer.from(ref[k].buffer)), name + " " + k);
  }
  assert.deepEqual(sent, ref, name);
  const [, , groups, runs] = new Uint32Array(source, 0, 4);
  const spans = new Uint16Array(source, headerSize + groups * 8, runs * 3);
  for (let i = 0; i < spans.length; i += 3)
    wallTriangles += spans[i + 1] - spans[i];
  triangles += ref.indices.length / 3;
  sheets.push({ source, old: Uint8Array.from(old).buffer, key, runs });
}
console.log({
  sheets: sheets.length,
  triangles,
  wallTriangles,
  input,
  bytes,
  station,
  stationInput,
});
assert(sheets.length >= 39 && wallTriangles >= 48400);
assert(bytes < input * 1.01 && station < 1040000 && stationInput < 1730000);
const { source } = sheets.find((s) => s.runs);
assert.throws(
  () => compiled(source.slice(0, headerSize - 1)),
  /Short municipal/,
);
assert.throws(() => compiled(source.slice(0, -1)));
for (const damage of [
  (b) => (new Uint32Array(b, 0, 4)[0] = 0),
  (b) => (new Uint32Array(b, 0, 4)[1] += 3),
  (b) => (new Uint32Array(b, 0, 4)[2] = 0xffffffff),
  (b) => (new Float64Array(b, 16, 10)[9] = NaN),
  (b) =>
    (new Uint16Array(b, headerSize + 8 * new Uint32Array(b, 0, 4)[2], 3)[2] =
      65535),
  (b) =>
    (new Uint16Array(b, headerSize + 8 * new Uint32Array(b, 0, 4)[2], 3)[1] =
      0),
]) {
  const copy = source.slice(0);
  damage(copy);
  assert.throws(() => compiled(copy), /Invalid municipal/);
}
if (process.argv.includes("--bench")) {
  const times = [[], []];
  for (let i = 0; i < 18; i++) {
    for (const k of i % 2 ? [1, 0] : [0, 1]) {
      let count = 0;
      const start = performance.now();
      for (const s of sheets)
        count += (k ? compiled(s.source) : original(s.old, s.key)).indices
          .length;
      const duration = performance.now() - start;
      assert.equal(count, triangles * 3);
      if (i >= 2) times[k].push(duration);
    }
  }
  console.log(
    "Median processing ms, original and compiled",
    times.map((arr) => {
      arr.sort((a,b) => a-b);
      return (arr[7]+arr[8])/2;
    }),
  );
}
