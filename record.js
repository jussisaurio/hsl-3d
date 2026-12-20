import { hfpReport } from "./hfp-batch.js";
import mqtt from "mqtt";
import fs from "node:fs";
const client = mqtt.connect("wss://mqtt.hsl.fi/"),
  frames = [],
  seen = new Map();
client.on("connect", () => client.subscribe("/hfp/v2/journey/ongoing/vp/#"));
client.on("message", (topic, message) => {
  const row = hfpReport(topic, message);
  if (!row) return;
  const [time, , id, , , lat, lon] = row;
  if (lat < 60.07 || lat > 60.41 || lon < 24.44 || lon > 25.31 ||
      time - seen.get(id) < 3) return;
  seen.set(id, time);
  frames.push(row);
});
setTimeout(() => {
  if (frames.length > 500)
    fs.writeFileSync(
      "public/replay.json",
      JSON.stringify(frames.sort((a, b) => a[0] - b[0])),
    );
  console.log(frames.length, seen.size);
  client.end(true);
}, 121000);
