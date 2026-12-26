import * as T from "three";
import { drawOrder } from "../domain/draw-order.js";
import { atmosphereGLSL } from "../look.js";
import { daylight } from "../lighting.js";
import { sunUniforms } from "../sunlight.js";

// The halls of the metro stations above ground: glass between steel frames, a roof, a
// canopy and the band with the name. What each one has is its `look` in
// domain/surface-stations.js. All of it in the coordinates of a station: a along the
// platform, w to the right, h up.

// The openings of a room: doorways, and the glazed walls of the look.
export const openings = ({ holes, glazed = [] }) => [...holes, ...glazed];
const lineOf = ([a0, a1, w0, w1], side) => side === "a0" ? a0 : side === "a1" ? a1 : side === "w0" ? w0 : w1;
const outward = { a0: -1, a1: 1, w0: -1, w1: 1 };
// A door leaf at either side stands still, one walks between them.
const leaf = 0.62, thick = 0.09, deep = 0.075;

// Calls piece(p, q, low, high) for every pane of a glazed wall, round the doorways in it.
function lights({ at, p, q, low, high, bays, bars = [] }, holes, piece) {
  const doors = holes.filter((hole) => hole.at === at && hole.p < q && hole.q > p && hole.low < high && hole.high > low);
  const cuts = [...new Set([...Array.from({ length: bays + 1 }, (_, i) => p + (q - p) * i / bays), ...doors.flatMap((d) => [d.p, d.q])])].filter((v) => v >= p && v <= q).sort((x, y) => x - y);
  const levels = [low, ...bars, high];
  for (let i = 1; i < cuts.length; i++) {
    const door = doors.find((d) => d.p < cuts[i] - 0.01 && d.q > cuts[i - 1] + 0.01);
    for (let j = 1; j < levels.length; j++) {
      const from = door ? Math.max(levels[j - 1], door.high) : levels[j - 1];
      if (levels[j] - from > 0.05) piece(cuts[i - 1], cuts[i], from, levels[j]);
    }
  }
}

// Steel round every pane, the standing leaves of the doors, roof, canopy and name band.
export function frames(b, at, kind) {
  const { look } = at.station, { rooms } = at.plan;
  if (!look) return b.geometry();
  // The ends of a bar meet the next one or the wall, so they are left out.
  const bar = (a0, a1, w0, w1, h0, h1, k) => {
    const long = [a1 - a0, w1 - w0, h1 - h0], most = long.indexOf(Math.max(...long));
    if (most !== 0) for (const a of [a0, a1]) b.across(a, w0, w1, h0, h1, k);
    if (most !== 1) for (const w of [w0, w1]) b.along(a0, a1, w, h0, h1, k);
    if (most !== 2) for (const h of [h0, h1]) b.flat(a0, a1, w0, w1, h, k);
  };
  const post = (box, side, p, q, h0, h1) => {
    const line = lineOf(box, side), l = line - deep, r = line + deep;
    if (side[0] === "a") bar(l, r, p, q, h0, h1, kind.frame); else bar(p, q, l, r, h0, h1, kind.frame);
  };
  for (const { box, holes, glazed = [] } of rooms) {
    for (const wall of glazed) {
      const uprights = new Set(), t = thick / 2;
      lights(wall, holes, (p, q, low, high) => {
        for (const v of [p, q]) { const key = `${v.toFixed(2)} ${low.toFixed(2)}`; if (!uprights.has(key)) { uprights.add(key); post(box, wall.at, v - t, v + t, low, high); } }
        post(box, wall.at, p + t, q - t, high - t, high + t);
        if (low === wall.low) post(box, wall.at, p + t, q - t, low, low + t);
      });
    }
    for (const { at: side, p, q, low, high, out } of holes) if (out) for (const [u, v] of [[p, p + leaf], [q - leaf, q]]) {
      for (const e of [u, v - 0.06]) post(box, side, e, e + 0.06, low, high);
      post(box, side, u + 0.06, v - 0.06, low, low + 0.12);
      post(box, side, u + 0.06, v - 0.06, high - 0.08, high);
    }
  }
  const [{ box: [, far, w0, w1], top }] = rooms, { roof, canopy } = look;
  if (roof) {
    // The section of the roof, across: an arch or a gable.
    const o = 0.18, l = w0 - o, r = w1 + o, n = roof.arch ? 10 : 2, from = roof.from, to = far + 0.3;
    const line = Array.from({ length: n + 1 }, (_, i) => { const t = i / n; return [l + (r - l) * t, top + roof.rise * (roof.arch ? 1 - (2 * t - 1) ** 2 : 1 - Math.abs(2 * t - 1))]; });
    for (let i = 1; i <= n; i++) {
      const [u, y] = line[i - 1], [v, z] = line[i];
      b.quad([from, u, y + 0.16], [to, u, y + 0.16], [from, v, z + 0.16], [to, v, z + 0.16], roof.glass ? kind.skylight : kind.metal, [from, u, to, u, from, v, to, v]);
      for (const a of [from, to]) {
        b.quad([a, u, y - 0.04], [a, v, z - 0.04], [a, u, y + 0.16], [a, v, z + 0.16], roof.glass ? kind.frame : kind.metal);
        // The end below it is glass too, the lit roof shows through.
        const e = a === to ? far : from + 0.02;
        b.quad([e, u, top - 0.02], [e, v, top - 0.02], [e, u, y], [e, v, z], kind.window, [u, -1.2, v, -1.2, u, y - top - 1.2, v, z - top - 1.2]);
      }
    }
    for (const w of [l, r]) bar(from, to, w - 0.05, w + 0.05, top - 0.12, top + 0.16, kind.frame);
    const bays = roof.arch ? 3 : 4;
    for (let i = 1; i < bays; i++) {
      const w = w0 + (w1 - w0) * i / bays, t = (w - l) / (r - l), h = top + roof.rise * (roof.arch ? 1 - (2 * t - 1) ** 2 : 1 - Math.abs(2 * t - 1));
      bar(far - 0.03, far + 0.05, w - 0.045, w + 0.045, top, h, kind.frame);
    }
  }
  if (look.rim) {
    // The concrete frame of the front: a beam over the panels and a post at each end.
    b.box(far, far + 0.25, w0 - 0.1, w1 + 0.1, top - look.rim, top + 0.1, kind.concrete);
    for (const w of [w0 - 0.1, w1 - 0.3]) b.box(far, far + 0.25, w, w + 0.4, rooms[0].floor - 0.4, top - look.rim, kind.concrete);
  }
  if (canopy) {
    // Hung from the front, so that nothing stands on the street.
    const { out, w: [l, r], h, rise = 0.7 } = canopy, end = far + out, r0 = 0.05, n = Math.max(2, Math.round((r - l) / 1.6));
    b.flat(far, end, l, r, h + rise + 0.03, kind.skylight);
    for (const a of [far + 0.12, end]) {
      for (const y of [h, h + rise]) bar(a - r0, a + r0, l, r, y - r0, y + r0, kind.frame);
      for (let i = 0; i < n; i++) {
        const u = l + (r - l) * i / n, v = l + (r - l) * (i + 1) / n, [y, z] = i % 2 ? [h + rise, h] : [h, h + rise];
        b.quad([a, u, y - r0], [a, v, z - r0], [a, u, y + r0], [a, v, z + r0], kind.frame);
      }
    }
    for (const w of [l, r]) for (const y of [h, h + rise]) bar(far, end, w - r0, w + r0, y - r0, y + r0, kind.frame);
  }
  return b.geometry();
}

// The band over the doors on the street, and whether a station has one.
export function band(b, { station: { look }, plan: { rooms: [{ box, floor }] } }, kind, one = look.band) {
  const { w: [l, r], h, high, front = "a1", out = 0 } = one, s = outward[front], wall = lineOf(box, front) + s * out, v = wall + s * (deep + 0.06), e = v - s * 0.03, ends = front[0] === "a";
  const [near, far] = [Math.min(wall, e), Math.max(wall, e)], y = floor + h, [p, q] = (s > 0) === ends ? [r, l] : [l, r];
  b.box(...ends ? [near, far, l, r] : [l, r, near, far], y, y + high, kind.frame);
  const at = (t, height) => ends ? [v, t, height] : [t, v, height];
  b.quad(at(p, y), at(q, y), at(p, y + high), at(q, y + high), kind.band);
}

// The land reaches into some halls. Whoever looks in from outside sees the floor over it.
export function drape(b, { station: { look }, world, plan: { rooms, screen } }, heightAt, kind) {
  if (look) for (const { box: [a0, a1, w0, w1], floor, glazed } of rooms) if (glazed || screen) {
    const n = Math.ceil((a1 - a0) / 3), m = Math.ceil((w1 - w0) / 3), at = (i, j) => {
      const a = a0 + 0.08 + (a1 - a0 - 0.16) * i / n, w = w0 + 0.08 + (w1 - w0 - 0.16) * j / m;
      return [a, w, Math.max(floor + 0.01, heightAt(...world(a, w)) + 0.06)];
    };
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
      const four = [at(i, j), at(i, j + 1), at(i + 1, j), at(i + 1, j + 1)];
      if (four.some(([a, w]) => heightAt(...world(a, w)) > floor - 0.15)) b.quad(...four, kind.paving + 20, four.flatMap(([a, w]) => [a, w]));
    }
  }
  return b.geometry();
}

// From afar the panes are drawn solid, with a lit room behind them.
export function farPanes(b, at, kind) {
  for (const { box, holes, glazed = [] } of at.plan.rooms) for (const wall of glazed) lights(wall, holes, (p, q, low, high) => {
    const line = lineOf(box, wall.at), u = [p, low - wall.high, q, low - wall.high, p, high - wall.high, q, high - wall.high];
    if (wall.at[0] === "a") b.quad([line, p, low], [line, q, low], [line, p, high], [line, q, high], kind[wall.kind ?? "window"], u);
    else b.quad([p, line, low], [q, line, low], [p, line, high], [q, line, high], kind[wall.kind ?? "window"], u);
  });
}

// Close by one looks through them, into the hall and out of it.
export function glass(b, at) {
  const pane = (box, side, p, q, low, high) => {
    const line = lineOf(box, side) + 0.01 * outward[side];
    if (side[0] === "a") b.quad([line, p, low], [line, q, low], [line, p, high], [line, q, high], 0);
    else b.quad([p, line, low], [q, line, low], [p, line, high], [q, line, high], 0);
  };
  for (const { box, holes, glazed = [] } of at.plan.rooms) {
    // One pane for the whole wall, or as few as go round its doors.
    for (const wall of glazed) lights({ ...wall, bays: 1, bars: [] }, holes, (p, q, low, high) => pane(box, wall.at, p, q, low, high));
    for (const { at: side, p, q, low, high, out } of holes) if (out) for (const [u, v] of [[p, p + leaf], [q - leaf, q]]) pane(box, side, u, v, low, high);
  }
  return b.geometry();
}
export function glassMesh(geometry) {
  const mesh = new T.Mesh(geometry, new T.ShaderMaterial({
    transparent: true, depthWrite: false, side: T.DoubleSide, forceSinglePass: true, uniforms: { ...sunUniforms, daylight },
    vertexShader: "varying vec3 p,N;void main(){p=position;N=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",
    fragmentShader: `
    uniform bool daylight;varying vec3 p,N;
    ${atmosphereGLSL}
    void main(){
      vec3 n=normalize(N),v=normalize(cameraPosition-p);
      if(dot(n,v)<0.)n=-n;
      float edge=pow(1.-max(0.,dot(n,v)),4.);
      gl_FragColor=vec4(horizonColor(reflect(-v,n))*vec3(.93,1.,.99),(daylight?.16:.07)+.55*edge);
    }`,
  }));
  mesh.renderOrder = drawOrder.stationGlass;
  return mesh;
}

// Lamps that hang from the ceiling of a glazed hall.
export function hallLamps(b, { station: { look }, plan: { rooms } }, kind) {
  if (!look) return;
  for (const { box: [a0, a1, w0, w1], floor, top, glazed } of rooms) if (glazed) {
    const n = Math.max(1, Math.round((a1 - a0) / 4)), rows = w1 - w0 > 9 ? [0.28, 0.72] : [0.5], y = Math.min(top - 0.75, floor + 9);
    for (let i = 0; i < n; i++) for (const t of rows) {
      const a = a0 + (a1 - a0) * (i + 0.5) / n, w = w0 + (w1 - w0) * t;
      b.along(a - 0.02, a + 0.02, w, y + 0.2, top - 0.3, kind.dark);
      for (const e of [-0.2, 0.2]) { b.across(a + e, w - 0.2, w + 0.2, y, y + 0.2, kind.metal); b.along(a - 0.2, a + 0.2, w + e, y, y + 0.2, kind.metal); }
      b.flat(a - 0.17, a + 0.17, w - 0.17, w + 0.17, y - 0.01, kind.lamp);
    }
  }
}

// Red over white, as at every entrance: the M, the two names, and the letter where the
// photograph and the map agree on it.
export function paintBand(c, { name, swedish, look: { band: { letter } } }, y, width, height) {
  const red = height * 0.6;
  c.fillStyle = "#f1f2f0"; c.fillRect(0, y, width, height);
  c.fillStyle = "#cf1f2b"; c.fillRect(0, y, width, red);
  c.fillStyle = "#fff"; c.textBaseline = "middle"; c.textAlign = "left";
  c.font = `700 ${red * 0.8}px Helvetica, Arial, sans-serif`; c.fillText("M", 14, y + red * 0.54);
  c.font = `700 ${red * 0.6}px Helvetica, Arial, sans-serif`; c.fillText(name, 100, y + red * 0.54);
  const after = 100 + c.measureText(name).width + 26;
  c.font = `400 ${red * 0.6}px Helvetica, Arial, sans-serif`; c.fillText(swedish, after, y + red * 0.54);
  if (letter) {
    c.fillStyle = "#1f6fc4"; c.fillRect(width - 62, y + red, 54, height - red);
    c.fillStyle = "#fff"; c.textAlign = "center"; c.font = `700 ${(height - red) * 0.85}px Helvetica, Arial, sans-serif`; c.fillText(letter, width - 35, y + red + (height - red) * 0.54);
  }
}

// Running escalators, with the steps of the deep stations. The hall is evenly lit, so
// their light map is one point.
export async function movingStairs(at) {
  const { belt } = at.plan;
  if (!belt) return;
  const [way, { stairKit, finish }, { light, pack, sheet }] = await Promise.all([import("../metro-way.js"), import("../metro-way-meshes.js"), import("../indoor-sheets.js")]);
  const solid = sheet({}, 1e9), treads = [], { flight, k } = belt;
  stairKit(solid, treads, [], finish.steel).movingStairs([flight]);
  light(solid);
  for (const tread of treads) tread.chart = { x: 0, y: 0, w: 1, h: 1 };
  const map = new T.DataTexture(new Uint8Array([255]), 1, 1, T.RedFormat), eye = new T.Vector3(), run = new T.Vector4(flight.flat, flight.run, flight.depth, 0), ends = new T.Vector4(flight.from, flight.to, flight.high, flight.low);
  map.needsUpdate = true;
  const uniforms = way.wayUniforms(map, { peak: 1, width: 1, height: 1 }, eye, [run, run], [ends, ends]);
  // The ramps under the steps carry only light in the deep stations, so they stay out.
  const ramp = finish.tread, part = pack(solid, ([i]) => solid.ids[i] === ramp);
  const body = new T.Mesh(way.partGeometry(part), way.wayMaterial(uniforms)), steps = new T.Mesh(way.stepGeometry(treads), way.wayMaterial(uniforms, { TREADS: true }));
  steps.geometry.boundingSphere = body.geometry.boundingSphere;
  const [x, z] = at.station.origin, group = way.stationGroup({ x, z, yaw: Math.atan2(-k * at.uz, k * at.ux) }), back = new T.Matrix4().copy(group.matrixWorld).invert();
  group.add(body, steps);
  group.updateMatrixWorld(true);
  for (const mesh of group.children) mesh.renderOrder = -1;
  return {
    group, middle: [k * (flight.from + flight.to) / 2, k * flight.lanes[0].w],
    update(from, seconds) { eye.copy(from).applyMatrix4(back); run.w = seconds / flight.seconds % 1; },
    release() { map.dispose(); for (const { geometry, material } of group.children) { geometry.dispose(); material.dispose(); } },
  };
}

// A hall that is a house of the map, with the rooms of domain/short-ways.js in it, gets its
// glass and steel as a skin round it. One does not look in, the panes are drawn as from afar.
export function houseFront(b, at, kind) {
  const { station: { look }, plan: { rooms: [{ box: [a0, a1, w0, w1], top }] } } = at, o = 0.16;
  farPanes(b, at, kind);
  for (const one of look.bands) band(b, at, kind, one);
  for (const w of [w0, w1]) b.box(a0 - o, a1 + o, w - o, w + o, top - 0.05, top + 0.25, kind.frame);
  for (const a of [a0, a1]) b.box(a - o, a + o, w0 - o, w1 + o, top - 0.05, top + 0.25, kind.frame);
  return frames(b, at, kind);
}
