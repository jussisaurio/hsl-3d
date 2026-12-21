import { shipWash } from "./ais-wash.js";
import * as T from "three";
import { daylight } from "./lighting.js";
import { atmosphereGLSL } from "./look.js";
import { freshAIS, maxVessels } from "./ais-data.js";
import { shipClass, nearFerry, shipFix, shipPose } from "./ais-motion.js";
import { hullGeometry } from "./ais-hull.js";

function shipMaterial() {
  return new T.ShaderMaterial({
    side: T.DoubleSide,
    uniforms: { daylight },
    vertexShader: `
    attribute vec4 finish;
    varying vec3 p,local;
    flat varying vec3 paint;
    flat varying float kind;
    void main(){
      local=position;
      kind=finish.a;
      paint=kind==5.?instanceColor:finish.rgb/255.;
      vec4 world=modelMatrix*instanceMatrix*vec4(position,1.);
      p=world.xyz;
      gl_Position=projectionMatrix*viewMatrix*world;
    }`,
    fragmentShader: `
    uniform bool daylight;
    ${atmosphereGLSL}
    varying vec3 p,local;
    flat varying vec3 paint;
    flat varying float kind;
    void main(){
      vec3 n=normalize(cross(dFdx(p),dFdy(p)));
      vec3 view=cameraPosition-p;
      vec3 sun=vec3(.62,.54,.42)*max(0.,dot(n,sunVector));
      vec3 c=paint*(daylight?vec3(.54,.62,.7)+sun+.19*n.y:vec3(.21,.32,.49)+.13*n.y);
      if(kind==3.) c=paint;
      if(kind==4.){
        float u=local.x+local.z;
        c*=1.-.19*step(.6,fract(u*4.))*(1.-smoothstep(.06,.18,fwidth(u)));
        c*=.77+.23*smoothstep(.03,.12,fract((local.y-9.)/2.6));
      }
      if(kind==7.) c*=.9+.08*cos(local.x*14.)*(1.-smoothstep(.10,.33,fwidth(local.x)));
      if(kind==1.||kind==2.||kind==6.||kind==8.){
        // Small launches have a shallower cabin deck than the car ferries.
        vec2 st=kind==8.?vec2((local.z+local.x)/1.52,(local.y-1.82)/1.68):
          vec2((local.z+local.x)/(kind==1.?1.45:2.5), (local.y-10.)/3.);
        vec2 cell=abs(fract(st)-.5);
        vec2 blur=min(vec2(.49),.5*fwidth(st)+.001);
        float mask=kind==1.?1.-smoothstep(.462-blur.x,.462+blur.x,cell.x):
                   kind==2.?1.-smoothstep(.14-blur.x,.14+blur.x,length(cell)):
                    (1.-smoothstep(.24-blur.x,.24+blur.x,cell.x))*(1.-smoothstep(.22-blur.y,.22+blur.y,cell.y));
        float rnd=fract(52.982*fract(dot(floor(st),vec2(.06711,.005837))));
        vec3 reflection=reflect(-normalize(view),n);
        vec3 pane=vec3(.075,.166,.208)+vec3(.27,.29,.31)*smoothstep(-.45,.52,reflection.y);
        pane*=.82+.30*rnd;
        if(kind==6.||kind==8.) {
          // Recessed lintel and a fine dark gasket around the pane.
          float edge=max(cell.x-.24,cell.y-.22);
          float aa=max(blur.x,blur.y);
          c*=.77+.23*smoothstep(-aa,.045+aa,edge);
          mask*=1.-.24*smoothstep(-.075-aa,aa,edge);
        }
        if(!daylight){
          float lit=step(kind==1.?.22:.48,rnd);
          pane=.4*pane+vec3(1.,.71,.41)*lit*(.7+.3*rnd);
        }
        c=mix(c,pane,mask);
      }
      c*=.58+.42*smoothstep(.0,.75,p.y);
      gl_FragColor=vec4(airlight(view,c),1.);
    }`,
  });
}

// Every visible instance is tied to a measured AIS fix and a dimensional
// record. The roofscape, paint, glazing, wakes and deck lights are simulated.
export function createShips(scene, project) {
  const tracks = new Map(),
    buckets = new Map(),
    staticData = new Map(),
    ferries = [];
  const mat = shipMaterial(),
    transform = new T.Object3D(),
    tint = new T.Color();
  const group = new T.Group();
  scene.add(group);
  const wash = shipWash();
  group.add(wash.mesh);
  function batch(kind, near) {
    const key = kind + (near ? 1 : 0);
    let b = buckets.get(key);
    if (b) return b;
    const data = hullGeometry(kind, near);
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.BufferAttribute(data.positions, 3));
    g.setAttribute("finish", new T.BufferAttribute(data.finish, 4));
    g.setIndex(new T.BufferAttribute(data.indices, 1));
    const mesh = new T.InstancedMesh(g, mat, maxVessels);
    mesh.layers.enable(2);
    mesh.frustumCulled = false;
    mesh.count = 0;
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
    group.add(mesh);
    b = {
      mesh,
      instances: [],
      length: data.length,
      width: data.beam,
      airDraft: data.airDraft,
    };
    buckets.set(key, b);
    return b;
  }
  function onLocation(fix) {
    let t = tracks.get(fix.mmsi);
    if (!t) {
      if (tracks.size >= maxVessels) return;
      t = { visible: false, meta: staticData.get(fix.mmsi) };
      tracks.set(fix.mmsi, t);
    }
    shipFix(t, fix, project);
  }
  function onMetadata(meta) {
    if (staticData.size >= maxVessels * 2)
      staticData.delete(staticData.keys().next().value);
    staticData.set(meta.mmsi, meta);
    const t = tracks.get(meta.mmsi);
    if (t) t.meta = meta;
  }
  function update(camera, vehicles, now = Date.now() / 1000) {
    if (!tracks.size) return;
    wash.mesh.count = 0;
    ferries.length = 0;
    for (const v of vehicles) if (v.mode === "ferry") ferries.push(v);
    for (const { mesh } of buckets.values()) mesh.count = 0;
    const eye = camera.position;
    for (const [id, t] of tracks) {
      t.visible = false;
      if (!t.fix || !freshAIS(t.fix, now)) {
        tracks.delete(id);
        continue;
      }
      const m = t.meta;
      if (!m) continue;
      if (t.model !== m) {
        t.model = m;
        t.kind = shipClass(m, id);
        t.length = m.length;
        t.width = m.width;
        t.changed = true;
      }
      if (!t.kind || !shipPose(t, now) || nearFerry(t, ferries)) continue;
      const dist = Math.hypot(eye.x - t.x, eye.y, eye.z - t.z);
      if (dist > Math.min(8000, Math.max(1500, t.length * 80))) continue;
      t.near = dist < Math.max(250, t.length * 6) * (t.near ? 1.18 : 1);
      const { mesh, instances, length, width, airDraft } = batch(t.kind, t.near);
      const scale = t.length / length,
        sy = Math.sqrt((scale * t.width) / width);
      const phase = now * 1.1 + (id % 149);
      t.airDraft = airDraft * sy;
      transform.scale.set(t.width / width, sy, scale);
      transform.position.set(t.x, 0.045 * Math.sin(phase), t.z);
      transform.rotation.set(
        (0.08 * Math.cos(phase)) / t.length,
        (-t.angle * Math.PI) / 180,
        (0.054 * Math.sin(0.71 * phase)) / t.width,
        "YXZ",
      );
      transform.updateMatrix();
      instances[mesh.count] = t;
      mesh.setMatrixAt(mesh.count, transform.matrix);
      // Restrained colours, without implying an operator or exact livery.
      const red = /VIKING/.test(m.name) || id % 5 === 1;
      tint.setRGB(red ? 0.64 : 0.105, red ? 0.15 : 0.225, red ? 0.13 : 0.315);
      mesh.setColorAt(mesh.count++, tint);
      t.visible = true;
      wash.add(t, dist);
    }
    wash.finish();
    for (const { mesh } of buckets.values()) {
      mesh.visible = mesh.count > 0;
      if (mesh.visible) {
        mesh.instanceMatrix.needsUpdate = true;
        mesh.instanceColor.needsUpdate = true;
      }
    }
  }
  // Only test taps, never pointer motion. Recompute the aggregate sphere
  // here because instancing does not invalidate it when the fleet moves.
  function pick(camera, x, y, blocked) {
    if (!tracks.size) return;
    const ray = new T.Raycaster();
    ray.setFromCamera({ x, y }, camera);
    ray.near = camera.near;
    ray.far = camera.far;
    const hits = [];
    let track, point;
    for (const { mesh, instances } of buckets.values()) {
      if (!mesh.visible || !mesh.count) continue;
      mesh.computeBoundingSphere();
      hits.length = 0;
      mesh.raycast(ray, hits);
      for (const hit of hits) {
        if (hit.distance >= ray.far || hit.point.y < 0) continue;
        ray.far = hit.distance;
        track = instances[hit.instanceId];
        point = hit.point;
      }
    }
    if (track?.visible && !blocked?.(camera.position, point)) return track;
  }
  function clear() {
    tracks.clear();
    staticData.clear();
    wash.mesh.count = 0;
    wash.finish();
    for (const { mesh } of buckets.values()) {
      mesh.count = 0;
      mesh.visible = false;
    }
  }
  function dispose() {
    clear();
    group.removeFromParent();
    for (const { mesh } of buckets.values()) {
      mesh.geometry.dispose();
      mesh.dispose();
    }
    buckets.clear();
    mat.dispose();
    wash.dispose();
  }
  return { tracks, onLocation, onMetadata, update, pick, clear, dispose };
}
