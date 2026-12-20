import { replacesBuilding } from "./domain/landmarks.js";
import { roofStep, roofCells as cells } from "./domain/roof-grid.js";
import { stationTile, tileSize as size } from "./domain/grid.js";
import { pasilaTile, pasilaPart, pasilaPiers, pierRadius } from "./pasila.js";
import { pitch, measuredRoof, slopes, gable, flue } from "./pitched-roof.js";
import { classifyRings } from "@mapbox/vector-tile";
import { localHeight } from "./surface.js";
import { alphabet } from "./building-style.js";
import earcut from "earcut";
export { cells };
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
export function extrude(l, key, grid, mask, canopies, finishes, ridges) {
  // Composite open shelters last. Only cells with no other building below
  // the roof can be opened, regardless of polygon order or survey overlap.
  const shelters = [], supports = [];
  let polygon = 0;
  const xyz = [],
    uv = [],
    styles = [],
    decks = [],
    vents = [];
  const edges = new Map(),
    heights = mask ? new Uint8Array(mask) : new Uint8Array(cells * cells),
    normals = [];
  let variant,
    top,
    nx = 0,
    ny = 1,
    nz = 0;
  function point(p, h, u = 0, v = -1) {
    xyz.push(p.x, h, p.y);
    uv.push(u, v);
    styles.push(variant, top);
    normals.push(
      Math.round(nx * 127),
      Math.round(ny * 127),
      Math.round(nz * 127),
    );
  }
  function column(x, y, radius, base, min, h) {
    const pillar = [
      { x: x - radius, y: y - radius },
      { x: x + radius, y: y - radius },
      { x: x + radius, y: y + radius },
      { x: x - radius, y: y + radius },
    ];
    ny = 0;
    top = h;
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
  for (let i = 0; i < l.length; i++) {
    const f = l.feature(i),
      r = f.properties,
      sourceHeight = r.render_height || 9,
      sourceBase = r.render_min_height || 0;
    if (r.hide_3d || sourceHeight <= sourceBase) continue;
    // Consume every polygon's finish, even if a station replacement
    // or the survey mask will suppress its geometry.
    const stationPart = replacesBuilding(key, f.id);

    for (let rings of classifyRings(f.loadGeometry())) {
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
      const code = finishes ? alphabet.indexOf(finishes[polygon]) : -1;
      polygon++;
      if (stationPart || station?.skip) continue;
      const bottom = station?.bottom ?? sourceBase,
        height = station?.height ?? sourceHeight;
      const seed =
        Math.abs(
          Math.sin(points[0].x * 7.31 + points[0].y * 17.79) * 15271.43,
        ) % 1;
      variant =
        code < 0
          ? (height < 8 ? 4 : Math.floor(seed * 4)) + seed
          : (code % 9) + (Math.floor(code / 9) + seed) / 7;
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
        for (const p of rings[0]) {
          const y = localHeight(grid, p.x, p.y);
          level += y;
          low = Math.min(low, y);
        }
        level = Math.round((level / rings[0].length) * 2) * 0.5;
      }
      const open =
        bottom === 0 &&
        height >= 2 &&
        height <= 9 &&
        (station?.shelter || openRoof(rings[0], canopies));
      const h = level + (open && (height === 9 || station?.shelter) ? 3.3 : height),
        min = open ? h - 0.24 : level + bottom;
      if (open) {
        // Inset columns along longer sides keep waiting areas and sight lines open.
        const ring = rings[0];
        const centre = ring.reduce(
          (c, p) => [c[0] + p.x / ring.length, c[1] + p.y / ring.length],
          [0, 0],
        );
        for (let i = 0; i < ring.length; i++) {
          const a = ring[i],
            b = ring[(i + 1) % ring.length];
          const length = Math.hypot(a.x - b.x, a.y - b.y);
          if (length < 1.6) continue;
          const count = Math.ceil(length / 5.5);
          for (let j = 0; j < count; j++) {
            const t = (j + 0.5) / count;
            const x = centre[0] * 0.15 + 0.85 * (a.x + (b.x - a.x) * t),
              y = centre[1] * 0.15 + 0.85 * (a.y + (b.y - a.y) * t);
            supports.push(x, y);
            column(x, y, 0.069, level - 1, min, h);
          }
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
        (ridges?.[polygon - 1] === undefined
          ? pitch(points, height, code % 9)
          : measuredRoof(points, height, ridges[polygon - 1]));
      top = h;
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
            variant,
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
          for (let j = 0; j < 4; j++) {
            const a = stack[j],
              b = stack[(j + 1) % 4],
              d = Math.hypot(a.x - b.x, a.y - b.y);
            nx = (b.y - a.y) / d;
            nz = (a.x - b.x) / d;
            point(a, base, 0, -0.3);
            point(a, h + 0.89, 0, -0.3);
            point(b, h + 0.89, 0, -0.3);
            point(b, h + 0.89, 0, -0.3);
            point(b, base, 0, -0.3);
            point(a, base, 0, -0.3);
          }
          nx = nz = 0;
          ny = 1;
          for (const j of [0, 2, 1, 0, 3, 2])
            point(stack[j], h + 0.89, 0, -0.3);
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
  }

  if (finishes && finishes.length !== polygon)
    throw Error("Mismatched building finishes " + key);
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
      variant = wall.variant;
      top = h;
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
      if (wall.roof && hi === h) {
        top = h + wall.roof.rise + 1.5;
        gable(a, b, wall.roof, (p, dy) =>
          point(p, h + dy, 0.028, 1.45 + dy * 0.2),
        );
        top = h;
      }
      // Fit whole bays to each edge. Tiny returns and reveals stay blank.
      const u = d < 1.65 ? 0 : Math.max(1, Math.round(d / 3.42)) / 4;
      if (lo === min && wall.foundation < lo) {
        const y = wall.foundation;
        point(a, y, 0, -0.2);
        point(a, lo, 0, -0.2);
        point(b, lo, u, -0.2);
        point(b, lo, u, -0.2);
        point(b, y, u, -0.2);
        point(a, y, 0, -0.2);
      }
      const floors = Math.max(
        1,
        Math.round((h - min) / (Math.floor(variant) === 6 ? 3.8 : 3.25)),
      );
      const v0 = ((lo - min) * floors) / (h - min),
        v1 = ((hi - min) * floors) / (h - min);
      const start = u && u <= 0.5 && Math.floor(variant) === 4 ? 0.5 : 0;
      point(a, lo, start, v0);
      point(a, hi, start, v1);
      point(b, hi, start + u, v1);
      point(b, hi, start + u, v1);
      point(b, lo, start + u, v0);
      point(a, lo, start, v0);

      // Match the balcony columns in bake-facades. Never span a party
      // wall or a split storey. Keep only the owning tile at a seam.
      const style = Math.floor(variant);
      if (u && (style === 1 || style === 3 || style === 8)) {
        const pitch = d / (4 * u), rise = (h - min) / floors;
        if (pitch < 2.65 || rise < 2.5) continue;
        for (let bay = style === 1 ? 3 : 1; bay < u * 4; bay += 4) {
          const along = (bay + .5) * pitch;
          const x = a.x - nz * along, z = a.y + nx * along;
          if (x < 0 || z < 0 || x >= size || z >= size) continue;
          const first = Math.max(1, Math.ceil(v0));
          const count = Math.floor(v1) - first;
          // One 32-byte column. Low four bits hold the style,
          // high bits hold the number of repeated upper floors.
          if (count > 0) decks.push(x, min + (first + .15) * rise, z,
            count * 16 + style, nx, nz, pitch * .8125, rise);
        }
      }
    }
  }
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
    decks: new Float32Array(decks),
    heights,
    normals: new Int8Array(normals),
    xyz: new Float32Array(xyz),
    uv: new Float32Array(uv),
    styles: new Float32Array(styles),
    vents,
  };
}
