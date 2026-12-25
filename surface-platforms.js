import * as T from "three";
import { tracks } from "./domain/metro-line.js";
import { stations, stepAt, survey } from "./domain/surface-stations.js";
import { invalidateCity } from "./city-light.js";
import { daylight, sky } from "./lighting.js";
import { atmosphereGLSL } from "./look.js";
import { sunUniforms, sunlightGLSL } from "./sunlight.js";
import { heightAt } from "./terrain.js";
import { uploadSlot } from "./uploads.js";

// Platforms of the metro stations above ground, see domain/surface-stations.js.
// The shell can be seen from afar, the furniture only from near by.
const kind = { paving: 0, concrete: 1, metal: 2, lamp: 3, wood: 4, wall: 5, glass: 6, step: 7, ceiling: 8, board: 9, dark: 10 };
const lampStep = 6, lampSide = 1.5;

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

const columns = ({ roof }) => Array.from({ length: Math.floor((roof.to - 6) / 12) + 1 }, (_, i) => 3 + i * 12);
export function shell(at) {
  const { station: { from, to, roof, hall }, level, left, right } = at, b = builder(at);
  const start = hall ? hall.to : from, mid = (a) => (left(a) + right(a)) / 2;
  // The slab in pieces of 4 m, each half measured from its own edge.
  for (let a = start; a < to - 0.01; a += 4) {
    const e = Math.min(to, a + 4), foot = (q, w) => Math.min(level(q) - 1.3, heightAt(...at.world(q, w)) - 0.3);
    for (const [side, sign] of [[left, 1], [right, -1]]) {
      const half = [Math.abs(mid(a) - side(a)), Math.abs(mid(e) - side(e))];
      b.quad([a, side(a), level(a)], [e, side(e), level(e)], [a, mid(a), level(a)], [e, mid(e), level(e)], kind.paving, [a, 0, e, 0, a, half[0], e, half[1]]);
      const under = (q) => side(q) + sign * 0.12;
      // The top overhangs its wall a little, as a shadow line.
      b.quad([a, side(a), level(a) - 0.16], [e, side(e), level(e) - 0.16], [a, side(a), level(a)], [e, side(e), level(e)], kind.concrete, [a, 0, e, 0, a, 0.16, e, 0.16]);
      b.quad([a, under(a), foot(a, side(a))], [e, under(e), foot(e, side(e))], [a, under(a), level(a) - 0.16], [e, under(e), level(e) - 0.16], kind.concrete, [a, 0, e, 0, a, 2, e, 2]);
    }
  }
  b.across(to, left(to), right(to), level(to) - 2.4, level(to), kind.concrete);
  if (roof) {
    const under = level((roof.from + roof.to) / 2) - 1.05 + roof.over;
    b.flat(roof.from, roof.to, roof.left, roof.right, under, kind.ceiling);
    b.flat(roof.from, roof.to, roof.left, roof.right, under + roof.thick, kind.metal);
    for (const w of [roof.left, roof.right]) b.along(roof.from, roof.to, w, under, under + roof.thick, kind.metal);
    for (const a of [roof.from, roof.to]) b.across(a, roof.left, roof.right, under, under + roof.thick, kind.metal);
    for (const a of columns(at.station)) b.box(a - 0.17, a + 0.17, mid(a) - 0.17, mid(a) + 0.17, level(a), under, kind.metal);
  }
  if (hall) {
    const { from: h0, to: h1, left: l, right: r, top, door, street } = hall, lintel = street + 2.5;
    const low = (a, w) => heightAt(...at.world(a, w)) - 0.5;
    for (const w of [l, r]) b.along(h0, h1, w, Math.min(low(h0, w), low(h1, w)), top, kind.wall);
    b.across(h0, l, door[0], low(h0, 0), top, kind.wall);
    b.across(h0, door[1], r, low(h0, 0), top, kind.wall);
    b.across(h0, door[0], door[1], lintel, top, kind.wall);
    b.flat(h0, h1, l, r, top, kind.metal);
    const up = level(h1);
    b.across(h1, l, -1.4, up - 2, top, kind.wall);
    b.across(h1, 1.4, r, up - 2, top, kind.wall);
    b.across(h1, -1.4, 1.4, up + 2.5, top, kind.wall);
  }
  return b.geometry();
}

// The panes in both doorways. From inside one looks out through them.
export function panes(at) {
  const { from, to, door, street } = at.station.hall, b = builder(at), up = at.level(to);
  b.across(from, ...door, street - 0.3, street + 2.5, kind.glass);
  b.across(to, -1.4, 1.4, up, up + 2.5, kind.glass);
  return b.geometry();
}

export function furniture(at) {
  const { station: { from, to, roof, rooms }, level, left, right } = at, b = builder(at), mid = (a) => (left(a) + right(a)) / 2;
  const clear = (a) => !rooms.some(([p, q]) => a > p - 2.5 && a < q + 2.5);
  const under = roof && level((roof.from + roof.to) / 2) - 1.05 + roof.over;
  for (let a = lampStep / 2; a < to; a += lampStep) {
    const m = mid(a);
    if (roof && a > roof.from && a < roof.to) for (const w of [-lampSide, lampSide]) b.box(a - 1.1, a + 1.1, m + w - 0.07, m + w + 0.07, under - 0.09, under - 0.005, kind.metal, kind.metal), b.flat(a - 1.08, a + 1.08, m + w - 0.055, m + w + 0.055, under - 0.094, kind.lamp);
    else if (clear(a) && Math.round(a / lampStep - 0.5) % 2 === 0) {
      b.box(a - 0.05, a + 0.05, m - 0.05, m + 0.05, level(a), level(a) + 3.7, kind.metal);
      b.box(a - 0.12, a + 0.12, m - 0.9, m + 0.9, level(a) + 3.7, level(a) + 3.78, kind.metal);
      b.flat(a - 0.09, a + 0.09, m - 0.85, m + 0.85, level(a) + 3.694, kind.lamp);
    }
  }
  // Benches stand back to back along the middle, a bin beside every other pair.
  for (let a = 9; a < to - 5; a += 12) {
    if (!clear(a)) continue;
    const y = level(a), m = mid(a);
    for (const s of [-1, 1]) {
      const [w0, w1] = [m + s * 0.08, m + s * 0.52].sort((p, q) => p - q);
      b.box(a - 0.95, a + 0.95, w0, w1, y + 0.41, y + 0.46, kind.wood);
      const back = [m + s * 0.05, m + s * 0.09].sort((p, q) => p - q);
      b.box(a - 0.95, a + 0.95, ...back, y + 0.56, y + 0.88, kind.wood);
      for (const e of [-0.75, 0.75]) b.box(a + e - 0.025, a + e + 0.025, w0, w1, y, y + 0.41, kind.metal);
    }
    for (const e of [-0.75, 0.75]) b.box(a + e - 0.025, a + e + 0.025, m - 0.05, m + 0.05, y, y + 0.88, kind.metal);
    if (Math.round(a / 12) % 2) b.box(a + 1.5, a + 1.86, m - 0.18, m + 0.18, y, y + 0.92, kind.dark);
  }
  // Name boards: Finnish over Swedish, readable from both trains.
  for (let a = from + 15; a < to; a += 24) {
    if (!clear(a)) continue;
    const m = mid(a), y = level(a) + 2.35, high = roof && a < roof.to;
    for (const s of [-1, 1]) {
      const w = m + s * 0.06, p = a - s * 1.2, q = a + s * 1.2;
      b.quad([p, w, y], [q, w, y], [p, w, y + 0.6], [q, w, y + 0.6], kind.board, [0, 0, 1, 0, 0, 1, 1, 1]);
    }
    b.box(a - 1.23, a + 1.23, m - 0.055, m + 0.055, y - 0.03, y + 0.63, kind.dark);
    for (const e of [-1, 1]) b.box(a + e - 0.025, a + e + 0.025, m - 0.025, m + 0.025, high ? y + 0.63 : level(a), high ? under : y - 0.03, kind.metal);
  }
  return b.geometry();
}

// What one sees inside of the hall. The hill still lies across the room, because
// the terrain has a point only every 16 m. The room is convex, so every line of
// sight meets one inner face: drawn over the hill whatever its depth, they
// replace it. The rest of the fittings follow with the usual test.
export function hallRoom(at) {
  const { from: a0, to: a1, left: l, right: r, top, door, street } = at.station.hall, b = builder(at), up = at.level(a1), roof = top - 0.3, lintel = street + 2.5;
  const e = 0.06, [A, B, L, R] = [a0 + e, a1 - e, l + e, r - e];
  b.flat(A, B, L, R, street, kind.paving + 20);
  b.flat(A, B, L, R, roof, kind.ceiling);
  for (const w of [L, R]) b.along(A, B, w, street, roof, kind.wall);
  b.across(A, L, door[0], street, roof, kind.wall);
  b.across(A, door[1], R, street, roof, kind.wall);
  b.across(A, ...door, lintel, roof, kind.wall);
  b.across(B, L, R, street, up, kind.wall);
  b.across(B, L, -1.4, up, roof, kind.wall);
  b.across(B, 1.4, R, up, roof, kind.wall);
  b.across(B, -1.4, 1.4, up + 2.5, roof, kind.wall);
  return b.geometry();
}
export function hallFittings(at) {
  const { to: a1, left: l, right: r, top, street, stair, lift, gallery } = at.station.hall, b = builder(at), up = at.level(a1), n = 20;
  const { from: foot, to: head, half } = stair, run = (head - foot - 2.4) / n;
  const first = foot + 1.2;
  for (let i = 0; i < n; i++) {
    const a = first + i * run, y = street + ((i + 1) * (up - street)) / n;
    b.across(a, -half, half, y - (up - street) / n, y, kind.step);
    b.flat(a, a + run, -half, half, y, kind.step);
  }
  b.flat(first + n * run, head, -half, half, up, kind.paving + 20);
  for (const w of [-half, half]) {
    // Balustrades follow the steps, with a black handrail.
    const y = (a) => stepAt(stair, street, up, a), s = Math.sign(w), o = w + s * 0.22;
    const pts = [foot, first, head - 1.2, head];
    for (let i = 1; i < pts.length; i++) {
      const [p, q] = [pts[i - 1], pts[i]];
      for (const v of [w, o]) b.quad([p, v, y(p) - 0.45], [q, v, y(q) - 0.45], [p, v, y(p) + 0.92], [q, v, y(q) + 0.92], kind.metal);
      b.quad([p, w, y(p) + 0.93], [q, w, y(q) + 0.93], [p, o, y(p) + 0.93], [q, o, y(q) + 0.93], kind.dark);
    }
    b.across(foot, Math.min(w, o), Math.max(w, o), street, street + 0.93, kind.dark);
  }
  // Upper floor, with a rail where it ends.
  b.box(head, a1 - 0.06, l + 0.06, r - 0.06, up - 0.3, up, kind.concrete, kind.paving + 20);
  b.box(gallery.from, head, gallery.left, r - 0.06, up - 0.3, up, kind.concrete, kind.paving + 20);
  const rail = (a0, a2, w0, w2) => { b.box(a0, a2, w0, w2, up + 0.98, up + 1.03, kind.metal); b.box(a0, a2, w0, w2, up + 0.08, up + 0.92, kind.glass); };
  rail(gallery.from, head, gallery.left, gallery.left + 0.03);
  rail(gallery.from, gallery.from + 0.03, gallery.left, r - 0.06);
  rail(head, head + 0.03, l + 0.06, -half - 0.24);
  const { a, w, along, across } = lift;
  b.box(a - along / 2, a + along / 2, w - across / 2, Math.min(w + across / 2, r - 0.08), street, top - 0.35, kind.metal);
  return b.geometry();
}

function nameSheet(station) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 256;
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
  const texture = new T.CanvasTexture(canvas);
  texture.colorSpace = T.NoColorSpace;
  texture.anisotropy = 4;
  return texture;
}

const shared = { daylight, lampMix: sky.lampMix, ...sunUniforms };
export function paint(at, options = {}) {
  const { station: { roof, to, origin, hall } } = at, [ux, uz] = [Math.cos(at.yaw), -Math.sin(at.yaw)];
  return new T.ShaderMaterial({
    side: T.DoubleSide,
    uniforms: {
      ...shared,
      frame: { value: new T.Vector4(origin[0], origin[1], ux, uz) },
      floorLine: { value: new T.Vector2(at.level(0), (at.level(to) - at.level(0)) / to) },
      reach: { value: new T.Vector4(0, roof ? roof.to : 0, to, hall ? hall.to : -1e4) },
      names: { value: options.names ?? null },
      inside: { value: options.inside ? 1 : 0 },
    },
    vertexShader: `
    attribute float kind;
    flat varying float k;varying vec3 p,N;varying vec2 at;
    void main(){p=position;N=normal;k=kind;at=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
    fragmentShader: `
    uniform bool daylight;uniform float inside;uniform vec4 frame,reach;uniform vec2 floorLine;uniform sampler2D names;
    flat varying float k;varying vec3 p,N;varying vec2 at;
    ${atmosphereGLSL}
    ${sunlightGLSL}
    float grain(vec2 c){return fract(sin(dot(c,vec2(41.3,289.1)))*4375.5);}
    // Light of the nearest lamps in both rows, on a face that looks along n.
    vec3 lamps(vec2 q,float h,vec3 n){
      float roofed=step(q.x,reach.y),pitch=roofed>.5?${lampStep}.:${lampStep * 2}.;
      float high=roofed>.5?3.2:3.7,sum=0.;
      for(int i=-1;i<2;i++)for(int j=-1;j<2;j+=2){
        float a=(floor(q.x/pitch)+.5+float(i))*pitch-(roofed>.5?0.:${lampStep / 2}.);
        if(a<reach.x||a>reach.z)continue;
        vec3 d=vec3(a-q.x,high-h,float(j)*(roofed>.5?${lampSide}:.5)-q.y);
        float r=dot(d,d);
        vec3 m=vec3(d.x*frame.z-d.z*frame.w,d.y,d.x*frame.w+d.z*frame.z);
        sum+=(.35+max(0.,dot(n,m)/sqrt(r)))*step(-.1,d.y)/(1.2+r*.32);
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
        c*=1.-.3*fine*(1.-smoothstep(.004,.004+max(aa.x,aa.y),min(.2-slab.x,.2-slab.y)));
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
      else if(kk==${kind.board}.)c=texture2D(names,at).rgb;
      else if(kk==${kind.dark}.)c=vec3(.13,.135,.14);
      else if(kk==${kind.glass}.)c=vec3(.20,.24,.26);
      float indoors=max(inside,step(q.x,reach.w)*step(${kind.glass - 0.5},kk)*step(kk,${kind.glass + 0.5}));
      float sun=max(0.,dot(n,sunVector))*(inside>.5?0.:exposureAt(p,n,1.));
      // Less of the sky reaches what lies under the roof.
      float covered=step(q.x,reach.y)*step(-3.,q.x)*step(h,3.25)*step(-1.4,h);
      vec3 open=daylight?vec3(.62,.70,.79)*(.82+.18*n.y)*(1.-.42*covered)+sun*vec3(.66,.55,.42):vec3(.25,.31,.44)*(.8+.3*n.y)*(1.-.45*covered);
      vec3 lit=inside>.5?vec3(.80,.77,.70)*(.80+.2*n.y):lamps(q,h,n)*(daylight?.10*covered:lampMix);
      if(inside>.5)open=vec3(daylight?.12:.0);
      c*=open+lit;
      if(kk==${kind.lamp}.)c=vec3(1.,.96,.87)*mix(.82,1.,lampMix);
      if(kk==${kind.board}.&&!daylight)c=max(c,texture2D(names,at).rgb*.62*lampMix);
      if(kk==${kind.glass}.&&inside<.5)c=mix(mix(c,horizonColor(reflect(-v,n)),.35),vec3(.86,.78,.62),daylight?.12:.75*lampMix);
      gl_FragColor=vec4(inside>.5?c:airlight(eye,c),1.);
    }`,
    ...options.material,
  });
}

const near = 260;
// Adds the stations to the scene, one part between two frames. The function that
// comes back is asked for every picture what can be seen from there.
export async function surfacePlatforms({ scene, link }) {
  const built = [];
  for (const station of stations) {
    const at = survey(station, tracks), [cx, cz] = at.world((station.from + station.to) / 2, 0);
    const names = nameSheet(station), outside = paint(at, { names }), parts = [], halls = [];
    const add = (geometry, material, name, list) => {
      const mesh = new T.Mesh(geometry, material);
      mesh.name = `${station.name} ${name}`;
      mesh.matrixAutoUpdate = false;
      list?.push(mesh);
      return mesh;
    };
    await uploadSlot();
    const body = add(shell(at), outside, "platform");
    body.layers.enable(1);
    await uploadSlot();
    add(furniture(at), outside, "furniture", parts);
    let doors;
    if (station.hall) {
      await uploadSlot();
      doors = add(panes(at), outside, "doors");
      const room = add(hallRoom(at), paint(at, { inside: true, material: { depthFunc: T.AlwaysDepth } }), "hall", halls);
      room.renderOrder = -2;
      const fittings = add(hallFittings(at), paint(at, { inside: true }), "fittings", halls);
      fittings.renderOrder = -1;
    }
    const staging = new T.Group();
    const all = [body, ...parts, ...halls, ...(doors ? [doors] : [])];
    staging.add(...all);
    await Promise.resolve(link(staging)).catch(() => {});
    for (const mesh of parts) mesh.visible = false;
    for (const mesh of halls) mesh.visible = false;
    scene.add(...all);
    built.push({ at, station, cx, cz, doors, parts, halls });
  }
  invalidateCity();
  return (eye) => {
    for (const { at, station: { hall }, cx, cz, doors, parts, halls } of built) {
      const close = Math.hypot(eye.x - cx, eye.z - cz, eye.y - 14) < near;
      for (const mesh of parts) mesh.visible = close;
      let within = false;
      if (hall && close) {
        const [a, w] = at.local(eye.x, eye.z);
        within = a > hall.from && a < hall.to && w > hall.left && w < hall.right && eye.y > hall.street && eye.y < hall.top;
      }
      for (const mesh of halls) mesh.visible = within;
      if (doors) doors.visible = !within;
    }
  };
}
