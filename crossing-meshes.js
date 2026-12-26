import { lift, neck, stair, tall, wide } from "./domain/crossings.js";
import { light, pack, planes, sheet } from "./indoor-sheets.js";
import { finish, stairKit } from "./metro-way-meshes.js";

// The corridor from one platform to the other (domain/crossings.js) as triangles, in its
// own metres and true heights, with its lamps. It begins behind the recess in the wall of
// each hall, which belongs to the hall.
const { floor, wall, ceiling, steel, stone, dark } = finish;
export function crossingMeshes(plan) {
  const solid = sheet({ [finish.lamp]: 1e9 }, 0.25), lamps = [], signs = [], { quad } = solid;
  const { north, south, east, west, up, down, box } = planes(quad), { wallOf, tube } = stairKit(solid, [], lamps);
  const { long, ends, height, side, stairs, lifts } = plan, [a, b] = [neck, long - neck], low = Math.min(...ends.map(({ level }) => level)) - 0.05, top = Math.max(...ends.map(({ level }) => level)) + tall;
  // Four corners, turned so that they show towards `n`.
  function facing(points, n, id) {
    const [p, q, r] = points, e = q.map((v, i) => v - p[i]), f = r.map((v, i) => v - p[i]);
    const seen = (e[1] * f[2] - e[2] * f[1]) * n[0] + (e[2] * f[0] - e[0] * f[2]) * n[1] + (e[0] * f[1] - e[1] * f[0]) * n[2];
    quad(...(seen > 0 ? points : points.toReversed()), id);
  }
  // The floor falls a little where one hall lies deeper than the other.
  facing([[a, height(a), -wide], [b, height(b), -wide], [b, height(b), wide], [a, height(a), wide]], [0, 1, 0], floor);
  down(a, b, -wide, wide, top, ceiling);
  for (const [k, { corners: [p, q], half, height: door, level }] of ends.entries()) {
    const at = k ? b : a, roof = level + door, inner = [-half, half], y = height(at);
    const [face, n] = k ? [west, 1] : [east, -1];
    face(-wide, -half, low, top, at, wall); face(half, wide, low, top, at, wall); face(-half, half, roof, top, at, wall);
    facing([[p[0], level, p[1]], [q[0], level, q[1]], [at, y, inner[1]], [at, y, inner[0]]], [0, 1, 0], floor);
    facing([[p[0], roof, p[1]], [q[0], roof, q[1]], [at, roof, inner[1]], [at, roof, inner[0]]], [0, -1, 0], steel);
    for (const [[u, w], v, s] of [[p, inner[0], 1], [q, inner[1], -1]]) facing([[u, level, w], [at, y, v], [at, roof, v], [u, roof, w]], [0, 0, s], steel);
  }
  // The side with the way up, and the bare one with the name of the station.
  const foot = height(stairs.a), openings = [{ at: stairs.a, half: stairs.half, head: stairs.head ?? stair, open: stairs.open }, ...lifts.map((at) => ({ at, half: lift.half, head: lift.height, lift: true }))].sort((p, q) => p.at - q.at);
  const [open, bare] = side > 0 ? [north, south] : [south, north], out = side * wide;
  wallOf(open, a, b, low, top, out, wall, openings.map(({ at, half, head }) => [at - half, at + half, foot + head]));
  bare(a, b, low, top, -out, wall);
  for (const one of openings) {
    const [p, q] = [one.at - one.half, one.at + one.half], head = foot + one.head, back = out + side * 0.18, [n, s] = [Math.min(out, back), Math.max(out, back)];
    if (one.lift) { open(p, one.at - 0.01, low, head, back, steel); open(one.at + 0.01, q, low, head, back, steel); open(one.at - 0.01, one.at + 0.01, low, head, back, dark); }
    else if (!one.open) {
      open(p, q, low, head, back, dark);
      for (let y = foot + 0.06; y < head - 0.08; y += 0.16) box(p, q, y, y + 0.1, Math.min(out + side * 0.08, out + side * 0.11), Math.max(out + side * 0.08, out + side * 0.11), steel);
    }
    east(n, s, low, head, p, steel); west(n, s, low, head, q, steel); down(p, q, n, s, head, steel); up(p, q, n, s, foot, stone);
  }
  const middle = long / 2 - 4, y = height(middle) + 1.72, at = -out + side * 0.1;
  signs.push({ at: [middle - side * 2.4, y, at], way: [side, 0], size: [4.8, 0.6], row: 0 });
  box(middle - 2.43, middle + 2.43, y - 0.03, y + 0.63, Math.min(-out, at - side * 0.006), Math.max(-out, at - side * 0.006), dark);
  for (const w of [-1.25, 1.25]) for (let u = a + 0.7; u < b - 2; u += 3.4) tube(u, u + 2.5, w - 0.07, w + 0.07, top - 0.03, 0.9);
  return { ...light(solid), solid: pack(solid), lamps, signs };
}
