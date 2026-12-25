// One of the quick checks: npm run test:contracts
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

import { tours, preset, searchablePlaces, focusPlace } from "../places.js";
import { placeLink } from "../application/place-link.js";

const stationNames = {
  entrance: "Station entrance",
  clock: "Railway clock",
  forecourt: "Station forecourt",
  k: "Rautatientori · Entrance K",
  l: "Rautatientori · Entrance L",
  lanterns: "Station lantern bearers",
  glass: "Station · Hall windows",
  shelter: "Rautatientori · Shelter H2044",
  waiting: "Rautatientori · Waiting",
  map: "Rautatientori · Tram map",
  line23: "Rautatientori · Line 23",
  wing: "Station · East wing",
  base: "Station · Clock base",
  "east-roof": "Station · East roof",
  grilli: "Rautatieaseman grilli",
  kaivokatu: "Kaivokatu · Ateneum",
  lights: "Kaivokatu · Traffic lights",
  junction: "Rautatientori · Junction",
  stairs: "Rautatientori · Escalators",
  easttracks: "Helsinki Central · Tracks 2–3",
  stop12: "Helsinki Central · Track 12",
  westtracks: "Helsinki Central · West platforms",
  lasipalatsi: "Lasipalatsi · H0101",
  undercover: "Rautatientori · Under shelter H2044",
};

for (const [w, h] of [
  [1440, 900],
  [390, 844],
]) {
  const searchable = searchablePlaces(w, h, []);
  for (const [tour, { views, fallback }] of Object.entries(tours)) {
    const shots = views(w, h);
    assert.equal(new Set(shots.map((p) => p.id)).size, shots.length);
    assert.equal(preset({ tour, id: "unknown" }, w, h).id, fallback);
    for (const shot of shots) {
      const request = placeLink(
        new URLSearchParams({ [tour]: "day", view: shot.id }),
      );
      assert.deepEqual(request, { tour, light: "day", id: shot.id });
      assert.deepEqual(preset(request, w, h), shot);
      assert.deepEqual(
        searchable.find((p) => p.id === shot.id),
        shot,
      );
      focusPlace(shot, (x, z, distance, yaw, pitch, aim) => {
        assert.ok([x, z, distance, yaw, pitch].every(Number.isFinite), shot.id);
        assert.ok(aim === undefined || Number.isFinite(aim));
      });
    }
  }
  for (const [id, title] of Object.entries(stationNames))
    assert.equal(preset({ tour: "station", id }, w, h).name, title);
  const { x, z, distance, yaw, pitch } = preset(
    { tour: "station", id: "undercover" },
    w,
    h,
  );
  const [, , angle, , , , , sx, sz] = JSON.parse(
    read("public/stops.json"),
  ).find((row) => row[4] === "H2044");
  const dx = x + distance * Math.cos(pitch) * Math.sin(yaw) - sx;
  const dz = z + distance * Math.cos(pitch) * Math.cos(yaw) - sz;
  assert(Math.abs(dx * Math.cos(angle) + dz * Math.sin(angle)) < 1.9);
  assert(Math.abs(dz * Math.cos(angle) - dx * Math.sin(angle)) < 0.55);
  assert(distance * Math.sin(pitch) < 2.44);
}
assert.equal(placeLink(new URLSearchParams("view=clock&station=bad")), null);
assert.deepEqual(
  placeLink(new URLSearchParams("district=night&station=day&view=oak")),
  { tour: "district", id: "oak", light: "night" },
);
// Resizing an already-loaded module must also adapt the shot.
const oak = { tour: "district", id: "oak" };
assert.notEqual(preset(oak, 1440, 900).z, preset(oak, 390, 844).z);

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
