import { readFileSync as read, readdirSync as ls } from "node:fs";
import { createHash } from "node:crypto";
import { gunzipSync } from "node:zlib";
import assert from "node:assert/strict";
import earcut from "earcut";
import { glyphs, caps } from "../palace-trim.js";

for (const [letter, rings] of Object.entries(glyphs)) {
  assert.deepEqual(
    caps[letter],
    earcut(rings.flat(2), rings.length > 1 ? [rings[0].length] : []),
    letter,
  );
}

for (const [w, h] of [
  [1440, 900],
  [390, 844],
]) {
  globalThis.innerWidth = w;
  globalThis.innerHeight = h;
  const { preset, harborViews, districtViews, streetViews, stationViews } =
    await import("../places.js?width=" + w);
  const keys = [
    "entrance",
    "clock",
    "forecourt",
    "k",
    "l",
    "lanterns",
    "glass",
    "shelter",
    "waiting",
    "map",
    "line23",
    "wing",
    "base",
    "east-roof",
    "grilli",
    "kaivokatu",
    "lights",
    "junction",
    "stairs",
    "easttracks",
    "stop12",
    "westtracks",
    "lasipalatsi",
    "undercover",
  ];
  const station = stationViews(w, h);
  assert.equal(station.length, keys.length);
  for (const [i, key] of keys.entries())
    assert.deepEqual(preset(key, false, false, false, w, h), station[i]);
  const [, x, z, distance, yaw, pitch] = preset("undercover", false, false, false, w, h);
  const [, , angle, , , , , sx, sz] = JSON.parse(read("public/stops.json"))
    .find((row) => row[4] === "H2044");
  const dx = x + distance * Math.cos(pitch) * Math.sin(yaw) - sx;
  const dz = z + distance * Math.cos(pitch) * Math.cos(yaw) - sz;
  assert(Math.abs(dx * Math.cos(angle) + dz * Math.sin(angle)) < 1.9);
  assert(Math.abs(dz * Math.cos(angle) - dx * Math.sin(angle)) < 0.55);
  assert(distance * Math.sin(pitch) < 2.44);
  for (const [i, tour] of [
    harborViews(),
    districtViews,
    streetViews,
  ].entries()) {
    assert.equal(new Set(tour.map((row) => row[0])).size, tour.length);
    for (const [key, ...pose] of tour)
      assert.deepEqual(preset(key, i === 0, i === 1, true, w, h), pose);
  }
  assert.deepEqual(preset("unknown", false, false, false, w, h), station[0]);
}
delete globalThis.innerWidth;
delete globalThis.innerHeight;

if (process.argv.includes("--pages")) {
  const files = ls("dist-pages/assets");
  const table = files.find((s) => s.startsWith("data-") && s.endsWith(".js"));
  const startup = (await import("../dist-pages/assets/" + table)).default;
  assert.deepEqual(
    Object.keys(startup).filter((k) => k.startsWith("/trees/")),
    ["/trees/index.json"],
  );
  function unpack(asset) {
    const bytes = read("dist-pages/" + asset);
    const digest = createHash("sha256")
      .update(bytes)
      .digest("hex")
      .slice(0, 24);
    assert(asset.startsWith("data/" + digest + "."));
    return asset.endsWith(".pack") ? gunzipSync(bytes) : bytes;
  }
  const { counts, trees } = JSON.parse(unpack(startup["/trees/index.json"]));
  assert.deepEqual(counts, JSON.parse(read("public/trees/index.json")));
  assert.equal(Object.keys(counts).length, Object.keys(trees).length);
  for (const [key, count] of Object.entries(counts)) {
    const path = "/trees/" + key + ".bin";
    const bytes = unpack(trees[path]);
    assert.equal(bytes.length, count * 6);
    assert(bytes.equals(read("public" + path)));
  }
  console.log(
    "Verified",
    Object.keys(trees).length,
    "regional tree hashes and all records",
  );
}
console.log("Palace glyphs and desktop/portrait camera presets verified");
