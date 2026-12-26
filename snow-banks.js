import * as T from "three";
import { drawOrder } from "./domain/draw-order.js";
import { drift, kerbX, kerbZ, unpackKerb } from "./domain/snow-kerbs.js";
import { streetName } from "./domain/street-strips.js";
import { compactDevice } from "./device.js";
import { daylight } from "./lighting.js";
import { sunGlow } from "./lit-shader.js";
import { atmosphereGLSL } from "./look.js";
import { sunUniforms, sunlightGLSL } from "./sunlight.js";
import { lampGLSL, lampUniforms } from "./street-irradiance.js";

// Ploughed snow along the kerbs around the camera. The kerb lines come from
// the street mesh, see domain/snow-kerbs.js, so every bank follows the same
// terrain. One draw, rebuilt in slices when the camera has moved on.
const piece = 16;
// Offset from the kerb towards the pavement, and share of the full height.
// The plough leaves the side of the road steep, the other side slumps.
const profile = [[-0.40, 0], [-0.31, 0.36], [-0.17, 0.76], [0.04, 1], [0.27, 0.93], [0.49, 0.68], [0.70, 0.38], [0.90, 0.14], [1.10, 0]];
const across = profile.length;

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
 sunUsed=seen*groundUsed;
 sunHit=seen*max(max(0.,sunRay.y)*${sunGlow},dot(n,sunVector));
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
  mesh.renderOrder = drawOrder.snowBanks;
  mesh.frustumCulled = false;
  mesh.visible = false;
  scene.add(mesh);
  let x = Infinity, z = Infinity, job;

  // A build picks the pieces around the eye, closest first, and draws distant
  // ones with fewer rows.
  function* build(eyeX, eyeZ) {
    const streets = [];
    scene.traverse((o) => { if (isStreet(o)) streets.push(o); });
    const near = [];
    for (const { userData, position: origin } of streets) {
      const { x: ox, z: oz } = origin;
      if (eyeX < ox - reach || eyeZ < oz - reach || eyeX > ox + 1216 + reach || eyeZ > oz + 1216 + reach) continue;
      const { kerbs } = userData;
      if (!kerbs) continue;
      for (let k = 1; k < kerbs.starts.length; k++) {
        const start = kerbs.starts[k - 1], count = kerbs.starts[k] - start;
        for (let from = 0; from < count - 1; from += piece) {
          const middle = start + Math.min(count - 1, from + piece / 2), d = Math.hypot(kerbX(kerbs, middle) - eyeX, kerbZ(kerbs, middle) - eyeZ);
          if (d < reach) near.push([d, kerbs, start, count, from]);
        }
      }
      yield;
    }
    near.sort((a, b) => a[0] - b[0]);
    const P = new Float32Array(place.array.length), M = new Float32Array(P.length), R = new Float32Array(rise.array.length);
    const I = [], before = new Float32Array(across * 3), after = new Float32Array(across * 3);
    let rows = 0, worked = 0;
    for (const [d, kerbs, start, all, begin] of near) {
      // One row more on either side, for the normals.
      const first = Math.max(0, begin - 1), run = unpackKerb(kerbs, start + first, start + Math.min(all, begin + piece + 2)), from = begin - first;
      const step = d < 42 ? 1 : d < 100 ? 2 : 4, count = run.length / 6, last = Math.min(all - 1 - first, from + piece);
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
