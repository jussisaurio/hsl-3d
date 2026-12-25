// One of the quick checks: npm run test:contracts
import test from "node:test";
import assert from "node:assert/strict";
import { apparentElevation, celestialMatrix, crossings, moon, sunDirection } from "../domain/sun.js";
import { helsinkiDate, helsinkiMidnight, helsinkiOffset, parseHelsinki } from "../domain/helsinki-day.js";

const near = (actual, text, minutes) =>
  assert(Math.abs(actual - Date.parse(text)) <= minutes * 60000, new Date(actual).toISOString() + " vs " + text);

test("sunrise and sunset match the Helsinki almanac", () => {
  const winter = crossings(Date.parse("2026-12-23T00:00+02:00"), -0.267);
  near(winter.rise, "2026-12-23T09:24+02:00", 2);
  near(winter.set, "2026-12-23T15:14+02:00", 2);
  const summer = crossings(Date.parse("2026-06-21T00:00+03:00"), -0.267);
  near(summer.rise, "2026-06-21T03:54+03:00", 2);
  near(summer.set, "2026-06-21T22:50+03:00", 2);
});

test("the sun crosses from east through south to west in scene axes", () => {
  const at = (h) => sunDirection(Date.parse(`2026-03-20T${h}:00+02:00`));
  assert(at("08")[0] > 0.8);
  const [x, , z] = at("12");
  assert(z > 0.8 && Math.abs(x) < 0.15);
  assert(at("17")[0] < -0.8);
  for (const h of ["00", "08", "17"]) assert(Math.abs(Math.hypot(...at(h)) - 1) < 1e-12);
});

test("midsummer night never reaches the end of nautical twilight", () => {
  assert.equal(crossings(Date.parse("2026-06-21T12:00+03:00"), -12).set, undefined);
});

test("moon phases follow known lunations", () => {
  assert(moon(Date.parse("2026-12-24T01:28Z")).illuminated > 0.99);
  assert(moon(Date.parse("2026-08-12T17:37Z")).illuminated < 0.002);
});

test("the celestial pole stands at the latitude, due north", () => {
  const pole = celestialMatrix(Date.now()).slice(6);
  assert(Math.abs(apparentElevation(pole) - 60.18) < 0.05);
  assert(pole[2] < 0 && Math.abs(pole[0]) < 1e-9);
});

test("Helsinki days respect both clock changes", () => {
  assert.equal(helsinkiOffset(Date.parse("2026-03-29T00:59Z")), 7200000);
  assert.equal(helsinkiOffset(Date.parse("2026-03-29T01:00Z")), 10800000);
  assert.equal(helsinkiOffset(Date.parse("2026-10-25T01:00Z")), 7200000);
  for (const day of [28, 29, 30]) {
    const start = helsinkiMidnight({ year: 2026, month: 2, day });
    assert.deepEqual(helsinkiDate(start), { year: 2026, month: 2, day });
    assert.equal(helsinkiDate(start - 1).day, day - 1);
  }
});

test("linked skies accept a time or a dated time only", () => {
  const now = Date.parse("2026-12-23T10:00Z");
  assert.equal(parseHelsinki("16:05", now), Date.parse("2026-12-23T14:05Z"));
  assert.equal(parseHelsinki("2026-06-21T22:30", now), Date.parse("2026-06-21T19:30Z"));
  for (const bad of [null, "", "25:00", "12:60", "2026-02-30T10:00", "live"])
    assert.equal(parseHelsinki(bad, now), null);
});

test("a time on the day the clocks change is the time on the clock", () => {
  const at = (text) => new Date(parseHelsinki(text, 0)).toISOString();
  assert.equal(at("2026-10-25T17:25"), "2026-10-25T15:25:00.000Z");
  assert.equal(at("2026-10-25T02:30"), "2026-10-24T23:30:00.000Z");
  assert.equal(at("2026-10-25T03:30"), "2026-10-25T00:30:00.000Z");
  assert.equal(at("2026-03-29T12:00"), "2026-03-29T09:00:00.000Z");
  assert.equal(at("2026-03-29T02:59"), "2026-03-29T00:59:00.000Z");
  assert.equal(at("2026-10-26T17:25"), "2026-10-26T15:25:00.000Z");
  assert.equal(at("2026-07-01T00:00"), "2026-06-30T21:00:00.000Z");
});
