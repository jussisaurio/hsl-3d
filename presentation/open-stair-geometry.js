import * as T from "three";
import { toWorld } from "../domain/great-hall.js";
import { climb, doorHeight, openStairs } from "../domain/open-stairs.js";

// The open stairs of exits O, Q and R in the paints of entry-geometry.js, for the material of
// subway-entry.js. They are drawn with entrance K and lie in its frame, so they cost
// no draw of their own, and beyond `seen` metres (subway-entry.js) only a slab in each hole is left of them. What stands more than 15 m behind K is taken to be in the open there.
const metal = [0.24, 0.255, 0.262], stone = [0.417, 0.383, 0.37, 2], step = [0.36, 0.345, 0.335, 2], nose = [0.62, 0.6, 0.56], shade = [0.2, 0.185, 0.18, 2], rubber = [0.076, 0.086, 0.091], pane = [0.44, 0.4, 0.32, 1], frame = [0.29, 0.272, 0.232, 1], red = [1, 1, 1, 7];
const kerb = { high: 0.16, thick: 0.2 }, rail = 1.05;

// `ground` is the height of the pavement in world metres, `place` where the mesh stands: x, y, z and yaw.
// `afar` gives only the slabs.
export function openStairGeometry(ground, place, afar) {
  const cos = Math.cos(place.yaw), sin = Math.sin(place.yaw);
  const position = [], normal = [], paint = [], uv = [];
  // Corners against the clock as seen from the front, [u, height over the sea, w].
  function quad(a, b, c, d, color, rect) {
    const p = [a, b, c, d].map(([u, y, w]) => { const [x, z] = toWorld(u, w); return [(x - place.x) * cos - (z - place.z) * sin, y - place.y, (x - place.x) * sin + (z - place.z) * cos]; });
    const [e, f] = [1, 2].map((i) => p[i].map((v, k) => v - p[0][k])), n = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]], l = Math.hypot(...n);
    const corner = rect ? [[0, 1], [1, 1], [1, 0], [0, 0]].map(([s, t]) => [(rect[0] + s * rect[2]) / 1024, 1 - (rect[1] + t * rect[3]) / 512]) : [[0, 0], [1, 0], [1, 1], [0, 1]];
    for (const i of [0, 1, 2, 0, 2, 3]) { position.push(...p[i]); normal.push(...n.map((v) => v / l)); paint.push(...color, ...(color.length < 4 ? [0] : [])); uv.push(...corner[i]); }
  }
  // Faces along u: `s` is 1 where they look south.
  const side = (u0, u1, low, high, w, s, color) => { const [a, b] = s > 0 ? [u0, u1] : [u1, u0]; quad([a, low(a), w], [b, low(b), w], [b, high(b), w], [a, high(a), w], color); };
  const end = (w0, w1, low, high, u, k, color) => { const [a, b] = k > 0 ? [w1, w0] : [w0, w1]; quad([u, low, a], [u, low, b], [u, high, b], [u, high, a], color); };
  const lid = (u0, u1, w0, w1, y, color) => { const [a, b] = [Math.min(u0, u1), Math.max(u0, u1)]; quad([a, y(a), w1], [b, y(b), w1], [b, y(b), w0], [a, y(a), w0], color); };
  // A bar between two places on one line along u or w, with four faces.
  function bar(a, b, half, color) {
    const across = Math.abs(a[0] - b[0]) > Math.abs(a[2] - b[2]) ? [0, 0, half] : [half, 0, 0], up = [0, half, 0], at = (p, s, t) => p.map((v, k) => v + s * across[k] + t * up[k]);
    for (const [s0, t0, s1, t1] of [[-1, 1, 1, 1], [1, 1, 1, -1], [1, -1, -1, -1], [-1, -1, -1, 1]]) {
      const four = [at(a, s0, t0), at(b, s0, t0), at(b, s1, t1), at(a, s1, t1)], turned = (across[2] ? b[0] < a[0] : b[2] > a[2]);
      quad(...(turned ? four.reverse() : four), color);
    }
  }
  const post = (u, w, low, high, half, color) => { side(u - half, u + half, () => low, () => high, w + half, 1, color); side(u - half, u + half, () => low, () => high, w - half, -1, color); end(w - half, w + half, low, high, u + half, 1, color); end(w - half, w + half, low, high, u - half, -1, color); };

  for (const stair of openStairs) {
    const { foot, top, door, north, south, low, high, steps } = stair, k = Math.sign(top - foot), rise = (high - low) / steps, tread = (top - foot) / (steps - 1), middle = (north + south) / 2;
    const land = (u) => { const [x, z] = toWorld(u, middle); return ground(x, z); }, lip = (u) => land(u) + kerb.high, floor = () => low;
    if (afar) { lid(door, top, north, south, (u) => land(u) - 0.4, shade); continue; }
    // The walls of the shaft and the front at its lower end, with the door in it.
    side(Math.min(door, top), Math.max(door, top), floor, lip, north, 1, stone); side(Math.min(door, top), Math.max(door, top), floor, lip, south, -1, stone);
    const half = 0.95, head = low + doorHeight, inFront = door + k * 0.03;
    end(north, middle - half, low, lip(door), door, k, stone); end(middle + half, south, low, lip(door), door, k, stone); if (lip(door) > head) end(middle - half, middle + half, head, lip(door), door, k, stone);
    end(middle - half, middle + half, low, head, door, k, frame);
    for (const s of [-1, 1]) { const [a, b] = [middle + s * 0.07, middle + s * (half - 0.08)].sort((p, q) => p - q); end(a, b, low + 0.1, head - 0.08, inFront, k, pane); const grip = middle + s * 0.17; end(grip - 0.02, grip + 0.02, low + 0.8, low + 1.5, inFront + k * 0.02, k, frame); }
    lid(door, foot, north, south, floor, stone);
    // The last riser reaches the pavement as it lies there.
    for (let i = 0; i < steps; i++) {
      const u = foot + i * tread, y = low + i * rise, over = i === steps - 1 ? land(top) : y + rise;
      end(north, south, y, over, u, -k, step);
      if (i < steps - 1) { const edge = u + k * 0.045; lid(u, edge, north, south, () => over, nose); lid(edge, u + tread, north, south, () => over, step); }
    }
    // A kerb round the hole and a railing on it, open where one goes down.
    const outer = [north - kerb.thick, south + kerb.thick], back = door - k * kerb.thick, [a, b] = [Math.min(back, top), Math.max(back, top)], under = (u) => land(u) - 0.25;
    side(a, b, under, lip, outer[0], -1, stone); side(a, b, under, lip, outer[1], 1, stone); end(...outer, under(back), lip(back), back, -k, stone);
    lid(a, b, outer[0], north, lip, stone); lid(a, b, south, outer[1], lip, stone); lid(back, door, north, south, lip, stone);
    for (const [p, q] of [[outer[0], north], [south, outer[1]]]) end(p, q, under(top), lip(top), top, k, stone);
    const lines = [north - 0.1, south + 0.1], count = Math.ceil(Math.abs(top - back) / 1.5), rear = door - k * 0.1;
    for (const w of lines) {
      for (let i = 0; i <= count; i++) { const u = rear + (top - k * 0.06 - rear) * i / count; post(u, w, lip(u), land(u) + rail, 0.02, metal); }
      for (const h of [0.45, 0.75, rail]) bar([rear, land(rear) + h, w], [top - k * 0.06, land(top) + h, w], h === rail ? 0.027 : 0.013, metal);
    }
    for (const h of [0.45, 0.75, rail]) bar([rear, land(rear) + h, lines[0]], [rear, land(rear) + h, lines[1]], h === rail ? 0.027 : 0.013, metal);
    // Handrails on both walls.
    for (const w of [north + 0.07, south - 0.07]) bar([foot, climb(stair, foot) + 0.92, w], [top, climb(stair, top) + 0.92, w], 0.022, rubber);
    // The M of the metro on a pole beside the head, seen from both sides along the street.
    const pole = [top - k * 0.06, north - 0.1], y = land(top) + 2.35, wide = 0.31;
    post(...pole, land(top), y, 0.03, metal);
    for (const s of [-1, 1]) { const u = pole[0] + s * 0.035, [p, q] = s > 0 ? [pole[1] + wide, pole[1] - wide] : [pole[1] - wide, pole[1] + wide]; quad([u, y, p], [u, y, q], [u, y + 2 * wide, q], [u, y + 2 * wide, p], red, [1, 257, 253, 254]); }
  }
  const geometry = new T.BufferGeometry();
  geometry.setAttribute("position", new T.Float32BufferAttribute(position, 3));
  geometry.setAttribute("normal", new T.Float32BufferAttribute(normal, 3));
  geometry.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  geometry.setAttribute("paint", new T.Float32BufferAttribute(paint, 4));
  return geometry;
}
