// Start at the island before Suomenlinna II departs for Kauppatori.
// node tools/record-quay.js /tmp/quay
import mqtt from "mqtt";
import { createWriteStream } from "node:fs";

const prefix = process.argv[2];
if (!prefix) throw Error("Supply a new output prefix");
const hfp = createWriteStream(prefix + ".hfp", { flags: "wx" });
const ais = createWriteStream(prefix + ".ais", { flags: "wx" });
const client = mqtt.connect("wss://mqtt.hsl.fi/");
client.on("connect", () =>
  client.subscribe(
    ["ferry", "tram"].map(
      (mode) => "/hfp/v2/journey/ongoing/vp/" + mode + "/#",
    ),
  ),
);
client.on("error", (err) => console.error(err.message));
const seen = new Map();
client.on("message", (topic, bytes) => {
  const t = topic.split("/"),
    v = JSON.parse(bytes).VP;
  if (!v?.lat || !v.long || !v.desi) return;
  if (
    t[6] === "tram" &&
    (v.desi !== "2" ||
      v.lat < 60.161 ||
      v.lat > 60.179 ||
      v.long < 24.932 ||
      v.long > 24.97)
  )
    return;
  const id = v.oper + "-" + v.veh;
  if (v.tsi <= seen.get(id)) return;
  seen.set(id, v.tsi);
  const row = [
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
  ];
  hfp.write(JSON.stringify(row) + "\n");
});
const ship = mqtt.connect("wss://meri.digitraffic.fi/mqtt", {
  protocolVersion: 4,
});
ship.on("connect", () => ship.subscribe("vessels-v2/230985490/location"));
ship.on("error", (err) => console.error(err.message));
ship.on("message", (_, bytes) =>
  ais.write(JSON.stringify(JSON.parse(bytes)) + "\n"),
);
setTimeout(
  () => {
    client.end(true);
    ship.end(true);
  },
  45 * 60 * 1000,
);
