import mqtt from "mqtt";
import fs from "node:fs";
const client = mqtt.connect("wss://mqtt.hsl.fi/"),
  frames = [],
  seen = new Map();
client.on("connect", () => client.subscribe("/hfp/v2/journey/ongoing/vp/#"));
client.on("message", (topic, message) => {
  const v = JSON.parse(message).VP,
    t = topic.split("/"),
    id = v.oper + "-" + v.veh;
  if (
    !v.desi ||
    v.lat < 60.07 ||
    v.lat > 60.41 ||
    v.long < 24.44 ||
    v.long > 25.31 ||
    v.tsi - seen.get(id) < 3
  )
    return;
  seen.set(id, v.tsi);
  frames.push([
    v.tsi,
    t[6],
    id,
    v.desi,
    t[11],
    v.lat,
    v.long,
    v.hdg,
    v.spd,
    v.dl,
  ]);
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
