import { shipWash } from "./ais-wash.js";
import * as T from "three";
import { daylight } from "./lighting.js";
import { atmosphereGLSL } from "./look.js";
import { freshAIS, maxVessels } from "./ais-data.js";
import { shipClass, nearFerry, shipFix, shipPose } from "./ais-motion.js";
import { hullGeometry } from "./ais-hull.js";

// Common hull paints, dealt by number. They say nothing about the owner.
const paints = [
  [0.085, 0.17, 0.27], [0.1, 0.235, 0.32], [0.42, 0.095, 0.085], [0.085, 0.1, 0.115],
  [0.07, 0.215, 0.175], [0.13, 0.155, 0.36], [0.33, 0.35, 0.355],
];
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
    float line(float u,float w,float a){return (1.-smoothstep(w,w+a,abs(fract(u+.5)-.5)))*(1.-smoothstep(.2,.9,a));}
    void main(){
      vec3 n=normalize(cross(dFdx(p),dFdy(p)));
      vec3 view=cameraPosition-p;
      vec3 ray=normalize(view);
      if(dot(n,ray)<0.)n=-n;
      float sun=daylight?max(0.,dot(n,sunVector)):0.;
      sunHit=sunUsed=sun;
      // Decks and the sea throw light back under the overhangs.
      vec3 fill=daylight?vec3(.54,.61,.69)+.15*n.y+vec3(.03,.06,.06)*max(0.,-n.y):vec3(.155,.215,.33)+.07*n.y;
      vec3 light=fill+vec3(.62,.54,.42)*sun;
      vec3 c=paint;
      // Pick the wall's own axis in ship space, whatever the heading.
      vec3 wall=abs(cross(dFdx(local),dFdy(local)));
      float u=wall.x>wall.z?local.z:local.x;
      float a=fwidth(u)+.0001, b=fwidth(local.y)+.0001;
      float gloss=.0;
      if(kind==3.){
        gl_FragColor=vec4(airlight(view,daylight?paint*.92:paint*1.15),1.);
        return;
      }
      if(kind==4.){
        c*=1.-.19*step(.6,fract(u*4.))*(1.-smoothstep(.06,.18,a));
        c*=.77+.23*smoothstep(.03,.12,fract((local.y-10.4)/2.6));
        c*=1.-.45*line(u/12.05,.004,a/12.);
      }else if(kind==5.||kind==10.){
        // Welded plates: faint seams, and rust weeping below the scuppers.
        c*=1.-.10*max(line(u/7.2,.004,a/7.2),line(local.y/2.4,.012,b/2.4));
        float streak=fract(sin(floor(u*1.7)*12.9898)*43758.5453);
        c=mix(c,vec3(.36,.21,.13),.20*smoothstep(.86,1.,streak)*smoothstep(0.,2.5,local.y)*(1.-smoothstep(.2,.7,a)));
        gloss=.55;
      }else if(kind==7.){
        c*=1.-.24*line(local.x*3.2,.05,fwidth(local.x)*3.2);
      }else if(kind==11.){
        c*=.8+.35*n.y;
      }
      bool wide=kind==9.;
      if(kind==1.||kind==2.||kind==6.||kind==8.||kind==9.||kind==12.){
        // Row height and first sill for each kind of accommodation.
        vec2 row=kind==8.?vec2(1.68,1.78):kind==12.?vec2(2.5,2.45):vec2(3.,10.);
        float bay=kind==1.?1.5:kind==8.?1.42:kind==12.?1.7:wide?3.1:2.4;
        vec2 st=vec2(u/bay,(local.y-row.y)/row.x);
        vec2 at=fract(st), cell=abs(at-.5);
        vec2 blur=min(vec2(.49),.5*vec2(a/bay,b/row.x)+.001);
        // A glazed storey is one row of panes, wherever its sill sits.
        vec2 room=vec2(floor(st.x),kind==1.?floor(local.y/9.):floor(st.y));
        float rnd=fract(52.982*fract(dot(room,vec2(.06711,.005837))+.37));
        float home=fract(rnd*7.31);
        vec3 mirror=reflect(-ray,n);
        float fresnel=.06+.94*pow(1.-max(0.,dot(ray,n)),5.);
        vec3 sky=daylight?mix(horizonColor(mirror),skyZenith,smoothstep(0.,.8,mirror.y))*mix(.35,1.,smoothstep(-.25,.05,mirror.y)):horizonColor(mirror);
        vec3 pane=mix((daylight?vec3(.055,.085,.10)*skyLight:vec3(.02,.028,.045))*(.7+.6*rnd),sky,min(.8,fresnel+.16));
        float lit=daylight?0.:step(kind==1.?.18:wide?.52:.44,rnd);
        vec3 lamplight=mix(vec3(1.,.66,.34),vec3(1.,.86,.64),home)*(.62+.38*home);
        pane+=lamplight*lit;
        if(wide){
          // Loggias: slab edge, party walls, a glass front and a dark recess.
          float slab=1.-smoothstep(.075-blur.y,.075+blur.y,at.y);
          float party=smoothstep(.455-blur.x,.455+blur.x,cell.x);
          float front=1.-smoothstep(.40-blur.y,.40+blur.y,at.y);
          float rim=(1.-smoothstep(.012,.012+2.*blur.y,abs(at.y-.41)))*(1.-smoothstep(.05,.3,blur.y));
          float shade=mix(.34,.62,smoothstep(.95,.3,at.y));
          vec3 inside=mix(c*shade*light,pane,(1.-smoothstep(.30-blur.x,.30+blur.x,abs(at.x-.44)))*(1.-smoothstep(.78-blur.y,.78+blur.y,at.y)));
          vec3 balustrade=mix(inside,sky*vec3(.72,.86,.88)+vec3(.02,.05,.05),daylight?.42:.12);
          vec3 cabin=mix(inside,balustrade,front);
          cabin=mix(cabin,c*light,max(rim*.8,max(slab,party)));
          c=cabin;
        }else{
          float mask=kind==1.?1.-smoothstep(.465-blur.x,.465+blur.x,cell.x):
                     kind==2.?1.-smoothstep(.15-blur.x,.15+blur.x,length(cell*vec2(bay,row.x)/2.6)):
                     (1.-smoothstep(.27-blur.x,.27+blur.x,cell.x))*(1.-smoothstep(.24-blur.y,.24+blur.y,cell.y));
          // Recessed lintel and a fine gasket around the pane.
          if(kind!=2.&&kind!=1.){
            float edge=max(cell.x-.27,cell.y-.24), w=max(blur.x,blur.y);
            c*=.80+.20*smoothstep(-w,.045+w,edge);
          }
          c=mix(c*light,pane,mask);
        }
        // Lamplight spills over the paint around occupied decks.
        if(!daylight)c+=paint*vec3(.10,.064,.030);
      }else c*=light;
      if(gloss>0.){
        vec3 mirror=reflect(-ray,n);
        float f=pow(1.-max(0.,dot(ray,n)),5.)*gloss;
        c=mix(c,horizonColor(mirror)*(daylight?.8:1.),f);
        if(daylight)c+=vec3(1.,.93,.8)*sunLight*pow(max(0.,dot(mirror,sunVector)),60.)*.35;
      }
      // Weed and spray keep a dark, wet band just above the sea.
      float splash=smoothstep(.05,1.1,p.y+.22*sin(u*1.7+p.y));
      c*=mix(vec3(.40,.47,.43),vec3(1.),splash);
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
      // Small craft bob and roll on the chop; a liner hardly stirs.
      const lively = Math.min(1, 26 / t.length);
      transform.position.set(t.x, (0.03 + 0.09 * lively) * Math.sin(phase), t.z);
      transform.rotation.set(
        ((0.08 + 0.5 * lively) * Math.cos(phase)) / t.length,
        (-t.angle * Math.PI) / 180,
        ((0.054 + 0.24 * lively) * Math.sin(0.71 * phase)) / t.width,
        "YXZ",
      );
      transform.updateMatrix();
      instances[mesh.count] = t;
      mesh.setMatrixAt(mesh.count, transform.matrix);
      // Restrained colours, without implying an operator or exact livery.
      tint.fromArray(paints[(Math.imul(id, 2654435761) >>> 12) % paints.length]);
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
