import test from "node:test";
import assert from "node:assert/strict";
import { recordedText, skyNote } from "../presentation/sky-note.js";
import { placeLink } from "../application/place-link.js";
import { recordedRides } from "../domain/replay.js";
import { preset, tours } from "../places.js";

const at = (text) => Date.parse(text + "+02:00");
const evening = at("2026-12-13T21:35:40"), noon = at("2026-12-13T12:10");
const fixed = (day) => ({ mode: day ? "day" : "night", time: 0 });

test("a recording shows its date and no running seconds", () => {
  assert.equal(recordedText(evening), "13 Dec 21:35");
  // The help sheet names this day and hour.
  for (const ride of recordedRides) assert.equal(recordedText(ride.departure * 1000).slice(0, 9), "13 Dec 21");
});

test("a fixed light says so when it is not the light of the hour", () => {
  assert.equal(skyNote(fixed(true), evening, true), "☀ Simulated");
  assert.equal(skyNote(fixed(false), evening, false), "");
  assert.equal(skyNote(fixed(true), noon, true), "");
  assert.equal(skyNote(fixed(false), noon, false), "☾ Simulated");
  assert.equal(skyNote(fixed(false), evening, false, true), "❄ Simulated");
  // Before the first report the clock is empty, so nothing disagrees with it.
  assert.equal(skyNote(fixed(true), NaN, true), "");
});

test("a chosen hour stands beside the clock, the hour of the clock does not", () => {
  const set = (time) => ({ mode: "set", time });
  assert.equal(skyNote(set(evening), evening + 180000, false), "");
  assert.equal(skyNote(set(noon), evening, true), "☀ 12:10");
  assert.equal(skyNote(set(at("2026-12-24T22:30")), evening, false, true), "☾ 24 Dec 22:30 ❄ Simulated");
  // The live sky over a recording from another day.
  assert.equal(skyNote({ mode: "live", time: at("2026-12-24T09:55") }, evening, true), "☀ 24 Dec 09:55");
  assert.equal(skyNote({ mode: "live", time: evening }, evening - 3000, false), "");
});

test("a link to a sight opens where it shows, unless it names a place", () => {
  for (const sight of ["aurora", "sunset", "christmas", "rain"]) {
    const link = placeLink(new URLSearchParams(sight));
    // The first place of a tour stands in for unknown names.
    assert.equal(preset(link, 1440, 900).id, link.id);
    assert(tours[link.tour] && !link.light);
    assert.equal(placeLink(new URLSearchParams(sight + "&station=day&view=clock")).id, "clock");
  }
  // Low, and with the north ahead: the camera stands south of its target.
  const { yaw, pitch } = preset(placeLink(new URLSearchParams("aurora")), 390, 844);
  assert(Math.abs(yaw) < 0.6 && pitch < 0.08);
  assert.equal(placeLink(new URLSearchParams("snow")), null);
  assert.equal(preset(placeLink(new URLSearchParams("esplanadi=day")), 1440, 900).id, "promenade");
});
