import { batchReports } from "./hfp-batch.js";
import { listenHfp } from "./hfp-stream.js";

// Keep both MQTT framing and JSON off the rendering thread.
let events, socket, selected;
const post = (data) => self.postMessage(data);
const batch = batchReports(post, (t, v, id) => events?.position(t, v, id));
listenHfp(
  (topic, message, retained) => {
    if (!events || topic.startsWith("/hfp/v2/journey/ongoing/vp/"))
      batch(topic, message);
    else if (!retained) events.publish(topic, message);
  },
  {
    connected(s) {
      socket = s;
      events?.connected(s);
    },
    disconnected() {
      socket = null;
      events?.disconnected();
    },
    ack(...args) {
      events?.ack(...args);
    },
  },
);
self.onmessage = async ({ data }) => {
  selected = data;
  if (events || !data) return events?.select(data);
  try {
    const { hfpEvents } = await import("./hfp-events.js");
    if (selected !== data) return;
    events = hfpEvents(post);
    if (socket) events.connected(socket);
    events.select(data);
  } catch {
    if (selected === data) post({ token: data.token, status: "unavailable" });
  }
};
