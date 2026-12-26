// node bake-house-paint.js
// Gives each mapped house its paint and writes it into props/finishes.json: the
// family stays, the second half of the code names one of the seven paints in
// house-paint.js. Chosen by the register extract and the survey photographs.
// Run it after bake:finishes, and when the footprints or the paints change.
// Then run bake-yards.js: a paint decides on the style of some houses, and so
// on where their doors are.
import "./tools/in-turn.js";
import { alphabet, familyCount } from "./building-style.js";
import { buildingRegister } from "./building-register.js";
import { knownUses, photograph, surveySheet, tileLayers } from "./building-survey.js";
import { localTile, tileSize } from "./domain/grid.js";
import { choosePaint, finishCode, luma } from "./house-paint.js";
import { readTopic, saveTopic } from "./tile-props.js";
import { houseBehind, segmentWalls, wallLook } from "./wall-frames.js";

const tiles = await knownUses(), finishes = readTopic("finishes");
const looks = await relativeLooks(), houses = new Map();
for (const [key, list] of tiles) for (const h of list) {
  const family = alphabet.indexOf(finishes[key][h.id]) % familyCount, r = h.record;
  const house = houses.get(h.building) ?? { family, area: 0, height: 0, parts: [], near: new Set(),
    year: +(r?.c_valmpvm?.slice(0, 4) ?? 0), material: +(r?.c_julkisivu ?? 0), storeys: r?.i_kerrlkm ?? 0 };
  if (h.area > house.area) Object.assign(house, { family, area: h.area });
  house.height = Math.max(house.height, h.height);
  house.parts.push(h);
  houses.set(h.building, house);
}
touching();
// The largest first: the small ones between them give way.
const chosen = new Map(), counts = {};
for (const [id, h] of [...houses].sort((a, b) => b[1].area - a[1].area || a[0] - b[0])) {
  const taken = new Set([...h.near].filter((n) => houses.get(n).family === h.family && chosen.has(n)).map((n) => chosen.get(n)));
  const paint = choosePaint(h.family, h, looks.get(id), taken);
  chosen.set(id, paint);
  (counts[h.family] ??= Array(7).fill(0))[paint]++;
}
for (const [key, list] of tiles) if (list.length) {
  const codes = [...finishes[key]];
  for (const h of list) codes[h.id] = alphabet[finishCode(alphabet.indexOf(codes[h.id]) % familyCount, chosen.get(h.building))];
  finishes[key] = codes.join("");
}
saveTopic("finishes", finishes);
console.table(counts);
console.log(houses.size, "houses,", looks.size, "with a photograph");

// Shade and sun differ more than any two paints. So each wall counts against
// the median of all walls of the city that face the same way.
async function relativeLooks() {
  const ways = 16, bins = Array.from({ length: ways }, () => []), looks = new Map();
  for (const [key, list] of tiles) {
    const [a, b] = localTile(key), at = buildingRegister(tileLayers(key).building);
    for (let i = 0, sheet; (sheet = surveySheet(key, i)); i++) {
      const image = await photograph(key, i);
      for (const wall of segmentWalls(sheet).walls) {
        if (wall.area < 12) continue;
        const house = houseBehind(wall, (x, z) => at(x - a * tileSize, z - b * tileSize)), look = house && wallLook(wall, sheet, image);
        if (!look) continue;
        const way = Math.floor(((Math.atan2(-wall.tx, wall.tz) / Math.PI / 2 + 1.5) * ways) % ways);
        bins[way].push({ id: list[house.id].building, area: wall.area, level: luma(look.mean), warm: (look.mean[0] - look.mean[2]) / luma(look.mean) });
      }
    }
  }
  const middle = (list) => list.sort((a, b) => a - b)[list.length >> 1];
  for (const bin of bins) {
    const level = middle(bin.map((w) => w.level)), warm = middle(bin.map((w) => w.warm));
    for (const w of bin) {
      const sum = looks.get(w.id) ?? { area: 0, level: 0, warm: 0 };
      sum.area += w.area;
      sum.level += w.area * Math.log(w.level / level);
      sum.warm += w.area * (w.warm - warm);
      looks.set(w.id, sum);
    }
  }
  for (const [id, { area, level, warm }] of looks)
    if (area < 60) looks.delete(id); else looks.set(id, { level: Math.exp(level / area), warm: warm / area });
  return looks;
}

// Houses whose outlines come within two metres of each other.
function touching() {
  const cells = new Map(), size = 2, name = (x, z) => Math.floor(x / size) * 1e5 + Math.floor(z / size);
  for (const [id, h] of houses) for (const { rings } of h.parts) for (const ring of rings) for (let i = 1; i < ring.length; i++) {
    const [a, b] = ring[i - 1], [c, d] = ring[i], steps = Math.ceil(Math.hypot(c - a, d - b));
    for (let k = 0; k <= steps; k++) {
      const at = name(a + (c - a) * k / (steps || 1), b + (d - b) * k / (steps || 1));
      if (!cells.has(at)) cells.set(at, new Set());
      cells.get(at).add(id);
    }
  }
  for (const ids of cells.values()) for (const a of ids) for (const b of ids) if (a !== b) houses.get(a).near.add(b);
}
