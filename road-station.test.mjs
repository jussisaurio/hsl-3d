import { test } from "node:test";
import assert from "node:assert/strict";
import { probes, roadReader } from "./road-station.mjs";
const now = Date.parse("2026-12-18T09:41:38Z");
const sensor = (name, value, description) => ({
  stationId: 1002,
  name,
  value,
  unit: description ? "***" : "°C",
  sensorValueDescriptionEn: description,
  measuredTime: new Date(now).toISOString(),
});
const data = {
  id: 1002,
  sensorValues: [
    sensor("TIE_1", 0.6),
    sensor("TIE_2", 0.6),
    sensor("KELI_1", 4, "Wet and salty"),
    sensor("KELI_2", 1, "Dry"),
  ],
};
test("Each probe stays independent, fresh and local", () => {
  const rows = probes(data, now);
  assert.deepEqual(
    rows.map((x) => x.description),
    ["Wet and salty", "Dry"],
  );
  assert.deepEqual(
    rows.map((x) => x.temp),
    [0.6, 0.6],
  );
  assert.deepEqual(probes(data, now - 1), []);
  assert.deepEqual(probes(data, now + 900001), []);
  assert.deepEqual(probes({ ...data, id: 1001 }, now), []);
  assert.deepEqual(probes({ id: 1002, sensorValues: [null] }, now), []);
  const partial = structuredClone(data);
  partial.sensorValues[2].stationId = 1071;
  partial.sensorValues[1].measuredTime = new Date(now - 1).toISOString();
  const remaining = probes(partial, now);
  assert.equal(remaining.length, 1);
  assert.equal(remaining[0].n, 2);
  assert.equal(remaining[0].temp, null);
});
test("Read only on demand, cache, honour backoff and reject stale readings", async () => {
  let t = now,
    count = 0;
  const read = roadReader(
    async (url, options) => {
      count++;
      assert.equal(
        url,
        "https://tie.digitraffic.fi/api/weather/v1/stations/1002/data",
      );
      assert.equal(options.credentials, "omit");
      return count === 2
        ? new Response("", { status: 429, headers: { "retry-after": "600" } })
        : Response.json(data);
    },
    () => t,
  );
  const signal = new AbortController().signal;
  assert.equal(count, 0);
  assert.equal((await read(signal)).length, 2);
  await read(signal);
  assert.equal(count, 1);
  t += 90000;
  await assert.rejects(read(signal));
  t += 100000;
  await read(signal);
  assert.equal(count, 2);
  t += 900000;
  assert.deepEqual(await read(signal), []);
  assert.equal(count, 3);
});
