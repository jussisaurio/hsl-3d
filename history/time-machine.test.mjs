import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { point, nearest, options, decade } from "./time-machine-core.mjs";
const read = (path) => readFileSync(new URL(path, import.meta.url));
const records = JSON.parse(read("photos.json"));
test("all frames have Finna provenance, rights and byte-identical local photos", () => {
  assert.equal(records.length, 14);
  assert.equal(new Set(records.map((r) => r.id)).size, records.length);
  let bytes = 0;
  for (const r of records) {
    assert.match(r.id, /^hkm\.[a-f\d-]{36}$/i);
    assert.ok(["PDM", "CC BY 4.0"].includes(r.license));
    assert.equal(
      r.rights,
      "https://creativecommons.org/" +
        (r.license === "PDM" ? "publicdomain/mark/1.0" : "licenses/by/4.0") +
        "/deed.fi",
    );
    assert.ok(r.access[0].includes("Helsingin kaupunginmuseo"));
    assert.ok(r.authors.length || ["pasila", "kallio"].includes(r.name));
    const photo = read("archive/" + r.name + ".jpg");
    assert.equal(photo.readUInt16BE(), 0xffd8);
    assert.equal(photo.readUInt16BE(photo.length - 2), 0xffd9);
    assert.equal(createHash("sha256").update(photo).digest("hex"), r.sha256);
    assert.ok(photo.length < 400000);
    bytes += photo.length;
  }
  assert.ok(bytes < 4000000);
});
test("Helsinki locations project into the model, with the station in the central tile", () => {
  for (const r of records) {
    const { x, z } = point(r);
    assert.ok(x >= -23 * 1216 && x < 17 * 1216);
    assert.ok(z >= -22 * 1216 && z < 10 * 1216);
    assert.ok(
      Math.abs(((x / 1216 + 9327 - 8192) * 360) / 16384 - r.lon) < 1e-8,
    );
    assert.ok(
      Math.abs(
        (Math.atan(Math.sinh(Math.PI * (1 - (4742 + z / 1216) / 8192))) * 180) /
          Math.PI -
          r.lat,
      ) < 1e-8,
    );
    assert.deepEqual(point(records[nearest(records, { x, z })]), { x, z });
  }
  const station = point(records.find((r) => r.name === "station"));
  assert.ok(
    station.x > 0 && station.x < 320 && station.z > 0 && station.z < 450,
  );
});
test("decade options have one correct answer and two distinct alternatives", () => {
  for (const r of records)
    for (const random of [0, 0.5, 0.999]) {
      const choices = options(records, r.year, () => random);
      assert.equal(new Set(choices).size, 3);
      assert.ok(choices.includes(decade(r.year)));
    }
});

import { label, round, verdict } from "./time-machine-core.mjs";
test("catalogue dates preserve uncertainty and ambiguous decades stay out of scoring", () => {
  const title = (name) => label(records.find((r) => r.name === name));
  assert.equal(title("square"), "1902 or later");
  assert.equal(title("toolo"), "c. 1950");
  assert.equal(title("kallio"), "1970s");
  for (let i = 0; i < records.length; i++)
    for (const r of [0, 0.49, 0.9999]) {
      const questions = round(records, i, () => r);
      assert.equal(questions.length, 5);
      assert.equal(new Set(questions).size, 5);
      assert.ok(!questions.includes(i));
      for (const j of questions)
        assert.ok(!["square", "toolo"].includes(records[j].name));
    }
  for (let n = 0; n <= 5; n++) assert.ok(verdict(n));
});
test("every archive pin has a bundled map and a current nearby stop", () => {
  const stops = JSON.parse(read("../public/stops.json"));
  for (const r of records) {
    const { x, z } = point(r);
    const tx = Math.floor(9327 + x / 1216),
      tz = Math.floor(4742 + z / 1216);
    const key = Math.floor(tx / 8) + "-" + Math.floor(tz / 8);
    assert.ok(read("../public/region/" + key + ".webp").length > 0);
    assert.ok(read("../public/vector/11/" + key + ".pbf").length > 0);
    assert.ok(
      stops.some(([u, v]) => Math.hypot(u - x, v - z) < 300),
      r.name,
    );
  }
});

import { archiveRound, extent, pin, result, report } from "./lost-time.mjs";
test("Location rounds contain five distinct museum pins and exact years", () => {
  for (let i = 0; i < records.length; i++) {
    for (const n of [0, 0.38, 0.999]) {
      const chosen = archiveRound(records, i, () => n);
      assert.equal(chosen.length, 5);
      assert.equal(
        new Set([i, ...chosen].map((j) => JSON.stringify(pin(records[j]))))
          .size,
        6,
      );
      for (const j of chosen) {
        const item = records[j];
        assert(!["square", "toolo", "kallio"].includes(item.name));
        const p = pin(item);
        assert(p.u > 0.02 && p.v > 0.02 && p.u < 0.98 && p.v < 0.98);
        assert.equal(result(item, p, item.year).points, 1000);
        assert.equal(
          result(item, { ...p, u: p.u + 300 / extent }, item.year + 5).points,
          900,
        );
        assert(
          result(item, { ...p, u: p.u + 350 / extent }, item.year - 20).points <
            600,
        );
      }
    }
  }
  assert.notEqual(report(5000), report(0));
});
