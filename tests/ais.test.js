import { test } from "node:test";
import assert from "node:assert/strict";
import {
  freshAIS,
  aisMetadata,
  aisLocation,
  discoverAIS,
  maxVessels,
} from "../ais-data.js";
import { startAIS } from "../ais-feed.js";
const time = 1797579978,
  mmsi = 230713000;
const pos = {
  time,
  sog: 14.5,
  cog: 6.5,
  navStat: 0,
  heading: 6,
  lat: 60.16,
  lon: 24.96,
};
function feature(id = mmsi, t = time) {
  return {
    geometry: { coordinates: [pos.lon, pos.lat] },
    properties: {
      ...pos,
      time: undefined,
      mmsi: id,
      timestamp: 33,
      timestampExternal: t * 1000,
    },
  };
}
test("REST and MQTT agree on location, knots, dimensions and timestamp units", () => {
  const [v] = discoverAIS(
    { features: [feature(), feature(mmsi, time - 1)] },
    time,
  );
  assert.deepEqual(v, aisLocation(pos, mmsi));
  assert.equal(v.time, time);
  assert.equal(v.speed, (14.5 * 1852) / 3600);
  assert.equal(v.status, 0);
  const p = { name: "VIKING CINDERELLA", timestamp: time * 1000 };
  const meta = aisMetadata(
    { ...p, refA: 23, refB: 166, refC: 17, refD: 17, type: 60 },
    mmsi,
  );
  assert.deepEqual(
    meta,
    aisMetadata({
      ...p,
      mmsi,
      referencePointA: 23,
      referencePointB: 166,
      referencePointC: 17,
      referencePointD: 17,
      shipType: 60,
    }),
  );
  assert.equal(meta.length, 189);
  assert.equal(meta.width, 34);
  assert.equal(meta.time, time);
  assert.equal(aisMetadata({ ...p, mmsi }, 230994870), undefined);
  assert.equal(aisMetadata({ ...p, refA: 16, refB: 0 }, mmsi).length, null);
});
test("reject invalid reports, AIS sentinels, out-of-area vessels and stale tracks", () => {
  const p = aisLocation(
    { ...pos, heading: 511, cog: 360, sog: 102.3, navStat: 15 },
    mmsi,
  );
  for (const key of ["speed", "heading", "course", "status"])
    assert.equal(p[key], null);
  assert.equal(aisLocation({ ...pos, lon: 25.5 }, mmsi), undefined);
  assert.equal(aisLocation({ ...pos, lat: null }, mmsi), undefined);
  assert.equal(aisLocation(pos, 0), undefined);
  assert.equal(freshAIS(p, time + 121), false);
  assert.equal(freshAIS({ ...p, speed: 0 }, time + 350), true);
  assert.equal(freshAIS({ ...p, speed: 0 }, time + 361), false);
  assert.equal(freshAIS(p, time - 1), false);
  assert.deepEqual(
    discoverAIS(
      {
        features: [null, feature(mmsi, time - 1800), feature(mmsi, time + 20)],
      },
      time,
    ),
    [],
  );
  assert.equal(
    discoverAIS(
      { features: Array.from({ length: 200 }, (_, i) => feature(mmsi + i)) },
      time,
    ).length,
    maxVessels,
  );
});
test("single local subscription, deduplication, response ordering, reconnection cooldown and cleanup", async (t) => {
  t.mock.timers.enable({ apis: ["Date", "setTimeout"], now: time * 1000 });
  const requests = [],
    sockets = [],
    fixes = [],
    meta = [],
    status = [];
  const actual = globalThis.WebSocket;
  t.after(() => (globalThis.WebSocket = actual));
  globalThis.WebSocket = class {
    sent = [];
    readyState = 1;
    constructor() {
      sockets.push(this);
    }
    send(bytes) {
      this.sent.push(bytes);
    }
    close() {
      this.readyState = 3;
    }
    message(bytes) {
      this.onmessage({ data: Uint8Array.from(bytes).buffer });
    }
    handshake() {
      this.onopen();
      this.message([32, 2, 0, 0, 144, 3, 0, 1, 0]);
    }
    publish(id, p) {
      const key = new TextEncoder().encode("vessels-v2/" + id + "/location");
      const body = [
        0,
        key.length,
        ...key,
        ...new TextEncoder().encode(JSON.stringify(p)),
      ];
      this.message([
        48,
        ...(body.length >= 128
          ? [(body.length & 127) | 128, body.length >> 7]
          : [body.length]),
        ...body,
      ]);
    }
  };
  t.mock.method(globalThis, "fetch", async (url, options) => {
    requests.push(url);
    assert.equal(options.credentials, "omit");
    return Response.json(
      url.includes("/locations?")
        ? { features: [feature()] }
        : { mmsi, timestamp: time * 1000, name: "Viking" },
    );
  });
  const settle = () => new Promise((r) => setImmediate(r));
  const dispose = startAIS({
    onLocation: (p) => fixes.push(p),
    onMetadata: (p) => meta.push(p),
    onStatus: (s) => status.push(s),
  });
  await settle();
  assert.equal(requests.length, 2);
  assert.equal(meta[0].name, "Viking");
  const ws = sockets[0];
  ws.handshake();
  assert(
    new TextDecoder().decode(ws.sent[1]).includes("vessels-v2/" + mmsi + "/+"),
  );
  t.mock.timers.tick(1000);
  ws.publish(mmsi, { ...pos, time: time + 1 });
  ws.publish(mmsi, pos);
  ws.publish(mmsi + 1, pos);
  assert.deepEqual(
    fixes.map((f) => f.time),
    [time, time + 1],
  );
  assert.equal(status.at(-1), "stream");
  ws.onclose();
  t.mock.timers.tick(14999);
  assert.equal(sockets.length, 1);
  t.mock.timers.tick(1);
  assert.equal(sockets.length, 2);
  sockets[1].handshake();
  dispose();
  assert.deepEqual(
    sockets[1].sent.map((p) => p[0]),
    [16, 130, 162, 224],
  );
  const cached=[];
  const again=startAIS({onLocation:()=>{}, onMetadata:p=>cached.push(p)});
  assert.equal(cached[0].name,"Viking");
  assert.equal(requests.length,2);
  again();
  t.mock.timers.tick(120000);
  await settle();
  assert.equal(sockets.length, 2);
  assert.equal(requests.length, 2);
});
