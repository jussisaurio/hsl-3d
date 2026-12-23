import { test } from "node:test";
import assert from "node:assert/strict";
import { chillSea, dateSea, seaIce } from "../sea-winter.js";

const on = (date) => { dateSea(Date.parse(date + "T12:00:00Z")); return seaIce.value; };

test("sheltered water freezes by the calendar, without a jump at New Year", () => {
  assert.equal(on("2026-07-01"), 0);
  assert.equal(on("2026-11-20"), 0);
  assert(on("2026-12-23") > 0.2 && on("2026-12-23") < 0.5);
  assert(Math.abs(on("2026-12-31") - on("2027-01-01")) < 0.04);
  assert.equal(on("2027-02-10"), 1);
  assert.equal(on("2027-05-01"), 0);
});

test("a thaw opens the ice again and a missing reading changes nothing", () => {
  on("2027-02-10");
  assert.equal(chillSea(undefined), false);
  assert.equal(chillSea(8), true);
  assert(seaIce.value < 0.4);
  assert.equal(chillSea(-3), true);
  assert.equal(seaIce.value, 1);
});
