import "./tools/in-turn.js";
import { buildingFootprints } from "./building-footprints.js";
import { localTile } from "./domain/grid.js";
import { polled, registerLookup, vote, winner } from "./register-lookup.js";
// Join Helsinki's open building register to the map offline. Nothing
// identifying an address, household or person goes into the app.
import {
  readFileSync as read,
  writeFileSync as save,
  readdirSync as ls,
} from "node:fs";
import { VectorTile } from "@mapbox/vector-tile";
import { PbfReader } from "pbf";
import { readTopic, saveTopic } from "./tile-props.js";
import { fitWalls } from "./wall-height.js";
import { buildingStyle, alphabet, familyCount } from "./building-style.js";

const find = await registerLookup(process.argv[2]);
const stats = {},
  distinct = new Set();
function classify(kind, votes, x, z, h) {
  const counts = (stats[kind] ??= {
    total: 0,
    matched: 0,
    material: 0,
    styles: Array(familyCount).fill(0),
  });
  counts.total++;
  const match = winner(votes);
  if (match) counts.matched++;
  if (match && kind === "footprints") distinct.add(match.tietopalvelu_id);
  if (+match?.c_julkisivu > 0 && +match.c_julkisivu < 7) counts.material++;
  const style = buildingStyle(match, x, z, h);
  counts.styles[style % familyCount]++;
  return alphabet[style];
}
// The register numbers its records anew from time to time, and the shade of a
// house hangs on that number. Keep the shade as long as the family stays.
// Run bake-house-paint.js afterwards: it chooses the paints of mapped houses.
function keepShades(codes, before) {
  if (before?.length !== codes.length) return codes;
  return [...codes].map((c, i) => alphabet.indexOf(c) % familyCount === alphabet.indexOf(before[i]) % familyCount ? before[i] : c).join("");
}
// A survey rebake can reorder components without changing their count.
// Refit every supplied page. Leave other districts and vector tiles alone.
const selected = new Set(process.argv.slice(3));
if (!selected.size) bakeFootprints();
function bakeFootprints() {
  const styles = {}, tops = readTopic("heights"), before = readTopic("finishes");
  for (const file of ls("public/tiles").sort()) {
    if (!file.endsWith(".pbf")) continue;
    const key = file.slice(0, -4),
      [a, b] = localTile(key);
    const layer = new VectorTile(new PbfReader(read("public/tiles/" + file)))
      .layers.building;
    let codes = "";
    for (const house of buildingFootprints(layer, { heights: tops[key] })) {
      const { votes, x, z } = polled(find, house, a, b);
      codes += classify("footprints", votes, x, z, house.height);
    }
    if (codes) styles[key] = keepShades(codes, before[key]);
  }
  saveTopic("finishes", styles);
}
for (const dir of selected.size ? ["detail/"] : ["", "detail/"]) {
  const before = JSON.parse(read((dir ? "detail" : "survey") + "-styles.json")), table = selected.size ? { ...before } : {};
  for (const file of ls("public/city/" + dir).sort()) {
    if (!file.endsWith(".bin")) continue;
    if (selected.size) {
      const key = file.slice(0, -4);
      if (!selected.has(key)) continue;
      delete table[key];
    }
    const bytes = read("public/city/" + dir + file);
    const v = new Float32Array(
      bytes.buffer,
      bytes.byteOffset,
      bytes.byteLength / 4,
    );
    const groups = new Map();
    fitWalls(v, (i, g) => {
      if (!groups.has(g)) groups.set(g, { votes: new Map(), x: 0, z: 0, n: 0 });
      const row = groups.get(g);
      let x = 0,
        z = 0;
      for (let j = i * 15; j < i * 15 + 15; j += 5) {
        x += v[j] / 3;
        z += v[j + 2] / 3;
      }
      row.x += x;
      row.z += z;
      row.n++;
      // Survey walls lie along the footprint boundary. Sample both sides.
      let p = find(x, z);
      for (const [dx, dz] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ])
        p ??= find(x + dx, z + dz);
      vote(row.votes, p, 1);
    });
    let codes = "";
    for (const [g, { votes, x, z, n }] of groups)
      codes += classify(
        dir ? "detail" : "survey",
        votes,
        x / n,
        z / n,
        g.max - g.min,
      );
    if (codes) table[file.slice(0, -4)] = keepShades(codes, before[file.slice(0, -4)]);
  }
  save(
    (dir ? "detail" : "survey") + "-styles.json",
    JSON.stringify(table, Object.keys(table).sort(), 2) + "\n",
  );
}
console.log(
  stats,
  distinct.size,
  "distinct registered buildings matched to vector polygons",
);
