// Helsinki's open building register, looked up by place. Nothing that names
// an address, a household or a person is asked for.
import { readFileSync as read } from "node:fs";
import earcut from "earcut";
import { projectMercator, mercatorBounds } from "./domain/mercator.js";
import { bundledBounds } from "./domain/map-source.js";
import { tileSize } from "./domain/grid.js";

const bbox = mercatorBounds(bundledBounds).map(Math.round).join(",");
const url =
  "https://kartta.hel.fi/ws/geoserver/avoindata/wfs?service=WFS&version=2.0.0&request=GetFeature&typeNames=avoindata:Rakennukset_alue_rekisteritiedot&outputFormat=application/json&srsName=EPSG:3857&propertyName=geom,c_julkisivu,c_rakeaine,c_kayttark,c_valmpvm,i_kerrlkm,tyyppi_koodi&bbox=" + bbox + ",EPSG:3857&count=90000";
const cell = (x, z) => Math.floor(x / 32) + 4096 * Math.floor(z / 32);

export function within(rings, x, z) {
  let inside = false;
  for (const ring of rings)
    for (let j = 1; j < ring.length; j++) {
      const [a, b] = ring[j - 1], [u, v] = ring[j];
      if (b > z !== v > z && x < a + ((z - b) * (u - a)) / (v - b)) inside = !inside;
    }
  return inside;
}

// The record of the building at a place in the scene, from a saved response
// or from the service.
// `typed` also finds the records that hold no more than the type of building.
export async function registerLookup(file, typed) {
  const data = file ? JSON.parse(read(file)) : await (await fetch(url)).json();
  if (data.numberMatched !== data.features.length || !data.crs.properties.name.endsWith("3857"))
    throw Error("Incomplete building register");
  const grid = new Map();
  for (const { geometry, properties: p } of data.features) {
    if (!geometry || !(p.c_valmpvm || p.c_julkisivu || p.c_kayttark || p.c_rakeaine || p.i_kerrlkm || typed && p.tyyppi_koodi)) continue;
    for (const poly of geometry.type === "Polygon" ? [geometry.coordinates] : geometry.coordinates) {
      const rings = poly.map((ring) => ring.map(([x, z]) => projectMercator(x, z)));
      const x = rings[0].map((a) => a[0]), z = rings[0].map((a) => a[1]), record = { rings, p };
      for (let a = Math.floor(Math.min(...x) / 32); a <= Math.floor(Math.max(...x) / 32); a++)
        for (let b = Math.floor(Math.min(...z) / 32); b <= Math.floor(Math.max(...z) / 32); b++) {
          const k = a + 4096 * b;
          if (!grid.has(k)) grid.set(k, []);
          grid.get(k).push(record);
        }
    }
  }
  return (x, z) => grid.get(cell(x, z))?.find(({ rings }) => within(rings, x, z))?.p;
}

export function vote(votes, p, w) {
  votes.set(p, (votes.get(p) || 0) + w);
}
// The record most of them agree on, if any.
export const winner = (votes) => [...votes].sort((a, b) => b[1] - a[1])[0]?.[0];

// A footprint of tile (a, b): the votes of its area, and its centre in metres.
export function polled(find, { feature: f, rings }, a, b) {
  const points = [], holes = [];
  for (const ring of rings) {
    if (points.length) holes.push(points.length / 2);
    for (const p of ring.slice(0, -1)) points.push((a + p.x / f.extent) * tileSize, (b + p.y / f.extent) * tileSize);
  }
  const indices = earcut(points, holes), votes = new Map();
  let x = 0, z = 0, total = 0;
  for (let j = 0; j < indices.length; j += 3) {
    const corners = indices.slice(j, j + 3).map((n) => [points[2 * n], points[2 * n + 1]]);
    const [[ax, az], [bx, bz], [cx, cz]] = corners;
    const area = Math.abs((bx - ax) * (cz - az) - (bz - az) * (cx - ax));
    for (const [u, v] of corners) {
      const px = (ax + bx + cx + 2 * u) / 5, pz = (az + bz + cz + 2 * v) / 5;
      vote(votes, find(px, pz), area);
      total += area;
      x += px * area;
      z += pz * area;
    }
  }
  return { votes, x: x / (total || 1), z: z / (total || 1), area: total / 6 };
}
