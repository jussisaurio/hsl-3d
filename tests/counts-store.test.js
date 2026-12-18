import test from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { CountDays, estimateIPs } from "../counts-store.js";

function fixture(t) {
  const db = new DatabaseSync(":memory:");
  t.after(() => db.close());
  const storage = {
    sql: {
      exec(query, ...args) {
        const rows = db
          .prepare(query)
          .all(
            ...args.map((value) =>
              value instanceof ArrayBuffer ? new Uint8Array(value) : value,
            ),
          );
        return { toArray: () => rows };
      },
    },
    async setAlarm(time) {
      this.alarm = time;
    },
  };
  let days = new CountDays(storage);
  return {
    storage,
    restart() {
      days = new CountDays(storage);
    },
    alarm: () => days.alarm(),
    state: () => storage.sql.exec("SELECT * FROM ip_day").toArray(),
    read: async () =>
      (await days.fetch(new Request("https://internal/"))).json(),
    async post(ip, batch = ["loads"]) {
      const body = JSON.stringify(batch);
      const headers = { "Content-Length": String(Buffer.byteLength(body)) };
      if (ip) headers["X-Count-Address"] = ip;
      return (
        await days.fetch(
          new Request("https://internal/", { method: "POST", body, headers }),
        )
      ).status;
    },
  };
}

test("only valid loads with an address contribute, including across restart", async (t) => {
  const now = Date.parse("2026-01-02T18:00Z");
  t.mock.method(Date, "now", () => now);
  const f = fixture(t);
  const ip = "2001:db8::1";
  assert.equal(await f.post(ip, ["loads", "loads"]), 400);
  await f.post(ip, ["walk"]);
  await f.post(null);
  assert.deepEqual(f.state(), []);
  await Promise.all(Array.from({ length: 10 }, () => f.post(ip)));
  f.restart();
  await f.post(ip);
  assert.deepEqual(await f.read(), [
    {
      date: "2026-01-02",
      loads: 12,
      walk: 1,
      uniqueIPsEstimate: 1,
      ipCountStartedUTC: new Date(now).toISOString(),
    },
  ]);
  assert.equal(f.state()[0].bits.length, 8192);
  assert.equal(f.state()[0].occupied, 1);
});

test("rollover replaces stale state even if the alarm ran late", async (t) => {
  let now = Date.parse("2026-01-01T23:59Z");
  t.mock.method(Date, "now", () => now);
  const f = fixture(t);
  await f.post("192.0.2.1");
  const key = f.state()[0].secret;
  now += 60000;
  assert.equal(f.storage.alarm, now);
  await f.post("192.0.2.1");
  assert.equal(f.state().length, 1);
  assert.notDeepEqual(f.state()[0].secret, key);
  assert.deepEqual(
    (await f.read()).map((row) => row.uniqueIPsEstimate),
    [1, 1],
  );
  now += 86400000;
  await f.alarm();
  assert.deepEqual(f.state(), []);
  now += 28 * 86400000;
  await f.alarm();
  assert.equal((await f.read()).length, 1);
  now += 86400000;
  await f.alarm();
  assert.deepEqual(await f.read(), []);
});

test("distinct loads are estimated with collision correction", async (t) => {
  t.mock.method(Date, "now", () => Date.parse("2026-02-01T12:00Z"));
  const f = fixture(t);
  for (let i = 0; i < 512; i++)
    await f.post("2001:db8::" + (i + 1).toString(16));
  const [row] = await f.read();
  assert.ok(row.uniqueIPsEstimate > 490 && row.uniqueIPsEstimate <= 512);
  assert.equal(estimateIPs(32768, 50000), 45426);
  assert.equal(estimateIPs(65536, 100000), 100000);
});
