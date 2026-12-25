import { kiosk, counterYaw } from "./domain/survey-landmarks.js";
import {streetPhoto} from "./street-photo.js";
import * as T from "three";
import { daylight } from "./lighting.js";
import { sunUniforms, sunlightGLSL } from "./sunlight.js";
import { atmosphereGLSL } from "./look.js";
import { addFootprints } from "./domain/footprints.js";
import { heightAt } from "./terrain.js";

// Square steel frame in the municipal survey, with a much smaller
// diagonal food stand underneath. Local +Z points towards the counter.
export function grillGeometry(height) {
  const pos = [],
    nrm = [],
    uv = [],
    paint = [];
  const base = height(kiosk.x, kiosk.z);
  const box = new T.BoxGeometry(),
    cylinder = new T.CylinderGeometry(0.5, 0.5, 1, 12);
  const frame = kiosk.yaw,
    counter = counterYaw;
  const a = new T.Vector3(),
    n = new T.Vector3(),
    rot = new T.Euler();
  let yaw = frame;
  function put(g, x, y, z, w, h, d, kind, pitch = 0) {
    const cs = Math.cos(yaw),
      sn = Math.sin(yaw);
    const cx = kiosk.x + x * cs + z * sn,
      cz = kiosk.z + z * cs - x * sn;
    rot.set(pitch, yaw, 0, "YXZ");
    for (const i of g.index.array) {
      a.fromBufferAttribute(g.attributes.position, i);
      a.set(a.x * w, a.y * h, a.z * d).applyEuler(rot);
      n.fromBufferAttribute(g.attributes.normal, i).applyEuler(rot);
      pos.push(a.x + cx, a.y + base + y, a.z + cz);
      nrm.push(n.x, n.y, n.z);
      uv.push(g.attributes.uv.getX(i), g.attributes.uv.getY(i));
      paint.push(kind);
    }
  }
  const block = (...args) => put(box, ...args);
  // Build down through the sloped square. The top is at N2000 5.98 m.
  const top = 5.98 - base;
  block(0, top - 0.073, 0, 7.92, 0.055, 7.92, 2);
  for (let j = 0; j < 4; j++) {
    yaw = frame + (Math.PI / 2) * j;
    block(0, top - 0.147, 3.951, 8, 0.296, 0.113, 0);
    block(0, top - 0.017, 3.955, 8, 0.032, 0.144, 1);
    block(3.84, (top - 0.61) / 2, 3.84, 0.186, top + 0.39, 0.186, 0);
    block(3.85, 0.106, 3.85, 0.254, 0.49, 0.254, 1);
    put(cylinder, 3.663, top / 2 - 0.13, 3.755, 0.119, top + 0.23, 0.119, 1);
    for (const y of [0.26, 1.58, 2.77])
      block(3.715, y, 3.76, 0.241, 0.038, 0.15, 0);
    block(0, top - 0.23, 0.094, 7.83, 0.21, 0.174, 0);
    for (let i = 1; i <= 5; i++)
      block(i * 0.657, top - 0.102, 1.968, 0.039, 0.096, 3.91, 0);
    block(0, top - 0.264, 2.855, 4.35, 0.055, 0.046, 1);
  }
  // Steel tie rods support the canopy lighting and cover the
  // distance to the purlins above.
  for (let i = 0; i < 4; i++) {
    yaw = frame + (i * Math.PI) / 2;
    for (const x of [-1.724, 1.724]) {
      block(x, top - 0.182, 2.855, 0.018, 0.162, 0.018, 0);
    }
    block(0, top - 0.296, 2.855, 4.35, 0.014, 0.025, 0);
  }
  yaw = counter;
  block(0, 1.228, 0, 2.648, 2.45, 2.19, 3);
  block(0, 0.026, 0, 2.55, 0.305, 2.14, 0);
  block(0, 2.487, 0, 2.75, 0.102, 2.28, 1);
  block(0, 2.56, 0, 2.77, 0.061, 2.31, 0);
  // Three recessed photographic panels. All UVs stay on the storefront.
  for (const [lo, hi, y0, y1, depth] of [
    [0.126, 1.093, 818, 565, 1.105],
    [1.127, 1.745, 548, 398, 1.106],
    [1.777, 2.531, 387, 205, 1.125],
  ]) {
    const face = new T.PlaneGeometry();
    const st = face.attributes.uv;
    for (let i = 0; i < 4; i++) {
      const v = st.getY(i),
        u = st.getX(i);
      st.setXY(i, (304 + u * 641) / 1200, 1 - (y0 + (y1 - y0) * v) / 900);
    }
    put(face, 0, (lo + hi) / 2, depth, 2.612, hi - lo, 1, lo === 0.126 ? 4 : 5);
  }
  for (const x of [-1.322, 1.322]) {
    for (const z of [-1.086, 1.108]) block(x, 1.317, z, 0.041, 2.49, 0.044, 1);
    for (let i = 0; i < 9; i++)
      block(x, 1.29, -0.953 + i * 0.225, 0.019, 2.27, 0.015, 0);
  }
  for (const x of [-0.429, 0.429]) {
    block(x, 1.44, 1.135, 0.045, 0.65, 0.051, 0);
    block(x, 0.99, 1.146, 0.025, 0.225, 0.039, 1);
  }
  for (const h of [0.111, 1.765, 2.54])
    block(0, h, 1.132, 2.686, 0.032, 0.048, 1);
  block(0, 1.107, 1.238, 2.776, 0.046, 0.33, 1);
  block(0, 1.082, 1.365, 2.778, 0.028, 0.049, 0);
  for (const x of [-0.707, 0.707]) {
    block(x, 2.588, 1.186, 1.41, 0.066, 0.094, 1);
    block(x, 2.574, 1.209, 1.31, 0.048, 0.077, 6);
  }
  for (const x of [-1.1, 1.1]) block(x, 2.727, 1.12, 0.041, 0.225, 0.041, 1);
  // Rolled awning, utility cabinet and stainless waste bin.
  put(cylinder, 1.379, 2.624, 0, 0.147, 2.42, 0.147, 1, Math.PI / 2);
  block(0, 1.141, -1.099, 1.054, 2.19, 0.047, 0);
  block(0, 1.141, -1.13, 0.97, 2.128, 0.035, 3);
  for (let i = 0; i < 13; i++)
    block(0.07, 1.59 + i * 0.029, -1.156, 0.516, 0.019, 0.036, 0);
  // Folded trim and drain spout around the steel pipe.
  for (const z of [-1.06, 0, 1.06])
    block(1.369, 2.734, z, 0.035, 0.15, 0.043, 0);
  yaw = frame;
  put(cylinder, 3.172, 0.414, 3.657, 0.549, 1.063, 0.549, 1);
  put(cylinder, 3.172, 0.943, 3.657, 0.561, 0.078, 0.561, 0);
  put(cylinder, 3.172, 0.984, 3.657, 0.432, 0.017, 0.432, 7);
  const geo = new T.BufferGeometry();
  for (const [name, data, size] of [
    ["position", pos, 3],
    ["normal", nrm, 3],
    ["uv", uv, 2],
    ["kind", paint, 1],
  ])
    geo.setAttribute(name, new T.Float32BufferAttribute(data, size));
  return geo;
}
// The stand itself, the four posts of its roof and the round bin.
function solidParts() {
  const y = heightAt(kiosk.x, kiosk.z), post = (x, z, half = 0.13) => ({ x, z, halfLength: half, halfDepth: half });
  const frame = (yaw, boxes) => ({ x: kiosk.x, z: kiosk.z, y, c: Math.cos(yaw), s: -Math.sin(yaw), boxes });
  return [
    frame(counterYaw, [{ x: 0, z: 0.12, halfLength: 1.39, halfDepth: 1.28 }]),
    frame(kiosk.yaw, [post(3.84, 3.84), post(-3.84, 3.84), post(3.84, -3.84), post(-3.84, -3.84), post(3.172, 3.657, 0.28)]),
  ];
}
let solid = false;
export function stationGrill(grain) {
  // It is built again on every return to the square, but stands there once.
  if (!solid) addFootprints(solidParts());
  solid = true;
  const picture = { value: null },
    ready = { value: false };
  const mat = new T.ShaderMaterial({
    uniforms: { daylight, ...sunUniforms, grain, picture, ready },
    vertexShader: `
    attribute float kind;varying float id;varying vec3 world,n;varying vec2 st;
    void main(){world=position;n=normal;id=kind;st=uv;gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);}
   `,
    fragmentShader: `
   varying float id;varying vec3 world,n;varying vec2 st;
   uniform bool daylight,ready;
   uniform sampler2D picture,grain;
   ${sunlightGLSL}
   ${atmosphereGLSL}
   void main(){
     vec3 eye=cameraPosition-world;
     vec3 v=normalize(eye);
     float sun=daylight?max(dot(n,sunVector),0.)*exposureAt(world,n,1.):0.;
     float fres=pow(1.-clamp(dot(n,v),0.,1.),4.);
     float wear=texture2D(grain,world.xz*.19+world.y*.28).r-.5;
     vec3 c=id<.5?vec3(.143,.188,.196):id<1.5?vec3(.568,.582,.55):id<3.5?vec3(.491,.167,.121):vec3(.066);
     c*=daylight?.72+.42*sun+.13*n.y:.38+.16*n.y;
     if(id<1.5){
       c+=vec3(.33,.378,.42)*(.14+fres)*(daylight?1.:.57);
       c+=pow(max(0.,dot(n,normalize(sunVector+v))),42.)*sun*.47;
     }else if(id<2.5){
       float edge=smoothstep(.0,.13,min(min(st.x,1.-st.x),min(st.y,1.-st.y)));
       c=(daylight?vec3(.732,.801,.781):vec3(.308,.365,.382))*(.817+.18*edge+.09*wear);
       if(n.y>.5)c*=.72;
     }else if(id>3.5&&id<5.5){
       c=ready?texture2D(picture,st).rgb:vec3(.615,.214,.107);
       c*=daylight?vec3(.951,.956,.97)+sun*.17:id>4.5?vec3(1.43,1.285,1.07):vec3(.638,.515,.432);
       c+=vec3(.151,.182,.208)*fres;
     }else if(id==6.)c=daylight?vec3(.953,.917,.832):vec3(1.84,1.644,1.21);
     if(!daylight&&id<3.5){
       vec2 q=mat2(${Math.cos(counterYaw)},${Math.sin(counterYaw)},-${Math.sin(counterYaw)},${Math.cos(counterYaw)})*(world.xz-vec2(${kiosk.x},${kiosk.z}));
       float glow=exp(-.64*length(vec3(q.x*.63,q.y-1.35,world.y-4.9)));
       c+=vec3(.352,.231,.107)*glow;
     }
     c*=.758+.242*smoothstep(2.77,3.12,world.y);
     c*=1.+wear*.091;
     gl_FragColor=vec4(airlight(eye,c),1.);
   }`,
  });
  const mesh = new T.Mesh(grillGeometry(heightAt), mat);
  mesh.layers.enable(1);
  let photo;
  mesh.updatePhoto = () => {
    photo ??= streetPhoto("/rautatieaseman-grilli.jpg", true, (tex) => {
      picture.value = tex;
      ready.value = true;
    });
  };
  mesh.release = () => {
    photo?.dispose();
    mesh.geometry.dispose();
    mat.dispose();

  };
  return mesh;
}
