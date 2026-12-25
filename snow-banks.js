import * as T from "three";
import { streetName, strip, stripType, stripWidth } from "./domain/street-strips.js";
import { compactDevice } from "./device.js";
import { daylight } from "./lighting.js";
import { atmosphereGLSL } from "./look.js";
import { sunUniforms, sunlightGLSL } from "./sunlight.js";
import { lampGLSL, lampUniforms } from "./street-irradiance.js";

// Ploughed snow along the kerbs around the camera. The kerb lines come from
// the street mesh that is already on screen, so every bank follows the same
// terrain. One draw, rebuilt in slices when the camera has moved on.
const cell = 8, spacing = 0.8, piece = 16;
// Offset from the kerb towards the pavement, and share of the full height.
// The plough leaves the side of the road steep, the other side slumps.
const profile = [[-0.40, 0], [-0.31, 0.36], [-0.17, 0.76], [0.04, 1], [0.27, 0.93], [0.49, 0.68], [0.70, 0.38], [0.90, 0.14], [1.10, 0]];
const across = profile.length;

const hash = (x, z) => {
  const s = Math.sin(x * 12.9898 + z * 78.233) * 43758.5453;
  return s - Math.floor(s);
};
export function drift(x, z) {
  const i = Math.floor(x), j = Math.floor(z), f = x - i, g = z - j;
  const u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g);
  const top = hash(i, j) * (1 - u) + hash(i + 1, j) * u;
  return top * (1 - v) + (hash(i, j + 1) * (1 - u) + hash(i + 1, j + 1) * u) * v;
}
const ease = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
// Metres of snow at a kerb. Gateways and corners are dug out.
export function bankHeight(x, z) {
  return ease(0.2, 0.56, drift(x / 9 + 40, z / 9)) * (0.11 + 0.21 * drift(x / 5.3, z / 5.3) + 0.12 * drift(x * 0.6, z * 0.6));
}

// What is driven on, and where people cross. Paint lies on the carriageway.
const crossings = new Set([strip.zebra, strip.tactile]);
// Nobody ploughs snow onto a sign that drivers have to read.
const keptClear = new Set([...crossings, strip.speed30]);
const driven = new Set([strip.road, strip.junction, strip.tram, strip.exposedTram, strip.railway, strip.terminal,
  strip.line, strip.hatch, strip.border, strip.speed30, ...crossings]);
// Metres from the axis of a mapped kerb strip to its stone.
const stone = 4;

// Every kerb of a street mesh that a plough can push snow against, as rows of
// six: x, z, height of the ground, direction to the pavement, snow.
// Wider asphalt that lies over a road hides its edge, and then the edge of
// that asphalt is the kerb.
export function* kerbRows(position, index, lane) {
  const grid = new Map(), segments = [];
  const cover = (v, kind) => {
    const t = [position.getX(v[0]), position.getZ(v[0]), position.getX(v[1]), position.getZ(v[1]),
      position.getX(v[2]), position.getZ(v[2]), keptClear.has(kind), kind === strip.road];
    const [x0, z0, x1, z1, x2, z2] = t;
    for (let i = Math.floor(Math.min(x0, x1, x2) / cell); i <= Math.max(x0, x1, x2) / cell; i++)
      for (let j = Math.floor(Math.min(z0, z1, z2) / cell); j <= Math.max(z0, z1, z2) / cell; j++) {
        const key = i * 4096 + j, list = grid.get(key);
        if (list) list.push(t); else grid.set(key, [t]);
      }
  };
  // Every kerb is directed so that the pavement lies on its left.
  const kerb = (a, b, x, z, kind) => {
    const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (length < 0.02) return;
    const inner = (x - a[0]) * (b[1] - a[1]) - (z - a[1]) * (b[0] - a[0]) > 0;
    segments.push(inner ? { a: b, b: a, kind, length } : { a, b, kind, length });
  };
  const at = (v) => [position.getX(v), position.getZ(v), position.getY(v)];
  for (let i = 0; i < index.count; i += 3) {
    if (i % 600 === 0) yield;
    const v = [index.getX(i), index.getX(i + 1), index.getX(i + 2)];
    const code = lane.getZ(v[0]), kind = stripType(code), half = stripWidth(code);
    if (driven.has(kind)) cover(v, kind);
    if (kind === strip.kerb) {
      // The stone runs inside the strip, where the lane coordinate is four.
      const cut = [], low = [];
      for (let k = 0; k < 3; k++) {
        const a = v[k], b = v[(k + 1) % 3], u = lane.getX(a) - stone, w = lane.getX(b) - stone;
        if (u < 0) low.push(a);
        if (u < 0 === w < 0) continue;
        const p = at(a), q = at(b), t = u / (u - w);
        cut.push(p.map((c, e) => c + (q[e] - c) * t));
      }
      if (cut.length === 2) kerb(...cut, position.getX(low[0]), position.getZ(low[0]), kind);
      continue;
    }
    // Yards and service lanes are too narrow for banks.
    if ((kind !== strip.road && kind !== strip.junction) || half < 3) continue;
    for (let k = 0; k < 3; k++) {
      const a = v[k], b = v[(k + 1) % 3], c = v[(k + 2) % 3], u = lane.getX(a), w = lane.getX(b);
      // Only the two sides. Asphalt that goes on past a kerb has other widths.
      if (Math.abs(half - Math.abs(u)) > 0.02 || Math.abs(half - Math.abs(w)) > 0.02 || u * w < 0) continue;
      kerb(at(a), at(b), position.getX(c), position.getZ(c), kind);
    }
  }
  yield;
  // Whether a point lies on a surface: any driven one, a crossing or a road.
  const inside = (x, z, which) => {
    const list = grid.get(Math.floor(x / cell) * 4096 + Math.floor(z / cell));
    if (list) for (const t of list) {
      if (which && !t[which]) continue;
      const [x0, z0, x1, z1, x2, z2] = t;
      const a = (x1 - x0) * (z - z0) - (z1 - z0) * (x - x0);
      const b = (x2 - x1) * (z - z1) - (z2 - z1) * (x - x1);
      const c = (x0 - x2) * (z - z2) - (z0 - z2) * (x - x2);
      if ((a >= 0 && b >= 0 && c >= 0) || (a <= 0 && b <= 0 && c <= 0)) return true;
    }
    return false;
  };
  const clear = 6, road = 7;
  const chains = yield* join(segments);
  // Kerbs of roads come first. A mapped kerb beside one of them is the same.
  const taken = new Set(), spot = (x, z) => Math.round(x) * 4096 + Math.round(z);
  const runs = [];
  let worked = 0;
  for (const { points, kind, closed } of chains.sort((a, b) => (a.kind === strip.kerb) - (b.kind === strip.kerb))) {
    const rows = resample(points);
    // The map has kerbs of a metre around steps and gratings.
    if (rows.length * spacing < 7) continue;
    const isFree = ([x, z, , nx, nz]) => {
      const on = (d, which) => inside(x + nx * d, z + nz * d, which);
      if (on(0.55) || on(1.4) || on(2.2)) return false;
      for (const d of [0, 0.9, 1.7, -0.45, -0.9, -1.7]) if (on(d, clear)) return false;
      if (kind === strip.junction && on(-0.3, road)) return false;
      if (kind !== strip.kerb) return true;
      for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) if (taken.has(spot(x + i, z + j))) return false;
      return true;
    };
    const free = [];
    for (const row of rows) {
      free.push(isFree(row));
      if (++worked % 40 === 0) yield;
    }
    if (kind !== strip.kerb) rows.forEach(([x, z], i) => { if (free[i]) taken.add(spot(x, z)); });
    // Metres to the closest gap, so that a bank runs out before it.
    const gap = free.map((ok, i) => ok ? (closed ? Infinity : Math.min(i, rows.length - 1 - i) * spacing) : 0);
    for (let i = 1; i < gap.length; i++) gap[i] = Math.min(gap[i], gap[i - 1] + spacing);
    for (let i = gap.length - 2; i >= 0; i--) gap[i] = Math.min(gap[i], gap[i + 1] + spacing);
    let run = null;
    for (const [i, row] of rows.entries()) {
      const h = gap[i] > 0 ? bankHeight(row[0], row[1]) * ease(0.3, 4.2, gap[i]) : 0;
      row.push(h > 0.012 ? h : 0);
      if (row[5] && !run) runs.push(run = i ? [rows[i - 1]] : []);
      run?.push(row);
      if (!row[5]) run = null;
      if (i % 200 === 199) yield;
    }
  }
  const packed = [];
  for (const run of runs) {
    if (run.length < 4) continue;
    packed.push(Float32Array.from(run.flat()));
    if (packed.length % 20 === 0) yield;
  }
  return packed;
}

// Kerb pieces that share an end, as lines. The terrain cuts a kerb into many.
function* join(segments) {
  const from = new Map(), into = new Set(), chains = [];
  const key = ([x, z]) => Math.round(x * 25) * 131072 + Math.round(z * 25);
  for (const [i, s] of segments.entries()) {
    if (!from.has(key(s.a))) from.set(key(s.a), s);
    if (i % 1000 === 0) yield;
  }
  let seen = 0;
  for (const s of from.values()) {
    if (key(s.a) !== key(s.b)) into.add(key(s.b));
    if (++seen % 1000 === 0) yield;
  }
  const used = new Set();
  const walk = (s) => {
    const { kind, a } = s, points = [a];
    while (s && !used.has(s) && s.kind === kind) {
      used.add(s);
      points.push(s.b);
      s = from.get(key(s.b));
    }
    if (points.length > 1) chains.push({ points, kind, closed: used.has(s) && key(points[0]) === key(points.at(-1)) });
  };
  for (const [k, s] of from) {
    if (!into.has(k)) walk(s);
    if (++seen % 1000 === 0) yield;
  }
  for (const s of from.values()) {
    if (!used.has(s)) walk(s);
    if (++seen % 1000 === 0) yield;
  }
  return chains;
}
// Even steps along a line, with the direction to its left.
function resample(points) {
  const rows = [];
  let rest = 0;
  for (let i = 1; i < points.length; i++) {
    const [ax, az, ay] = points[i - 1], [bx, bz, by] = points[i], length = Math.hypot(bx - ax, bz - az);
    for (; rest <= length && length; rest += spacing) {
      const t = rest / length;
      rows.push([ax + (bx - ax) * t, az + (bz - az) * t, ay + (by - ay) * t]);
    }
    rest -= length;
  }
  rows.forEach((row, i) => {
    const p = rows[Math.max(0, i - 2)], q = rows[Math.min(rows.length - 1, i + 2)], l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1;
    row.push((q[1] - p[1]) / l, (p[0] - q[0]) / l);
  });
  return rows;
}

// One cross section, lumpy enough to break the extrusion.
export function section(run, i, out, o) {
  const x = run[i * 6], z = run[i * 6 + 1], y = run[i * 6 + 2], nx = run[i * 6 + 3], nz = run[i * 6 + 4], h = run[i * 6 + 5];
  const wide = (0.62 + 1.15 * h) * (0.82 + 0.36 * drift(x * 0.45 + 9, z * 0.45));
  for (let k = 0; k < across; k++) {
    const [u, share] = profile[k];
    const px = x + nx * u * wide, pz = z + nz * u * wide;
    const lump = 0.66 + 0.44 * drift(px * 1.35, pz * 1.35) + 0.28 * drift(px * 3.1 + 7, pz * 3.1);
    const slip = share ? 0 : 0.16 * (drift(px * 1.7, pz * 1.7 + 5) - 0.5);
    out[o + k * 3] = px + nx * slip;
    out[o + k * 3 + 1] = y + h * share * lump - (share ? 0 : 0.03);
    out[o + k * 3 + 2] = pz + nz * slip;
  }
}

const vertexShader = `
attribute float rise;
varying vec3 pos,N,lamp;
varying float high,foot;
uniform bool daylight;
${lampGLSL}
void main(){
 // The rise goes on past the crest, from one to two at the far foot.
 pos=position;N=normal;high=min(rise,1.);foot=min(rise,2.-rise);
 // Lamp light is as soft as the rows are close, so it is read here.
 lamp=daylight?vec3(0.):localLamp(position,normalize(normal+vec3(0.,1.,0.)),vec3(0.,1.,0.),0.);
 gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
}`;
const fragmentShader = `
uniform bool daylight;
varying vec3 pos,N,lamp;
varying float high,foot;
${sunlightGLSL}
${atmosphereGLSL}
void main(){
 vec3 c=vec3(0.);
 float cover=0.;
 #ifdef SNOW
 vec3 eye=cameraPosition-pos;
 float range=length(eye),near=1.-smoothstep(12.,45.,range);
 // Lumps the plough turned over, fused by later snow. The steep sides are
 // rolled out along their own slope, or the lumps would run down in streaks.
 vec2 rolled=pos.xz+N.xz*(1.-high)*.45;
 vec3 lump=snowDrift(rolled*2.6),clod=near>0.?snowDrift(rolled*9.):vec3(.5,0.,0.);
 vec3 n=normalize(normalize(N)-vec3(lump.y,0.,lump.z)*.22-near*vec3(clod.y,0.,clod.z)*.13);
 float seen=daylight?exposureAt(pos,normalize(N),1.):0.;
 float sun=clamp(max(0.,dot(n,sunVector))/max(.35,sunVector.y),0.,1.25)*seen;
 sunUsed=seen*.743;
 sunHit=sunUsed*max(sqrt(max(0.,sunRay.y)/.743),max(0.,dot(n,sunVector))/.743);
 // The night map gives a lit street this tone, and the snow beside the bank
 // reflects it. Lamps are known near the eye only; further off, half of it.
 float lit=daylight?0.:max(smoothstep(.01,.22,lamp.r),.5*smoothstep(55.,95.,range));
 c=snowLit(mix(vec3(.20,.19,.18),vec3(.404,.29,.255),lit),pos,eye,sun,.8);
 // Less of the sky reaches the sides.
 c*=daylight?.66+.34*n.y:.80+.20*n.y;
 // Spray from passing wheels greys the side of the road in patches, and
 // sand gathers at its foot.
 float reach=1.-high+.40*(lump.x-.5)+.16*(clod.x-.5)*near;
 float grime=.55*smoothstep(.22,.80,reach)+.30*smoothstep(.78,1.05,reach);
 c*=mix(vec3(1.),daylight?vec3(.56,.525,.49):vec3(.74,.70,.66),grime);
 c+=(.7*c+.075)*lamp;
 // It thins out to the ground at both feet.
 cover=smoothstep(.02,.42,foot+.12*(lump.x-.5));
 #endif
 gl_FragColor=vec4(airlight(cameraPosition-pos,c),cover);
}`;

// The strips of a tile. The lines for views from the air borrow the same
// vertices with a few of the triangles, and would put kerbs inside the lanes.
export const isStreet = (o) => o.isMesh && o.name === streetName;

export function snowBanks(scene) {
  const compact = compactDevice();
  const capacity = compact ? 1500 : 4200, reach = compact ? 95 : 190;
  const count = capacity * across;
  const geometry = new T.BufferGeometry();
  const place = new T.BufferAttribute(new Float32Array(count * 3), 3);
  const normal = new T.BufferAttribute(new Float32Array(count * 3), 3);
  const rise = new T.BufferAttribute(new Float32Array(count), 1);
  const index = new T.BufferAttribute(new Uint16Array(capacity * (across - 1) * 6), 1);
  geometry.setAttribute("position", place);
  geometry.setAttribute("normal", normal);
  geometry.setAttribute("rise", rise);
  geometry.setIndex(index);
  geometry.setDrawRange(0, 0);
  const mesh = new T.Mesh(geometry, new T.ShaderMaterial({
    uniforms: { daylight, ...sunUniforms, ...lampUniforms }, vertexShader, fragmentShader, side: T.DoubleSide, transparent: true,
  }));
  mesh.name = "Snow banks";
  mesh.frustumCulled = false;
  mesh.visible = false;
  scene.add(mesh);
  const known = new WeakMap();
  let x = Infinity, z = Infinity, job;

  // The rows of a tile are found once. A build picks the pieces around the
  // eye, closest first, and draws distant ones with fewer rows.
  function* build(eyeX, eyeZ) {
    const streets = [];
    scene.traverse((o) => { if (isStreet(o)) streets.push(o); });
    const near = [];
    for (const { geometry, position: origin } of streets) {
      const street = geometry.userData.strips ?? geometry;
      const { x: ox, y: oy, z: oz } = origin;
      if (eyeX < ox - reach || eyeZ < oz - reach || eyeX > ox + 1216 + reach || eyeZ > oz + 1216 + reach) continue;
      let runs = known.get(street);
      if (!runs) {
        const { position, lane } = street.attributes;
        runs = yield* kerbRows(position, street.index, lane);
        for (const run of runs) for (let i = 0; i < run.length; i += 6) { run[i] += ox; run[i + 1] += oz; run[i + 2] += oy; }
        known.set(street, runs);
      }
      for (const run of runs)
        for (let from = 0; from < run.length / 6 - 1; from += piece) {
          const middle = 6 * Math.min(run.length / 6 - 1, from + piece / 2), d = Math.hypot(run[middle] - eyeX, run[middle + 1] - eyeZ);
          if (d < reach) near.push([d, run, from]);
        }
      yield;
    }
    near.sort((a, b) => a[0] - b[0]);
    const P = new Float32Array(place.array.length), M = new Float32Array(P.length), R = new Float32Array(rise.array.length);
    const I = [], before = new Float32Array(across * 3), after = new Float32Array(across * 3);
    let rows = 0, worked = 0;
    for (const [d, run, from] of near) {
      const step = d < 42 ? 1 : d < 100 ? 2 : 4, count = run.length / 6, last = Math.min(count - 1, from + piece);
      if (rows + Math.ceil((last - from) / step) + 1 > capacity) break;
      for (let i = from; ; i = Math.min(last, i + step)) {
        const o = rows * across * 3;
        section(run, i, P, o);
        // Normals of the lumpy surface itself, from the rows on either side.
        section(run, Math.max(0, i - 1), before, 0);
        section(run, Math.min(count - 1, i + 1), after, 0);
        for (let k = 0; k < across; k++) {
          const e = 3 * Math.max(0, k - 1), f = 3 * Math.min(across - 1, k + 1), v = 3 * k;
          const ax = after[v] - before[v], ay = after[v + 1] - before[v + 1], az = after[v + 2] - before[v + 2];
          const bx = P[o + f] - P[o + e], by = P[o + f + 1] - P[o + e + 1], bz = P[o + f + 2] - P[o + e + 2];
          const mx = ay * bz - az * by, my = az * bx - ax * bz, mz = ax * by - ay * bx;
          const l = (Math.hypot(mx, my, mz) || 1) * (my < 0 ? -1 : 1);
          M[o + v] = mx / l;
          M[o + v + 1] = my / l;
          M[o + v + 2] = mz / l;
          R[rows * across + k] = k < 4 ? profile[k][1] : 2 - profile[k][1];
        }
        if (i > from) for (let k = 0; k < across - 1; k++) {
          const q = (rows - 1) * across + k, r = q + across;
          I.push(q, q + 1, r, r, q + 1, r + 1);
        }
        rows++;
        if (i === last) break;
      }
      if (++worked % 12 === 0) yield;
    }
    place.array.set(P);
    normal.array.set(M);
    rise.array.set(R);
    index.array.set(I);
    for (const attribute of [place, normal, rise, index]) attribute.needsUpdate = true;
    geometry.setDrawRange(0, I.length);
  }

  return {
    mesh,
    update(eye, cover) {
      mesh.visible = cover > 0.55 && eye.y < 260;
      if (!mesh.visible) return;
      if (!job && Math.hypot(eye.x - x, eye.z - z) > reach * 0.22) {
        ({ x, z } = eye);
        job = build(x, z);
      }
      const start = performance.now();
      while (job && performance.now() - start < 2.5) if (job.next().done) job = null;
    },
    // Streets that stream in later need their own banks.
    refresh() { x = Infinity; },
    dispose() {
      mesh.removeFromParent();
      mesh.material.dispose();
      geometry.dispose();
    },
  };
}
