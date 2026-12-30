import * as T from "three";
import { warmDistant } from "./presentation/pipelines.js";
import { hullGeometry } from "./ais-hull.js";
import { shipMaterial, paintFor } from "./ship-material.js";
import { waveTime } from "./sky-uniforms.js";
import { ferryAccess } from "./domain/landings.js";

// Small craft at the mapped piers. The piers are real, the boats are not:
// nobody publishes which berth is taken. Most of Helsinki's boats winter
// ashore, so the season decides how many are left afloat.
export function afloat(ms) {
  const month = new Date(ms).getUTCMonth() + new Date(ms).getUTCDate() / 31;
  const rise = Math.min(1, Math.max(0, (month - 4) / 1.4)), fall = Math.min(1, Math.max(0, (month - 8.9) / 1.6));
  return 0.13 + 0.6 * rise * (1 - fall);
}

function hash(i, j) {
  let h = Math.imul(i, 374761393) + Math.imul(j, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}
function away(px, pz, [ax, az, bx, bz]) {
  const dx = bx - ax, dz = bz - az, l = dx * dx + dz * dz || 1;
  const t = Math.min(1, Math.max(0, ((px - ax) * dx + (pz - az) * dz) / l));
  return Math.hypot(px - ax - t * dx, pz - az - t * dz);
}
// Live ferries and island boats use the Market Square and the landings.
const landings = [...ferryAccess.gates.map(({ x, z }) => [x, z]), ...ferryAccess.decks.map((d) => d.points[0])];
const busy = (x, z) => (x > 760 && x < 1070 && z > 690 && z < 960) || landings.some(([a, b]) => Math.hypot(a - x, b - z) < 90);

// [x, z, heading in radians, length, kind, seed] for every boat afloat.
export function berths(data, heightAt, share) {
  const edges = [];
  for (const [, width, stone, path] of data.decks)
    for (let i = 1; i < path.length; i++) edges.push([...path[i - 1], ...path[i], width / 2, stone, path]);
  // Bucket the edges, or every boat would measure two thousand of them.
  const patch = 48, near = new Map();
  for (const e of edges)
    for (let i = Math.floor((Math.min(e[0], e[2]) - 20) / patch); i <= Math.floor((Math.max(e[0], e[2]) + 20) / patch); i++)
      for (let j = Math.floor((Math.min(e[1], e[3]) - 20) / patch); j <= Math.floor((Math.max(e[1], e[3]) + 20) / patch); j++) {
        const key = i * 4096 + j;
        if (near.has(key)) near.get(key).push(e);
        else near.set(key, [e]);
      }
  const boats = [];
  for (const edge of edges) {
    const [ax, az, bx, bz, half, stone, path] = edge, d = Math.hypot(bx - ax, bz - az);
    if (d < 12 || stone || busy(ax, az)) continue;
    // Outward sides: both for a line, one for an outline.
    let turn = 0;
    if (!half) for (let i = 1; i < path.length; i++) turn += path[i - 1][0] * path[i][1] - path[i][0] * path[i - 1][1];
    const ux = (bx - ax) / d, uz = (bz - az) / d;
    for (const side of half ? [1, -1] : [turn > 0 ? 1 : -1]) {
      const nx = uz * side, nz = -ux * side;
      for (let t = 4; t < d - 3; t += 5.6) {
        const seed = Math.round((ax + ux * t) * 10) * 7 + Math.round((az + uz * t) * 10) + side;
        if (hash(seed, 1) > share) continue;
        const dice = hash(seed, 2), length = 6.5 + 5 * hash(seed, 3) ** 1.5;
        // In the cold months most of what is left lies under tarpaulins.
        const kind = dice < 0.26 ? "sail" : dice < 0.33 ? "pilot" : dice < (share < 0.3 ? 0.74 : 0.4) ? "covered" : "cabin";
        const x = ax + ux * t + nx * (half + 0.9 + length / 2), z = az + uz * t + nz * (half + 0.9 + length / 2);
        const stern = [x + nx * length / 2, z + nz * length / 2];
        if (heightAt(x, z) > 0.5 || heightAt(...stern) > 0.35) continue;
        const around = near.get(Math.floor(x / patch) * 4096 + Math.floor(z / patch));
        if (around?.some((e) => e !== edge && (away(x, z, e) < 2.6 + e[4] || away(...stern, e) < 2.6 + e[4]))) continue;
        if (boats.some((b) => Math.hypot(b[0] - x, b[1] - z) < 4.4)) continue;
        boats.push([x, z, Math.atan2(nx, nz) + (hash(seed, 4) < 0.7 ? 0 : Math.PI), length, kind, seed]);
      }
    }
  }
  return boats;
}

// All three levels are fixed at the pier origin. Copy its world transform
// even to hidden levels: culling and shadows must see the pier height again
// after onBeforeRender or a kept draw displaced a hull on the swell.
class Mooring extends T.LOD {
  updateMatrixWorld(force) {
    this.updateWorldMatrix(false, false, force);
    for (let i = 0; i < this.children.length; i++) this.children[i].matrixWorld.copy(this.matrixWorld);
  }
}

const cell = 960;
const sheets = [[0.13, 0.3, 0.5], [0.16, 0.34, 0.27], [0.55, 0.57, 0.56], [0.7, 0.7, 0.66], [0.32, 0.36, 0.4]];
export function mountBoats(scene, data, heightAt, ms = Date.now()) {
  const groups = new Map();
  for (const boat of berths(data, heightAt, afloat(ms))) {
    const key = Math.floor(boat[0] / cell) + ":" + Math.floor(boat[1] / cell);
    if (!groups.has(key)) groups.set(key, { pilot: [], sail: [], cabin: [], covered: [] });
    groups.get(key)[boat[4]].push(boat);
  }
  const material = shipMaterial(), shapes = new Map(), at = new T.Object3D(), tint = new T.Color();
  function shape(kind, near) {
    const key = kind + near;
    if (shapes.has(key)) return shapes.get(key);
    const data = hullGeometry(kind, near), g = new T.BufferGeometry();
    g.setAttribute("position", new T.BufferAttribute(data.positions, 3));
    g.setAttribute("finish", new T.BufferAttribute(data.finish, 4));
    g.setIndex(new T.BufferAttribute(data.indices, 1));
    g.userData = data;
    shapes.set(key, g);
    return g;
  }
  for (const group of groups.values())
    for (const [kind, boats] of Object.entries(group)) {
      if (!boats.length) continue;
      const lod = new Mooring();
      for (const b of boats) lod.position.add(at.position.set(b[0], 0, b[1]));
      lod.position.divideScalar(boats.length);
      let reach = 0;
      const meshes = [true, false].map((near) => {
        const g = shape(kind, near), mesh = new T.InstancedMesh(g, material, boats.length);
        boats.forEach(([x, z, angle, length, , seed], i) => {
          const s = length / g.userData.length;
          at.position.set(x - lod.position.x, 0.02, z - lod.position.z);
          reach = Math.max(reach, Math.hypot(at.position.x, at.position.z) + length);
          at.rotation.set(0, angle, 0.02 * (hash(seed, 5) - 0.5));
          at.scale.set(s * 1.06, s * 1.08, s);
          at.updateMatrix();
          mesh.setMatrixAt(i, at.matrix);
          mesh.setColorAt(i, tint.fromArray(kind === "covered" ? sheets[Math.floor(hash(seed, 6) * sheets.length)] : paintFor(seed)));
        });
        mesh.computeBoundingSphere();
        return mesh;
      });
      meshes[0].layers.enable(2);
      lod.addLevel(meshes[0], 0);
      lod.addLevel(meshes[1], reach + 120, 0.08);
      lod.addLevel(new T.Group(), reach + 1300, 0.08);
      // The whole pier rises and falls a few centimetres on the swell.
      for (const mesh of meshes)
        mesh.userData.tick = mesh.onBeforeRender = () => { mesh.matrixWorld.elements[13] = 0.035 * Math.sin(waveTime.value * 1.1 + lod.position.x); };
      scene.add(lod);
    }
}

// On descent the empty level stays until the eye crosses the inner edge
// of its hysteresis band. Prepare the closest such crossing, including
// that berth's own instance buffers, without changing any LOD selection.
export function warmBerth(scene, renderer, camera) {
  let hull, closest = Infinity;
  for (const lod of scene.children) if (lod instanceof Mooring) {
    const { distance, hysteresis } = lod.levels[2];
    const gap = lod.position.distanceTo(camera.position) / camera.zoom - distance * (1 - hysteresis);
    if (gap > 0 && gap < closest) {
      closest = gap;
      hull = lod.levels[1].object;
    }
  }
  warmDistant(renderer, hull, camera);
}
