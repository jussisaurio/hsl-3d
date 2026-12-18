// Optional bounded public HFP diagnostic. Keep only the selected vehicle
// and aggregate counts. No stored positions or event payloads.
import { listenHfp } from "../hfp-stream.js";
import { hfpEvents } from "../hfp-events.js";
import { batchReports } from "../hfp-batch.js";
import { priorityDisplay, sharedRadio } from "../cab-radio.js";
let target, send, reading;
const counters = {};
const events = hfpEvents((packet) => {
  const key = packet.event?.kind || packet.status;
  counters[key] = (counters[key] || 0) + 1;
  send?.(packet);
});
const radio = sharedRadio((v, line, update) => {
  send = update;
  events.select({ ...v, line, token: 1 });
  return () => {
    send = null;
    events.select(null);
  };
});
const display = priorityDisplay(radio, new EventTarget());
const batch = batchReports(
  () => {},
  (t, v, id) => {
    if (!target && t[6] === "tram" && v.spd >= 3) {
      target = { mode: t[6], id, line: v.desi };
      display(target, Date.now() / 1000 - 3);
    }
    events.position(t, v, id);
  },
);
listenHfp((topic, m, retained) => {
  if (topic.startsWith("/hfp/v2/journey/ongoing/vp/")) {
    if (topic.includes("/tram/")) batch(topic, m);
  } else if (!retained) events.publish(topic, m);
}, events);
setInterval(() => {
  if (!target) return;
  const latest = display(target, Date.now() / 1000 - 3);
  if (latest !== reading) {
    reading = latest;
    console.log(reading?.label || "cleared");
  }
}, 250);
setTimeout(() => {
  display(null, Date.now() / 1000);
  console.log(counters);
  process.exit(counters.listening ? 0 : 1);
}, 45000);
