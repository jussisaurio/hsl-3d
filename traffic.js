import {carMatrix} from "./car-matrix.js";
import { uploadInstances } from "./fleet-buffers.js";
import { assetFetch as fetch } from "./asset-url.js";
import { withinDetail } from "./visibility.js";
import { compactDevice } from "./device.js";
import {passingLightGLSL,roadUniforms} from "./road-light.js";
import {lampGLSL,lampUniforms} from "./street-irradiance.js";
import { vehicleEnvironment } from "./vehicle-reflections.js";
import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { makeCars, advanceTraffic } from "./traffic-motion.js";
import { heightAt } from "./terrain.js";
import { daylight } from "./lighting.js";
import { sunUniforms, sunlightGLSL } from "./sunlight.js";
import { atmosphereGLSL } from "./look.js";

const capacity = 180;
const colors = [
  [0.75, 0.78, 0.785],
  [0.18, 0.208, 0.24],
  [0.085, 0.106, 0.145],
  [0.49, 0.53, 0.57],
  [0.17, 0.25, 0.32],
  [0.56, 0.159, 0.112],
  [0.78, 0.78, 0.74],
  [0.45, 0.43, 0.39],
  [0.11, 0.14, 0.18],
  [0.24, 0.27, 0.28],
  [0.68, 0.7, 0.72],
  [0.17, 0.23, 0.23],
];

// Longitudinal sections form a chamfered sill, bonnet and sloping glazing.
export function carModel(close = true) {
  const parts = [];
  function piece(g, kind, x = 0, y = 0, z = 0) {
    if (g.index) g = g.toNonIndexed();
    g.deleteAttribute("uv");
    g.translate(x, y, z);
    g.setAttribute(
      "finish",
      new T.BufferAttribute(
        new Float32Array(g.attributes.position.count).fill(kind),
        1,
      ),
    );
    parts.push(g);
  }
  function trim(kind, x, y, z, w, h, d) {
    piece(new T.BoxGeometry(w, h, d), kind, x, y, z);
  }
  function shell(kind, sections) {
    const pos = [],
      indices = [];
    const steps = close ? 3 : 1;
    const stride = 4 * (steps + 1);
    if (!close)
      sections =
        sections.length > 5
          ? [sections[0], sections[2], sections[4], sections.at(-1)]
          : [sections[0], sections.at(-1)];
    for (const [i, [y, w, back, front, r]] of sections.entries()) {
      // Four quarter arcs, plus a slightly crowned bonnet and roof.
      for (let corner = 0; corner < 4; corner++) {
        const sx = corner < 2 ? 1 : -1,
          sz = corner === 0 || corner === 3 ? -1 : 1;
        for (let k = 0; k <= steps; k++) {
          const a = ((corner - 1 + k / steps) * Math.PI) / 2;
          pos.push(
            sx * (w - r) + r * Math.cos(a),
            y,
            (sz < 0 ? back : front) - sz * r + r * Math.sin(a),
          );
        }
      }
      if (!i) continue;
      for (let j = 0; j < stride; j++) {
        const a = (i - 1) * stride + j,
          b = (i - 1) * stride + ((j + 1) % stride);
        indices.push(a, a + stride, b + stride, a, b + stride, b);
      }
    }
    const last = pos.length / 3 - stride;
    const [, , back, front] = sections.at(-1);
    const centre = pos.length / 3;
    pos.push(0, sections.at(-1)[0] + 0.021, (front + back) * 0.5);
    for (let i = 0; i < stride; i++)
      indices.push(centre, last + ((i + 1) % stride), last + i);
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setIndex(indices);
    g.computeVertexNormals();
    piece(g, kind);
  }
  shell(0, [
    [0.159, 0.787, -2.049, 2.067, 0.207],
    [0.237, 0.856, -2.137, 2.173, 0.235],
    [0.358, 0.878, -2.16, 2.207, 0.224],
    [0.527, 0.887, -2.167, 2.194, 0.197],
    [0.715, 0.904, -2.151, 2.164, 0.181],
    [0.78, 0.899, -2.141, 2.13, 0.189],
    [0.817, 0.887, -2.115, 2.066, 0.197],
    [0.875, 0.855, -2.053, 1.82, 0.156],
    [0.928, 0.832, -1.979, 1.24, 0.148],
  ]);
  shell(1, [
    [0.898, 0.857, -1.989, 1.312, 0.157],
    [1.01, 0.827, -1.863, 1.16, 0.155],
    [1.304, 0.733, -1.471, 0.707, 0.16],
    [1.385, 0.704, -1.323, 0.557, 0.163],
  ]);
  shell(0, [
    [1.362, 0.719, -1.404, 0.602, 0.175],
    [1.414, 0.687, -1.335, 0.51, 0.202],
    [1.454, 0.62, -1.22, 0.373, 0.232],
    [1.469, 0.532, -1.031, 0.22, 0.25],
  ]);
  if (close) {
    trim(2, 0, 0.698, -2.16, 1.281, 0.083, 0.029);
    trim(4, 0, 1.358, -1.425, 0.506, 0.023, 0.052);
    trim(5, 0, 0.703, -2.185, 0.08, 0.063, 0.017);
    trim(2, 0, 0.501, -2.173, 0.555, 0.166, 0.019);
    trim(2, 0, 0.375, 2.19, 1.507, 0.128, 0.05);
    trim(2, 0, 0.445, 2.207, 1.21, 0.19, 0.04);
    trim(5, 0, 0.54, 2.235, 0.47, 0.108, 0.019);
    trim(2, 0, 0.252, -2.14, 1.467, 0.121, 0.046);
    trim(2, 0, 1.375, -1.426, 1.245, 0.025, 0.1);
    trim(2, 0, 1.013, -1.869, 0.462, 0.02, 0.025);
    trim(5, 0, 0.297, -2.167, 1.423, 0.014, 0.014);
    trim(5, 0, 0.514, -2.187, 0.48, 0.115, 0.029);
  }
  for (const side of [-1, 1]) {
    if (!close) {
      trim(3, side * 0.61, 0.677, 2.179, 0.31, 0.099, 0.063);
      trim(4, side * 0.602, 0.741, -2.16, 0.403, 0.094, 0.052);
      trim(2, side * 0.788, 1.16, -0.28, 0.074, 0.53, 0.085);
      for (const z of [-1.4, 1.39]) {
        piece(
          new T.CylinderGeometry(0.337, 0.337, 0.203, 9).rotateZ(Math.PI / 2),
          2,
          0.835 * side,
          0.338,
          z,
        );
        piece(
          new T.CircleGeometry(0.21, 9).rotateY((side * Math.PI) / 2),
          5,
          0.948 * side,
          0.338,
          z,
        );
      }
      continue;
    }
    const pillar = new T.BoxGeometry(0.061, 0.55, 0.085).rotateZ(side * 0.289);
    piece(pillar, 2, side * 0.788, 1.16, -0.28);
    piece(
      new T.BoxGeometry(0.055, 0.54, 0.097).rotateZ(side * 0.29),
      0,
      side * 0.788,
      1.16,
      -1.11,
    );
    trim(2, side * 0.857, 0.986, 0.836, 0.126, 0.069, 0.074);
    trim(0, side * 0.936, 0.994, 0.83, 0.176, 0.111, 0.142);
    trim(3, side * 0.61, 0.677, 2.179, 0.31, 0.099, 0.063);
    trim(2, side * 0.602, 0.728, -2.15, 0.42, 0.154, 0.064);
    trim(4, side * 0.602, 0.766, -2.171, 0.408, 0.048, 0.045);
    trim(4, side * 0.693, 0.698, -2.171, 0.202, 0.036, 0.042);
    trim(4, side * 0.78, 0.732, -2.17, 0.039, 0.096, 0.049);
    trim(2, side * 0.833, 0.748, -1.99, 0.107, 0.144, 0.23);
    trim(4, side * 0.85, 0.762, -2.004, 0.095, 0.044, 0.207);
    trim(5, side * 0.915, 1.014, 0.747, 0.119, 0.074, 0.028);
    trim(2, side * 0.562, 1.425, -0.405, 0.033, 0.051, 1.605);

    trim(2, side * 0.87, 0.249, 0, 0.065, 0.114, 2.34);
    for (const z of [-1.4, 1.39]) {
      piece(
        new T.CylinderGeometry(0.337, 0.337, 0.203, 22).rotateZ(Math.PI / 2),
        2,
        0.835 * side,
        0.338,
        z,
      );
      piece(
        new T.CylinderGeometry(0.225, 0.225, 0.024, 20).rotateZ(Math.PI / 2),
        5,
        0.949 * side,
        0.338,
        z,
      );
      trim(5, side * 0.9, 0.77, z * 0.55, 0.014, 0.032, 0.17);
    }
  }
  return mergeGeometries(parts);
}

const uniforms = { daylight, ...lampUniforms, ...roadUniforms, ...sunUniforms, ...vehicleEnvironment };
const paint = new T.ShaderMaterial({
  uniforms,
  vertexShader: `
attribute float finish;
attribute vec4 style;
varying vec3 world,norm,pigment,local;
varying float kind,alpha,brake;
varying vec2 idSpin;
void main(){
 vec3 p=position;local=position;
 // Mix compact hatchbacks with longer, taller estate bodies.
 float upper=smoothstep(.87,1.4,p.y);
 p.z-=upper*style.x*smoothstep(.4,1.25,-p.z)*.49;
 p.y+=style.x*upper*.165;
 world=(instanceMatrix*vec4(p,1.)).xyz;
 norm=mat3(instanceMatrix)*normal;
 idSpin=style.xw;
 pigment=instanceColor;kind=finish;alpha=style.y;brake=style.z;
 gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,
  fragmentShader: `
uniform bool daylight;
uniform sampler2D skyline,registration;
uniform samplerCube streetscape;
uniform vec3 probeEye;
uniform float probeWeight;
varying vec3 world,norm,pigment,local;
varying float kind,alpha,brake;
varying vec2 idSpin;
${sunlightGLSL}
${lampGLSL}
${passingLightGLSL}
${atmosphereGLSL}
void main(){
 if(alpha<.999&&fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))>alpha)discard;
 vec3 eye=cameraPosition-world,n=normalize(norm),view=normalize(eye);
 float sky=clamp(.5+.5*reflect(-view,n).y,0.,1.);
 float f=pow(1.-clamp(dot(n,view),0.,1.),4.);
 float sun=exposureAt(world,n,1.)*max(0.,dot(n,sunVector));
 float shine=pow(max(0.,dot(n,normalize(sunVector+view))),64.)*sun;
 vec3 base=kind<.5?pigment:kind>4.5?vec3(.69,.701,.71):vec3(.065,.079,.095);
 vec3 c=base*(daylight?vec3(.6,.68,.78)+vec3(.67,.58,.52)*sun:vec3(.354,.357,.4));
 float range=length(eye);
 float detail=1.-smoothstep(27.,72.,range);
 float side=abs(local.x),z=local.z,y=local.y;
 if(kind<1.5){
   vec3 r=reflect(-view,n);
   vec3 env=texture2D(skyline,vec2(atan(r.x,r.z)*.63662,.50+r.y*.51)).rgb;
   vec3 delta=world-probeEye;
   if(probeWeight>.0&&dot(delta,delta)<2304.){
     vec3 q=normalize(r+delta*.033);
     float horizontal=1.-smoothstep(.76,1.,abs(q.y)/max(.001,max(abs(q.x),abs(q.z))));
     vec4 real=textureCube(streetscape,q);
     env=mix(env,real.rgb+env*(1.-real.a),horizontal*probeWeight*(1.-smoothstep(19.,48.,length(delta))));
   }
   env*=env*(daylight?1.:.265);
   if(kind<.5){
     c*=.77+.2*smoothstep(.15,.83,y);
     c+=env*(.117+.59*f)+shine*.92;
     if(side>.80&&y<.927){
       float hub=length(vec2(y-.338,abs(z)-1.395));
       float gap=min(abs(z+.281),abs(z-.99+.29*(y-.52)));
       float seam=1.-smoothstep(.006,.02+range*.00023,gap);
       c*=1.-.53*detail*seam;
       c*=.25+.75*smoothstep(.354,.375,hub);
       c+=.073*detail*(1.-smoothstep(.0,.028,abs(hub-.398)));
       c+=.069*detail*(1.-smoothstep(.0,.027,abs(y-.78)));
     }
   }else{
     float rear=1.-smoothstep(-1.5,-1.26,z);
     float rim=min(y-.9,1.39-y);
     float seal=smoothstep(.016,.043,rim);
     float heat=1.-smoothstep(.0,.14,abs(fract(y*28.)-.5));
     c=vec3(.043,.061,.084)*(daylight?1.:.4)+env*(.265+.42*f)+shine*.56;
     c*=.35+.65*seal;
     c+=vec3(.065,.038,.019)*heat*rear*detail;
     c+=vec3(.22,.24,.25)*detail*(1.-smoothstep(.0,.012,abs(y-.93)));
   }
 }
 else if(kind>2.5&&kind<3.5)c=vec3(1.,.959,.86)*(daylight?1.:1.38);
 else if(kind>3.5&&kind<4.5)c=vec3(.92,.048,.012)*((daylight?.67:1.04)+brake*.65);
 if(kind>4.5&&abs(z)>2.17&&y>.38){
   vec2 plate=vec2(.5+local.x*sign(z)/.48,.5+(y-(z<0.?.514:.54))/.116);
   float row=floor(idSpin.x*32.);
   vec3 ink=texture2D(registration,vec2(plate.x,(row+plate.y)/32.)).rgb;
   c=mix(c,ink*(daylight?.84:.68),detail);
 }
 if(side>.927&&y<.69){
   vec2 hub=vec2(y-.338,z-(z<0.?-1.4:1.39));
   float r=length(hub);
   float angle=atan(hub.y,hub.x)-idSpin.y;
   float ring=cos(angle*5.);
   if(r<.225){
     float arched=abs(ring-.38-.51*r);
     float spoke=1.-smoothstep(.20,.29,arched);
     float metal=max(spoke,step(.197,r));
     float lug=1.-smoothstep(.005,.011,length(vec2(r-.043,(1.-ring)*.055)));
     float glint=.5+.5*hub.x/.224;
     vec3 silver=vec3(.39,.415,.439)+glint*.31+.24*spoke;
     vec3 alloy=mix(vec3(.104,.111,.121),silver,metal);
     if(r<.06)alloy=mix(silver*.85,vec3(.12),clamp(lug+step(r,.021),0.,1.));
     c=mix(vec3(.458,.47,.49),alloy,detail)*(daylight?.91:.32);
   }else if(r<.34){
     c=vec3(.079,.088,.098)*(daylight?.94:.39)*(1.+.21*sin(r*214.)+.38*hub.x);
   }
 }
 if(!daylight && kind<2.5)c+=(localLamp(world,n,view,1.3)+passingLight(world,n))*(base*.52+.12);
 gl_FragColor=vec4(airlight(eye,c),1.);
}`,
});
const shadow = new T.ShaderMaterial({
  uniforms,
  transparent: true,
  depthWrite: false,
  vertexShader: `
 attribute vec4 style;
 varying vec2 offset;
 varying float fade;
 varying vec3 foot;
 void main(){
  foot=instanceMatrix[3].xyz;fade=style.y;
  offset=position.xz;
  gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);
 }`,
  fragmentShader: `
 uniform bool daylight;
 varying vec2 offset;
 varying float fade;
 varying vec3 foot;
 ${sunlightGLSL}
 void main(){
  float x=abs(offset.x),z=offset.y;
  float occlusion=1.-smoothstep(.0,.63,length(max(vec2(x-.83,abs(z)-1.9),vec2(0.))));
  if(daylight){
   float sun=exposureAt(foot+vec3(0.,1.,0.),vec3(0.,1.,0.),1.);
   gl_FragColor=vec4(.036,.054,.077,occlusion*(.46+.25*sun)*fade);
  }else{
   float reach=z-2.14;
   float beam=smoothstep(0.,.39,reach)*(1.-smoothstep(.68,7.,reach))*(1.-smoothstep(.05,.49+max(0.,reach)*.28,abs(x-.6)));
   float tail=exp(-length(vec2(x-.61,z+2.25)*vec2(3.2,2.9)));
   vec3 tint=vec3(.015,.018,.036)+vec3(.76,.80,.85)*smoothstep(.02,.31,beam)+vec3(.97,.062,.015)*tail;
   gl_FragColor=vec4(tint,(occlusion*.74+beam*.34+tail*.35)*fade);
  }
 }`,
});

async function sampleRoutes(routes) {
  try {
    return await new Promise((resolve, reject) => {
      const worker = new Worker(new URL("./traffic.worker.js", import.meta.url), {
        type: "module",
      });
      worker.onmessage = ({ data }) => resolve(data);
      worker.onerror = worker.onmessageerror = () => {
        worker.terminate();
        reject(Error("Traffic worker unavailable"));
      };
      worker.postMessage(routes);
    });
  } catch {
    return makeCars(routes, false);
  }
}

export function roadTraffic(scene, skyline) {
  let draw;
  fetch("/traffic.json")
    .then((r) => r.json())
    .then(sampleRoutes)
    .then((cars) => {
      draw = installCars(scene, skyline, cars);
      performance.mark("hsl-traffic", { detail: cars.length });
    })
    .catch((e) => console.warn("Simulated traffic unavailable", e));
  return (x,z,dist,now,vehicles,eye,people,frustum) =>
    draw?.(x,z,dist,now,vehicles,eye,people,frustum);
}
function installCars(scene, skyline, cars) {
  paint.uniforms.skyline = skyline;
  // Small fictional registration sheet, shared by every car.
  const sheet = document.createElement("canvas");
  sheet.width = 224;
  sheet.height = 32 * 56;
  const ctx = sheet.getContext("2d");
  ctx.textAlign = "center";
  for (let i = 0; i < 32; i++) {
    const y = i * 56;
    ctx.fillStyle = "#101416";
    ctx.fillRect(0, y, 224, 56);
    ctx.fillStyle = "#f2f4f3";
    ctx.fillRect(2, y + 2, 220, 52);
    ctx.fillStyle = "#214c99";
    ctx.fillRect(2, y + 2, 23, 52);
    ctx.fillStyle = "white";
    ctx.font = "bold 11px Arial";
    ctx.fillText("FIN", 13, y + 45);
    ctx.fillStyle = "#101416";
    ctx.font = "bold 41px Arial";
    ctx.fillText(
      ["SIM", "VIS", "HSL", "MAP"][i % 4] + "-" + (101 + ((347 * i) % 893)),
      122,
      y + 43,
      185,
    );
  }
  const numbers = new T.CanvasTexture(sheet);
  numbers.anisotropy = 4;
  paint.uniforms.registration = { value: numbers };
  let last = 0;
  function batch(close) {
    const bodies = new T.InstancedMesh(carModel(close), paint, capacity);
    const shadows = new T.InstancedMesh(
      new T.PlaneGeometry(7, 13).rotateX(-Math.PI / 2).translate(0, 0.068, 2.6),
      shadow,
      capacity,
    );
    const style = new T.InstancedBufferAttribute(
      new Float32Array(capacity * 4),
      4,
    ).setUsage(T.DynamicDrawUsage);
    for (const m of [bodies, shadows]) {
      m.count = 0;
      m.frustumCulled = false;
      m.geometry.setAttribute("style", style);
      scene.add(m);
    }
    bodies.setColorAt(0, new T.Color());
    bodies.instanceMatrix.setUsage(T.DynamicDrawUsage);
    shadows.instanceMatrix = bodies.instanceMatrix;
    return { bodies, shadows, style };
  }
  const near = batch(true),
    far = batch(false),
    batches = [near, far];
  const limit = compactDevice() ? 47 : 76;
  const position = new T.Vector3(), color = new T.Color();
  const carBounds = new T.Sphere(position, 6);
  return (x, z, dist, now, vehicles, eye, people, frustum) => {
    const dt = now - last;
    last = now;
    for (const { bodies, shadows } of batches) bodies.count = shadows.count = 0;
    if (dist >= 1550 || !cars.length) return;
    const radius = Math.min(930, Math.max(600, 350 + dist * 0.73));
    let total = 0;
    const visible = advanceTraffic(cars, x, z, radius, dt, vehicles, now, people);
    for (const car of visible) {
      if (total >= capacity) break;
      const x = car.x,
        z = car.z;
      const front = heightAt(x + 1.4 * car.dx, z + 1.4 * car.dz),
        rear = heightAt(x - 1.4 * car.dx, z - 1.4 * car.dz);
      position.set(x, (front + rear) / 2 + 0.035, z);
      if (frustum && !frustum.intersectsSphere(carBounds)) continue;
      total++;
      const left = heightAt(x - 0.88 * car.dz, z + 0.88 * car.dx),
        right = heightAt(x + 0.88 * car.dz, z - 0.88 * car.dx);
      car.detailed = withinDetail(position.distanceTo(eye), limit, car.detailed, 14);
      const { bodies, style } = car.detailed ? near : far;
      const n = bodies.count++;
      carMatrix(bodies.instanceMatrix.array, n * 16, position, car, rear-front, right-left);
      bodies.setColorAt(
        n,
        color.setRGB(...colors[Math.floor(car.paint * colors.length)]),
      );
      style.setXYZW(
        n,
        car.shape,
        car.alpha * Math.min(1, (1550 - dist) / 350),
        +car.braking,
        (car.t / 0.337) % (Math.PI * 2),
      );
    }
    for (const { bodies, shadows, style } of batches) {
      shadows.count = bodies.count;
      if (!bodies.count) continue;
      uploadInstances(style, bodies.count);
      uploadInstances(bodies.instanceMatrix, bodies.count);
      uploadInstances(bodies.instanceColor, bodies.count);
    }
    return visible;
  };
}
