import { assetFetch as fetch } from "./asset-url.js";
import { spans, woodenBridge } from "./island-spans.js";
import * as T from "three";
import earcut from "earcut";
import { heightAt, loadCentre } from "./terrain.js";
import { daylight } from "./lighting.js";
import { atmosphereGLSL } from "./look.js";
import { sunUniforms, sunlightGLSL, invalidateSun } from "./sunlight.js";

const surface = new T.ShaderMaterial({
  uniforms: { daylight, ...sunUniforms },
  side: T.DoubleSide,
  vertexShader: `
    attribute float finish;
    flat varying float kind;
    varying vec3 p;
    varying vec2 grain;
    void main(){
      p=(modelMatrix*vec4(position,1.)).xyz;
      grain=uv;
      kind=finish;
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,
  fragmentShader: `
    uniform bool daylight;
    ${atmosphereGLSL}
    ${sunlightGLSL}
    flat varying float kind;
    varying vec3 p;
    varying vec2 grain;
    float joint(float u,float w){
      float a=max(.001,fwidth(u));
      return (1.-smoothstep(w-.5*a,w+.5*a,abs(fract(u+.5)-.5)))*(1.-smoothstep(.15,.83,a));
    }
    void main(){
      vec3 n=normalize(cross(dFdx(p),dFdy(p)));
      float sun=max(0.,dot(n,sunVector))*exposureAt(p,n,1.);
      vec3 light=daylight?vec3(.62,.69,.79)+vec3(.62,.52,.41)*sun:
        vec3(.32,.43,.57)+vec3(.29,.145,.045)*max(0.,n.y);
      vec3 c=vec3(.23,.245,.253);
      if(kind<.5){
        float row=grain.y*2.35;
        float u=grain.x*.76;
        float a=joint(row,.028);
        float b=mix(joint(u,.014),joint(u+.5,.014),mod(floor(row),2.));
        c=vec3(.49,.456,.427)*(1.-.33*max(a,b));
        c+=.038*cos(grain.x*5.+p.y*2.)*cos(grain.x*1.6);
      }else if(kind<1.5){
        c=vec3(.64,.62,.57)*(1.-.28*joint(grain.x*.66,.011));
      }else if(kind<2.5||kind>10.){
        if(!daylight&&kind>10.){
          float spacing=(kind-10.)*.1;
          vec2 off=vec2(mod(grain.x,spacing)-spacing*.5,grain.y-4.8);
          light=vec3(.21,.261,.37)+vec3(.91,.67,.435)*exp(-dot(off,off)*.053);
        }
        c=vec3(.562,.487,.397)*(1.-.48*joint(grain.x*5.7,.045));
        c+=.052*cos(grain.x*17.+grain.y*.12)*(1.-smoothstep(.04,.31,fwidth(grain.x)));
      }else if(kind<3.5)c=vec3(.245,.224,.205);
      else if(kind<4.5)c=vec3(.124,.139,.151);
      else if(kind<5.5)c=vec3(.905,.59,.126);
      else if(kind<6.5)c=vec3(1.,.232,.057);
      else c=vec3(.93,.93,.84);
      c*=light*mix(vec3(.32,.445,.419),vec3(1.),smoothstep(-.05,.48,p.y));
      if(kind>7.5&&kind<8.5&&!daylight)c=vec3(1.,.823,.53);
      gl_FragColor=vec4(airlight(cameraPosition-p,c),1.);
    }`,
});

const length = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const up = (a, h) => [a[0], h, a[1]];
const ground = (a) => heightAt(a[0], a[1]);

class Batch {
  xyz = [];
  st = [];
  kind = [];
  triangle(a, b, c, k, uv) {
    this.xyz.push(...a, ...b, ...c);
    this.st.push(...uv);
    this.kind.push(k, k, k);
  }
  quad(a, b, c, d, k, u = 0, v = 1, h = 1) {
    this.triangle(a, b, c, k, [u, 0, v, 0, v, h]);
    this.triangle(c, d, a, k, [v, h, u, h, u, 0]);
  }
  // A lathed profile merges the dark iron barrel and its contrasting lip.
  post([x, z], y, profile) {
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4,
        b = a + Math.PI / 4;
      const pt = (t, [r, h]) => [
        x + Math.cos(t) * r,
        y + h,
        z + Math.sin(t) * r,
      ];
      for (let j = 1; j < profile.length; j++) {
        const lo = profile[j - 1],
          hi = profile[j];
        if (hi[0] === 0)
          this.triangle(
            pt(a, lo),
            pt(b, lo),
            pt(a, hi),
            hi[2],
            [0, 0, 1, 0, 0, 1],
          );
        else this.quad(pt(a, lo), pt(b, lo), pt(b, hi), pt(a, hi), hi[2]);
      }
    }
  }
  mesh() {
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(this.xyz, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(this.st, 2));
    g.setAttribute("finish", new T.Uint8BufferAttribute(this.kind, 1));
    g.computeBoundingSphere();
    const mesh = new T.Mesh(g, surface);
    mesh.layers.enable(1);
    return mesh;
  }
}

function quay(batch, detail, path, index, landing) {
  const a = path[index - 1],
    b = path[index];
  const d = length(a, b);
  if (d < 0.09) return;
  // Sea lies on the right of directed OSM coastlines (south-positive z).
  const side = (p, s) => {
    if (p === a) return rail(path, index - 1, s);
    if (p === b) return rail(path, index, s);
    return [p[0] - ((b[1] - a[1]) * s) / d, p[1] + ((b[0] - a[0]) * s) / d];
  };
  const n = Math.ceil(d / 4);
  let l = 0;
  const top = (p) =>
    Math.max(
      landing && p[0] < 2582 ? 2.2 : 0.88,
      ground(p) + 0.21,
      ground(side(p, -0.95)) + 0.12,
    );
  for (let i = 0; i < n; i++) {
    const p = i === 0 ? a : lerp(a, b, i / n),
      q = i === n - 1 ? b : lerp(a, b, (i + 1) / n);
    const h = top(p),
      g = top(q);
    const P = up(side(p, 0.18), h),
      Q = up(side(q, 0.18), g);
    const L = up(side(p, -0.95), h),
      R = up(side(q, -0.95), g);
    batch.quad(
      up(side(p, 0.18), -0.16),
      up(side(q, 0.18), -0.16),
      Q,
      P,
      0,
      l,
      l + d / n,
      h + 0.16,
    );
    batch.quad(P, Q, R, L, 1, l, l + d / n);
    batch.quad(
      L,
      R,
      up(side(q, -1.68), ground(side(q, -1.68)) - 0.06),
      up(side(p, -1.68), ground(side(p, -1.68)) - 0.06),
      0,
      l,
      l + d / n,
    );
    if (i === 0 && index === 1)
      batch.quad(P, L, up(side(p, -0.95), -0.15), up(side(p, 0.18), -0.15), 0);
    if (i === n - 1 && index === path.length - 1)
      batch.quad(Q, R, up(side(q, -0.95), -0.15), up(side(q, 0.18), -0.15), 0);
    l += d / n;
  }
  for (let s = 7; s < d - 3; s += 20) {
    const p = lerp(a, b, s / d),
      h = top(p);
    detail.post(side(p, -0.42), h, [
      [0.25, -0.11],
      [0.25, 0.075, 4],
      [0.155, 0.09, 4],
      [0.155, 0.38, 4],
      [0.26, 0.41, 5],
      [0.26, 0.505, 5],
      [0, 0.505, 5],
    ]);
    // Vertical rubber fender at the water's edge.
    detail.post(side(p, 0.29), h, [
      [0.19, -h - 0.06],
      [0.19, -0.14, 4],
      [0, -0.14, 4],
    ]);
  }
}

function deck(batch, detail, points, stone, level, apron = false) {
  const flat = points.flat(),
    idx = earcut(flat);
  let axis = 0,
    max = 0;
  for (let j = 0; j < points.length; j++) {
    const d = length(points[j], points[(j + 1) % points.length]);
    if (d > max) {
      axis = j;
      max = d;
    }
  }
  if (!max) return;
  const origin = points[axis],
    end = points[(axis + 1) % points.length];
  const dx = (end[0] - origin[0]) / max,
    dz = (end[1] - origin[1]) / max;
  const uv = ([x, z]) => [
    (x - origin[0]) * dx + (z - origin[1]) * dz,
    (z - origin[1]) * dx - (x - origin[0]) * dz,
  ];
  const y = level ?? ((p) => Math.max(stone ? 1.05 : 0.61, ground(p) + 0.16));
  const vertex = (p) => up(p, y(p));
  for (let i = 0; i < idx.length; i += 3) {
    const a = points[idx[i]],
      b = points[idx[i + 1]],
      c = points[idx[i + 2]];
    batch.triangle(vertex(a), vertex(b), vertex(c), stone ? 1 : 2, [
      ...uv(a),
      ...uv(b),
      ...uv(c),
    ]);
  }
  for (let j = 0; j < points.length; j++) {
    const a = points[j],
      b = points[(j + 1) % points.length],
      d = length(a, b);
    batch.quad(
      vertex(a),
      vertex(b),
      up(b, -0.1),
      up(a, -0.1),
      stone ? 0 : 3,
      0,
      d,
    );
    if (apron) continue;
    for (let i = 3; i < d - 1; i += 12) {
      const p = lerp(a, b, i / d);
      detail.post(p, 0, [
        [0.12, -0.1],
        [0.12, y(a) + ((y(b) - y(a)) * i) / d + 0.24, 3],
        [0, y(a) + ((y(b) - y(a)) * i) / d + 0.24, 7],
      ]);
    }
  }
}

function lifering(batch, p) {
  const y =
    p[0] > 2497 && p[0] < 2581 && p[1] > 2775 && p[1] < 2804 ? 2.13 : ground(p);
  batch.post(p, y, [
    [0.047, -0.15],
    [0.047, 1.63, 4],
    [0, 1.63, 4],
  ]);
  const point = (i, j) => {
    const a = (i * Math.PI) / 10,
      b = (j * Math.PI) / 3,
      r = 0.31 + 0.061 * Math.cos(b);
    return [
      p[0] + r * Math.cos(a),
      y + 1.23 + r * Math.sin(a),
      p[1] + 0.125 + 0.061 * Math.sin(b),
    ];
  };
  for (let i = 0; i < 20; i++)
    for (let j = 0; j < 6; j++)
      batch.quad(
        point(i, j),
        point(i + 1, j),
        point(i + 1, j + 1),
        point(i, j + 1),
        i % 5 === 0 ? 7 : 6,
      );
}

// Match the side rails of adjoining spans so bends do not leave open
// corners or overlapping deck planks.
function rail(path, i, offset) {
  const a = path[Math.max(0, i - 1)],
    b = path[i],
    c = path[Math.min(path.length - 1, i + 1)];
  const unit = (p, q) => {
    const d = length(p, q) || 1;
    return [(p[1] - q[1]) / d, (q[0] - p[0]) / d];
  };
  const u = unit(a, b),
    v = unit(b, c);
  const m = offset / Math.max(0.5, 1 + u[0] * v[0] + u[1] * v[1]);
  return [b[0] + (u[0] + v[0]) * m, b[1] + (u[1] + v[1]) * m];
}

export function* buildHarbor(scene, data) {
  const cells = new Map();
  function cell([x, z]) {
    const key = Math.floor(x / 960) + ":" + Math.floor(z / 960);
    if (!cells.has(key)) cells.set(key, [new Batch(), new Batch()]);
    return cells.get(key);
  }
  for (const s of spans) {
    woodenBridge(...cell([s.x, s.z]), s);
    yield;
  }
  // Join OSM ways across naming boundaries before offsetting the coping.
  const starts = new Map(data.walls.map(([, path]) => [path[0].join(), path]));
  const ends = new Set(data.walls.map(([, path]) => path.at(-1).join()));
  const chains = [];
  for (const [key, line] of starts) {
    if (ends.has(key)) continue;
    const path = line.slice();
    const seen = new Set([key]);
    while (starts.has(path.at(-1).join()) && !seen.has(path.at(-1).join())) {
      const next = path.at(-1).join();
      seen.add(next);
      path.push(...starts.get(next).slice(1));
    }
    chains.push(path);
  }
  // The elevation grid averages water into both Suomenlinna ferry platforms.
  // Level the pavement slightly below the coping and keep the ramp sloped.
  const quayStart = data.walls.find(([id]) => id === 117426265)?.[1][0];
  for (const path of chains) {
    const landing = path[0] === quayStart;
    if (landing) {
      const pavement = () => 2.13;
      deck(...cell(path[1]), path.slice(1, 9), true, pavement, true);
      deck(
        ...cell(path[9]),
        [...path.slice(9), [2497, 2796]],
        true,
        pavement,
        true,
      );
    }
    for (let i = 1; i < path.length; i++) {
      quay(...cell(path[i]), path, i, landing);
      yield;
    }
  }
  for (const [id, width, stone, path] of data.decks) {
    const group = cell(path[0]);
    if (id === 117426287)
      deck(...group, path.slice(0, -1), stone, ([x, z]) =>
        Math.min(2.13, 1.16 + 0.081 * (x - 2484.5) + 0.054 * (z - 2790.86)),
      );
    else if (!width) deck(...group, path.slice(0, -1), stone);
    else
      for (let j = 1; j < path.length; j++) {
        const a = path[j - 1],
          b = path[j],
          d = length(a, b);
        if (d < 0.1) continue;
        deck(
          ...group,
          [
            rail(path, j - 1, width / 2),
            rail(path, j, width / 2),
            rail(path, j, -width / 2),
            rail(path, j - 1, -width / 2),
          ],
          stone,
        );
      }
    yield;
  }
  for (const p of data.rings) {
    lifering(cell(p)[1], p);
    yield;
  }
  for (const pair of cells.values())
    for (const [i, batch] of pair.entries()) {
      if (!batch.xyz.length) continue;
      const mesh = batch.mesh(),
        lod = new T.LOD(),
        { center, radius } = mesh.geometry.boundingSphere;
      lod.position.copy(center);
      mesh.position.copy(center).multiplyScalar(-1);
      lod.addLevel(mesh, 0);
      lod.addLevel(new T.Group(), radius + (i ? 320 : 1700), 0.08);
      scene.add(lod);
      yield;
    }
  invalidateSun();
}

export async function harbor(scene) {
  try {
    const response = await fetch("/harbor.json");
    if (!response.ok) throw Error(response.status);
    // Keep the 3D view responsive while the small fittings are batched.
    const [data] = await Promise.all([response.json(), loadCentre()]);
    const build = buildHarbor(scene, data);
    let start = performance.now();
    while (!build.next().done) {
      if (performance.now() - start < 3) continue;
      await new Promise(requestAnimationFrame);
      start = performance.now();
    }
  } catch (error) {
    console.warn("Harbour unavailable", error);
  }
}
