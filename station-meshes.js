import { surveyBounds } from "./survey-view.js";
import { indexVehicle } from "./fleet-buffers.js";
import { entryGeometry, portals } from "./entry-geometry.js";
import { trackEndGeometry } from "./track-end-geometry.js";
import { stationBays } from "./station-bays.js";
import { portal } from "./station-portal.js";
import { platforms } from "./platforms.js";
import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { eastWing } from "./station-east.js";
import { localHeight } from "./surface.js";
// Small structures missing from the survey. Keep platform edges parallel
// to the actual paired rail centre lines, in the same frame as the trains.
export function stationMeshes(tracks, grid, transfer) {
  const heightAt = (x, z) => localHeight(grid, x, z);
  const solid = [],
    panes = [];
  const frame = [0.125, 0.19, 0.175],
    copper = [0.24, 0.39, 0.33],
    bronze = [0.33, 0.24, 0.14],
    lamp = [1, 0.77, 0.39, 1];
  function part(g, x, y, z, tint, angle = 0.054, tilt = 0, glass = false) {
    g.rotateZ(tilt).rotateY(angle).translate(x, y, z);
    // A uniform part needs only one palette lookup after welding.
    g.userData.tint = tint;
    (glass ? panes : solid).push(g);
  }
  function box(x, y, z, w, h, d, color, angle, tilt, glass) {
    part(
      new T.BoxGeometry(w, h, d),
      x,
      y,
      z,
      color,
      angle,
      tilt,
      glass,
    );
  }
  platforms(box, solid, tracks, part, heightAt);
  // Repeated arch ribs, purlins and translucent roof lights.
  for (let bay = 0; bay < 4; bay++) {
    const x = 111.6 + bay * 15.98,
      z = 324.5 - bay * 0.86;
    for (let k = 0; k < 8; k++) {
      const u = (k + 0.5) / 8 - 0.5,
        dx = u * 16;
      const y = 11.35 + 2.6 * (1 - 4 * u * u),
        angle = Math.atan(-1.3 * u);
      box(
        x + dx - 3.61,
        y,
        z - 67 - dx * 0.054,
        2.025 / Math.cos(angle),
        0.065,
        134,
        [0.34, 0.53, 0.58],
        0.054,
        angle,
        true,
      );
      box(
        x + dx - 3.61,
        y + 0.03,
        z - 67 - dx * 0.054,
        0.073,
        0.12,
        134,
        frame,
      );
      for (let j = 0; j <= 10; j++) {
        const d = 13.38 * j;
        box(
          x + dx - d * 0.054,
          y - 0.08,
          z - d - dx * 0.054,
          2.1 / Math.cos(angle),
          0.22,
          0.21,
          frame,
          0.054,
          angle,
        );
      }
    }
  }
  // Station portico and paired spherical lamps.
  for (const [x, z, w, depth] of [[140.6, 398.8, 21, 5.4]]) {
    const y = heightAt(x, z);
    box(x, y + 3.99, z, w, 0.3, depth, copper);
    box(x, y + 3.75, z, w + 0.14, 0.22, depth + 0.07, bronze);
    for (let d = -w / 2 + 0.6; d < w / 2; d += 1.24) {
      box(x + d, y + 3.624, z - 0.054 * d, 0.047, 0.09, depth - 0.04, frame);
      if (Math.abs(d) < w / 2 - 1.6)
        box(x + d, y + 3.567, z - 0.054 * d, 0.17, 0.035, 1.05, lamp);
    }
    for (const side of [-1, 1])
      box(
        x + side * (w * 0.5 - 0.4),
        y + 1.85,
        z + depth * 0.35 - side * w * 0.027,
        0.145,
        3.98,
        0.145,
        frame,
      );
    for (let d = -w / 2 + 0.24; d < w / 2; d += 0.89)
      box(x + d, y + 4.16, z - d * 0.054, 0.032, 0.085, depth, frame);
    box(x + 0.11, y + 3.61, z + depth * 0.45, w - 0.4, 0.09, 0.11, lamp);
  }
  const start = solid.length;
  portal((g, x, y, z, tint) => {
    part(
      g,
      140.5 + 0.998542 * x + 0.053974 * z,
      y,
      395.5 - 0.053974 * x + 0.998542 * z,
      tint,
    );
  });
  stationBays(box);
  eastWing(box, part);
  const entrance = solid.splice(start);
  // Reconstruct the bays hidden by scaffolding in the captured east wing.
  const red = [0.59, 0.437, 0.356, 7],
    band = [0.451, 0.318, 0.261, 7],
    recess = [0.14, 0.135, 0.13];
  function wing(x, y, out, w, h, d, color) {
    box(159 + x + 0.054 * out, y, 383.34 - 0.054 * x + out, w, h, d, color);
  }
  wing(18.34, 8.52, 0.04, 36.64, 14.74, 0.44, red);
  wing(18.34, 15.95, 0.32, 36.81, 0.32, 0.94, band);
  wing(18.34, 15.68, 0.37, 36.81, 0.14, 0.94, copper);
  wing(18.34, 3.54, 0.29, 36.81, 1.67, 0.42, band);
  for (let i = 0; i < 9; i++) {
    const x = 2.3 + i * 4;
    wing(x, 9.37, 0.32, 3.23, 9.89, 0.16, recess);
    wing(x, 9.26, 0.422, 2.77, 9.32, 0.045, [0.27, 0.356, 0.366, 2]);
    for (const dx of [-1.59, 1.59])
      wing(x + dx, 9.36, 0.52, 0.19, 10.06, 0.53, band);
    for (const dx of [-0.69, 0, 0.69])
      wing(x + dx, 9.36, 0.47, 0.067, 9.62, 0.092, frame);
    for (let j = 0; j <= 7; j++)
      wing(x, 4.62 + j * 1.31, 0.48, 2.88, 0.085, 0.113, frame);
    wing(x, 4.37, 0.59, 3.32, 0.31, 0.89, red);
    wing(x, 14.34, 0.51, 3.22, 0.16, 0.68, red);
  }
  return [solid, panes, entrance].map((parts) => {
    // Preserve seams and provoking vertices. Only generated triangle lists
    // need welding. The boxes and most curved parts already have indices.
    for (const part of parts) if (!part.index) indexVehicle(part);
    // Write directly to the final index array instead of growing a JS
    // number array for hundreds of thousands of references.
    const count = parts.reduce((n, g) => n + g.attributes.position.count, 0);
    const length = parts.reduce((n, g) => n + g.index.count, 0);
    const index = count <= 65535 ? new Uint16Array(length) : new Uint32Array(length);
    let offset = 0, cursor = 0;
    for (const g of parts) {
      const src = g.index.array;
      for (let i = 0; i < src.length; i++) index[cursor++] = offset + src[i];
      offset += g.attributes.position.count;
      g.setIndex(null);
    }
    const { ids, palette } = packSurfaces(parts, count);
    const merged = mergeGeometries(parts);
    merged.setAttribute("surfaceId", new T.BufferAttribute(ids, 1));
    // Platforms and canopies have exact unit UVs. Keep fractional and
    // negative coordinates on the entrance at full precision.
    const uv = merged.attributes.uv.array;
    if (uv.every(v => Object.is(v, 0) || v === 1))
      merged.setAttribute("uv", new T.BufferAttribute(new Uint8Array(uv), 2));
    merged.setIndex(new T.BufferAttribute(index, 1));
    const section = pack(merged, transfer);
    section.palette = palette;
    transfer.push(palette.buffer);
    if (parts !== panes) {
      section.boxes = surveyBounds(section.attributes.position.array, 3, index);
      transfer.push(section.boxes.buffer);
    }
    return section;
  });
}

// Keep Float32 colours and sign/clock selectors exact. Only the platform
// strip has varying pigments within a part, so weld that stream first.
function packSurfaces(parts, count) {
  const ids = new Uint8Array(count);
  const palette = new Float32Array(64 * 4);
  let used = 0, offset = 0;
  function lookup(r, g, b, kind = 0) {
    r = Math.fround(r);
    g = Math.fround(g);
    b = Math.fround(b);
    kind = Math.fround(kind);
    for (let k = 0; k < used; k += 4)
      if (palette[k] === r && palette[k + 1] === g &&
          palette[k + 2] === b && palette[k + 3] === kind) return k / 4;
    if (used === palette.length) throw Error("Station palette full");
    palette.set([r, g, b, kind], used);
    used += 4;
    return used / 4 - 1;
  }
  for (const part of parts) {
    const tint = part.userData.tint;
    if (tint) {
      const end = offset + part.attributes.position.count;
      ids.fill(lookup(...tint), offset, end);
      offset = end;
    } else {
      const values = part.attributes.pigment.array;
      for (let i = 0; i < values.length; i += 4)
        ids[offset++] = lookup(values[i], values[i + 1], values[i + 2], values[i + 3]);
      part.deleteAttribute("pigment");
    }
  }
  return { ids, palette };
}

export function stationExtras(tracks, grid, transfer) {
  const ends = trackEndGeometry(tracks, (x, z) => localHeight(grid, x, z));
  return {
    ends: pack(ends, transfer),
    entries: portals.map((p) => entryGeometry(p).map((g) => pack(g, transfer))),
  };
}

function pack(geometry, transfer) {
  geometry.computeBoundingSphere();
  const attributes = {};
  for (const [name, { array, itemSize }] of Object.entries(
    geometry.attributes,
  )) {
    attributes[name] = { array, itemSize };
    transfer.push(array.buffer);
  }
  const { center, radius } = geometry.boundingSphere;
  const index = geometry.index?.array;
  if (index) transfer.push(index.buffer);
  return { index, attributes, center: center.toArray(), radius };
}
