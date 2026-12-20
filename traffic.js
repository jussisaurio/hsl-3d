import { uploadSlot } from "./uploads.js";
import {carMatrix} from "./car-matrix.js";
import { uploadInstances } from "./fleet-buffers.js";
import { assetFetch as fetch } from "./asset-url.js";
import { withinDetail } from "./domain/fleet-detail.js";
import { outsideView } from "./visibility.js";
import { compactDevice } from "./device.js";
import {passingLightGLSL,roadUniforms} from "./road-light.js";
import {lampGLSL,lampUniforms} from "./street-irradiance.js";
import { vehicleEnvironment } from "./vehicle-reflections.js";
import * as T from "three";
import { carModel } from "./car-model.js";
export { carModel };
import { makeCars, advanceTraffic } from "./simulation/traffic-motion.js";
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

async function sampleRoutes(request) {
  await Promise.resolve();
  let worker;
  try {
    return await new Promise((resolve, reject) => {
      worker = new Worker(new URL("./traffic.worker.js", import.meta.url), {
        type: "module",
      });
      worker.onmessage = ({ data }) => resolve(data);
      worker.onerror = worker.onmessageerror = () => {
        reject(Error("Traffic worker unavailable"));
      };
      request.then((routes) => worker?.postMessage(routes)).catch(reject);
    });
  } catch {
    return makeCars(await request, false);
  } finally {
    worker?.terminate();
    worker = undefined;
  }
}

export function roadTraffic(scene, skyline, renderer, camera) {
  let draw, models, prepared = false;
  // Start the tiny sampler before survey downloads fill the request queue.
  const routes = fetch("/traffic.json").then((r) => r.json());
  const sampled = sampleRoutes(routes);
  const preparedGroup = routes.then(async () => {
    // Compile while the worker samples the routes. Landmark geometry can
    // arrive on the same frame as the cars, so keep setup out of that draw.
    await uploadSlot(32);
    const group = new T.Group();
    const animate = installCars(group, skyline, models);
    prepared = true;
    models = undefined;
    if (renderer.extensions.has("KHR_parallel_shader_compile"))
      renderer.compile(group, camera, scene);
    renderer.initTexture(paint.uniforms.registration.value);
    return { group, animate };
  });
  Promise.all([preparedGroup, sampled])
    .then(async ([{ group, animate }, cars]) => {
      await uploadSlot(32);
      scene.add(group);
      draw = animate(cars, await routes);
      performance.mark("hsl-traffic", { detail: cars.length });
    })
    .catch((e) => console.warn("Simulated traffic unavailable", e));
  const update = (x,z,dist,now,vehicles,eye,people,frustum,mirrorView,period) =>
    draw?.(x,z,dist,now,vehicles,eye,people,frustum,mirrorView,period);
  update.prepare = (meshes) => {
    if (!prepared) models = meshes;
  };
  return update;
}
function installCars(scene, skyline, models) {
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
    const bodies = new T.InstancedMesh(models?.[close ? 0 : 1] ?? carModel(close), paint, capacity);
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
      m.visible = false;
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
  const shown = [];
  let predict, started = false;
  return (cars, routes) => (x, z, dist, now, vehicles, eye, people, frustum, mirrorView, period) => {
    const dt = now - last;
    last = now;
    for (const { bodies, shadows } of batches) {
      bodies.count = shadows.count = 0;
      bodies.visible = shadows.visible = false;
    }
    if (dist >= 1550 || !cars.length) {
      predict?.();
      return;
    }
    if (period && dist > 850 && !started && now > 6 && !navigator.connection?.saveData) {
      started = true;
      import("./traffic-ahead.js").then(({ ahead }) => {
        predict = ahead(routes, cars);
      }).catch(() => {}); // The synchronous path also handles offline use.
    }
    const radius = Math.min(930, Math.max(600, 350 + dist * 0.73));
    let total = 0;
    // Reuse an already warm worker for the 60 Hz aerial pan. Keep
    // loading and route construction off the first interactive sweep.
    const tick = dist > 850 && !people?.length ? period || (dt > .014 && dt < .019 ? 1/60 : 0) : 0;
    const visible = predict?.(x, z, radius, now, tick, vehicles, dt) ??
      advanceTraffic(cars, x, z, radius, dt, vehicles, now, people, shown);
    for (const car of visible) {
      if (total >= capacity) break;
      const x = car.x,
        z = car.z;
      if (frustum?.planes && outsideView(frustum.planes, x, z, .035, 6) &&
          (!mirrorView || (mirrorView.planes && outsideView(mirrorView.planes, x, z, .035, 6)))) continue;
      const front = heightAt(x + 1.4 * car.dx, z + 1.4 * car.dz),
        rear = heightAt(x - 1.4 * car.dx, z - 1.4 * car.dz);
      position.set(x, (front + rear) / 2 + 0.035, z);
      if (frustum && !frustum.intersectsSphere(carBounds) &&
          !mirrorView?.intersectsSphere(carBounds)) continue;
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
      bodies.visible = shadows.visible = true;
      uploadInstances(style, bodies.count);
      uploadInstances(bodies.instanceMatrix, bodies.count);
      uploadInstances(bodies.instanceColor, bodies.count);
    }
    return visible;
  };
}
