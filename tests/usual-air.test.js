import test from "node:test";
import assert from "node:assert/strict";
import { clothing, usualAir } from "../domain/usual-air.js";
import { localHour } from "../helsinki-time.js";

const air = (ms) => usualAir(ms, localHour(ms).h);
const dress = (utc) => clothing(air(Date.parse(utc)));

test("people dress for the month and the hour when no thermometer answers", () => {
  // Below 0.3 most wear a T-shirt, below 0.22 some wear shorts.
  assert(dress("2026-07-15T12:00Z") < 0.05);
  assert(dress("2026-06-21T11:00Z") < 0.15);
  const morning = dress("2026-09-14T05:10Z"), afternoon = dress("2026-09-14T12:00Z");
  assert(morning > 0.27 && morning < 0.45, "September morning " + morning);
  assert(afternoon < morning - 0.05);
  assert(dress("2026-01-20T10:00Z") > 0.85);
  assert(dress("2026-12-24T13:30Z") > 0.8);
});

test("the usual air changes little from one hour or day to the next", () => {
  let last = air(Date.parse("2026-01-01T00:00Z"));
  for (let h = 1; h <= 366 * 24; h++) {
    const next = air(Date.parse("2026-01-01T00:00Z") + h * 3600000);
    assert(Math.abs(next - last) < 1.2, h + ": " + last + " to " + next);
    last = next;
  }
});
