import { buildingFootprints, defaultBuildingHeight } from "./building-footprints.js";
import { replacesBuilding } from "./domain/landmarks.js";
import { bridgePart, modelled } from "./domain/monuments.js";
import { roofStep, roofCells as cells } from "./domain/roof-grid.js";
import { stationTile, tileSize as size } from "./domain/grid.js";
import { pasilaTile, pasilaPart, pasilaPiers, pierRadius } from "./pasila.js";
import { roofRun, roofTone } from "./roof-tones.js";
import { pitch, measuredRoof, slopes, gable, flue } from "./pitched-roof.js";
import { localHeight } from "./surface.js";
import { facadeVariant } from "./building-style.js";
import { layoutWall, recordFloats } from "./wall-layout.js";
import { shared } from "./wall-twins.js";
import { registered } from "./wall-dress.js";
import { freePlace } from "./domain/track-room.js";
import earcut from "earcut";
export { cells };
const chimney = -100;
// A compact 2 m roof grid for camera collision. Rasterize the same triangles
// that are drawn, so courtyards stay open and stacked parts use the highest roof.
function raster(heights, a, b, c, h, visit) {
  const edges = [
    [a, b],
    [b, c],
    [c, a],
  ];
  for (
    let j = Math.max(0, Math.ceil((Math.min(a.y, b.y, c.y) - roofStep / 2) / roofStep));
    j < cells && (j + 0.5) * roofStep < Math.max(a.y, b.y, c.y);
    j++
  ) {
    const y = (j + 0.5) * roofStep;
    let left = Infinity,
      right = -Infinity;
    for (const [p, q] of edges) {
      if (p.y > y === q.y > y) continue;
      const x = p.x + ((y - p.y) * (q.x - p.x)) / (q.y - p.y);
      left = Math.min(left, x);
      right = Math.max(right, x);
    }
    for (
      let i = Math.max(0, Math.ceil((left - roofStep / 2) / roofStep));
      i < cells && (i + 0.5) * roofStep < right;
      i++
    ) {
      const index = j * cells + i;
      if (visit) visit(index, (i + 0.5) * roofStep, y);
      heights[index] = Math.max(heights[index], Math.min(255, Math.ceil(h)));
    }
  }
}
// Source features often group many disjoint buildings of equal height.
// Match each polygon independently against the municipal roof coverage.
function covered(points, triangles, mask) {
  let total = 0,
    overlap = 0;
  for (let i = 0; i < triangles.length; i += 3) {
    const a = points[triangles[i]],
      b = points[triangles[i + 1]],
      c = points[triangles[i + 2]];
    const area = Math.abs(
      (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x),
    );
    for (const [p, q, r] of [
      [a, b, c],
      [b, c, a],
      [c, a, b],
    ]) {
      const x = Math.floor((2 * p.x + q.x + r.x) / (4 * roofStep)),
        z = Math.floor((2 * p.y + q.y + r.y) / (4 * roofStep));
      if (x < 0 || x >= cells || z < 0 || z >= cells) continue;
      total += area;
      if (mask[z * cells + x]) overlap += area;
    }
  }
  return total > 0 && overlap / total > 0.36;
}
// Grouped vector features lose individual roof tags. Match the projected
// footprint against OSM open structures within the vector quantisation error.
export function openRoof(points, canopies) {
  if (!canopies?.length) return false;
  let x = Infinity,
    z = Infinity,
    u = -Infinity,
    v = -Infinity;
  for (const p of points) {
    x = Math.min(x, p.x);
    z = Math.min(z, p.y);
    u = Math.max(u, p.x);
    v = Math.max(v, p.y);
  }
  return canopies.some(
    ([a, b, c, d]) =>
      Math.abs(x - a) < 0.63 &&
      Math.abs(z - b) < 0.63 &&
      Math.abs(u - c) < 0.63 &&
      Math.abs(v - d) < 0.63,
  );
}
// The floor of a house: the mean height of the ground at its corners, in half metres.
export function floorLevel(ring, grid) {
  let sum = 0;
  for (const p of ring) sum += localHeight(grid, p.x, p.y);
  return Math.round((sum / ring.length) * 2) * 0.5;
}
// `town` holds the corner of the tile in the scene, the floors (`levels`) of the houses that
// reach into the next tile (bake-levels.js), and tells from the roof
// raster what lies in front of a wall. Its `kinds` tell what buildings are for, its `tops` how high they are, and `owners` receives the
// footprint of each wall record. `tracks` are the rails that columns keep clear of.
export function extrude(l, key, grid, mask, canopies, finishes, ridges, roofs, town = { x: 0, z: 0 }) {
  // Composite open shelters last. Only cells with no other building below
  // the roof can be opened, regardless of polygon order or survey overlap.
  const shelters = [], supports = [], { tracks } = town;
  const xyz = [],
    owners = [],
    vents = [];
  const edges = new Map(),
    heights = mask ? new Uint8Array(mask) : new Uint8Array(cells * cells),
    normals = [];
  let frames = new Float32Array(256 * recordFloats), framed = 0;
  const coverings = new Map();
  // Which wall record a vertex reads. Roofs keep their tint below zero.
  let owner,
    nx = 0,
    ny = 1,
    nz = 0;
  function point(p, h) {
    xyz.push(p.x, h, p.y);
    owners.push(owner);
    normals.push(
      Math.round(nx * 127),
      Math.round(ny * 127),
      Math.round(nz * 127),
    );
  }
  // Every edge of a footprint is one wall. Its plan is worked out here.
  let facing;
  function frame({ a, b, d, min, h, dress, lift }, whole) {
    if ((framed + 1) * recordFloats > frames.length) {
      const next = new Float32Array(frames.length * 2);
      next.set(frames);
      frames = next;
    }
    const o = framed * recordFloats;
    town.owners?.push(dress.id);
    frames.set([a.x, a.y, min, dress.seed, (b.x - a.x) / d, (b.y - a.y) / d, d, h - min, ...dress.color, dress.style], o);
    // Every roof stands in the raster by the time the walls go up.
    facing ??= town.outlook?.(heights);
    layoutWall(frames, o, lift, whole, facing?.(a.x, a.y, frames[o + 4], frames[o + 5], d, h), dress.kind);
    return framed++;
  }
  function column(x, y, radius, base, min, h) {
    const pillar = [
      { x: x - radius, y: y - radius },
      { x: x + radius, y: y - radius },
      { x: x + radius, y: y + radius },
      { x: x - radius, y: y + radius },
    ];
    ny = 0;
    for (let k = 0; k < 4; k++) {
      const l = pillar[k],
        r = pillar[(k + 1) % 4];
      nx = Math.sign(r.y - l.y);
      nz = Math.sign(l.x - r.x);
      point(l, base);
      point(l, min);
      point(r, min);
      point(r, min);
      point(r, base);
      point(l, base);
    }
  }
  for (const {
    id, feature: f, rings, height: sourceHeight, base: sourceBase, finish, ridge, kind,
  } of buildingFootprints(l, { key, finishes, ridges, kinds: town.kinds, heights: town.tops })) {
    if (replacesBuilding(key, f.id)) continue;
    const station = key === pasilaTile
      ? pasilaPart(f.id, rings, size / f.extent)
      : undefined;
    let points = [],
      holes = [],
      flat = [];
    for (let ring of rings) {
      if (points.length) holes.push(points.length);
      ring.pop();
      for (let p of ring) {
        p.x *= size / f.extent;
        p.y *= size / f.extent;
        points.push(p);
        flat.push(p.x, p.y);
      }
    }
    if (station?.skip || bridgePart(town.x, town.z, points)) continue;
    const bottom = station?.bottom ?? sourceBase,
      height = station?.height ?? sourceHeight;
    const seed =
      Math.abs(
        Math.sin(points[0].x * 7.31 + points[0].y * 17.79) * 15271.43,
      ) % 1;
    const variant = facadeVariant(finish, height, seed), family = Math.floor(variant);
    const dress = { ...registered(finish ?? { family }, variant - family, height, town.x + points[0].x, town.z + points[0].y, kind), id, seed: kind?.one ? kind.tone : seed };
    // The parts of a church or a hall wear the roof of the first one photographed.
    let letter = roofs?.[id];
    if (kind?.one) coverings.set(kind, letter = coverings.get(kind) ?? (letter === "-" ? undefined : letter));
    const outer = holes.length ? points.slice(0, holes[0]) : points;
    const tone = owner = -1 - roofTone(letter, dress.seed, roofRun(outer));
    // The short station entrance overhangs are open copper canopies.
    if (
      mask &&
      key === stationTile &&
      height <= 4 &&
      points.every((p) => p.x > 102 && p.x < 195 && p.y > 385 && p.y < 403)
    )
      continue;
    const triangles = earcut(flat, holes);
    if (!triangles.length || (mask && covered(points, triangles, mask)))
      continue;
    let level = 0,
      low = Infinity;
    if (grid) {
      for (const p of rings[0]) low = Math.min(low, localHeight(grid, p.x, p.y));
      level = town.levels?.[id] ?? floorLevel(rings[0], grid);
    }
    const open =
      bottom === 0 &&
      height >= 2 &&
      height <= 9 &&
      (station?.shelter || openRoof(rings[0], canopies));
    const h = level + (open && (height === defaultBuildingHeight || station?.shelter) ? 3.3 : height),
      min = open ? h - 0.24 : level + bottom;
    // A monument draws these parts, first in outline. They still hold
    // their ground, so street furniture and trees keep clear.
    if (modelled(key, points)) {
      for (let j = 0; j < triangles.length; j += 3) raster(heights, ...triangles.slice(j, j + 3).map((i) => points[i]), h);
      continue;
    }
    if (open) {
      // Inset columns along longer sides keep waiting areas and sight lines open.
      const ring = rings[0];
      const centre = ring.reduce(
        (c, p) => [c[0] + p.x / ring.length, c[1] + p.y / ring.length],
        [0, 0],
      );
      const standing = supports.length;
      let missing = 0;
      for (let i = 0; i < ring.length; i++) {
        const a = ring[i],
          b = ring[(i + 1) % ring.length];
        const length = Math.hypot(a.x - b.x, a.y - b.y);
        if (length < 1.6) continue;
        const count = Math.ceil(length / 5.5);
        const place = (t) => [
          centre[0] * 0.15 + 0.85 * (a.x + (b.x - a.x) * t),
          centre[1] * 0.15 + 0.85 * (a.y + (b.y - a.y) * t),
        ];
        for (let j = 0; j < count; j++) {
          // Roofs over platforms reach over the tracks. Their columns must not.
          const wanted = (j + 0.5) / count;
          const t = tracks?.length ? freePlace(tracks, place, wanted, 1 / count, length, 0.069) : wanted;
          if (t !== wanted) town.shifted?.(t === undefined ? "left out" : "moved", ...place(wanted));
          if (t === undefined) {
            missing++;
            continue;
          }
          const [x, y] = place(t);
          supports.push(x, y);
          column(x, y, 0.069, level - 1, min, h);
        }
      }
      // It would float, and right over a track.
      if (missing && supports.length === standing) {
        town.shifted?.("roof", centre[0], centre[1]);
        continue;
      }
      nx = nz = 0;
    }
    if (station?.piers) {
      pasilaPiers(station.piers, (x, y) => {
        const base = grid ? localHeight(grid, x, y) : level;
        column(x, y, pierRadius, base - 0.5, min, h);
      });
      nx = nz = 0;
    }
    const roof =
      !bottom &&
      !open &&
      rings.length === 1 &&
      (ridge === undefined
        ? pitch(points, height, finish?.family)
        : measuredRoof(points, height, ridge));
    for (const ring of rings) {
      for (let j = 0; j < ring.length; j++) {
        let a = ring[j],
          b = ring[(j + 1) % ring.length],
          d = Math.hypot(a.x - b.x, a.y - b.y);
        if (!d) continue;
        const forward = a.x < b.x || (a.x === b.x && a.y < b.y);
        const id = forward
          ? [a.x, a.y, b.x, b.y].join()
          : [b.x, b.y, a.x, a.y].join();
        if (!edges.has(id)) edges.set(id, []);
        edges.get(id).push({
          a,
          b,
          d,
          forward,
          min,
          h: roof ? h - roof.rise : h,
          roof,
          tone, dress, lift: bottom,
          open: open || station?.fascia,
          foundation:
            !open && !bottom && grid ? Math.min(min - 1.6, low - 1) : min,
        });
      }
    }

    // Map y becomes world z. Reverse the roof winding and seal overhangs underneath.
    for (let j = 0; j < triangles.length; j += 3) {
      const a = points[triangles[j]],
        b = points[triangles[j + 1]],
        c = points[triangles[j + 2]];
      if (roof) {
        let lastSide = 0;
        slopes(a, c, b, roof, (p, dy, side, gradient) => {
          if (side !== lastSide) {
            ny = 1 / Math.hypot(1, gradient);
            nx = side * roof.x * gradient * ny;
            nz = side * roof.z * gradient * ny;
            lastSide = side;
          }
          point(p, h + dy);
        });
        nx = nz = 0;
        ny = 1;
        raster(heights, a, b, c, h);
        continue;
      }
      ny = 1;
      point(a, h);
      point(c, h);
      point(b, h);
      if (bottom > 0 || open) {
        ny = -1;
        point(a, min);
        point(b, min);
        point(c, min);
      }
      if (open && grid) shelters.push([a,b,c,h,min]);
      else raster(heights, a, b, c, h);
    }
    if (roof && height >= 6) {
      const stack = flue(points, roof);
      if (stack) {
        // The flue extends 31 cm across either side of the ridge.
        const steepest = Math.max(roof.slope, roof.negativeSlope || 0);
        const base = h - Math.max(0.36, 0.31 * steepest + 0.04);
        ny = 0;
        owner = chimney;
        for (let j = 0; j < 4; j++) {
          const a = stack[j],
            b = stack[(j + 1) % 4],
            d = Math.hypot(a.x - b.x, a.y - b.y);
          nx = (b.y - a.y) / d;
          nz = (a.x - b.x) / d;
          point(a, base);
          point(a, h + 0.89);
          point(b, h + 0.89);
          point(b, h + 0.89);
          point(b, base);
          point(a, base);
        }
        nx = nz = 0;
        ny = 1;
        owner = chimney - 1;
        for (const j of [0, 2, 1, 0, 3, 2])
          point(stack[j], h + 0.89);
      }
    }
    if (!roof && height > 9 && bottom === 0) {
      for (let j = 0; j < triangles.length; j += 3) {
        const a = points[triangles[j]],
          b = points[triangles[j + 1]],
          c = points[triangles[j + 2]];
        const area = Math.abs(
          (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x),
        );
        if (area > 190)
          vents.push([(a.x + b.x + c.x) / 3, h, (a.y + b.y + c.y) / 3]);
      }
    }
  }
  const spans = [];
  // Split party walls at every height transition. Opposing spans are
  // internal, while duplicate exterior spans need only one owner.
  for (const walls of edges.values()) {
    const levels = [...new Set(walls.flatMap((w) => [w.min, w.h]))].sort(
      (a, b) => a - b,
    );
    for (let i = 1; i < levels.length; i++) {
      const lo = levels[i - 1],
        hi = levels[i];
      const owners = walls.filter((w) => w.min <= lo && w.h >= hi);
      const wall = owners[0];
      if (!wall || owners.some((w) => w.forward !== wall.forward)) continue;
      const { a, b, d, h, min } = wall;
      owner = wall.tone;
      ny = 0;
      nx = (b.y - a.y) / d;
      nz = (a.x - b.x) / d;
      if (wall.open) {
        point(a, lo);
        point(a, hi);
        point(b, hi);
        point(b, hi);
        point(b, lo);
        point(a, lo);
        continue;
      }
      // The eaves turn upwards along the slope. No cornice crosses a gable.
      const peak = [];
      if (wall.roof && hi === h) gable(a, b, wall.roof, (p, dy) => peak.push([p, h + dy]));
      owner = wall.frame ??= frame(wall, !peak.length);
      for (const [p, y] of peak) point(p, y);
      if (lo === min && wall.foundation < lo) {
        spans.push({ a, b, d, nx, nz, lo: wall.foundation, hi: lo, owner });
      }
      spans.push({ a, b, d, nx, nz, lo, hi, owner });
    }
  }
  const showing = shared(spans);
  spans.forEach((wall, i) => {
    const { a, b, d } = wall;
    ({ nx, nz, owner } = wall);
    const at = (t) => t === 0 ? a : t === d ? b : { x: a.x + ((b.x - a.x) * t) / d, y: a.y + ((b.y - a.y) * t) / d };
    for (const [from, to, lo, hi] of showing[i] ?? [[0, d, wall.lo, wall.hi]]) {
      const l = at(from), r = at(to);
      point(l, lo);
      point(l, hi);
      point(r, hi);
      point(r, hi);
      point(r, lo);
      point(l, lo);
    }
  });
  let openings;
  if (shelters.length) {
    openings = new Map();
    for (const [a, b, c, h, min] of shelters) {
      raster(heights, a, b, c, h, (index, x, z) => {
        if (heights[index] && !openings.has(index)) return;
        // Reserve headroom at the highest corner of this terrain cell.
        const high = Math.max(
          localHeight(grid, x - 1, z - 1),
          localHeight(grid, x + 1, z - 1),
          localHeight(grid, x - 1, z + 1),
          localHeight(grid, x + 1, z + 1),
        );
        if (min < high + 2.15) openings.delete(index);
        else openings.set(index, null);
      });
    }
    // Store only the supports close enough to intersect a walker in a cell.
    for (let k = 0; k < supports.length; k += 2) {
      const x = supports[k],
        z = supports[k + 1];
      for (
        let j = Math.max(0, Math.floor((z - 0.55) / roofStep));
        j < cells && j * roofStep <= z + 0.55;
        j++
      )
        for (
          let i = Math.max(0, Math.floor((x - 0.55) / roofStep));
          i < cells && i * roofStep <= x + 0.55;
          i++
        ) {
          const index = j * cells + i;
          const list = openings.get(index);
          if (list === undefined && heights[index]) continue;
          if (list) list.push(x, z);
          else openings.set(index, [x, z]);
        }
    }
  }
  // Project only from shadow-facing roof edges. The stored value is the
  // altitude below which sunlight is blocked, including lower roofs.
  const horizon = new Uint8Array(heights.length);
  for (let j = 0; j < cells; j++)
    for (let i = 0; i < cells; i++) {
      const h = heights[j * cells + i];
      if (
        !h ||
        (i &&
          j &&
          heights[j * cells + i - 1] >= h &&
          heights[(j - 1) * cells + i] >= h &&
          heights[(j - 1) * cells + i - 1] >= h)
      )
        continue;
      for (let k = 1; k <= i && k * 0.75 <= j && (k * roofStep) / 0.72 < h; k++) {
        const index = (j - Math.round(k * 0.75)) * cells + i - k;
        horizon[index] = Math.max(
          horizon[index],
          Math.round(h - (k * roofStep) / 0.72),
        );
      }
    }
  return {
    horizon,
    openings,
    heights,
    normals: new Int8Array(normals),
    xyz: new Float32Array(xyz),
    wall: new Float32Array(owners),
    frames: frames.slice(0, Math.max(1, Math.ceil(framed / 256)) * 256 * recordFloats),
    vents,
  };
}
