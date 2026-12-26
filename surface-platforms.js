import * as T from "three";
import { terrainLayer } from "./aerial-cache.js";
import { tracks } from "./domain/metro-line.js";
import { addRoom } from "./domain/indoors.js";
import { addPlatform } from "./domain/platforms.js";
import { behindHall, herttoniemi, middleOf, stations, survey, walkway } from "./domain/surface-stations.js";
import { invalidateCity } from "./city-light.js";
import { stand } from "./landmarks.js";
import { castersOf } from "./presentation/mesh-bounds.js";
import { daylight, sky } from "./lighting.js";
import { atmosphereGLSL, waveTime } from "./look.js";
import { sunUniforms, sunlightGLSL, invalidateSun } from "./sunlight.js";
import { shortWays } from "./domain/short-ways.js";
import { platformFolk } from "./simulation/platform-folk.js";
import { heightAt } from "./terrain.js";
import { band, drape, farPanes, frames, glass, glassMesh, hallLamps, houseFront, movingStairs, openings, paintBand } from "./presentation/surface-halls.js";
import { uploadSlot } from "./uploads.js";

// Platforms of the metro stations above ground, see domain/surface-stations.js.
// The shell can be seen from afar, the furniture only from near by.
const kind = { paving: 0, concrete: 1, metal: 2, lamp: 3, wood: 4, wall: 5, glass: 6, step: 7, ceiling: 8, board: 9, dark: 10, door: 11, frame: 12, skin: 13, skylight: 14, window: 15, band: 16 };
const lampStep = 6;
// The two rows of lamps, metres from the middle of the platform or of the tracks.
const lampSide = ({ island }) => island ? 1.5 : 6;

// Collects faces in the coordinates of a station: a along, w to the right, h up.
function builder(at) {
  const xyz = [], uv = [], kinds = [];
  const point = ([a, w, h]) => { const [x, z] = at.world(a, w); return [x, h, z]; };
  function quad(a, b, c, d, k, u = [0, 0, 1, 0, 0, 1, 1, 1]) {
    const [A, B, C, D] = [a, b, c, d].map(point);
    xyz.push(...A, ...B, ...C, ...C, ...B, ...D);
    for (const i of [0, 1, 2, 2, 1, 3]) uv.push(u[2 * i], u[2 * i + 1]);
    for (let i = 0; i < 6; i++) kinds.push(k);
  }
  const flat = (a0, a1, w0, w1, h, k) => quad([a0, w0, h], [a0, w1, h], [a1, w0, h], [a1, w1, h], k, [a0, w0, a0, w1, a1, w0, a1, w1]);
  const along = (a0, a1, w, h0, h1, k) => quad([a0, w, h0], [a1, w, h0], [a0, w, h1], [a1, w, h1], k, [a0, h0, a1, h0, a0, h1, a1, h1]);
  const across = (a, w0, w1, h0, h1, k) => quad([a, w0, h0], [a, w1, h0], [a, w0, h1], [a, w1, h1], k, [w0, h0, w1, h0, w0, h1, w1, h1]);
  function box(a0, a1, w0, w1, h0, h1, k, top = k) {
    along(a0, a1, w0, h0, h1, k); along(a0, a1, w1, h0, h1, k);
    across(a0, w0, w1, h0, h1, k); across(a1, w0, w1, h0, h1, k);
    flat(a0, a1, w0, w1, h1, top); flat(a0, a1, w0, w1, h0, k);
  }
  function geometry() {
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(xyz, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    g.setAttribute("kind", new T.Float32BufferAttribute(kinds, 1));
    g.computeVertexNormals();
    g.computeBoundingSphere();
    return g;
  }
  return { quad, flat, along, across, box, geometry };
}

// Cuts a wall into the pieces round its openings, given as { p, q, low, high }.
function round(holes, p, q, low, high, piece) {
  const cuts = [...new Set([p, q, ...holes.flatMap((h) => [h.p, h.q])])].filter((v) => v >= p && v <= q).sort((x, y) => x - y);
  for (let i = 1; i < cuts.length; i++) {
    let from = low;
    for (const h of holes.filter((h) => h.p < cuts[i] && h.q > cuts[i - 1]).sort((x, y) => x.low - y.low)) {
      if (h.low > from) piece(cuts[i - 1], cuts[i], from, h.low);
      from = Math.max(from, h.high);
    }
    if (from < high) piece(cuts[i - 1], cuts[i], from, high);
  }
}
function walls(b, [a0, a1, w0, w1], holes, foot, top, k) {
  for (const [at, a] of [["a0", a0], ["a1", a1]])
    round(holes.filter((h) => h.at === at), w0, w1, foot, top, (p, q, low, high) => b.across(a, p, q, low, high, k));
  for (const [at, w] of [["w0", w0], ["w1", w1]])
    round(holes.filter((h) => h.at === at), a0, a1, foot, top, (p, q, low, high) => b.along(p, q, w, low, high, k));
}

const under = ({ station: { roof }, level }) => level((roof.from + roof.to) / 2) - 1.05 + roof.over;
// Lamps hang from the roof, or lower where that is too high for them.
const lampsAt = (at) => at.station.roof.lamps ? at.level((at.station.roof.from + at.station.roof.to) / 2) - 1.05 + at.station.roof.lamps : under(at);
// Columns stand in the middle, or behind the platforms.
const columns = ({ station: { roof, from, to } }) => {
  const first = Math.max(roof.from, from) + 3, last = Math.min(roof.to, to + 3) - 3;
  return Array.from({ length: Math.floor((last - first) / 12) + 1 }, (_, i) => first + i * 12);
};
export function shell(at) {
  const { station: { from, to, roof }, plan, level, halves, middle, island } = at, b = builder(at), start = plan.slab ?? from;
  // The slab in pieces of 4 m, each half measured from its own edge.
  const stops = [];
  for (let a = start; a < to - 0.01; a += 4) stops.push(a);
  stops.push(to);
  if (!island) for (const { station: { backs } } of [at]) for (const [a] of backs.flat()) if (a > start && a < to) stops.push(a);
  stops.sort((p, q) => p - q);
  const foot = (a, w) => island ? Math.min(level(a) - 1.3, heightAt(...at.world(a, w)) - 0.3) : level(a) - 0.9;
  for (let i = 1; i < stops.length; i++) {
    const [a, e] = [stops[i - 1], stops[i]];
    if (e - a < 0.02) continue;
    for (const { edge, back, sign } of halves) {
      const deep = [Math.abs(back(a) - edge(a)), Math.abs(back(e) - edge(e))];
      b.quad([a, edge(a), level(a)], [e, edge(e), level(e)], [a, back(a), level(a)], [e, back(e), level(e)], kind.paving, [a, 0, e, 0, a, deep[0], e, deep[1]]);
      // The top overhangs its wall a little, as a shadow line.
      const wall = (q) => edge(q) + sign * 0.12;
      b.quad([a, edge(a), level(a) - 0.16], [e, edge(e), level(e) - 0.16], [a, edge(a), level(a)], [e, edge(e), level(e)], kind.concrete, [a, 0, e, 0, a, 0.16, e, 0.16]);
      b.quad([a, wall(a), foot(a, edge(a))], [e, wall(e), foot(e, edge(e))], [a, wall(a), level(a) - 0.16], [e, wall(e), level(e) - 0.16], kind.concrete, [a, 0, e, 0, a, 2, e, 2]);
      if (island) continue;
      const y = (q) => level(q) - 0.9;
      b.quad([a, wall(a), y(a)], [e, wall(e), y(e)], [a, back(a), y(a)], [e, back(e), y(e)], kind.concrete, [a, 0, e, 0, a, 4, e, 4]);
      b.quad([a, back(a), y(a)], [e, back(e), y(e)], [a, back(a), level(a)], [e, back(e), level(e)], kind.concrete, [a, 0, e, 0, a, 1, e, 1]);
      // A pane as high as a railing, but not where the shafts stand.
      if (plan.rooms.some(({ shell: s }) => s && a >= s[0] - 0.05 && e <= s[1] + 0.05 && back(a) > s[2] - 0.2 && back(a) < s[3] + 0.2)) continue;
      const w = (q) => back(q) - sign * 0.08;
      b.quad([a, w(a), level(a) + 0.1], [e, w(e), level(e) + 0.1], [a, w(a), level(a) + 1.12], [e, w(e), level(e) + 1.12], kind.glass, [a, 0, e, 0, a, 1, e, 1]);
      b.box(a, e, Math.min(w(a), w(e)) - 0.03, Math.max(w(a), w(e)) + 0.03, level(a) + 1.12, level(a) + 1.18, kind.metal);
    }
  }
  for (const a of island ? [to] : [start, to]) for (const { edge, back } of island ? [{ edge: halves[0].edge, back: halves[1].edge }] : halves)
    b.across(a, Math.min(edge(a), back(a)), Math.max(edge(a), back(a)), level(a) - (island ? 2.4 : 0.9), level(a), kind.concrete);
  // A half that goes on further east is one straight piece, with the edge of the other half.
  const { wing } = at.station;
  if (wing) b.box(to, wing.to, wing.w, halves[1].edge(to), level(to) - 1.3, level(to), kind.concrete, kind.paving);
  const y = under(at);
  b.flat(roof.from, roof.to, roof.left, roof.right, y, kind.ceiling);
  b.flat(roof.from, roof.to, roof.left, roof.right, y + roof.thick, kind.metal);
  for (const w of [roof.left, roof.right]) b.along(roof.from, roof.to, w, y, y + roof.thick, kind.metal);
  for (const a of [roof.from, roof.to]) b.across(a, roof.left, roof.right, y, y + roof.thick, kind.metal);
  for (const a of columns(at)) for (const w of island ? [middle(a)] : halves.map(({ back, sign }) => back(a) - sign * 0.3)) b.box(a - 0.17, a + 0.17, w - 0.17, w + 0.17, level(a), y, kind.metal);
  // The rooms from outside. Their walls go down into the hill.
  for (const { box, shell: outer = [...box, undefined], floor, top, holes, glazed, foot } of plan.rooms) {
    const [a0, a1, w0, w1, head = top] = outer;
    const low = foot ?? Math.min(floor, ...[[a0, w0], [a0, w1], [a1, w0], [a1, w1]].map((p) => heightAt(...at.world(...p)))) - 0.5;
    walls(b, [a0, a1, w0, w1], openings({ holes, glazed }).map((hole) => ({ ...hole, high: hole.outer ?? hole.high })), low, head, at.station.look ? kind.skin : kind.wall);
    b.flat(a0, a1, w0, w1, head, kind.metal);
    if (foot !== undefined) b.flat(a0, a1, w0, w1, foot, kind.concrete);
  }
  for (const solid of plan.solids ?? []) b.box(...solid, at.station.look ? kind.skin : kind.wall, kind.metal);
  // A roof that falls from one end to the other, with its two side walls.
  for (const [a0, a1, w0, w1, h0, h1, foot] of plan.slopes ?? []) {
    b.quad([a0, w0, h0], [a0, w1, h0], [a1, w0, h1], [a1, w1, h1], kind.metal);
    for (const w of [w0, w1]) b.quad([a0, w, foot], [a1, w, foot], [a0, w, h0], [a1, w, h1], at.station.look ? kind.skin : kind.wall, [a0, foot, a1, foot, a0, h0, a1, h1]);
  }
  // The name over the doors on the street, and a lamp above it.
  for (const { s, a: wall, w, high, lamp: y } of streetDoors(at)) {
    const a = wall + s * 0.05, h = high + 0.25, [near, far] = [wall, wall + s * doorLamp.out].sort((u, v) => u - v);
    if (!at.station.look) b.quad([a, w + s * 1.2, h], [a, w - s * 1.2, h], [a, w + s * 1.2, h + 0.6], [a, w - s * 1.2, h + 0.6], kind.board);
    if (at.station.look) continue;
    b.box(near, far, w - 1.1, w + 1.1, y, y + 0.08, kind.metal);
    b.flat(near + 0.03, far - 0.03, w - 1.05, w + 1.05, y - 0.006, kind.lamp);
  }
  if (at.station.look) band(b, at, kind);
  return b.geometry();
}

// The panes in the doorways. From inside one looks out through them.
export function panes(at) {
  const b = builder(at);
  for (const { box, shell: outer = box, holes } of at.plan.rooms) for (const { at: side, p, q, low, high, out } of holes) {
    if (!out) continue;
    // Measured from the middle of the door and from its sill.
    const u = [(p - q) / 2, low - 0.3 - high, (q - p) / 2, low - 0.3 - high, (p - q) / 2, 0, (q - p) / 2, 0];
    if (side[0] === "a") { const a = outer[side === "a0" ? 0 : 1]; b.quad([a, p, low - 0.3], [a, q, low - 0.3], [a, p, high], [a, q, high], kind.door, u); }
    else { const w = outer[side === "w0" ? 2 : 3]; b.quad([p, w, low], [q, w, low], [p, w, high], [q, w, high], kind.door, u); }
  }
  farPanes(b, at, kind);
  return b.geometry();
}

// Doors that lead to the street: `s` says to which side of the wall at `a`.
const doorLamp = { out: 0.35, up: 1.0 }, mostDoors = 3;
const streetDoors = ({ plan: { rooms, solids = [] } }) => rooms.flatMap(({ box, shell: [a0, a1] = box, holes }) => holes
  .filter(({ at: end, low, out }) => out && low === rooms[0].floor && end[0] === "a")
  .map(({ at: end, p, q, high }) => {
    const s = end === "a0" ? -1 : 1, a = end === "a0" ? a0 : a1, w = (p + q) / 2;
    // Under a porch the lamp hangs from it.
    const porch = solids.find(([u, v, l, r, low]) => a + 0.5 * s > u && a + 0.5 * s < v && w > l && w < r && low > high - 0.5);
    return { s, a, w, high, lamp: porch ? porch[4] - 0.09 : high + doorLamp.up };
  }));

export function furniture(at) {
  const { station: { from, to, roof, booths, backs }, level, halves, middle, island } = at, b = builder(at);
  const free = (a) => !booths.some(([p, q]) => a > p - 2.5 && a < q + 2.5), y = under(at), lamps = lampsAt(at), post = at.station.posts ?? 3.7;
  const roofed = (a) => a > roof.from && a < roof.to, side = lampSide(at);
  for (let a = lampStep / 2; a < to; a += lampStep) {
    const m = island ? middle(a) : 0;
    if (roofed(a)) for (const w of [-side, side]) {
      b.box(a - 1.1, a + 1.1, m + w - 0.07, m + w + 0.07, lamps - 0.09, lamps - 0.005, kind.metal);
      b.flat(a - 1.08, a + 1.08, m + w - 0.055, m + w + 0.055, lamps - 0.094, kind.lamp);
      if (lamps < y) for (const e of [-0.9, 0.9]) b.box(a + e - 0.012, a + e + 0.012, m + w - 0.012, m + w + 0.012, lamps, y, kind.metal);
    } else if (free(a) && Math.round(a / lampStep - 0.5) % 2 === 0) {
      b.box(a - 0.05, a + 0.05, m - 0.05, m + 0.05, level(a), level(a) + post, kind.metal);
      b.box(a - 0.12, a + 0.12, m - 0.9, m + 0.9, level(a) + post, level(a) + post + 0.08, kind.metal);
      b.flat(a - 0.09, a + 0.09, m - 0.85, m + 0.85, level(a) + post - 0.006, kind.lamp);
    }
  }
  // Benches stand back to back along the middle, or with their backs to the pane,
  // a bin beside every other one.
  const lines = island ? [{ line: middle, faces: [-1, 1] }] : halves.map(({ back, sign }) => ({ line: (a) => back(a) - sign * 0.3, faces: [-sign] }));
  // At the notches beside the shafts nothing stands.
  const still = (a) => free(a) && (island || !backs.flat().some(([p]) => Math.abs(p - a) < 2.6 && p > from + 1 && p < to - 1));
  for (const { line, faces } of lines) for (let a = from + 9; a < to - 5; a += 12) {
    if (!still(a)) continue;
    const h = level(a), m = line(a), sorted = (p, q) => [m + p, m + q].sort((u, v) => u - v);
    for (const s of faces) {
      const seat = sorted(s * 0.08, s * 0.52);
      b.box(a - 0.95, a + 0.95, ...seat, h + 0.41, h + 0.46, kind.wood);
      b.box(a - 0.95, a + 0.95, ...sorted(s * 0.05, s * 0.09), h + 0.56, h + 0.88, kind.wood);
      for (const e of [-0.75, 0.75]) b.box(a + e - 0.025, a + e + 0.025, ...seat, h, h + 0.41, kind.metal);
    }
    for (const e of [-0.75, 0.75]) b.box(a + e - 0.025, a + e + 0.025, m - 0.05, m + 0.05, h, h + 0.88, kind.metal);
    if (Math.round((a - from) / 12) % 2) b.box(a + 1.5, a + 1.86, m - 0.18, m + 0.18, h, h + 0.92, kind.dark);
  }
  // Name boards: Finnish over Swedish, readable from the trains.
  const posts = island ? columns(at) : [];
  for (const { line, faces } of lines) for (let place = from + 15; place < to; place += 24) {
    // Beside a column, not through it.
    const a = posts.some((c) => Math.abs(c - place) < 1.5) ? place + 3 : place;
    if (!still(a)) continue;
    const m = line(a), h = level(a) + 2.35, high = roofed(a);
    for (const s of faces) {
      const w = m + s * 0.06, p = a - s * 1.2, q = a + s * 1.2;
      b.quad([p, w, h], [q, w, h], [p, w, h + 0.6], [q, w, h + 0.6], kind.board, [0, 0, 1, 0, 0, 1, 1, 1]);
    }
    b.box(a - 1.23, a + 1.23, m - 0.055, m + 0.055, h - 0.03, h + 0.63, kind.dark);
    for (const e of [-1, 1]) b.box(a + e - 0.025, a + e + 0.025, m - 0.025, m + 0.025, high ? h + 0.63 : level(a), high ? y : h - 0.03, kind.metal);
  }
  return b.geometry();
}

// What one sees inside of a room. The hill still lies across it, because the
// terrain has a point only every 16 m. A room is convex, so every line of sight
// meets one inner face: drawn over the hill whatever its depth, they replace
// it. The rest of the fittings follow with the usual test.
export function roomGeometry(at, { box, floor, top, holes, glazed }) {
  const b = builder(at), e = 0.06, [a0, a1, w0, w1] = [box[0] + e, box[1] - e, box[2] + e, box[3] - e];
  b.flat(a0, a1, w0, w1, floor, kind.paving + 20);
  b.flat(a0, a1, w0, w1, top - 0.3, glazed ? { glass: kind.skylight, wood: kind.wood }[at.station.look?.ceiling] ?? kind.ceiling : kind.ceiling);
  walls(b, [a0, a1, w0, w1], openings({ holes, glazed }), floor, top - 0.3, kind.wall);
  return b.geometry();
}
export function fittings(at) {
  const { flights, floors, rails, lifts } = at.plan, b = builder(at);
  hallLamps(b, at, kind);
  for (const flight of flights) {
    if (flight.belt) continue;
    const { along: [p, q], w: [w0, w1], low, high } = flight, n = Math.round((high - low) / 0.165), run = (q - p) / n, up = (high - low) / n;
    for (let i = 0; i < n; i++) {
      const a = p + i * run, y = low + (i + 1) * up;
      b.across(a, w0, w1, y - up, y, kind.step);
      b.flat(Math.min(a, a + run), Math.max(a, a + run), w0, w1, y, kind.step);
    }
    // The soffit, then balustrades that follow the steps, with a black handrail.
    b.quad([p, w0, low - 0.3], [q, w0, high - 0.3], [p, w1, low - 0.3], [q, w1, high - 0.3], kind.ceiling, [0, w0, 5, w0, 0, w1, 5, w1]);
    for (const [w, o] of [[w0, w0 - 0.1], [w1, w1 + 0.1]]) {
      for (const v of [w, o]) b.quad([p, v, low - 0.32], [q, v, high - 0.32], [p, v, low + 0.92], [q, v, high + 0.92], kind.metal, [0, 0, 5, 0, 0, 1, 5, 1]);
      b.quad([p, w, low + 0.93], [q, w, high + 0.93], [p, o, low + 0.93], [q, o, high + 0.93], kind.dark);
      for (const [a, y] of [[p, low], [q, high]]) b.across(a, Math.min(w, o), Math.max(w, o), y, y + 0.93, kind.dark);
    }
  }
  for (const [a0, a1, w0, w1, y] of floors) b.box(a0, a1, w0, w1, y - 0.3, y, kind.concrete, kind.paving + 20);
  for (const [a0, a1, w0, w1, y] of rails) {
    b.box(a0, a1, w0, w1, y + 0.98, y + 1.03, kind.metal);
    b.box(a0, a1, w0, w1, y + 0.08, y + 0.92, kind.glass);
  }
  for (const [a0, a1, w0, w1, y, top] of lifts) b.box(a0, a1, w0, w1, y, top, kind.metal);
  return b.geometry();
}

function nameSheet(station) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 384;
  const c = canvas.getContext("2d");
  c.fillStyle = "#f4f4f1";
  c.fillRect(0, 0, 1024, 256);
  c.fillStyle = "#16181b";
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.font = "700 124px Helvetica, Arial, sans-serif";
  c.fillText(station.name, 512, 88, 960);
  c.font = "400 84px Helvetica, Arial, sans-serif";
  c.fillText(station.swedish, 512, 194, 960);
  // The band of the hall lies below the board of the platform.
  if (station.look) paintBand(c, station, 256, 1024, 128);
  const texture = new T.CanvasTexture(canvas);
  texture.colorSpace = T.NoColorSpace;
  texture.anisotropy = 4;
  return texture;
}

const shared = { daylight, lampMix: sky.lampMix, ...sunUniforms };
export function paint(at, options = {}) {
  const { station: { roof, to, origin }, ux, uz } = at;
  return new T.ShaderMaterial({
    side: T.DoubleSide,
    uniforms: {
      ...shared,
      frame: { value: new T.Vector4(origin[0], origin[1], ux, uz) },
      floorLine: { value: new T.Vector2(at.level(0), (at.level(to) - at.level(0)) / to) },
      reach: { value: new T.Vector4(0, roof.to, to, roof.from) },
      overhead: { value: (roof.lamps ?? roof.over) - 1.15 },
      row: { value: lampSide(at) },
      gates: { value: Array.from({ length: mostDoors }, (_, i) => { const d = streetDoors(at)[i]; return d ? new T.Vector3(d.a + d.s * 0.6, d.lamp - 0.1, d.w) : new T.Vector3(1e5, 0, 0); }) },
      names: { value: options.names ?? null },
      inside: { value: options.inside ? 1 : 0 },
      glazed: { value: at.station.look ? 1 : 0 }, steel: { value: new T.Vector3(...at.station.look?.frame ?? [0.6, 0.6, 0.6]) }, skin: { value: new T.Vector3(...at.station.look?.skin ?? [0.6, 0.6, 0.6]) },
      seam: { value: new T.Vector4(...at.station.look?.seam ?? [0, 0, 0], at.station.look?.seam ? 1 : 0) },
    },
    vertexShader: `
    attribute float kind;
    flat varying float k;varying vec3 p,N;varying vec2 at;
    void main(){p=position;N=normal;k=kind;at=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
    fragmentShader: `
    uniform bool daylight;uniform float inside;uniform float row;uniform vec4 frame;uniform vec4 reach;uniform float overhead;uniform vec2 floorLine;uniform vec3 gates[${mostDoors}];uniform sampler2D names;uniform vec3 steel,skin;uniform vec4 seam;uniform float glazed;
    flat varying float k;varying vec3 p,N;varying vec2 at;
    ${atmosphereGLSL}
    ${sunlightGLSL}
    float grain(vec2 c){return fract(sin(dot(c,vec2(41.3,289.1)))*4375.5);}
    // Light of the nearest lamps in both rows, on a face that looks along n.
    vec3 lamps(vec2 q,float h,vec3 n){
      float roofed=step(q.x,reach.y)*step(reach.w,q.x),pitch=roofed>.5?${lampStep}.:${lampStep * 2}.;
      float high=roofed>.5?overhead:3.7,sum=0.;
      for(int i=-1;i<2;i++)for(int j=-1;j<2;j+=2){
        float a=(floor(q.x/pitch)+.5+float(i))*pitch-(roofed>.5?0.:${lampStep / 2}.);
        if(a<reach.x||a>reach.z)continue;
        vec3 d=vec3(a-q.x,high-h,float(j)*(roofed>.5?row:.5)-q.y);
        float r=dot(d,d);
        vec3 m=vec3(d.x*frame.z-d.z*frame.w,d.y,d.x*frame.w+d.z*frame.z);
        sum+=(.35+max(0.,dot(n,m)/sqrt(r)))*step(-.1,d.y)/(1.2+r*.32);
      }
      return sum*vec3(1.,.93,.80);
    }
    // And of the lamps over the doors, for somebody on the street.
    vec3 doorLamps(vec2 q,float y,vec3 n){
      float sum=0.;
      for(int i=0;i<${mostDoors};i++){
        vec3 d=gates[i]-vec3(q.x,y,q.y);
        float r=dot(d,d);
        sum+=(.25+max(0.,dot(n,vec3(d.x*frame.z-d.z*frame.w,d.y,d.x*frame.w+d.z*frame.z))/sqrt(r)))/(.8+r*.35);
      }
      return sum*vec3(1.,.93,.80);
    }
    void main(){
      vec3 n=normalize(N),eye=cameraPosition-p,v=normalize(eye);
      if(dot(n,v)<0.)n=-n;
      vec2 rel=p.xz-frame.xy,q=vec2(dot(rel,frame.zw),rel.y*frame.z-rel.x*frame.w);
      float h=p.y-floorLine.x-floorLine.y*q.x;
      vec2 aa=max(vec2(.001),fwidth(at));
      float fine=1.-smoothstep(.04,.25,max(aa.x,aa.y));
      float kk=k>19.?k-20.:k;
      vec3 c=vec3(.6);
      if(kk==${kind.paving}.){
        vec2 slab=abs(fract(at/.4)-.5)*.4;
        c=vec3(.50,.495,.48)*(.95+.1*mix(.5,grain(floor(at/.4)),fine));
        c*=1.-(inside>.5&&glazed>.5?.13:.3)*fine*(1.-smoothstep(.004,.004+max(aa.x,aa.y),min(.2-slab.x,.2-slab.y)));
        if(k<19.){
          // Edge stone, white line, then the strip that a cane can feel.
          float line=smoothstep(.10-aa.y,.10+aa.y,at.y)*(1.-smoothstep(.20-aa.y,.20+aa.y,at.y));
          float strip=smoothstep(.62-aa.y,.62+aa.y,at.y)*(1.-smoothstep(1.02-aa.y,1.02+aa.y,at.y));
          vec2 knob=fract(at/.0667)-.5;
          float bump=mix(.3,1.-smoothstep(.22,.34,length(knob)),1.-smoothstep(.01,.03,max(aa.x,aa.y)));
          c=mix(c,vec3(.80,.79,.75)*(.88+.16*bump),strip);
          c=mix(c,vec3(.88,.88,.86),line);
        }
      }else if(kk==${kind.concrete}.)c=vec3(.56,.555,.535)*(.95+.07*sin(at.x*1.7+2.*sin(at.x*.37)));
      else if(kk==${kind.metal}.)c=vec3(.66,.64,.60);
      else if(kk==${kind.wood}.)c=vec3(.46,.32,.20)*(.9+.12*sin(at.y*120.+sin(at.x*9.)));
      else if(kk==${kind.wall}.){
        c=vec3(.62,.60,.56);
        vec2 seam=abs(fract(at/vec2(1.5,3.))-.5)*vec2(1.5,3.);
        c*=1.-.22*fine*(1.-smoothstep(.006,.006+max(aa.x,aa.y),min(.75-seam.x,1.5-seam.y)));
      }else if(kk==${kind.step}.)c=vec3(.40,.40,.41)*(.8+.3*step(.5,fract(at.y*24.))*fine);
      else if(kk==${kind.ceiling}.)c=vec3(.74,.73,.70)*(1.-.12*fine*step(.93,fract(at.y/.3)));
      else if(kk==${kind.board}.)c=texture2D(names,vec2(at.x,(1.+2.*at.y)/3.)).rgb;
      else if(kk==${kind.band}.)c=texture2D(names,vec2(at.x,at.y/3.)).rgb;
      else if(kk==${kind.frame}.)c=steel;
      else if(kk==${kind.skin}.){
        // Joints between the plates, or pale lines on panels.
        vec2 off=abs(fract(at/vec2(1.5,1.1))-.5)*vec2(1.5,1.1);
        float wide=mix(.006,.03,seam.w),d=mix(off.x,min(off.x,off.y),seam.w),line=1.-smoothstep(wide,wide+max(aa.x,aa.y),d);
        c=mix(skin,mix(skin*.84,seam.rgb,seam.w),line*mix(fine,1.,seam.w));
      }
      else if(kk==${kind.dark}.)c=vec3(.13,.135,.14);
      else if(kk==${kind.glass}.||kk==${kind.door}.||kk==${kind.window}.||kk==${kind.skylight}.)c=vec3(.20,.24,.26);
      float sun=max(0.,dot(n,sunVector))*(inside>.5?0.:exposureAt(p,n,1.));
      // Less of the sky reaches what lies under the roof.
      float covered=step(q.x,reach.y)*step(max(-3.,reach.w),q.x)*step(h,overhead+.05)*step(-1.4,h);
      vec3 open=daylight?skyTone*(.82+.18*n.y)*(1.-.24*covered)+sun*sunTone:vec3(.25,.31,.44)*(.8+.3*n.y)*(1.-.45*covered);
      vec3 lit=inside>.5?vec3(.80,.77,.70)*(.80+.2*n.y):lamps(q,h,n)*(daylight?.22*covered:lampMix);
      if(inside<.5&&!daylight)lit+=doorLamps(q,p.y,n)*lampMix;
      if(inside>.5)open=vec3(daylight?.12:.0);
      if(inside>.5&&glazed>.5){
        // Behind glass the day comes in from all sides, and the lamps are whiter.
        lit=vec3(.86,.85,.82)*(.84+.2*n.y);open=daylight?skyTone*.42:vec3(.10);
        if(kk==${kind.paving}.)c*=1.42;
        else if(kk==${kind.wall}.)c=mix(c,skin*1.1,.75);
      }
      c*=open+lit;
      if(kk==${kind.lamp}.)c=vec3(1.,.96,.87)*mix(.82,1.,lampMix);
      if(kk==${kind.board}.&&!daylight)c=max(c,texture2D(names,vec2(at.x,(1.+2.*at.y)/3.)).rgb*.62*lampMix);
      if(kk==${kind.band}.&&!daylight)c=max(c,texture2D(names,vec2(at.x,at.y/3.)).rgb*.8*lampMix);
      if(kk==${kind.skylight}.){
        // Panes over the hall: the sky from below, its reflection and the lit room from above.
        vec2 bar=abs(fract(at/vec2(3.,1.3))-.5)*vec2(3.,1.3);
        float line=smoothstep(.05+max(aa.x,aa.y),.05,min(1.5-bar.x,.65-bar.y))*fine;
        c=inside>.5?(daylight?skyTone*.95:vec3(.03,.035,.05)):mix(c,horizonColor(reflect(-v,n)),.45)+vec3(.30,.27,.21)*(daylight?.2:lampMix);
        c=mix(c,steel*(inside>.5?.75:(daylight?.8:.25)),line);
      }
      if(kk==${kind.glass}.&&inside<.5)c=mix(c,horizonColor(reflect(-v,n)),.35);
      if(kk==${kind.window}.){
        vec3 room=vec3(.78,.70,.56)*(.42+.4*smoothstep(-3.4,-.2,at.y));
        c=mix(mix(c,horizonColor(reflect(-v,n)),daylight?.6:.35),room,daylight?.12:.8*lampMix);
      }
      if(kk==${kind.door}.){
        // The lit room behind the panes, brighter towards its ceiling, and frames.
        vec3 room=vec3(.78,.70,.56)*(.42+.4*smoothstep(-2.4,-.2,at.y)+.10*step(-.62,at.y));
        c=mix(mix(c,horizonColor(reflect(-v,n)),.3),room,daylight?.32:.8*lampMix);
        float leaf=abs(fract(at.x/1.1+.5)-.5)*1.1,bar=max(1.-smoothstep(.035,.035+aa.x,leaf),smoothstep(-.09-aa.y,-.09,at.y));
        c=mix(c,vec3(.10,.105,.11)*(daylight?1.6:.8),bar);
      }
      gl_FragColor=vec4(inside>.5?c:airlight(eye,c),1.);
    }`,
    ...options.material,
  });
}

// People and furniture come within `near` metres of the middle. From the street below the
// edge hides most of them, so there they come later.
const near = 260, nearBelow = 100;
// So near a hall its panes are clear, further away they are drawn solid.
const through = 80, framed = 700, running = 36, seen = 30;
// A station comes for whoever is within `soon` metres and goes beyond `gone`. From there
// its roof is a line of a few pixels.
const soon = 2600, gone = 3400;
const nobody = [], cleared = new Set();
// Builds one station, one part between two frames, and gives back how to show and
// how to take it away.
async function raise(station, { scene, link }) {
  const at = survey(station, tracks), [cx, cz] = at.world((station.from + station.to) / 2, 0), { rooms, row } = at.plan;
  const floor = at.level((station.from + station.to) / 2), reach = (eye) => eye.y < floor ? nearBelow : near;
  const names = nameSheet(station), outside = paint(at, { names });
  const inner = paint(at, { inside: true, material: { depthFunc: T.AlwaysDepth } }), within = paint(at, { inside: true });
  const all = [], add = async (geometry, material, name) => {
    await uploadSlot();
    const mesh = new T.Mesh(geometry(), material);
    mesh.name = `${station.name} ${name}`;
    mesh.matrixAutoUpdate = false;
    all.push(mesh);
    return mesh;
  };
  const body = await add(() => shell(at), outside, "platform");
  body.layers.enable(1);
  const parts = [await add(() => furniture(at), outside, "furniture")];
  const doors = await add(() => panes(at), outside, "doors"), halls = [];
  for (const [i, room] of rooms.entries()) halls.push(await add(() => roomGeometry(at, room), inner, `room ${i}`));
  const fixed = await add(() => fittings(at), within, "fittings");
  fixed.renderOrder = -1;
  const steel = await add(() => frames(builder(at), at, kind), outside, "frames");
  const lid = station.look && await add(() => drape(builder(at), at, heightAt, kind), within, "floor");
  const { look } = station, clear = look && glassMesh(glass(builder(at), at)), belt = await movingStairs(at);
  if (clear) { clear.name = station.name + " glass"; clear.matrixAutoUpdate = false; all.push(clear); }
  if (belt) { belt.group.name = station.name + " escalators"; all.push(belt.group); }
  const staging = new T.Group();
  staging.add(...all);
  await Promise.resolve(link(staging)).catch(() => {});
  for (const mesh of [...parts, ...halls, fixed, steel, ...lid ? [lid] : [], ...clear ? [clear] : [], ...belt ? [belt.group] : []]) mesh.visible = false;
  scene.add(...all);
  const area = castersOf(body);
  // The houses in its way go once, for good. A station that comes back only throws its shadow.
  if (station.clearing && !cleared.has(station)) {
    cleared.add(station);
    stand([{ survey: { x: station.origin[0], z: station.origin[1], yaw: Math.atan2(-at.uz, at.ux) }, clearing: station.clearing }], area);
  } else invalidateSun(false, area);
  const roomOf = (a, w, y) => rooms.findIndex(({ box, floor, top }) => a > box[0] && a < box[1] && w > box[2] && w < box[3] && y > floor && y < top);
  // The hall may lie far from the middle of the platform.
  const beside = (a, w, far) => rooms.some(({ box, glazed }) => glazed && Math.hypot(Math.max(box[0] - a, 0, a - box[1]), Math.max(box[2] - w, 0, w - box[3])) < far);
  let folk;
  const crowd = (eye, time, level) => {
    const away = Math.hypot(eye.x - cx, eye.z - cz) > reach(eye);
    if (away && !(look && beside(...at.local(eye.x, eye.z), seen))) return nobody;
    folk ??= platformFolk(at, Math.round(cx));
    const all = folk(eye, time, level);
    if (!look) return behindHall(at, eye) ? nobody : all;
    // Through the glass one sees who is in the hall, as far as its reflection lets one.
    const outdoors = roomOf(...at.local(eye.x, eye.z), eye.y) < 0, hidden = away || behindHall(at, eye);
    return all.filter((p) => {
      const [a, w] = at.local(p.px, p.pz);
      p.behind = outdoors && rooms.some(({ box, glazed }) => glazed && a > box[0] && a < box[1] && w > box[2] && w < box[3]);
      return p.behind ? Math.hypot(eye.x - p.px, eye.z - p.pz) < seen : !hidden;
    });
  };
  const { platform, ...room } = walkway(at);
  const leave = [addRoom({ ...room, people: crowd }), addPlatform({ name: station.name, floor: platform })];
  invalidateCity();
  return {
    // True for an eye in one of its rooms.
    show(eye) {
      const close = Math.hypot(eye.x - cx, eye.z - cz, eye.y - floor) < reach(eye);
      for (const mesh of parts) mesh.visible = close && !behindHall(at, eye);
      const [a, w] = at.local(eye.x, eye.z);
      const own = roomOf(a, w, eye.y);
      // From close by one looks through the glass into the rooms, with the usual test.
      const looks = own < 0 && !!look && beside(a, w, through);
      doors.visible = own < 0 && !looks;
      fixed.visible = own >= 0 || looks;
      if (clear) clear.visible = fixed.visible;
      if (lid) lid.visible = looks;
      // Thin as they are, the frames and the panes between them are one from far away.
      steel.visible = look && Math.hypot(eye.x - cx, eye.z - cz) < framed;
      // From the street in front one sees nothing of the escalators but their rails.
      if (belt && (belt.group.visible = own >= 0 || looks && Math.hypot(...belt.middle.map((v, i) => v - [a, w][i])) < running)) belt.update(eye, waveTime.value);
      halls.forEach((mesh, i) => {
        // The hall is the first room, the others open into it. What lies behind
        // is drawn before what lies in front. Higher up only the own room is seen,
        // and another one would show through the tracks.
        // Rooms in a row lie behind each other in their order.
        mesh.material = looks ? within : inner;
        mesh.visible = looks ? !!(rooms[i].glazed || at.plan.screen) : own >= 0 && (i === own || row || eye.y < rooms[0].top + 3);
        mesh.renderOrder = looks ? 0 : i === own ? -2 : row ? -2 - 0.2 * Math.abs(i - own) : i ? -2.8 : -2.4;
      });
      return own >= 0;
    },
    release() {
      for (const undo of leave) undo();
      scene.remove(...all);
      belt?.release();
      clear?.material.dispose();
      for (const { geometry } of all) geometry?.dispose();
      for (const one of [names, outside, inner, within]) one.dispose();
      invalidateCity(area);
    },
  };
}

// The front of the hall over Herttoniemi, one mesh.
async function raiseFront(_, { scene, link }) {
  const at = herttoniemi(shortWays.Herttoniemi), names = nameSheet(at.station), material = paint(at, { names });
  await uploadSlot();
  const mesh = new T.Mesh(houseFront(builder(at), at, kind), material), staging = new T.Group();
  mesh.name = "Herttoniemi hall";
  mesh.matrixAutoUpdate = false;
  staging.add(mesh);
  await Promise.resolve(link(staging)).catch(() => {});
  scene.add(mesh);
  return {
    show: () => false,
    release() {
      scene.remove(mesh);
      for (const one of [names, material, mesh.geometry]) one.dispose();
    },
  };
}

// The function that comes back is asked for every picture what can be seen from there.
export async function surfacePlatforms(stage) {
  const sites = [...stations.map((station) => ({ station, raise, ...middleOf(station) })), { station: { name: "Herttoniemi" }, raise: raiseFront, ...shortWays.Herttoniemi.site }];
  let raising;
  function tend(eye) {
    for (const site of sites) {
      const far = Math.hypot(eye.x - site.x, eye.z - site.z);
      if (site.built && far > gone) {
        site.built.release();
        site.built = undefined;
      } else if (!site.built && far < soon && !raising && performance.now() > (site.again ?? 0)) {
        raising = site.raise(site.station, stage).then((built) => { site.built = built; }, (error) => {
          console.warn(`${site.station.name} unavailable`, error);
          site.again = performance.now() + 20000;
        }).then(() => { raising = undefined; });
      }
    }
  }
  // The land reaches up to 3 m into the halls. Drawn before them it is covered
  // by them, and still seen through their doors. Else it comes after the walls.
  let within = false;
  function layLand(first) {
    if (!first && !within) return;
    within = first;
    for (const { children } of terrainLayer.children) for (const mesh of children) {
      const places = mesh.userData.places;
      if (places) mesh.renderOrder = places[+first];
    }
  }
  return (eye) => {
    tend(eye);
    let inside = false;
    for (const { built } of sites) if (built?.show(eye)) inside = true;
    layLand(inside);
  };
}
