import { broadFirst } from "./broad-first.js";
import { buriedFaces } from "./buried-faces.js";
import { signs } from "./central-layout.js";
import { surfacePalette } from "./surface-palette.js";
import { surveyBounds } from "./survey-view.js";
import { indexVehicle } from "./fleet-buffers.js";
import { packNormals } from "./packed-normals.js";
import { portals } from "./domain/station-entrances.js";
import { entryGeometry } from "./entry-geometry.js";
import { openStairGeometry } from "./presentation/open-stair-geometry.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { trackEndGeometry } from "./track-end-geometry.js";
import { stationBays } from "./station-bays.js";
import { portal } from "./station-portal.js";
import { platforms } from "./platforms.js";
import * as T from "three";
import { eastWing } from "./station-east.js";
import { localHeight } from "./surface.js";
import { packFloor } from "./floor-grid.js";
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
  function box(x, y, z, w, h, d, tint, angle = 0.054, tilt = 0, glass = false) {
    (glass ? panes : solid).push({ x, y, z, w, h, d, tint, angle, tilt });
  }
  platforms(box, solid, tracks, part, heightAt);
  // Welding changes the geometry, so take what carries before it.
  const deck = solid.at(-1), xyz = deck.attributes.position.array;
  const floor = packFloor([{ xyz, index: Uint32Array.from({ length: xyz.length / 3 }, (_, i) => i), treads: deck.userData.treads }], heightAt);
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
  // Main portal survey frame and the east wing photograph, in scene metres.
  const detail = {
    x: 140.5, y: 12, z: 395.5, visibleWithin: 950,
    photo: { x: 194, y: 10, z: 361, within: 300, url: "/ravintola.jpg" },
  };
  const start = solid.length, closed = [];
  const east = (x, z) => detail.x + 0.998542 * x + 0.053974 * z;
  const south = (x, z) => detail.z - 0.053974 * x + 0.998542 * z;
  portal(
    (g, x, y, z, tint) => part(g, east(x, z), y, south(x, z), tint),
    (x, y, z, w, h, d, tint) => box(east(x, z), y, south(x, z), w, h, d, tint),
    (draw) => { const from = solid.length; draw(); closed.push(...solid.splice(from)); },
  );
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
  // The front is only there from near, so it hides nothing of the hall. Two boxes that
  // hide each other's side lie flat together, and neither side shows.
  const boxesOf = (parts) => parts.filter((part) => !part.isBufferGeometry), hall = boxesOf(solid), front = boxesOf(entrance);
  for (const [boxes, hiding] of [[hall, hall], [front, [...hall, ...front]]])
    buriedFaces(boxes, hiding).forEach((bits, i) => { boxes[i].buried = bits; });
  const sections = [
    { role: "structure", parts: solid },
    { role: "glazing", parts: panes, translucent: true },
    { role: "entrance", parts: entrance, detail },
    { role: "shut", parts: closed, detail: { ...detail, photo: undefined } },
  ].map(({ parts, role, translucent = false, detail }) => {
    // Preserve seams and provoking vertices. Only generated triangle lists
    // need welding. The boxes and most curved parts already have indices.
    const { merged, index, palette } = assemble(parts);
    // Platforms and canopies have exact unit UVs. Keep fractional and
    // negative coordinates on the entrance at full precision.
    const uv = merged.attributes.uv.array;
    if (uv.every(v => Object.is(v, 0) || v === 1))
      merged.setAttribute("uv", new T.BufferAttribute(new Uint8Array(uv), 2));
    // Glass is drawn in the order it was built.
    const ends = translucent ? undefined : broadFirst(merged.attributes.position.array, index);
    merged.setIndex(new T.BufferAttribute(index, 1));
    const section = pack(merged, transfer);
    section.ends = ends;
    section.role = role;
    if (role === "structure") section.floor = floor;
    section.translucent = translucent;
    section.detail = detail;
    section.palette = palette;
    transfer.push(palette.buffer);
    if (!translucent) {
      section.boxes = surveyBounds(section.attributes.position.array, 3, index);
      transfer.push(section.boxes.buffer);
    }
    return section;
  });
  transfer.push(...Object.values(floor).map((list) => list.buffer));
  return sections;
}

// A single box topology serves every beam, post and window frame.
// Keep the original three Float32 transform boundaries and part order.
function assemble(parts) {
  let count = 0, length = 0;
  for (const g of parts) {
    if (g.isBufferGeometry && !g.index) indexVehicle(g);
    count += g.isBufferGeometry ? g.attributes.position.count : 24;
    length += g.isBufferGeometry ? g.index.count : 36;
    for (let bits = g.buried; bits; bits &= bits - 1) length -= 6;
  }
  const index = count <= 65535 ? new Uint16Array(length) : new Uint32Array(length);
  const position = new Float32Array(count * 3);
  const normal = new Float32Array(count * 3);
  const uv = new Float32Array(count * 2);
  const ids = new Uint8Array(count);
  const { palette, lookup } = surfacePalette();
  const box = new T.BoxGeometry();
  const corners = box.attributes.position.array;
  const rotation = new T.Matrix4(), matrix = new T.Matrix3();
  const axes = box.attributes.normal.array.slice();
  let offset = 0, cursor = 0, lastAngle, lastTilt;
  for (const part of parts) {
    const g = part.isBufferGeometry ? part : box;
    if (g === box) {
      const { w, h, d, angle, tilt, x, y, z } = part;
      const c = Math.cos(angle), s = Math.sin(angle);
      const u = Math.cos(tilt), v = Math.sin(tilt);
      const f = Math.fround;
      for (let i = 0, j = offset * 3; i < corners.length; i += 3, j += 3) {
        const a = f(corners[i] * w), b = f(corners[i + 1] * h), r = f(corners[i + 2] * d);
        const t = f(u * a - v * b);
        position[j] = f(c * t + s * r) + x;
        position[j + 1] = f(v * a + u * b) + y;
        position[j + 2] = f(-s * t + c * r) + z;
      }
      if (angle !== lastAngle || tilt !== lastTilt) {
        box.attributes.normal.array.set(axes);
        // Preserve Three's per-pass normal normalization, including translation.
        const n = box.attributes.normal;
        n.applyNormalMatrix(matrix.getNormalMatrix(rotation.makeRotationZ(tilt)));
        n.applyNormalMatrix(matrix.getNormalMatrix(rotation.makeRotationY(angle)));
        n.applyNormalMatrix(matrix.identity());
        lastAngle = angle;
        lastTilt = tilt;
      }
    }
    const attr = g.attributes;
    const end = offset + attr.position.count;
    if (g !== box) position.set(attr.position.array, offset * 3);
    normal.set(attr.normal.array, offset * 3);
    uv.set(attr.uv.array, offset * 2);
    const src = g.index.array;
    for (let i = 0; i < src.length; i++) if (!(part.buried >> i / 6 & 1)) index[cursor++] = offset + src[i];
    const tint = g === box ? part.tint : g.userData.tint;
    if (tint) ids.fill(lookup(...tint), offset, end);
    else {
      const values = attr.pigment.array;
      for (let i = 0; i < values.length; i += 4)
        ids[offset + i / 4] = lookup(values[i], values[i + 1], values[i + 2], values[i + 3]);
    }
    offset = end;
  }
  const merged = new T.BufferGeometry();
  merged.setAttribute("position", new T.BufferAttribute(position, 3));
  merged.setAttribute("normal", new T.BufferAttribute(normal, 3));
  merged.setAttribute("uv", new T.BufferAttribute(uv, 2));
  merged.setAttribute("surfaceId", new T.BufferAttribute(ids, 1));
  return { merged, index, palette };
}

export function stationExtras(tracks, grid, transfer) {
  const ground = (x, z) => localHeight(grid, x, z), ends = trackEndGeometry(tracks, ground);
  return {
    signs,
    ends: pack(ends, transfer),
    entries: Object.fromEntries(portals.map(p => {
      const { solid, glass, behind } = entryGeometry(p);
      // The stairs without a roof ride along with K.
      const place = { ...p, y: ground(p.x, p.z) + 0.01 }, slabs = p.code === "K" && openStairGeometry(ground, place, true), all = slabs ? mergeGeometries([slabs, solid, openStairGeometry(ground, place)]) : solid;
      const own = slabs && { from: slabs.attributes.position.count, to: slabs.attributes.position.count + solid.attributes.position.count };
      return [p.code, { own, solid: pack(all, transfer), glass: pack(glass, transfer), behind: pack(behind, transfer) }];
    })),
  };
}

function pack(geometry, transfer) {
  geometry.computeBoundingSphere();
  const attributes = {};
  for (const [name, { array, itemSize }] of Object.entries(
    geometry.attributes,
  )) {
    attributes[name] = name === "normal" ? { array: packNormals(array), itemSize: 4, normalized: true } : { array, itemSize };
    transfer.push(attributes[name].array.buffer);
  }
  const { center, radius } = geometry.boundingSphere;
  const index = geometry.index?.array;
  if (index) transfer.push(index.buffer);
  return { index, attributes, center: center.toArray(), radius };
}
