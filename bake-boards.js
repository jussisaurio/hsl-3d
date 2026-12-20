import fs from "node:fs";
const read = (p) => JSON.parse(fs.readFileSync("public/" + p));
const routes = new Map();
for (const name of fs.readdirSync("public/routes")) {
  if (!/^(bus|tram).*\.json$/.test(name)) continue;
  for (const { to, stops } of read("routes/" + name)) {
    if (!stops) continue;
    for (let i = 0; i < stops.length - 1; i++) {
      const [lat, lon, label] = stops[i];
      const x = 1216 * ((lon / 360) * 16384 + 8192 - 9327),
        z =
          1216 *
          (8192 * (1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI) -
            4742);
      const id = name.slice(0, -5) + "|" + label;
      if (!routes.has(id)) routes.set(id, []);
      routes.get(id).push({ x, z, to, stops, i });
    }
  }
}
const boards = {};
for (const [x, z, , flags, code, label, lines] of read("stops.json")) {
  if (!(flags & 2)) continue;
  const details = [];
  for (const line of lines.split(" ", 7)) {
    const group = routes.get((flags & 1 ? "tram" : "bus") + line + "|" + label);
    if (!group) continue;
    let best = null,
      dist = 13;
    for (const item of group) {
      const d = Math.hypot(item.x - x, item.z - z);
      if (
        d < dist ||
        (best &&
          Math.abs(d - dist) < 0.01 &&
          item.stops.length - item.i > best.stops.length - best.i)
      ) {
        dist = d;
        best = item;
      }
    }
    if (best)
      details.push([
        line,
        best.to,
        ...best.stops.slice(best.i + 1, best.i + 9).map((a) => a[2]),
      ]);
  }
  if (details.length) boards[code] = details;
}
const words = new Map();
for (const [id, lines] of Object.entries(boards)) {
  boards[id] = lines.map((route, i) =>
    route.slice(0, i === 0 ? 10 : 2).map((text) => {
      if (!words.has(text)) words.set(text, words.size);
      return words.get(text);
    }),
  );
}
fs.writeFileSync(
  "public/stop-boards.json",
  JSON.stringify({ words: [...words.keys()], boards }),
);
console.log(Object.keys(boards).length, "shelters with onward stop sequences");
