import * as T from "three";
import { strip, stripType, stripWidth } from "./domain/street-strips.js";
import { compactDevice } from "./device.js";
import { daylight } from "./lighting.js";
import { atmosphereGLSL } from "./look.js";
import { sunUniforms, sunlightGLSL } from "./sunlight.js";

// Ploughed snow along the kerbs around the camera. The kerb lines come from
// the street mesh that is already on screen, so every bank follows the same
// terrain. One draw, rebuilt in slices when the camera has moved on.
const cell = 8, spacing = 1.1;
// Offset from the kerb towards the pavement, and share of the full height.
const profile = [[-0.52, 0], [-0.24, 0.55], [0.02, 0.94], [0.32, 1], [0.62, 0.62], [0.98, 0]];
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
// Metres of snow at a kerb. Gateways and corners are dug out.
export function bankHeight(x, z) {
  const open = Math.min(1, Math.max(0, (drift(x / 9 + 40, z / 9) - 0.24) * 6));
  return open * (0.15 + 0.30 * drift(x / 5.3, z / 5.3) + 0.13 * drift(x * 0.9, z * 0.9));
}

// Kerb lines and the surfaces that interrupt them, for one street mesh.
export function kerbs(position, index, lane, origin) {
  const lines = [], grid = new Map();
  const add = (a, b, c, crossing) => {
    const t = [position.getX(a), position.getZ(a), position.getX(b), position.getZ(b),
      position.getX(c), position.getZ(c), crossing];
    const [x0, z0, x1, z1, x2, z2] = t;
    for (let i = Math.floor(Math.min(x0, x1, x2) / cell); i <= Math.max(x0, x1, x2) / cell; i++)
      for (let j = Math.floor(Math.min(z0, z1, z2) / cell); j <= Math.max(z0, z1, z2) / cell; j++) {
        const key = i * 4096 + j;
        const list = grid.get(key);
        if (list) list.push(t); else grid.set(key, [t]);
      }
  };
  for (let i = 0; i < index.count; i += 3) {
    const v = [index.getX(i), index.getX(i + 1), index.getX(i + 2)];
    const code = lane.getZ(v[0]), kind = stripType(code);
    if (kind === strip.road || kind === strip.zebra || kind === strip.tram || kind === strip.railway)
      add(...v, kind === strip.zebra);
    // Yards and service lanes are too narrow for banks.
    if (kind !== strip.road || stripWidth(code) < 3) continue;
    const half = stripWidth(code);
    for (let k = 0; k < 3; k++) {
      const a = v[k], b = v[(k + 1) % 3], u = lane.getX(a), w = lane.getX(b);
      if (half - Math.abs(u) > 0.02 || half - Math.abs(w) > 0.02 || u * w < 0) continue;
      const c = v[(k + 2) % 3];
      const ax = position.getX(a), az = position.getZ(a), bx = position.getX(b), bz = position.getZ(b);
      const length = Math.hypot(bx - ax, bz - az);
      if (length < 0.05) continue;
      // Unit normal away from the carriageway.
      let nx = (bz - az) / length, nz = (ax - bx) / length;
      if ((position.getX(c) - ax) * nx + (position.getZ(c) - az) * nz > 0) { nx = -nx; nz = -nz; }
      lines.push({ ax, az, bx, bz, ay: position.getY(a), by: position.getY(b), nx, nz, length });
    }
  }
  const inside = (x, z, crossingOnly) => {
    const list = grid.get(Math.floor(x / cell) * 4096 + Math.floor(z / cell));
    if (list) for (const [x0, z0, x1, z1, x2, z2, crossing] of list) {
      if (crossingOnly && !crossing) continue;
      const a = (x1 - x0) * (z - z0) - (z1 - z0) * (x - x0);
      const b = (x2 - x1) * (z - z1) - (z2 - z1) * (x - x1);
      const c = (x0 - x2) * (z - z2) - (z0 - z2) * (x - x2);
      if ((a >= 0 && b >= 0 && c >= 0) || (a <= 0 && b <= 0 && c <= 0)) return true;
    }
    return false;
  };
  const clear = (x, z, nx, nz) => !inside(x + nx * 0.7, z + nz * 0.7) && !inside(x + nx * 1.6, z + nz * 1.6) &&
    !inside(x - nx * 0.9, z - nz * 0.9, true) && !inside(x - nx * 1.7, z - nz * 1.7, true);
  return { lines, clear, x: origin.x, y: origin.y, z: origin.z };
}

const vertexShader = `
attribute float rise;
varying vec3 pos,N;
varying float high;
void main(){
 pos=position;N=normal;high=rise;
 gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
}`;
const fragmentShader = `
uniform bool daylight;
varying vec3 pos,N;
varying float high;
${sunlightGLSL}
${atmosphereGLSL}
void main(){
 vec3 c=vec3(0.);
 #ifdef SNOW
 vec3 eye=cameraPosition-pos;
 float range=length(eye),near=1.-smoothstep(12.,45.,range);
 // Lumps the plough turned over, fused by later snow.
 vec3 lump=snowDrift(pos.xz*3.3+pos.y*2.),clod=near>0.?snowDrift(pos.xz*11.+pos.y*7.):vec3(.5,0.,0.);
 vec3 n=normalize(normalize(N)-vec3(lump.y,0.,lump.z)*.34-near*vec3(clod.y,0.,clod.z)*.20);
 float seen=daylight?exposureAt(pos,normalize(N),1.):0.;
 float sun=clamp(max(0.,dot(n,sunVector))/max(.35,sunVector.y),0.,1.25)*seen;
 sunUsed=seen*.743;
 sunHit=sunUsed*max(sqrt(max(0.,sunRay.y)/.743),max(0.,dot(n,sunVector))/.743);
 c=snowLit(vec3(.20,.19,.18),pos,eye,sun,.8);
 c*=.86+.14*n.y;
 // Spray from passing wheels greys the foot, and sand gathers in it.
 float grime=(1.-smoothstep(.10,.62,high+.35*(lump.x-.5)))*.85+.22*(1.-clod.x)*near*(1.-high);
 c*=mix(vec3(1.),vec3(.50,.475,.455),clamp(grime,0.,1.));
 #endif
 gl_FragColor=vec4(airlight(cameraPosition-pos,c),1.);
}`;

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
    uniforms: { daylight, ...sunUniforms }, vertexShader, fragmentShader, side: T.DoubleSide,
  }));
  mesh.name = "Snow banks";
  mesh.frustumCulled = false;
  mesh.visible = false;
  scene.add(mesh);
  const known = new WeakMap();
  let x = Infinity, z = Infinity, job;

  // Rows of cross sections. Adjacent segments share the end sections by
  // position, which closes bends without a topology pass.
  function* build(eyeX, eyeZ) {
    const streets = [];
    scene.traverse((o) => { if (o.isMesh && o.geometry.attributes.lane) streets.push(o); });
    const near = [];
    for (const street of streets) {
      const { x: ox, z: oz } = street.position;
      if (eyeX < ox - reach || eyeZ < oz - reach || eyeX > ox + 1216 + reach || eyeZ > oz + 1216 + reach) continue;
      let kerb = known.get(street.geometry);
      if (!kerb) {
        const { position, lane } = street.geometry.attributes;
        kerb = kerbs(position, street.geometry.index, lane, street.position);
        known.set(street.geometry, kerb);
        yield;
      }
      for (const line of kerb.lines) {
        const d = Math.hypot((line.ax + line.bx) / 2 + ox - eyeX, (line.az + line.bz) / 2 + oz - eyeZ);
        if (d < reach) near.push([d, line, kerb]);
      }
      yield;
    }
    near.sort((a, b) => a[0] - b[0]);
    // Mean normals at shared ends.
    const ends = new Map(), key = (kx, kz) => Math.round(kx * 20) + "," + Math.round(kz * 20);
    for (const [, { ax, az, bx, bz, nx, nz }] of near)
      for (const k of [key(ax, az), key(bx, bz)]) {
        const e = ends.get(k);
        if (e) { e[0] += nx; e[1] += nz; e[2]++; } else ends.set(k, [nx, nz, 1]);
      }
    const P = new Float32Array(place.array.length), M = new Float32Array(P.length), R = new Float32Array(rise.array.length);
    const I = [];
    let rows = 0, worked = 0;
    for (const [d, line, kerb] of near) {
      const steps = Math.max(1, Math.ceil(line.length / (spacing * (d > 90 ? 2.4 : 1))));
      if (rows + steps + 1 > capacity) break;
      const a = ends.get(key(line.ax, line.az)), b = ends.get(key(line.bx, line.bz));
      let previous = 0;
      const start = rows;
      for (let i = 0; i <= steps; i++) {
        const t = i / steps, lx = line.ax + (line.bx - line.ax) * t, lz = line.az + (line.bz - line.az) * t;
        const y = line.ay + (line.by - line.ay) * t + kerb.y;
        const end = i === 0 ? a : i === steps ? b : null;
        let nx = line.nx, nz = line.nz;
        if (end) {
          const l = Math.hypot(end[0], end[1]);
          if (l > 0.5) { nx = end[0] / l; nz = end[1] / l; }
        }
        const wx = lx + kerb.x, wz = lz + kerb.z;
        let h = kerb.clear(lx, lz, line.nx, line.nz) ? bankHeight(wx, wz) : 0;
        if (end?.[2] === 1) h = 0;
        for (let k = 0; k < across; k++) {
          const [u, share] = profile[k], v = rows * across + k;
          const wide = 0.72 + 0.9 * h;
          // Lumpy enough to break the extrusion.
          const wobble = share * (0.8 + 0.4 * hash(Math.round(wx * 2) + k * 7, Math.round(wz * 2)));
          P[v * 3] = wx + nx * u * wide;
          P[v * 3 + 1] = y + h * wobble - (share ? 0 : 0.03);
          P[v * 3 + 2] = wz + nz * u * wide;
          const [u0, s0] = profile[Math.max(0, k - 1)], [u1, s1] = profile[Math.min(across - 1, k + 1)];
          const run = (u1 - u0) * wide, climb = (s1 - s0) * h, l = Math.hypot(run, climb) || 1;
          M[v * 3] = (-climb / l) * nx;
          M[v * 3 + 1] = run / l;
          M[v * 3 + 2] = (-climb / l) * nz;
          R[v] = u < 0.32 ? share : 1;
        }
        if (i && (h || previous))
          for (let k = 0; k < across - 1; k++) {
            const q = (rows - 1) * across + k, r = rows * across + k;
            I.push(q, q + 1, r, r, q + 1, r + 1);
          }
        previous = h;
        rows++;
      }
      if (rows === start) continue;
      if (++worked % 160 === 0) yield;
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
