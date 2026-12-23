import * as T from "three";
import { balconyColumns, recordFloats, unpack } from "./wall-layout.js";
import { candles } from "./facade-engine.js";
import { sunUniforms, sunlightGLSL } from "./sunlight.js";
import { atmosphereGLSL } from "./look.js";
import { daylight, lampsLit } from "./lighting.js";
import { tileSize } from "./domain/grid.js";
import { heightAt } from "./terrain.js";

// What stands in front of the drawn walls close to the camera: balconies,
// and the light of shop windows on the pavement. One draw each for a tile.
const reach = 115, deep = 1.05;

// Balcony units are its width, then metres up and out from the wall.
function section() {
  const pos = [], side = [], index = [];
  function box(x, y, z, w, h, d, kind) {
    for (let i = 0; i < 3; i++)
      for (const sign of [-1, 1]) {
        const normal = [0, 0, 0], first = pos.length / 3;
        normal[i] = sign;
        for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
          const p = [...normal];
          p[(i + 1) % 3] = a * sign;
          p[(i + 2) % 3] = b;
          pos.push(x + (p[0] * w) / 2, y + (p[1] * h) / 2, z + (p[2] * d) / 2);
          side.push(...normal, kind);
        }
        index.push(first, first + 1, first + 2, first, first + 2, first + 3);
      }
  }
  box(0, -0.04, deep / 2, 1, 0.13, deep, 0);
  box(0, 0.53, deep - 0.035, 0.985, 0.9, 0.03, 1);
  box(0, 1.0, deep - 0.035, 0.995, 0.045, 0.06, 2);
  for (const s of [-1, 1]) {
    box(s * 0.489, 0.53, deep / 2, 0.012, 0.9, deep - 0.06, 1);
    box(s * 0.489, 1.0, deep / 2, 0.02, 0.045, deep, 2);
  }
  const geo = new T.InstancedBufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  geo.setAttribute("face", new T.Int8BufferAttribute(side, 4));
  geo.setIndex(index);
  return geo;
}
let decks;
const deckMaterial = (grain) => (decks ??= new T.ShaderMaterial({
  transparent: true,
  uniforms: { grain, daylight, candles, ...sunUniforms },
  vertexShader: `
    attribute vec4 anchor,span,paint,face;
    varying vec3 pos,N,local;
    flat varying vec4 finish;
    flat varying vec2 kind;
    void main(){
      vec3 center=(modelMatrix*vec4(anchor.xyz,1.)).xyz;
      vec3 n=vec3(span.x,0.,span.y),r=vec3(span.y,0.,-span.x);
      float range=length(cameraPosition-center);
      // The rail sinks into its drawing on the wall as it recedes.
      float near=1.-smoothstep(60.,108.,range);
      if(near<=0.||dot(cameraPosition-center,n)<-.1){gl_Position=vec4(2.,2.,2.,1.);return;}
      local=position*vec3(span.z,1.,1.);
      pos=center+r*local.x+n*(.011+max(0.,local.z)*near);
      pos.y+=local.y;
      N=r*face.x+n*face.z;
      N.y=face.y;
      finish=paint;kind=vec2(face.w,anchor.w);
      gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
    }`,
  fragmentShader: `
    uniform bool daylight;
    uniform float candles;
    uniform sampler2D grain;
    varying vec3 pos,N,local;
    flat varying vec4 finish;
    flat varying vec2 kind;
    ${sunlightGLSL}
    ${atmosphereGLSL}
    float cover(float x,float radius,float w){return clamp((radius-abs(x))/max(w,.002)+.5,0.,1.);}
    void main(){
      vec3 eye=cameraPosition-pos,n=normalize(N)*(gl_FrontFacing?1.:-1.);
      float sun=daylight?exposureAt(pos,n,1.)*max(0.,dot(n,sunVector)):0.;
      vec3 light=daylight?vec3(.62,.70,.80)+sun*vec3(.68,.57,.42):vec3(.20,.26,.40);
      float u=local.x+local.z,aa=max(.002,fwidth(u)),alpha=1.;
      bool iron=kind.y<1.5,glass=kind.y>2.5;
      vec3 color=vec3(.70,.685,.64);
      if(kind.x==0.)color*=.92+.16*(texture2D(grain,vec2(u,local.z)*.42).r-.5);
      else if(iron){
        color=vec3(.055,.06,.065);
        if(kind.x==1.){
          float y=local.y-.08;
          float bars=cover((fract(u/.115)-.5)*.115,.009,aa);
          bars=max(bars,cover(length(vec2((fract(u/.46)-.5)*.46,y-.55))-.15,.012,aa));
          bars=max(bars,max(cover(y-.03,.018,aa),cover(y-.80,.014,aa)));
          alpha=mix(bars,.30,smoothstep(.05,.10,aa));
        }
      }else if(kind.x==2.)color=glass?vec3(.42,.44,.46):vec3(.22,.24,.25);
      else if(glass){
        color=vec3(.34,.44,.48);
        alpha=.5+.4*cover((fract(u/.9)-.5)*.9,.018,aa);
      }else{
        // Ribbed or flat fronts in the colour of the house.
        float rib=finish.w>.5?(fract(u*9.)-.5)*(1.-smoothstep(.03,.09,aa)):0.;
        color=finish.rgb*(1.+.22*rib);
      }
      if(!iron||kind.x==0.)color*=(.80+.20*smoothstep(0.,.9,local.z))*(1.+.42*min(0.,n.y));
      // Pavement, not sky, lights the underside.
      color*=n.y<-.5?(daylight?vec3(.44,.42,.38):vec3(.30,.20,.13)):light;
      if(glass&&kind.x>.5){
        vec3 view=normalize(eye);
        float angle=1.-max(0.,dot(view,n));
        color+=horizonColor(reflect(-view,n))*(.10+.5*angle*angle*angle)*(daylight?1.:.5);
      }
      // Strings of lights along the rail in December.
      if(candles>.5&&fract(finish.w*37.)>.62&&kind.x==1.){
        float x=fract(u/.21)-.5,hang=.86-.09*abs(sin(u*2.6));
        float bulb=length(vec2(x*.21,local.y-hang));
        float glow=smoothstep(.02,.006,bulb)+(daylight?0.:.30*exp(-bulb*26.));
        color+=vec3(1.,.70,.32)*glow*(daylight?.4:1.6);
        alpha=max(alpha,min(1.,glow));
      }
      #ifdef SNOW
      if(!iron||kind.x!=1.)color=snowCap(color,eye);
      #endif
      if(alpha<.02)discard;
      gl_FragColor=vec4(airlight(eye,color),alpha);
    }`,
}));

let pools;
const poolMaterial = () => (pools ??= new T.ShaderMaterial({
  transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending,
  polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -3000,
  uniforms: { daylight },
  vertexShader: `
    attribute vec4 anchor,span,paint;
    varying vec3 at;
    flat varying vec4 tint;
    void main(){
      vec3 n=vec3(span.x,0.,span.y),r=vec3(span.y,0.,-span.x);
      vec3 p=anchor.xyz+r*position.x*(anchor.w+6.4)+n*position.y*4.6;
      p.y+=.05+span.z*position.x*(anchor.w+6.4)+span.w*position.y*4.6;
      at=vec3(position.x*(anchor.w+6.4),position.y*4.6,anchor.w*.5);
      vec4 world=modelMatrix*vec4(p,1.);
      tint=paint*(1.-smoothstep(70.,${reach}.,length(cameraPosition-world.xyz)));
      gl_Position=projectionMatrix*viewMatrix*world;
    }`,
  fragmentShader: `
    uniform bool daylight;
    varying vec3 at;
    flat varying vec4 tint;
    void main(){
      // Light fans out from the glass and fades across the pavement.
      float fan=at.z+at.y*.36,edge=.22+at.y*.42;
      float across=1.-smoothstep(fan-edge,fan+edge,abs(at.x));
      float along=smoothstep(-.3,.5,at.y)*exp(-at.y*.40)*(1.-smoothstep(2.6,4.6,at.y));
      gl_FragColor=vec4(daylight?vec3(0.):tint.rgb*across*along,1.);
    }`,
}));

const frac = (x) => x - Math.floor(x);
export function wallHash(x, y, z) {
  x = frac(x * 0.1031); y = frac(y * 0.103); z = frac(z * 0.0973);
  const d = x * (y + 33.33) + y * (z + 33.33) + z * (x + 33.33);
  return frac((x + y + 2 * d) * (z + d));
}
// Shop windows of one wall, as the engine divides them.
function shopLights(r, o, visit) {
  const kit = r[o + 22], street = r[o + 12];
  if (!street || !unpack(kit, "shops") || r[o + 21] > 1) return;
  const bays = r[o + 16], bay = r[o + 17], unit = bay * (bays % 2 ? 1 : 2), count = Math.round((bays * bay) / unit);
  const margin = (r[o + 6] - bays * bay) / 2, tx = r[o + 4], tz = r[o + 5], seed = r[o + 3];
  const entry = Math.floor(frac(seed * 7.7) * Math.min(count, 6));
  for (let col = 0; col < count; col++) {
    if (wallHash(col, -1, seed * 211) < 0.12) continue;
    const door = count > 1 && (((col - entry) % 6) + 6) % 6 === 0;
    const u = margin + (col + 0.5) * unit, warm = wallHash(col + 17, 16, seed * 211 + 17);
    visit(r[o] + tx * u, r[o + 1] + tz * u, tz, -tx, door ? 1.2 : unit - 1, warm);
  }
}

function layer(entry, geometry, material, name, order = 0) {
  let mesh, buffer;
  function grow(capacity) {
    const g = geometry(), next = new T.InstancedInterleavedBuffer(new Float32Array(capacity * 12), 12);
    next.setUsage(T.DynamicDrawUsage);
    for (const [i, key] of ["anchor", "span", "paint"].entries())
      g.setAttribute(key, new T.InterleavedBufferAttribute(next, 4, i * 4));
    if (mesh) {
      next.array.set(buffer.array);
      mesh.geometry.dispose();
      mesh.geometry = g;
    } else {
      mesh = new T.Mesh(g, material);
      mesh.frustumCulled = false;
      mesh.name = name;
      mesh.renderOrder = order;
      entry.group.add(mesh);
    }
    buffer = next;
  }
  let count = 0;
  return {
    get mesh() { return mesh; },
    start() { count = 0; },
    push(...values) {
      if (!buffer || count === buffer.array.length) grow(count ? count / 6 : 96);
      buffer.array.set(values, count);
      count += 12;
    },
    finish() {
      if (!mesh) return;
      mesh.visible = count > 0;
      mesh.geometry.instanceCount = count / 12;
      if (!count) return;
      buffer.clearUpdateRanges();
      buffer.addUpdateRange(0, count);
      buffer.needsUpdate = true;
    },
  };
}
const rug = () => {
  const g = new T.InstancedBufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute([-0.5, 0, 0, 0.5, 0, 0, 0.5, 1, 0, -0.5, 1, 0], 3));
  g.setIndex([0, 1, 2, 0, 2, 3]);
  return g;
};

// Pack only what is near. A twelve-metre guard admits a bay before it can
// come into view. All directions stay, so turning needs no rebuild.
export function wallProps(entry) {
  const balconies = layer(entry, section, deckMaterial(entry.ground.material.uniforms.grain), "Balconies");
  const lights = layer(entry, rug, poolMaterial(), "Shop light", 0.75);
  const sets = [];
  // The ground blends in at 0.5, so its light has to follow.
  // Surveyed records hold scene coordinates, mapped ones their tile's.
  if (entry.tables) sets.push([entry.tables.walls.image.data, 0, 0]);
  if (entry.frames) sets.push([entry.frames.image.data, entry.x * tileSize, entry.y * tileSize]);
  let x = Infinity, y = Infinity, z = Infinity;
  function rebuild() {
    balconies.start();
    lights.start();
    for (const [r, ox, oz] of sets)
      for (let o = 0; o < r.length; o += recordFloats) {
        const wide = r[o + 6];
        if (wide < 2.1) continue;
        const dx = x - ox - r[o] - r[o + 4] * wide * 0.5, dz = z - oz - r[o + 1] - r[o + 5] * wide * 0.5;
        const nx = r[o + 5], nz = -r[o + 4];
        if (dx * dx + dz * dz > (reach + wide * 0.5) ** 2 || dx * nx + dz * nz < -13) continue;
        balconyColumns(r, o, (a, level, b, code, nx, nz, width, rise) => {
          const flat = (x - ox - a) ** 2 + (z - oz - b) ** 2, seed = r[o + 3], solid = frac(seed * 47);
          const paint = solid > 0.5 ? [0, 1, 2].map((k) => r[o + 8 + k] * 0.3 + [0.93, 0.92, 0.88][k] * 0.7) :
            solid > 0.25 ? [0.52, 0.62, 0.66] : [0.72, 0.56, 0.4];
          for (let j = 0, floors = code >> 4; j < floors; j++) {
            const h = level + j * rise;
            if (flat + (y - h) ** 2 < reach * reach)
              balconies.push(a + ox, h, b + oz, code & 15, nx, nz, width, rise, ...paint, frac(seed * 91 + j * 0.37 + a * 0.13));
          }
        });
        shopLights(r, o, (a, b, nx, nz, width, warm) => {
          a += ox; b += oz;
          if ((x - a) ** 2 + (z - b) ** 2 > reach * reach) return;
          const h = heightAt(a, b), t = (heightAt(a + nz, b - nx) - h), out = heightAt(a + nx, b + nz) - h;
          lights.push(a, h + 0.1, b, width, nx, nz, t, out, 0.62, 0.36 + warm * 0.08, 0.15 + warm * 0.1, 1);
        });
      }
    balconies.finish();
    lights.finish();
  }
  function update(camera) {
    const p = camera.position;
    if ((p.x - x) ** 2 + (p.y - y) ** 2 + (p.z - z) ** 2 > 12 ** 2) {
      ({ x, y, z } = p);
      rebuild();
    }
    show(true);
  }
  function show(on) {
    const { mesh } = balconies, pool = lights.mesh;
    if (mesh) mesh.visible = on && mesh.geometry.instanceCount > 0;
    if (pool) pool.visible = on && lampsLit() && pool.geometry.instanceCount > 0;
  }
  return { update, hide: () => show(false), dispose() {
    balconies.mesh?.geometry.dispose();
    lights.mesh?.geometry.dispose();
  } };
}
