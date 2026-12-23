import * as T from "three";
import { sunUniforms, sunlightGLSL } from "./sunlight.js";
import { atmosphereGLSL } from "./look.js";
import { daylight } from "./lighting.js";

// Local units are bay width, storey height, and metres outward. The rail
// and fascia line up with the atlas silhouette as the depth falls away.
function section() {
  const pos = [],
    side = [],
    index = [];
  function box(x, y, z, w, h, d, kind) {
    for (let i = 0; i < 3; i++)
      for (const sign of [-1, 1]) {
        const normal = [0, 0, 0],
          first = pos.length / 3;
        normal[i] = sign;
        for (const [a, b] of [
          [-1, -1],
          [1, -1],
          [1, 1],
          [-1, 1],
        ]) {
          const p = [...normal];
          p[(i + 1) % 3] = a * sign;
          p[(i + 2) % 3] = b;
          pos.push(x + (p[0] * w) / 2, y + (p[1] * h) / 2, z + (p[2] * d) / 2);
          side.push(...normal, kind);
        }
        index.push(first, first + 1, first + 2, first, first + 2, first + 3);
      }
  }
  box(0, 0.02, 0.624, 1, 0.04, 1.31, 0);
  box(0, 0.161, 1.217, 0.98, 0.253, 0.061, 1);
  box(0, 0.332, 1.218, 0.996, 0.014, 0.078, 2);
  for (const s of [-1, 1]) {
    box(s * 0.479, 0.161, 0.601, 0.024, 0.253, 1.196, 1);
    box(s * 0.479, 0.332, 0.6, 0.027, 0.014, 1.2, 2);
    box(s * 0.479, 0.31, 1.216, 0.015, 0.05, 0.038, 2);
  }
  // Hide the baked railing behind a recessed lower door panel.
  box(0, 0.201, 0.015, 0.984, 0.4, 0.044, 3);
  const geo = new T.InstancedBufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  geo.setAttribute("face", new T.Int8BufferAttribute(side, 4));
  geo.setIndex(index);
  return geo;
}
let material;
function finish(grain) {
  return (material ??= new T.ShaderMaterial({
    uniforms: { grain, daylight, ...sunUniforms },
    vertexShader: `
    attribute vec4 anchor,span,face;
    varying vec3 pos,N,local;
    flat varying vec3 detail;
    void main(){
      vec3 center=(modelMatrix*vec4(anchor.xyz,1.)).xyz;
      vec3 n=vec3(span.x,0.,span.y),r=vec3(span.y,0.,-span.x);
      float range=length(cameraPosition-center);
      float near=1.-smoothstep(52.,102.,range);
      if(near<=0.||dot(cameraPosition-center,n)<-.1){
        gl_Position=vec4(2.,2.,2.,1.);return;
      }
      local=position*vec3(span.zw,1.);
      pos=center+r*local.x+n*(.011+max(0.,local.z)*near);
      pos.y+=local.y;
      N=r*face.x+n*face.z;
      N.y=face.y;
      detail=vec3(face.w,anchor.w,fract(sin(dot(anchor.xyz,vec3(4.17,8.52,3.55)))*1356.));
      gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
    }`,
    fragmentShader: `
    uniform bool daylight;
    uniform sampler2D grain;
    varying vec3 pos,N,local;
    flat varying vec3 detail;
    ${sunlightGLSL}
    ${atmosphereGLSL}
    void main(){
      vec3 eye=cameraPosition-pos;
      float sun=daylight?exposureAt(pos,N,1.)*max(0.,dot(N,sunVector)):0.;
      vec3 light=daylight?vec3(.69,.76,.84)+sun*vec3(.56,.46,.34):vec3(.25,.33,.47);
      vec3 color=vec3(.665,.651,.607);
      float kind=detail.x;
      bool dark=detail.y>7.;
      if(kind==1.){
        float u=(local.x+local.z)*(dark?1.56:14.5);
        float aa=max(.002,fwidth(u));
        float rib=abs(fract(u)-.5);
        float line=1.-smoothstep(.05-aa*.55,.05+aa*.55,rib);
        float strength=1.-smoothstep(.15,.83,aa);
        color=dark?vec3(.31,.38,.43):vec3(.80,.79,.745);
        color*=1.-strength*.43*line;
        color+=.043*sin(6.283*u)*strength;
        color*=.93+.09*detail.z;
        if(dark){
          float rim=1.-smoothstep(.009,.029,abs(fract(u)-.5));
          color*=1.-.36*rim*strength;
        }
        color*=.81+.19*smoothstep(.12,.33,local.y);
      }else if(kind==2.)color=vec3(.18,.21,.23);
      else if(kind==3.){
        float frame=1.-smoothstep(.018,.04,abs(local.x));
        color=mix(vec3(.145,.172,.191),vec3(.32,.33,.32),frame);
      }
      vec2 uv=vec2(local.x+local.z,local.y+local.z*.54);
      float wear=texture2D(grain,uv*.42).r-.5;
      color*=1.+wear*(kind==0.?.18:.08);
      if(kind==0.)color*=.86+.14*smoothstep(.03,.095,local.y);
      color*=light*(.74+.26*smoothstep(.0,.91,local.z))*(1.+.38*min(0.,N.y));
      if(kind==2.||dark&&kind==1.){
        vec3 ray=reflect(-normalize(eye),N);
        float angle=1.-max(0.,dot(normalize(eye),N));
        color+=horizonColor(ray)*(.042+.22*angle*angle+.085*smoothstep(-.2,.37,ray.y));
      }
      #ifdef SNOW
      color=snowCap(color,eye);
      #endif
      gl_FragColor=vec4(airlight(eye,color),1.);
    }`,
  }));
}

// Pack only the visible side of nearby columns. A twelve-metre guard
// on each test admits a bay before it can come into view. Retain all
// view directions so reflections and turning on the spot need no rebuild.
export function balconyBays(entry, records) {
  let x = Infinity,
    y = Infinity,
    z = Infinity,
    mesh,
    buffer;
  const origin = entry.ground.position;
  function allocate(capacity) {
    const g = section();
    const next = new T.InstancedInterleavedBuffer(
      new Float32Array(capacity * 8),
      8,
    );
    next.setUsage(T.DynamicDrawUsage);
    g.setAttribute("anchor", new T.InterleavedBufferAttribute(next, 4, 0));
    g.setAttribute("span", new T.InterleavedBufferAttribute(next, 4, 4));
    if (mesh) {
      next.array.set(buffer.array);
      mesh.geometry.dispose();
      mesh.geometry = g;
    } else {
      mesh = entry.decks = new T.Mesh(
        g,
        finish(entry.ground.material.uniforms.grain),
      );
      mesh.position.copy(origin);
      mesh.frustumCulled = false;
      mesh.name = "Apartment balconies";
      entry.group.add(mesh);
    }
    buffer = next;
  }
  return (camera) => {
    const a = camera.position.x - origin.x,
      b = camera.position.z - origin.z,
      h = camera.position.y;
    if ((a - x) ** 2 + (b - z) ** 2 + (h - y) ** 2 < 12 ** 2) {
      if (mesh) mesh.visible = mesh.geometry.instanceCount > 0;
      return;
    }
    x = a;
    y = h;
    z = b;
    let count = 0;
    for (let i = 0; i < records.length; i += 8) {
      const dx = x - records[i],
        dz = z - records[i + 2];
      const remaining = 115 ** 2 - dx * dx - dz * dz;
      if (remaining < 0 || dx * records[i + 4] + dz * records[i + 5] < -13)
        continue;
      const code = records[i + 3],
        floors = code >> 4;
      for (let j = 0; j < floors; j++) {
        const level = records[i + 1] + j * records[i + 7];
        if ((y - level) ** 2 > remaining) continue;
        if (!buffer || count === buffer.array.length)
          allocate(count ? count / 4 : 128);
        const dst = buffer.array;
        dst[count++] = records[i];
        dst[count++] = level;
        dst[count++] = records[i + 2];
        dst[count++] = code & 15;
        for (let k = 4; k < 8; k++) dst[count++] = records[i + k];
      }
    }
    if (!mesh) return;
    mesh.visible = count > 0;
    mesh.geometry.instanceCount = count / 8;
    if (count) {
      buffer.clearUpdateRanges();
      buffer.addUpdateRange(0, count);
      buffer.needsUpdate = true;
    }
  };
}
