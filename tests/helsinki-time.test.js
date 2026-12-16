import assert from "node:assert/strict";
import { localHour, timeText } from "../helsinki-time.js";
const reference = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
  timeZone: "Europe/Helsinki",
});
for (const date of [
  "2026-03-29T01:00Z",
  "2026-10-25T01:00Z",
  "2026-12-31T22:00Z",
]) {
  const at = Date.parse(date);
  for (let offset = -3600001; offset <= 3600001; offset += 999) {
    const ms = at + offset;
    assert.equal(timeText(ms), reference.format(ms));
  }
}
const { timeText: seeded, seedHours: insert } =
  await import("../helsinki-time.js?seeded");
const ms = Date.parse("2026-12-13T23:59:59Z");
insert([localHour(ms)]);
const original = Intl.DateTimeFormat;
try {
  Intl.DateTimeFormat = function () {
    throw Error("unexpected Intl initialization");
  };
  assert.equal(seeded(ms), "01:59:59");
} finally {
  Intl.DateTimeFormat = original;
}
assert.equal(localHour(ms).day, 1);
console.log("Helsinki formatter matches DST, midnight and worker-seeded hours");
