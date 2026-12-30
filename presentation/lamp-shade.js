import { BufferAttribute, BufferGeometry, DynamicDrawUsage, Mesh, MeshBasicMaterial, Sphere } from "three";
import { prefixStream } from "../gpu/stream-prefix.js";
import { mast, mastKinds } from "../domain/squares.js";
import { lanes } from "./lamp-view.js";

// What the lamps throw into the nearest map of the sun: all of them in one mesh of plain
// corners, written anew when that map is. So they are one draw, with the program that
// every other caster has. Nobody sees the mesh itself.
export const budget = 5000;
// Lamps shrink towards the farthest, so that with a low sun no row of shadows ends at once.
const reach = 300, whole = 0.7;
// A line narrower than this many texels breaks into dots.
const unbroken = 1.54;

// Rods of three sides and heads of four. A rod is [x, y, z, x, y, z, half its width], a head
// [x, z, bottom, top, half its length, half its depth].
const rod = (...at) => ({ at }), head = (...box) => ({ box });
const four = (visit) => [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([x, z]) => visit(x * Math.SQRT1_2, z * Math.SQRT1_2));
const crossed = (y, out) => [rod(-out, y, -out, out, y, out, 0.03), rod(-out, y, out, out, y, -out, 0.03)];
const tall = mastKinds[mast.tall].head, lantern = mastKinds[mast.lantern].head, branched = mastKinds[mast.branched].head;
export const shapes = {
  modern: [rod(0, 0, 0, 0, 7.09, 0, 0.065), rod(0, 7.05, 0, 0.6, 7.05, 0, 0.045), head(0.92, 0, 7.02, 7.13, 0.39, 0.16)],
  classic: [rod(0, 0, 0, 0, 5.7, 0, 0.055), rod(0, 5.1, 0, 0.92, 5.6, 0, 0.022), head(0.92, 0, 5.06, 5.45, 0.18, 0.18)],
  [mast.tall]: [rod(0, 0, 0, 0, tall + 0.16, 0, 0.08), ...crossed(tall, 0.5), ...four((x, z) => head(0.78 * x, 0.78 * z, tall - 0.02, tall + 0.12, 0.24, 0.24))],
  [mast.lantern]: [rod(0, 0, 0, 0, lantern - 0.25, 0, 0.055), head(0, 0, lantern - 0.25, lantern + 0.28, 0.18, 0.18)],
  [mast.branched]: [rod(0, 0, 0, 0, branched + 0.3, 0, 0.09), ...crossed(branched, 0.65), ...four((x, z) => head(0.92 * x, 0.92 * z, branched - 0.3, branched + 0.1, 0.17, 0.17)), head(0, 0, branched + 0.32, branched + 0.7, 0.17, 0.17)],
};
const sides = [0, 1, 4, 0, 4, 3, 1, 2, 5, 1, 5, 4, 2, 0, 3, 2, 3, 5];
const walls = [0, 1, 5, 0, 5, 4, 1, 2, 6, 1, 6, 5, 2, 3, 7, 2, 7, 6, 3, 0, 4, 3, 4, 7, 4, 5, 6, 4, 6, 7];
const around = [0, 1, 2].map((k) => [Math.cos(k * 2 * Math.PI / 3), Math.sin(k * 2 * Math.PI / 3)]);
// A shape whose rods are at least `width` wide from every side.
export function model(shape, width) {
  const points = [], corners = [];
  for (const { at, box } of shape) {
    const from = points.length / 3;
    if (box) {
      const [x, z, low, high, u, v] = box;
      for (const y of [low, high]) for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) points.push(x + a * Math.max(u, width / 2), y, z + b * Math.max(v, width / 2));
    } else {
      const [x, y, z, u, v, w, half] = at, level = Math.hypot(u - x, w - z), length = Math.hypot(level, v - y);
      // Three sides seen from anywhere are at least one and a half radii wide.
      const r = Math.max(half, width / 2) * 4 / 3;
      const [cx, cz] = level ? [(u - x) / level, (w - z) / level] : [1, 0], up = level / length, over = (v - y) / length;
      for (const [px, py, pz] of [[x, y, z], [u, v, w]]) for (const [a, b] of around)
        points.push(px + r * (a * cx * over - b * cz), py - r * a * up, pz + r * (a * cz * over + b * cx));
    }
    for (const corner of box ? walls : sides) corners.push(from + corner);
  }
  return { points, corners };
}

export function lampShade() {
  const geometry = new BufferGeometry();
  const position = new BufferAttribute(new Float32Array(3 * budget), 3).setUsage(DynamicDrawUsage);
  const index = new BufferAttribute(new Uint16Array(3 * budget), 1).setUsage(DynamicDrawUsage);
  prefixStream(position);
  prefixStream(index);
  // Three still sorts uncullable meshes by their sphere. Use the actual
  // search centre instead of scanning unused positions at the origin.
  geometry.boundingSphere = new Sphere();
  geometry.setAttribute("position", position);
  geometry.setIndex(index);
  geometry.setDrawRange(0, 0);
  const mesh = new Mesh(geometry, new MeshBasicMaterial());
  mesh.name = "lamps shadow";
  mesh.layers.set(1);
  mesh.frustumCulled = false;
  mesh.visible = false;
  let models, wide;
  // `streets` holds `count` street lamps and `squares` those of squares, `x` and `z` are the
  // middle of the picture. `map` is the square of the sun map: its middle and width along
  // its axes, the size of a texel, and the turn of the world into them. Gives the mesh, for
  // the time of that map, or nothing.
  function fill(streets, count, squares, x, z, { a, b, width, texel, rays }) {
    if (wide !== (wide = unbroken * texel)) models = Object.fromEntries(Object.entries(shapes).map(([kind, shape]) => [kind, model(shape, wide)]));
    const e = rays.elements, near = [], half = width / 2 + 1.5;
    const look = (list, end, kindOf) => {
      for (let i = 0; i < end; i += lanes) {
        const dx = list[i] - x, dz = list[i + 2] - z;
        if (Math.abs(dx) >= reach || Math.abs(dz) >= reach) continue;
        const away = Math.hypot(dx, dz);
        if (away >= reach) continue;
        const u = e[0] * list[i] + e[4] * list[i + 1] + e[8] * list[i + 2] - a, v = e[1] * list[i] + e[5] * list[i + 1] + e[9] * list[i + 2] - b;
        // The foot lies at (u, v), and its top up to twelve metres further along the map.
        if (Math.min(u, u + 12 * e[4]) > half || Math.max(u, u + 12 * e[4]) < -half || Math.min(v, v + 12 * e[5]) > half || Math.max(v, v + 12 * e[5]) < -half) continue;
        near.push({ list, i, away, kind: kindOf(list[i + 5]) });
      }
    };
    look(streets, count * lanes, (scale) => scale === 1 ? "modern" : "classic");
    look(squares, squares.length, (kind) => kind);
    near.sort((p, q) => p.away - q.away);
    let last = reach, sum = 0, kept = 0;
    for (; kept < near.length; kept++) {
      sum += models[near[kept].kind].corners.length / 3;
      if (sum > budget) { last = near[kept].away; break; }
    }
    let m = 0, n = 0, height = 0;
    for (let j = 0; j < kept; j++) {
      const { list, i, away, kind } = near[j];
      height = Math.max(height, Math.abs(list[i + 1]));
      const { points, corners } = models[kind], t = Math.min(1, Math.max(0, (last - away) / ((1 - whole) * last)));
      const tall = t * t * (3 - 2 * t), cos = list[i + 3], sin = list[i + 4];
      for (const corner of corners) index.array[n++] = m + corner;
      for (let k = 0; k < points.length; k += 3, m++) {
        position.array[3 * m] = list[i] + cos * points[k] + sin * points[k + 2];
        position.array[3 * m + 1] = list[i + 1] + tall * points[k + 1];
        position.array[3 * m + 2] = list[i + 2] - sin * points[k] + cos * points[k + 2];
      }
    }
    for (const [attribute, size] of [[position, 3 * m], [index, n]]) {
      attribute.clearUpdateRanges();
      if (!size) continue;
      attribute.addUpdateRange(0, size);
      attribute.needsUpdate = true;
    }
    geometry.boundingSphere.center.set(x, 0, z);
    geometry.boundingSphere.radius = Math.hypot(reach + 2, height + 12);
    geometry.setDrawRange(0, n);
    return n ? mesh : null;
  }
  return { mesh, fill };
}
