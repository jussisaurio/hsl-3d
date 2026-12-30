import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { housesOf, photo, sheetPaint } from "../bake-survey-paint.js";
import { sheetBlocks } from "../compile-sheet.js";
import { readSheet } from "../compiled-sheet.js";
import { packTile } from "../pack-tile.js";
import { roofFrames } from "../roof-frames.js";
import { coloursOf, readPaint } from "../survey-paint.js";
import { wallFrames } from "../wall-frames.js";

test("a release paints houses from the colours as from the photograph", async () => {
  const key = "9325-4740", name = key + "-0", city = "public/city/";
  const sheet = Buffer.concat(sheetBlocks(readFileSync(city + name + ".bin"), key, name)), image = await photo(readFileSync(city + "base/" + name + ".webp"));
  const houses = housesOf(packTile(key, readFileSync("public/tiles/" + key + ".pbf")), key), paint = sheetPaint(sheet, image, houses);
  const made = (source) => {
    const walls = { ...readSheet(Uint8Array.from(sheet).buffer) };
    const framed = { ...walls, ...wallFrames(walls, source, houses) };
    return { ...framed, ...roofFrames(framed, source, houses) };
  };
  const seen = made(image), told = made(readPaint(Uint8Array.from(paint).buffer)), blind = made();
  for (const part of ["records", "roofs", "kit", "wall", "indices"]) {
    assert.equal(told[part].length, seen[part].length, part);
    assert(told[part].every((value, i) => Math.abs(value - seen[part][i]) <= 1e-6 * Math.max(1, Math.abs(value))), part);
  }
  assert.notDeepEqual(blind.roofs, seen.roofs, "the colours matter");
  assert(paint.length < 80000, paint.length + " bytes");
});

test("colours of another cut of the sheet are not used", () => {
  const kept = {}, look = (i) => [0.25 * i, 0.5, 1.02];
  coloursOf({ keep: (part, found) => { kept[part] = found; } }, "walls", [4, 9], look);
  const source = { paint: { walls: { mark: kept.walls.mark, values: Float32Array.from(kept.walls.colours.flat()) } } };
  assert.deepEqual(coloursOf(source, "walls", [4, 9]), [[0, 0.5, Math.fround(1.02)], [0.25, 0.5, Math.fround(1.02)]]);
  assert.deepEqual(coloursOf(source, "walls", [4, 10]), [undefined, undefined]);
  assert.deepEqual(coloursOf(source, "walls", [4, 9, 11]), [undefined, undefined, undefined]);
  assert.deepEqual(coloursOf(undefined, "walls", [4]), [undefined]);
});
