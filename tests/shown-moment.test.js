import test from "node:test";
import assert from "node:assert/strict";
import { crowdLevel } from "../crowd-hours.js";
import { showLight, showMoment, shownMoment } from "../shown-moment.js";
import { followRooms, rooms } from "../facade-engine.js";
import { marketOpen, openKinds, shopKinds } from "../domain/shop-kinds.js";
import { snowKeeps } from "../domain/usual-air.js";
import { localHour } from "../helsinki-time.js";

const real = Date.now, at = (utc) => () => Date.parse(utc);
function city() {
  followRooms();
  const moment = shownMoment();
  return { hour: localHour(moment).h, people: crowdLevel(), expected: crowdLevel(moment), shops: rooms.value[3] };
}

test("people, windows and shops live in one hour, whatever button is pressed", () => {
  try {
    for (const utc of ["2026-12-26T02:00Z", "2026-12-26T21:30Z", "2026-12-26T10:30Z", "2026-06-24T18:30Z", "2026-06-20T22:20Z"])
      for (const choose of [() => showLight(false), () => showLight(true), () => showLight(false, true), () => showMoment(Date.parse(utc))]) {
        Date.now = at(utc);
        choose();
        const { hour, people, expected, shops } = city();
        assert.equal(shops, openKinds(hour + (Math.floor(Date.now() / 60000) % 60) / 60), utc);
        assert.equal(people, expected);
      }
  } finally { Date.now = real; }
});

test("nobody serves in a shop at four in the morning", () => {
  try {
    Date.now = at("2026-12-26T02:00Z");
    showLight(false);
    const { hour, shops } = city();
    assert.equal(hour, 4);
    assert.equal(shops, 0);
    assert.equal(marketOpen(hour), false);
    // Whoever wants a picture that repeats gets an evening at any hour.
    showLight(false, true);
    assert.equal(city().hour, 19);
    assert(rooms.value[3] & (1 << shopKinds.restaurant));
  } finally { Date.now = real; }
});

test("the windows go on through the night while the button stays pressed", () => {
  try {
    Date.now = at("2026-12-26T17:00Z");
    showLight(false);
    const evening = city().shops;
    Date.now = at("2026-12-27T02:00Z");
    assert.notEqual(city().shops, evening);
  } finally { Date.now = real; }
});

test("snow measured today does not lie on a day in June", () => {
  const now = Date.parse("2026-12-25T10:00Z");
  assert(snowKeeps(now, now));
  assert(snowKeeps(Date.parse("2027-01-20T10:00Z"), now));
  assert(!snowKeeps(Date.parse("2026-06-21T10:00Z"), now));
  assert(!snowKeeps(Date.parse("2026-10-05T10:00Z"), now));
  // A late fall in April stays where it was measured.
  const april = Date.parse("2026-04-20T10:00Z");
  assert(snowKeeps(april, april));
});

test("snow is got ready for in winter air or when the station measures some", async () => {
  const { snowNear } = await import("../season.js"), { kaisaniemi } = await import("../station-cache.mjs");
  const now = Date.parse("2026-12-25T12:00Z"), july = Date.parse("2026-07-10T12:00Z"), read = (reading, at) =>
    kaisaniemi.finish(kaisaniemi.reserve(at), { time: at, ...reading }, at);
  assert(snowNear(now, now));
  assert(!snowNear(july, july));
  // July shown in December, with snow on the ground today.
  assert(!snowNear(july, now));
  read({ t2m: 6 }, now);
  assert(!snowNear(now, now));
  read({ t2m: 3, snow_aws: 4 }, now + 120000);
  assert(snowNear(now + 120000, now + 120000));
});
