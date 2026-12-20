import assert from "node:assert/strict";
import { readFileSync as read, readdirSync } from "node:fs";
import { createHash } from "node:crypto";
import { gzipSync, gunzipSync } from "node:zlib";
import { packRoute, routeIndex, unpackRoute } from "../../route-codec.js";

const dir = "dist-pages/";
const file = readdirSync(dir + "assets").find((k) => k.startsWith("data-"));
const startup = (await import("../../" + dir + "assets/" + file)).default;
function payload(key) {
  const packed = read(dir + key);
  assert.equal(
    key,
    "data/" +
      createHash("sha256").update(packed).digest("hex").slice(0, 24) +
      ".pack",
  );
  return packed;
}
const index = payload(startup[routeIndex]);
const deferred = JSON.parse(gunzipSync(index));
const direct = new Set(["metroM1.json", "metroM2.json"]);
for (const [, mode, , line] of JSON.parse(read("public/replay.json")))
  direct.add(mode + line + ".json");
const xy = (x, y) => [x, y];
let count = 0,
  lines = 0,
  stops = 0,
  before = 0,
  after = 0;
for (const name of readdirSync("public/routes")) {
  const path = "/routes/" + name;
  assert.equal(!!startup[path], direct.has(name), name);
  assert.equal(!!deferred[path], !direct.has(name), name);
  const bytes = read("public" + path);
  const original = JSON.parse(bytes);
  const packed = payload(startup[path] ?? deferred[path]);
  const raw = gunzipSync(packed);
  assert.deepEqual(unpackRoute(raw, xy), original, name);
  assert.deepEqual(packRoute(original), raw, name);
  assert.throws(() => unpackRoute(raw.subarray(0, -1), xy));
  for (const p of original) {
    lines += p.line.length;
    stops += p.stops.length;
  }
  before += gzipSync(bytes, { level: 9 }).length;
  after += packed.length;
  count++;
}
console.log({
  count,
  lines,
  stops,
  before,
  after,
  index: index.length,
  deferred: Object.keys(deferred).length,
});
assert(count >= 462 && lines >= 418016 && after + index.length < before * 0.52);
assert.throws(() => packRoute([{ line: [[1.000001, 2]], stops: [] }]));
assert.throws(() => unpackRoute(Buffer.from("[]\n!"), xy), /Trailing/);
assert.throws(
  () => unpackRoute(Buffer.from("[[null,1,[]]]\n\x7f"), xy),
  /length/,
);
assert.throws(
  () =>
    unpackRoute(Buffer.from("[[null,1,[]]]\n\x80\x80\x80\x80", "latin1"), xy),
  /delta/,
);
assert.throws(() => unpackRoute(Buffer.from("[]"), xy), /header/);
