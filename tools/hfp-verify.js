// Optional network diagnostic. Decode the same public HSL WebSocket
// messages twice, retaining no positions after each comparison.
import { createRequire } from "node:module";
import { listenHfp } from "../hfp-stream.js";
const mqtt = createRequire(import.meta.resolve("mqtt"))("mqtt-packet");
const reference = mqtt.parser();
const expected = [];
let received = 0,
  pings = 0,
  sockets = 0;
reference.on("packet", (p) => {
  if (p.cmd === "publish") expected.push([p.topic, p.payload.toString()]);
  if (p.cmd === "pingresp") pings++;
});
globalThis.WebSocket = class extends WebSocket {
  constructor(...args) {
    super(...args);
    sockets++;
    this.addEventListener("message", (e) =>
      reference.parse(Buffer.from(e.data)),
    );
  }
};
let mismatch = false;
listenHfp((topic, text) => {
  const pair = expected.shift();
  if (!pair || pair[0] !== topic || pair[1] !== text) mismatch = true;
  received++;
});
const start = Date.now();
setInterval(() => {
  console.log({ received, pings, sockets });
  if (
    mismatch ||
    expected.length ||
    sockets !== 1 ||
    Date.now() - start > 80000
  )
    process.exit(1);
  if (pings >= 2 && received > 1000) process.exit(0);
}, 5000);
