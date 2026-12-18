import { test } from "node:test";
import assert from "node:assert/strict";
import { timeline, freshBoard } from "../port-calls.js";
test("A future arrival or departure never appears confirmed, including within source skew tolerance", () => {
  const now = Date.now(),
    call = { ata: now + 30000, atd: now + 45000, name: "Vessel" };
  assert.deepEqual(timeline([call], now), []);
  assert.deepEqual(
    timeline([call], now + 30000).map((e) => e.time),
    [call.ata],
  );
  assert.equal(
    freshBoard({ checked: now, sourceTime: now + 60001 }, now),
    false,
  );
});
