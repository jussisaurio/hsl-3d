// One of the quick checks: npm run test:contracts
import test from "node:test";
import assert from "node:assert/strict";
import { shopBays, shopfronts } from "../domain/bookshop.js";
import { openArcade } from "../arcade.js";
import { readSheet as readPacked } from "../compiled-sheet.js";
import { readSheet } from "../survey-sheet.js";
import { sheetBlocks } from "../compile-sheet.js";
import { readFileSync as read, readdirSync } from "node:fs";
import {
  stationBays,
  frontageFor,
  grill,
  westHall,
  shopPage,
} from "../domain/survey-sites.js";
import {
  needsHardware,
  openingType,
  openingTriangle,
  display,
  door,
} from "../domain/openings.js";
import { compileDetail } from "../compile-detail.js";
import { preparePage as raw } from "../detail-mesh.js";
import { preparePage as packed } from "../compiled-detail.js";
import { repairOpenings } from "../survey-openings.js";

test("station entrances follow bay profiles when a window is inserted", () => {
  const { stationFront } = frontageFor("18-149234-75875");
  const entrances = (front) =>
    stationBays(front).filter((b) => b.head !== undefined);
  const original = entrances(stationFront);
  assert.deepEqual(
    original.map((b) => b.head),
    [8.23, 8.1, 8.1, 8.23],
  );
  const extended = entrances({
    ...stationFront,
    bays: ["window", ...stationFront.bays],
  });
  for (const [i, bay] of original.entries()) {
    assert.equal(extended[i].head, bay.head);
    assert.ok(Math.abs(extended[i].u - bay.u - bay.pitch) < 1e-10);
  }
});

test("a surveyed door requests hardware on a previously unknown page", () => {
  const records = new Float32Array(16);
  records[0] = ~((12 << 2) | display);
  records[8] = 2;
  assert.equal(needsHardware(records), false);
  records[8] = ~((73 << 2) | door);
  assert.equal(openingType(records[8]), door);
  assert.equal(openingTriangle(records[8]), 73);
  assert.equal(needsHardware(records), true);
  assert.equal(needsHardware(records.subarray(8)), true);
});

test("site repairs select the real detail page without a central district flag", async () => {
  for (const [key, count] of [
    [grill.page, 12],
    [westHall.page, 4],
    [shopPage, 0],
  ]) {
    const bytes = read("public/city/detail/" + key + ".bin");
    const vertices = new Float32Array(Uint8Array.from(bytes).buffer);
    assert.equal(repairOpenings(vertices, "unknown", "page"), 0);
    assert.equal(repairOpenings(vertices, key, "page"), count);
    const original = await raw({ key, source: new Blob([bytes]) });
    assert.equal(!!original.bookshop, key === shopPage);
    const compiled = await packed({
      source: new Blob([await compileDetail(bytes, key)]),
    });
    assert.deepEqual(compiled, original, key);
  }
});

test("shopfront follows the wall after reordering and rejects incomplete coverage", () => {
  const mesh = new Float32Array(
    Uint8Array.from(read("public/city/detail/" + shopPage + ".bin")).buffer,
  );
  const expected = mesh.slice();
  assert(openArcade(expected));
  function reverseTriangles(data) {
    const out = new Float32Array(data.length);
    for (let i = 0; i < data.length; i += 15)
      out.set(data.subarray(i, i + 15), data.length - i - 15);
    return out;
  }
  const reordered = reverseTriangles(mesh);
  assert(openArcade(reordered));
  assert.deepEqual(reordered, reverseTriangles(expected));
  for (let i = 0; i < mesh.length; i += 15) {
    if (
      expected[i + 1] === mesh[i + 1] &&
      expected[i + 6] === mesh[i + 6] &&
      expected[i + 11] === mesh[i + 11]
    )
      continue;
    const damaged = mesh.slice();
    damaged.fill(0, i, i + 15);
    const before = damaged.slice();
    assert.equal(openArcade(damaged), false);
    assert.deepEqual(damaged, before);
  }
});

test("station base sheets have the same openings offline and in the raw viewer", () => {
  const key = westHall.tile;
  const files = readdirSync("public/city").filter(
    (name) => name.startsWith(key + "-") && name.endsWith(".bin"),
  );
  assert(files.length);
  for (const file of files) {
    const bytes = read("public/city/" + file);
    const path = file.slice(0, -4);
    const compiled = Buffer.concat(sheetBlocks(bytes, key, path));
    assert.deepEqual(
      readPacked(Uint8Array.from(compiled).buffer),
      readSheet(Uint8Array.from(bytes).buffer, key, path),
      file,
    );
  }
});

test("moving an entrance relocates the doors and clears the display stands", () => {
  const run = shopfronts.find((front) => front.entrance);
  const bays = shopBays(run);
  const moved = shopBays({
    ...run,
    entrance: { ...run.entrance, center: run.entrance.center + run.pitch },
  });
  const doors = (layout) =>
    layout.filter((bay) => bay.door).map((bay) => bay.left);
  assert.equal(doors(bays).length, 2);
  assert.equal(doors(moved).length, 2);
  for (const [i, left] of doors(bays).entries())
    assert(Math.abs(doors(moved)[i] - left - run.pitch) < 1e-8);
  for (const bay of [...bays, ...moved]) {
    assert.equal(bay.door, !bay.stand);
    if (bay.stand)
      assert(bay.stand.x >= bay.left && bay.stand.x + 1.85 <= bay.right);
  }
});
