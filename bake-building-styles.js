import { projectMercator, mercatorBounds } from "./domain/mercator.js";
import { bundledBounds } from "./domain/map-source.js";
import { tileSize, localTile } from "./domain/grid.js";
// Join Helsinki's open building register to the map offline. Nothing
// identifying an address, household or person goes into the app.
import {
  readFileSync as read,
  writeFileSync as save,
  readdirSync as ls,
} from "node:fs";
import { VectorTile, classifyRings } from "@mapbox/vector-tile";
import { PbfReader } from "pbf";
import earcut from "earcut";
import { fitWalls } from "./wall-height.js";
import { buildingStyle, alphabet } from "./building-style.js";

const bbox = mercatorBounds(bundledBounds).map(Math.round).join(",");
const url =
  "https://kartta.hel.fi/ws/geoserver/avoindata/wfs?service=WFS&version=2.0.0&request=GetFeature&typeNames=avoindata:Rakennukset_alue_rekisteritiedot&outputFormat=application/json&srsName=EPSG:3857&propertyName=geom,c_julkisivu,c_rakeaine,c_kayttark,c_valmpvm,i_kerrlkm&bbox=" + bbox + ",EPSG:3857&count=90000";
const data = process.argv[2]
  ? JSON.parse(read(process.argv[2]))
  : await (await fetch(url)).json();
if (
  data.numberMatched !== data.features.length ||
  !data.crs.properties.name.endsWith("3857")
)
  throw Error("Incomplete building register");
const grid = new Map();
const cell = (x, z) => Math.floor(x / 32) + 4096 * Math.floor(z / 32);
for (const { geometry, properties: p } of data.features) {
  if (
    !geometry ||
    !(
      p.c_valmpvm ||
      p.c_julkisivu ||
      p.c_kayttark ||
      p.c_rakeaine ||
      p.i_kerrlkm
    )
  )
    continue;
  for (const poly of geometry.type === "Polygon"
    ? [geometry.coordinates]
    : geometry.coordinates) {
    const rings = poly.map((ring) =>
      ring.map(([x, z]) => projectMercator(x, z)),
    );
    const x = rings[0].map((a) => a[0]),
      z = rings[0].map((a) => a[1]);
    const record = { rings, p };
    for (
      let a = Math.floor(Math.min(...x) / 32);
      a <= Math.floor(Math.max(...x) / 32);
      a++
    )
      for (
        let b = Math.floor(Math.min(...z) / 32);
        b <= Math.floor(Math.max(...z) / 32);
        b++
      ) {
        const k = a + 4096 * b;
        if (!grid.has(k)) grid.set(k, []);
        grid.get(k).push(record);
      }
  }
}
function find(x, z) {
  for (const { rings, p } of grid.get(cell(x, z)) || []) {
    let inside = false;
    for (const ring of rings) {
      for (let j = 1; j < ring.length; j++) {
        const [a, b] = ring[j - 1],
          [u, v] = ring[j];
        if (b > z !== v > z && x < a + ((z - b) * (u - a)) / (v - b))
          inside = !inside;
      }
    }
    if (inside) return p;
  }
}
const stats = {},
  distinct = new Set();
function classify(kind, votes, x, z, h) {
  const counts = (stats[kind] ??= {
    total: 0,
    matched: 0,
    material: 0,
    styles: Array(9).fill(0),
  });
  counts.total++;
  const [p, weight] = [...votes].sort((a, b) => b[1] - a[1])[0] || [];
  const match = weight > 0 ? p : null;
  if (match) counts.matched++;
  if (match && kind === "footprints") distinct.add(match.tietopalvelu_id);
  if (+match?.c_julkisivu > 0 && +match.c_julkisivu < 7) counts.material++;
  const style = buildingStyle(match, x, z, h);
  counts.styles[style % 9]++;
  return alphabet[style];
}
function vote(votes, p, w) {
  votes.set(p, (votes.get(p) || 0) + w);
}
// A survey rebake can reorder components without changing their count.
// Refit every supplied page. Leave other districts and vector tiles alone.
const selected = new Set(process.argv.slice(3));
if (!selected.size) bakeFootprints();
function bakeFootprints() {
  const styles = {};
  for (const file of ls("public/tiles").sort()) {
    if (!file.endsWith(".pbf")) continue;
    const key = file.slice(0, -4),
      [a, b] = localTile(key);
    const layer = new VectorTile(new PbfReader(read("public/tiles/" + file)))
      .layers.building;
    let codes = "";
    for (let i = 0; i < layer?.length; i++) {
      const f = layer.feature(i),
        r = f.properties,
        height = r.render_height || 9;
      if (r.hide_3d || height <= (r.render_min_height || 0)) continue;
      for (const rings of classifyRings(f.loadGeometry())) {
        const points = [],
          holes = [];
        for (const ring of rings) {
          if (points.length) holes.push(points.length / 2);
          for (const p of ring.slice(0, -1))
            points.push(
              (a + p.x / f.extent) * tileSize,
              (b + p.y / f.extent) * tileSize,
            );
        }
        const indices = earcut(points, holes),
          votes = new Map();
        let x = 0,
          z = 0,
          total = 0;
        for (let j = 0; j < indices.length; j += 3) {
          const corners = indices
            .slice(j, j + 3)
            .map((n) => [points[2 * n], points[2 * n + 1]]);
          const [[ax, az], [bx, bz], [cx, cz]] = corners;
          const area = Math.abs((bx - ax) * (cz - az) - (bz - az) * (cx - ax));
          for (const [u, v] of corners) {
            const px = (ax + bx + cx + 2 * u) / 5,
              pz = (az + bz + cz + 2 * v) / 5;
            vote(votes, find(px, pz), area);
            total += area;
            x += px * area;
            z += pz * area;
          }
        }
        codes += classify(
          "footprints",
          votes,
          x / (total || 1),
          z / (total || 1),
          height,
        );
      }
    }
    if (codes) styles[key] = codes;
    const filename = "public/props/" + key + ".json";
    const props = JSON.parse(read(filename));
    props.finishes = codes || undefined;
    save(filename, JSON.stringify(props));
  }
  save("building-styles.json", JSON.stringify(styles, null, 2) + "\n");
}
for (const dir of selected.size ? ["detail/"] : ["", "detail/"]) {
  const table = selected.size ? JSON.parse(read("detail-styles.json")) : {};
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
    if (codes) table[file.slice(0, -4)] = codes;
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
