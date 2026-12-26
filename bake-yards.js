// node bake-yards.js writes public/yards.bin: what stands between the houses of
// the suburbs. Crowns are read from the 2025 orthophotos, playgrounds, recycling
// points, picnic places and grills from the map. All other pieces are
// illustrative. They follow the age, use and size of the house in the city
// register, and stand only on ground that the map leaves open. Needs dwebp.
// A surveyed tile (domain/plots.js) has the trees and hedges of its survey in
// plots/<tile>.json instead. Run bake-plots.js before this.
import { existsSync, readFileSync as read, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { createCanvas, ImageData, Path2D } from "@napi-rs/canvas";
import { extrude } from "./buildings.js";
import { buildingFootprints } from "./building-footprints.js";
import { registerRecords, tileKeys, tileLayers } from "./building-survey.js";
import { tileProps } from "./tile-props.js";
import { roads } from "./road-strips.js";
import { localHeight, sampleTile } from "./surface.js";
import { loadTerrain, heightAt } from "./terrain.js";
import { plantTrees } from "./tree-register.js";
import { doorsOf, doorTop, pathHalf, porchHigh } from "./garden.js";
import { recordFloats } from "./wall-layout.js";
import { cover } from "./domain/paving-layers.js";
import { shrub } from "./domain/foliage-atlas.js";
import { footprints, kit, openKit } from "./domain/street-kit.js";
import { hedgeStep, packYards, porchVariant } from "./domain/yards.js";
import { plotCars, plotGround, plotTiles } from "./domain/plots.js";
import { localTile, tileSize as size } from "./domain/grid.js";
import { roofCell } from "./domain/roof-grid.js";
import { coniferScore, crownFeatures, crownScore, outline, registered } from "./yard-crowns.js";

Object.assign(globalThis, { OffscreenCanvas: function (w, h) { return createCanvas(w, h); }, ImageData, Path2D });
const { paintCover } = await import("./ground-cover.js");
const { abs, atan2, cos, floor, hypot, max, min, round, sin, sqrt, PI } = Math;

const json = (path) => JSON.parse(read("public/" + path));
const manifest = json("city/index.json"), canopies = json("canopies.json"), parking = json("parking.json"), stops = json("stops.json");
const recordOf = await registerRecords();
// The height of a door roof above the ground needs the terrain of the page.
const { fetch } = globalThis;
globalThis.fetch = async (path) => new Response(read("public" + path));
try { await loadTerrain(); } finally { globalThis.fetch = fetch; }
const file = read("public/street-kit.bin"), street = openKit(file.buffer.slice(file.byteOffset, file.byteOffset + file.length));
// The surveyed centre has courtyards of its own kind and no lawns.
export const yardKeys = () => tileKeys().filter((key) => !manifest[key]?.parts);
const pine = 4, spruce = 12;
// What a survey shows in a tile: its ground, cars, trees and hedges.
export function surveyOf(key) {
  if (!plotTiles.has(key)) return;
  const { buffer } = new Uint8Array(read(`public/plots/${key}.bin`)), list = `plots/${key}.json`;
  return { ground: plotGround(buffer), cars: plotCars(buffer), ...(existsSync(list) ? json(`../${list}`) : {}) };
}

// Points in cells of eight metres, each with the room it needs.
function crowd() {
  const cells = new Map(), id = (x, z) => (floor(x / 8) + 2) * 512 + floor(z / 8) + 2;
  return {
    add(x, z, r) { const k = id(x, z); if (cells.has(k)) cells.get(k).push([x, z, r]); else cells.set(k, [[x, z, r]]); },
    near(x, z, gap) {
      for (let a = -8; a <= 8; a += 8) for (let b = -8; b <= 8; b += 8)
        for (const [u, v, r] of cells.get(id(x + a, z + b)) ?? []) if (hypot(u - x, v - z) < gap + r) return true;
      return false;
    },
  };
}
const hash = (x, z, k = 0) => { const v = sin(x * 12.9898 + z * 78.233 + k * 37.719) * 43758.5453; return v - floor(v); };

export function yardsOf(key) {
  const layers = tileLayers(key), props = tileProps(key), [col, row] = localTile(key), ox = col * size, oz = row * size;
  const ground = sampleTile(col, row, heightAt);
  // With the corner of the tile, since paint and style of a house go by its place in the city.
  const { heights, frames } = extrude(layers.building, key, ground, undefined, canopies[key], props.finishes, props.ridges, props.roofs, { x: ox, z: oz, kinds: props.kinds, levels: props.levels, tops: props.heights });
  const survey = surveyOf(key), { ground: { kindAt } } = paintCover(layers, props.soil, survey?.ground), { occupied, curb } = roads(layers.transportation, props.lamps, key);
  const register = registered(key), standing = crowd(), trunks = crowd();
  const bytes = register.length && read(`public/trees/${key}.bin`);
  const planted = plantTrees(bytes && new DataView(new Uint8Array(bytes).buffer), props.grove, heights, undefined, occupied, props.yards, layers.landcover, layers.water);
  for (let i = 0; i < planted.length; i += 5) {
    const bush = planted[i + 4] === shrub;
    standing.add(planted[i], planted[i + 1], bush ? 0.8 * planted[i + 2] : 0.5);
    if (!bush) trunks.add(planted[i], planted[i + 1], planted[i + 2]);
  }
  for (let i = 0; i < curb.length; i += 3) standing.add(curb[i], curb[i + 1], 0.4);
  for (const { x, z, kind } of street.rows(key) ?? []) standing.add(x, z, hypot(...footprints[kind]) + 0.5);
  for (const [x, z, , , , , , u, v] of stops) for (const [a, b] of u == null ? [[x, z]] : [[x, z], [u, v]])
    if (abs(a - ox - size / 2) < size && abs(b - oz - size / 2) < size) standing.add(a - ox, b - oz, 5);
  for (const [x, z, angle, count] of parking) for (let i = 0; i < abs(count); i++) {
    const a = x / 10 - ox + cos(angle / 1000) * 5.7 * i, b = z / 10 - oz + sin(angle / 1000) * 5.7 * i;
    if (a > -9 && b > -9 && a < size + 9 && b < size + 9) standing.add(a, b, 2.6);
  }
  for (const { x, z } of survey?.cars ?? []) standing.add(x, z, 2.4);
  const water = outline(layers.water, () => true), wood = outline(layers.landcover, (p) => p.class === "wood" || p.class === "wetland");
  const flag = (mask, x, z) => x >= 0 && z >= 0 && x < size && z < size && mask[floor(z) * size + floor(x)];
  const free = (x, z, gap) => !occupied(x, z, gap) && !heights?.[roofCell(x, z)] && !flag(water, x, z);
  const lawn = (x, z) => kindAt(x, z) === cover.grass && free(x, z, 0.6);

  // A piece stands if its whole outline and the room around it lie on open
  // ground, clear of trunks and of everything else.
  const pieces = [], trees = [];
  function fits(kind, x, z, yaw, { room = 0.5, on = lawn } = {}) {
    if (x < 3 || z < 3 || x > size - 3 || z > size - 3) return false;
    const [hx, hz] = footprints[kind].map((v) => v + room), c = cos(yaw), s = sin(yaw), a = max(1, Math.ceil(hx / 0.8)), b = max(1, Math.ceil(hz / 0.8));
    for (let i = -a; i <= a; i++) for (let j = -b; j <= b; j++) {
      const u = (i / a) * hx, v = (j / b) * hz;
      if (!on(x + u * c - v * s, z + u * s + v * c)) return false;
    }
    return !standing.near(x, z, hypot(...footprints[kind]) * 0.9 + 0.2);
  }
  function put(kind, x, z, yaw, variant = 0) {
    // A yard has wooden benches, some without a back.
    pieces.push({ x, z, yaw, kind, variant: kind === kit.bench ? variant & 1 : variant });
    standing.add(x, z, hypot(...footprints[kind]) * 0.9);
  }
  const tryPut = (kind, x, z, yaw, variant, how) => fits(kind, x, z, yaw, how) && (put(kind, x, z, yaw, variant), true);

  mapped();
  const houses = readHouses();
  porches();
  for (const house of houses) furnish(house);
  if (survey?.hedges) mappedHedges(survey.hedges); else hedges();
  if (survey?.trees) surveyedTrees(survey.trees); else crowns();
  bushes();
  return { trees, pieces };

  function mapped() {
    for (let i = 0; i < (layers.landuse?.length ?? 0); i++) {
      const f = layers.landuse.feature(i);
      if (f.properties.class !== "playground" || f.type !== 3) continue;
      const k = size / f.extent, rings = f.loadGeometry().map((ring) => ring.map((p) => [p.x * k, p.y * k])), all = rings.flat();
      const x0 = min(...all.map((p) => p[0])), x1 = max(...all.map((p) => p[0])), z0 = min(...all.map((p) => p[1])), z1 = max(...all.map((p) => p[1]));
      const inside = (x, z) => {
        let odd = false;
        for (const ring of rings) for (let j = 0, h = ring.length - 1; j < ring.length; h = j++)
          if (ring[j][1] > z !== ring[h][1] > z && x < ((ring[h][0] - ring[j][0]) * (z - ring[j][1])) / (ring[h][1] - ring[j][1]) + ring[j][0]) odd = !odd;
        const kind = kindAt(x, z);
        return odd && (kind === cover.gravel || kind === cover.grass) && free(x, z, 0.3);
      };
      const yaw = axisOf(rings[0]), room = min(900, abs(areaOf(rings[0])));
      // The map knows the place, not what stands on it.
      const set = [kit.sandpit, kit.swing, kit.climber, kit.slide, kit.spring, kit.bench, kit.spring, kit.swing, kit.bench, kit.climber].slice(0, max(1, round(room / 75)));
      for (const [n, kind] of set.entries()) for (let t = 0; t < 60; t++) {
        const x = x0 + (x1 - x0) * hash(x0 + t, z0, n), z = z0 + (z1 - z0) * hash(x0, z0 + t, n + 50);
        if (tryPut(kind, x, z, yaw + (hash(x, z, 1) < 0.5 ? 0 : PI / 2), floor(hash(x, z, 2) * 4), { room: kind === kit.bench ? 0.3 : 0.9, on: inside })) break;
      }
    }
    const places = { recycling: [kit.recycling], picnic_site: [kit.table, kit.table], bbq: [kit.grill, kit.table] }, open = (x, z) => {
      const kind = kindAt(x, z);
      return kind !== undefined && kind !== -1 && free(x, z, 0.4);
    };
    for (let i = 0; i < (layers.poi?.length ?? 0); i++) {
      const f = layers.poi.feature(i), set = places[f.properties.subclass], k = size / f.extent;
      if (!set) continue;
      const [[p]] = f.loadGeometry();
      for (const kind of set) spot: for (let d = 0; d < 6; d += 0.75) for (let j = 0, m = d ? 10 : 1; j < m; j++) {
        const x = p.x * k + d * cos((j * 2 * PI) / m), z = p.y * k + d * sin((j * 2 * PI) / m);
        if (tryPut(kind, x, z, hash(x, z) * PI, floor(hash(x, z, 1) * 4), { room: 0.2, on: open })) break spot;
      }
    }
  }

  function readHouses() {
    const out = [];
    for (const house of buildingFootprints(layers.building, { key, finishes: props.finishes, kinds: props.kinds, heights: props.heights })) {
      const k = size / house.feature.extent, ring = house.rings[0].map((p) => [p.x * k, p.y * k]), area = abs(areaOf(ring));
      const x = ring.reduce((s, p) => s + p[0], 0) / ring.length, z = ring.reduce((s, p) => s + p[1], 0) / ring.length;
      if (x < 0 || z < 0 || x >= size || z >= size || area < 45) continue;
      const { record } = recordOf(key, { ...house, extent: house.feature.extent }, col, row), use = record?.c_kayttark ?? "", year = Number(record?.c_valmpvm?.slice(0, 4)) || 0;
      if (house.kind) continue;
      out.push({ ring, area, x, z, year, yaw: axisOf(ring), small: /^01/.test(use) || (!/^0[23]/.test(use) && house.height < 8 && area < 260), high: house.height, seed: hash(x, z, 5) });
    }
    return out;
  }

  // Houses in the register overlap here and there, and the wall of one stands
  // up to two metres before that of another. A door behind it is not seen.
  function covered(own, x, z, nx, nz, top) {
    for (let o = 0; o < frames.length; o += recordFloats) {
      if (o === own || !frames[o + 6] || frames[o + 2] > top || frames[o + 2] + frames[o + 7] < top) continue;
      const ux = frames[o + 4], uz = frames[o + 5], dx = frames[o] - x, dz = frames[o + 1] - z, det = nz * ux - nx * uz;
      if (abs(det) < 0.05) continue;
      const out = (dz * ux - dx * uz) / det, along = (nx * dz - nz * dx) / det;
      if (out > 0.03 && out < 2 && along > 0 && along < frames[o + 6]) return true;
    }
    return false;
  }
  // A roof and a lamp over each door that the wall shader draws. The door is
  // illustrative itself (garden.js).
  function porches() {
    for (let o = 0; o < frames.length; o += recordFloats) {
      if (!frames[o + 6] || frames[o + 7] < 2.8 || frames[o + 21] > 2.5) continue;
      const ux = frames[o + 4], uz = frames[o + 5], nx = uz, nz = -ux;
      for (const t of doorsOf(frames, o)) {
        const x = frames[o] + ux * t, z = frames[o + 1] + uz * t;
        const kind = kindAt(x + nx * 1.6, z + nz * 1.6);
        if (kind === undefined || kind === -1 || x < 1 || z < 1 || x > size - 1 || z > size - 1) continue;
        if (covered(o, x, z, nx, nz, frames[o + 2] + doorTop(frames, o))) continue;
        // A roof over the pavement of a street would need a permit. Skip it.
        if (kind === cover.slabs && occupied(x + nx * 6, z + nz * 6, 0)) continue;
        const rise = frames[o + 2] + doorTop(frames, o) + 0.3 - porchHigh - localHeight(ground, x + nx * 0.6, z + nz * 0.6);
        const variant = porchVariant(floor(hash(x, z, 3) * 4), rise);
        if (variant !== undefined) pieces.push({ x: x + nx * 0.6, z: z + nz * 0.6, yaw: atan2(-nx, nz), kind: kit.porch, variant });
        // Nothing else may stand in the way to the door.
        for (let d = 0.5; d < 6; d += 1.2) standing.add(x + nx * d, z + nz * d, pathHalf + 0.3);
        // Bicycles beside it.
        for (const side of hash(x, z, 4) < 0.35 ? [2.7, -2.7] : [])
          if (tryPut(kit.rack, x + ux * side + nx * 1.9, z + uz * side + nz * 1.9, atan2(uz, ux), floor(hash(x, z, 6) * 16), { room: 0.1, on: (a, b) => [cover.grass, cover.gravel, cover.yard].includes(kindAt(a, b)) && free(a, b, 0.4) })) break;
      }
    }
  }

  function furnish(house) {
    const { ring, seed, small, year, yaw, area, high } = house, chance = (k) => hash(house.x, house.z, k);
    const spots = [];
    for (let i = 0; i < ring.length; i++) {
      const [ax, az] = ring[i], [bx, bz] = ring[(i + 1) % ring.length], d = hypot(bx - ax, bz - az);
      if (d < 3) continue;
      const ux = (bx - ax) / d, uz = (bz - az) / d;
      for (const side of [1, -1]) for (let t = 1.5; t < d; t += 2.5) for (const out of [3.5, 6, 9, 12.5]) {
        const x = ax + ux * t - uz * side * out, z = az + uz * t + ux * side * out;
        if (lawn(x, z)) spots.push([hash(x, z, 7), x, z, atan2(uz, ux) + (side > 0 ? PI : 0), out]);
      }
    }
    spots.sort((a, b) => a[0] - b[0]);
    // The first spot that holds the piece, turned along the wall beside it.
    const place = (kind, how = {}, from = 0) => {
      for (const [n, x, z, turn, out] of spots) {
        if (out < (how.least ?? 0) || out > (how.most ?? 99) || n < from) continue;
        const angle = turn + (how.loose ? 0.5 * (hash(x, z, 8) - 0.5) : 0);
        if (tryPut(kind, x, z, angle, floor(hash(x, z, 9) * 4), how)) return [x, z, angle];
      }
    };
    const beside = (at, kind, along, away) => at && tryPut(kind, at[0] + cos(at[2]) * along - sin(at[2]) * away, at[1] + sin(at[2]) * along + cos(at[2]) * away, at[2], floor(hash(at[0], at[1], kind) * 4), { room: 0.15 });
    if (small) {
      if (chance(10) < 0.5) place(kit.shed, { least: 6, room: 0.8 });
      if (chance(11) < 0.45) place(kit.line, { least: 3 });
      if (chance(12) < 0.28) place(kit.table, { most: 7, loose: true });
      if (chance(13) < 0.28) place(kit.trampoline, { least: 6 });
      if (chance(14) < 0.4) place(kit.flagpole, { least: 6, room: 1.2 });
      if (chance(15) < 0.25) place(kit.grill, { most: 7, loose: true });
      if (chance(16) < 0.35) place(kit.boulder, { least: 6, loose: true });
      return;
    }
    if (high < 5 || area < 120) return;
    // Racks for beating carpets belong to every block of flats up to the
    // seventies. Later ones share their equipment and hide the bins better.
    const old = !year || year < 1985, many = 1 + floor((area * high) / 14000);
    for (let i = 0; i < many; i++) {
      if (chance(20 + i) < 0.75) { const at = place(kit.bins, { least: 6, room: 0.6 }); beside(at, kit.bins, 4.3, 0); }
      if (chance(30 + i) < (old ? 0.8 : 0.3)) { const at = place(kit.carpet, { least: 6 }); if (chance(40 + i) < 0.6) beside(at, kit.line, 0, 2.6); }
      if (chance(50 + i) < 0.5) { const at = place(kit.sandpit, { least: 6 }); beside(at, kit.bench, 0, 2.2); if (chance(60 + i) < 0.5) beside(at, kit.swing, 5, 0); }
      if (chance(70 + i) < 0.45) { const at = place(kit.bench, { most: 9 }); if (chance(75 + i) < 0.3) beside(at, kit.bin, 1.6, 0); }
      if (chance(80 + i) < 0.4) place(kit.table, { least: 6, loose: true });
    }
    if (seed < 0.35) place(kit.flagpole, { least: 6, room: 1.5 });
    if (chance(17) < 0.3) for (let i = 0; i < 2; i++) place(kit.boulder, { least: 6, loose: true }, 0.4 * i);
  }

  // Mapped hedges, except where a way, a wall or a car is in their place.
  function mappedHedges(lines) {
    const open = (x, z) => { const kind = kindAt(x, z); return kind !== undefined && kind !== -1 && free(x, z, 0.1); };
    for (const line of lines) for (let j = 1; j < line.length; j++) {
      const [ax, az] = line[j - 1], dx = line[j][0] - ax, dz = line[j][1] - az, d = hypot(dx, dz), yaw = atan2(dz, dx);
      // A direction is stored in steps of 1.4 degrees, so a long row would drift away.
      let run = 0, first;
      const flush = () => { if (run) pieces.push({ x: first[0], z: first[1], yaw, kind: kit.hedge, variant: (run - 1) * 4 + floor(4 * hash(...line[0])) }); run = 0; };
      for (let t = 1; t < max(1.5, d - 0.6); t += hedgeStep) {
        const x = ax + dx / d * t, z = az + dz / d * t;
        if (!fits(kit.hedge, x, z, yaw, { room: 0.2, on: open }) || run === 8) { flush(); if (!fits(kit.hedge, x, z, yaw, { room: 0.2, on: open })) continue; }
        if (!run) first = [x, z];
        run++;
      }
      flush();
    }
    reserveHedges();
  }
  // Along the pavement in front of some houses, half a metre inside the lawn.
  // Every way that crosses the lawn leaves a gap.
  function hedges() {
    const near = (x, z) => houses.reduce((best, h) => { const d = hypot(h.x - x, h.z - z); return d < best[0] ? [d, h] : best; }, [36]);
    const layer = layers.transportation;
    for (let i = 0; i < (layer?.length ?? 0); i++) {
      const f = layer.feature(i), p = f.properties;
      if (f.type !== 2 || p.brunnel || !["minor", "tertiary", "secondary"].includes(p.class)) continue;
      const k = size / f.extent;
      for (const ring of f.loadGeometry()) for (let j = 1; j < ring.length; j++) {
        const ax = ring[j - 1].x * k, az = ring[j - 1].y * k, dx = ring[j].x * k - ax, dz = ring[j].y * k - az, d = hypot(dx, dz);
        if (d < 6) continue;
        const ux = dx / d, uz = dz / d, yaw = atan2(uz, ux);
        for (const side of [1, -1]) {
          let run = 0, first, offset;
          const nx = -uz * side, nz = ux * side, at = (t, out) => [ax + ux * t + nx * out, az + uz * t + nz * out];
          const flush = () => { if (run > 2) pieces.push({ x: first[0], z: first[1], yaw, kind: kit.hedge, variant: (min(run, 63) - 1) * 4 + floor(4 * hash(...first)) }); run = 0; };
          for (let t = 1.2; t < d - 1; t += hedgeStep) {
            let edge = 0;
            for (let out = 4; out < 13 && !edge; out += 0.25) if (lawn(...at(t, out))) edge = out;
            const [x, z] = at(t, edge + 0.75), [gap, house] = near(x, z);
            const wanted = edge && gap < 36 && house && house.seed < (house.small ? 0.62 : 0.24);
            if (run && (abs(edge + 0.75 - offset) > 0.45 || run > 60)) flush();
            const [u, v] = at(t, run ? offset : edge + 0.75);
            if (!wanted || !fits(kit.hedge, u, v, yaw, { room: 0.12 })) { flush(); continue; }
            if (!run) { first = [u, v]; offset = edge + 0.75; }
            run++;
          }
          flush();
        }
      }
    }
    reserveHedges();
  }
  // Reserve their ground only now, or a hedge would be in its own way.
  function reserveHedges() {
    for (const { x, z, yaw, kind, variant } of pieces) if (kind === kit.hedge)
      for (let i = 0; i <= variant >> 2; i++) standing.add(x + cos(yaw) * hedgeStep * i, z + sin(yaw) * hedgeStep * i, 0.9);
  }

  // Every crown of the survey, unless it stands in a wood, which the map plants.
  // The photograph of the page tells conifers where it is not masked.
  function surveyedTrees(list) {
    const f = crownFeatures(key), paved = new Set([cover.yard, cover.slabs, cover.rows, cover.fan]);
    for (const [x, z, width] of list) {
      if (flag(wood, x, z) || flag(water, x, z) || trunks.near(x, z, 1.4) || standing.near(x, z, 0.5) || !free(x, z, 0.5) || !(kindAt(x, z) >= 0)) continue;
      // The survey gives the middle of a crown. In the midst of asphalt it is not the trunk.
      if ([0, 1, 2, 3, 4, 5, 6, 7].every((a) => paved.has(kindAt(x + 2 * cos((a * PI) / 4), z + 2 * sin((a * PI) / 4))))) continue;
      const i = floor(z) * size + floor(x), dark = f.seen(i) && coniferScore(f.at(i)) > 1.6;
      trunks.add(x, z, [0, 0, 2, 2.8, 3.8, 4.8][width]);
      standing.add(x, z, 0.5);
      trees.push({ x, z, genus: dark ? (hash(x, z, 2) < 0.7 ? pine : spruce) : 0, size: width });
    }
  }
  // Crowns in the photograph, the widest first, where no tree stands yet. Every
  // tree near the camera costs time, so of a dense group fewer than half are planted.
  function crowns() {
    const f = crownFeatures(key), score = new Float32Array(size * size), house = outline(layers.building, () => true);
    for (let i = 0; i < score.length; i++) score[i] = f.seen(i) && !house[i] ? crownScore(f.at(i)) : -9;
    const found = [], ring = (x, z, r, limit) => {
      let on = 0, all = 0;
      for (let v = -r; v <= r; v++) for (let u = -r; u <= r; u++) if (u * u + v * v <= r * r + 0.5) { all++; if (score[(z + v) * size + x + u] > limit) on++; }
      return on / all;
    };
    for (let z = 6; z < size - 6; z++) for (let x = 6; x < size - 6; x++) {
      if (score[z * size + x] < 1 || flag(wood, x, z) || flag(water, x, z) || ring(x, z, 2, 0.4) < 0.85) continue;
      const wide = ring(x, z, 5, 0.35) > 0.85 ? 5 : ring(x, z, 4, 0.35) > 0.85 ? 4 : ring(x, z, 3, 0.35) > 0.85 ? 3 : 2;
      found.push([wide + 0.4 * score[z * size + x] + 0.01 * hash(x, z), x, z, wide]);
    }
    for (const [, x, z, wide] of found.sort((a, b) => b[0] - a[0])) {
      const r = 1.1 * wide;
      if (trunks.near(x, z, 1.8 * r) || standing.near(x, z, 0.9) || !free(x, z, 1.6)) continue;
      const kind = kindAt(x, z);
      if (kind !== cover.grass && kind !== cover.gravel && kind !== cover.rock) continue;
      // The shade beside a wall looks like a crown.
      if ([0, 1, 2, 3, 4, 5, 6, 7].some((a) => kindAt(x + 2.8 * cos((a * PI) / 4), z + 2.8 * sin((a * PI) / 4)) === -1)) continue;
      trunks.add(x, z, r);
      standing.add(x, z, 0.5);
      const dark = coniferScore(f.at(z * size + x)) > 1.6;
      trees.push({ x: x + 0.5, z: z + 0.5, genus: dark ? (hash(x, z, 2) < 0.7 ? pine : spruce) : 0, size: [0, 0, 2, 3, 4, 5][wide] });
    }
  }

  // Low shrubs in groups before long walls that look onto a lawn.
  function bushes() {
    for (const { ring, x: hx, z: hz } of houses) for (let i = 0; i < ring.length; i++) {
      const [ax, az] = ring[i], [bx, bz] = ring[(i + 1) % ring.length], d = hypot(bx - ax, bz - az);
      if (d < 8 || hash(ax, bz, 3) > 0.25) continue;
      const ux = (bx - ax) / d, uz = (bz - az) / d, side = (hx - ax) * -uz + (hz - az) * ux > 0 ? -1 : 1;
      const from = 1.5 + hash(ax, az) * (d - 6);
      for (let j = 0, t = from; j < 3 + 3 * hash(bx, bz) && t < d - 1; j++, t += 1.5) {
        const out = 1.75 + 0.5 * hash(t, ax), x = ax + ux * t - uz * side * out, z = az + uz * t + ux * side * out;
        if (x < 1 || z < 1 || x > size - 1 || z > size - 1 || !lawn(x, z) || standing.near(x, z, 0.6)) continue;
        // Stored to half a metre, it must not slip into the wall.
        if (!free(Math.round(2 * x) / 2, Math.round(2 * z) / 2, 0)) continue;
        standing.add(x, z, 0.5);
        trees.push({ x, z, genus: shrub, size: floor(3 * hash(x, z, 4)) });
      }
    }
  }
}

function areaOf(ring) {
  let sum = 0;
  for (let i = 0; i < ring.length; i++) { const a = ring[i], b = ring[(i + 1) % ring.length]; sum += a[0] * b[1] - b[0] * a[1]; }
  return sum / 2;
}
function axisOf(ring) {
  let best = 0, yaw = 0;
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i], b = ring[(i + 1) % ring.length], d = hypot(b[0] - a[0], b[1] - a[1]);
    if (d > best) { best = d; yaw = atan2(b[1] - a[1], b[0] - a[0]); }
  }
  return yaw;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const only = process.argv.slice(2), tiles = [], total = {}, names = Object.keys(kit);
  for (const key of only.length ? only : yardKeys()) {
    const yard = yardsOf(key);
    for (const { kind } of yard.pieces) total[names[kind]] = (total[names[kind]] ?? 0) + 1;
    for (const { genus } of yard.trees) { const name = genus === shrub ? "shrubs" : genus ? "conifers" : "crowns"; total[name] = (total[name] ?? 0) + 1; }
    if (yard.trees.length + yard.pieces.length) tiles.push([key, yard]);
    console.log(key, yard.trees.length, "trees and shrubs,", yard.pieces.length, "pieces");
  }
  const bytes = packYards(tiles);
  if (!only.length) writeFileSync("public/yards.bin", bytes);
  console.log(bytes.length, "bytes", total);
}
