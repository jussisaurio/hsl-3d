import { batchReports } from "./hfp-batch.js";
import mqtt from "mqtt";

// The broker sends a WebSocket frame per vehicle update. Keep both MQTT
// framing and JSON off the rendering thread. A 60 ms batch fits well
// inside the existing three-second display buffer.
const client = mqtt.connect("wss://mqtt.hsl.fi/", {
  reconnectPeriod: 10000,
  connectTimeout: 9000,
});
client.on("connect", () => client.subscribe("/hfp/v2/journey/ongoing/vp/#"));
client.on(
  "message",
  batchReports((rows) => self.postMessage(rows)),
);
