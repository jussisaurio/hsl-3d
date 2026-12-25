// One of the quick checks: npm run test:contracts
import assert from "node:assert/strict";
import { mock } from "node:test";
import { createRequire } from "node:module";
const mqtt = createRequire(import.meta.resolve("mqtt"))("mqtt-packet");
import { listenHfp, packetStream } from "../hfp-stream.js";
import { batchReports } from "../hfp-batch.js";

const packet = (obj) => mqtt.generate(obj);
const buffer = (bytes) => Uint8Array.from(bytes).buffer;
const topic = "/hfp/v2/journey/ongoing/vp/bus/1/27/route/2/Töölö";
const payload = JSON.stringify({
  VP: {
    tsi: 12,
    lat: 60.1,
    long: 24.9,
    oper: 1,
    veh: 27,
    desi: "70",
    hdg: 120,
    spd: 5,
    dl: -4,
    drst: 0,
    acc: -0.75,
  },
});
const publish = packet({ cmd: "publish", topic, payload, qos: 0 });
const connected = packet({ cmd: "connack", returnCode: 0 });
const ready = packet({ cmd: "suback", messageId: 1, granted: [0] });
const stream = Buffer.concat([connected, publish, ready, publish]);
function check(parts, expected) {
  const messages = [];
  const read = packetStream((type, data, p, end) =>
    messages.push([type, Buffer.from(data.subarray(p, end))]),
  );
  for (const part of parts) read(buffer(part));
  assert.deepEqual(messages, expected);
}
const expected = [];
packetStream((type, data, p, end) =>
  expected.push([type, Buffer.from(data.subarray(p, end))]),
)(buffer(stream));
assert.deepEqual(
  expected.map((p) => p[0]),
  [32, 48, 144, 48],
);
for (let i = 0; i < stream.length; i++)
  check([stream.subarray(0, i), stream.subarray(i)], expected);
check(
  Array.from(stream, (n) => [n]),
  expected,
);
const many = Buffer.concat(Array(500).fill(stream));
check(
  [many.subarray(0, 1), many.subarray(1)],
  Array(500).fill(expected).flat(),
);
const big = packet({
  cmd: "publish",
  topic,
  payload: Buffer.alloc(50000),
  qos: 0,
});
check([big.subarray(0, 3), big.subarray(3)], [[48, big.subarray(4)]]);
for (const invalid of [
  [48, 128, 128, 128, 1],
  [48, 129, 128, 4],
])
  assert.throws(() => packetStream(() => {})(buffer(invalid)));
assert.throws(() => packetStream(() => {})("text"));

const original = globalThis.WebSocket;
const sockets = [];
globalThis.WebSocket = class {
  sent = [];
  constructor(url, protocol) {
    assert.equal(url, "wss://mqtt.hsl.fi/");
    assert.equal(protocol, "mqtt");
    sockets.push(this);
  }
  send(bytes) {
    this.sent.push(Buffer.from(bytes));
  }
  close() {
    this.closed = true;
  }
  accept(bytes) {
    this.onmessage({ data: buffer(bytes) });
  }
};
mock.timers.enable({ apis: ["setTimeout"] });
const tick = (t) => mock.timers.tick(t);
try {
  const received = [];
  listenHfp(batchReports((rows) => received.push(...structuredClone(rows))));
  const s = sockets[0];
  s.onopen();
  const clientId = s.sent[0].subarray(14).toString();
  assert.match(clientId, /^hsl3d[0-9a-f]{16}$/);
  assert.deepEqual(
    s.sent[0],
    packet({ cmd: "connect", clientId, keepalive: 60, clean: true }),
  );
  s.accept(stream);
  assert.deepEqual(
    s.sent[1],
    packet({
      cmd: "subscribe",
      messageId: 1,
      subscriptions: [{ topic: "/hfp/v2/journey/ongoing/vp/#", qos: 0 }],
    }),
  );
  tick(60);
  assert.deepEqual(
    received,
    Array(2).fill([12, "bus", "1-27", "70", "Töölö", 60.1, 24.9, 120, 5, -4, 0, 0, -0.75, "route"]),
  );
  tick(29940);
  assert.deepEqual(s.sent[2], packet({ cmd: "pingreq" }));
  s.accept(packet({ cmd: "pingresp" }));
  tick(30000);
  assert.deepEqual(s.sent[3], s.sent[2]);
  tick(30000);
  assert(s.closed);
  tick(9999);
  assert.equal(sockets.length, 1);
  tick(1);
  assert.equal(sockets.length, 2);
  tick(9000);
  assert(sockets[1].closed);
  for (const bad of [
    [32, 2, 0, 5],
    [...connected, 144, 3, 0, 1, 128],
    [...connected, ...ready, 48, 2, 0, 20],
  ]) {
    tick(10000);
    const socket = sockets.at(-1);
    socket.onopen();
    socket.accept(bad);
    assert(socket.closed);
  }
  tick(10000);
  const resumed = sockets.at(-1);
  resumed.onopen();
  resumed.accept(stream);
  tick(60);
  assert.equal(received.length, 4);
  resumed.onerror();
  assert.equal(resumed.onclose, null);
} finally {
  mock.timers.reset();
  globalThis.WebSocket = original;
}
console.log(
  "MQTT framing, HSL delivery, heartbeat, timeout and resubscription passed",
);
