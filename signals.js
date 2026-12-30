import { skipInMirrors } from "./mirror-cull.js";
import {
  fixture as part,
  signalPlan as cycle,
  signalTick,
  signalStride,
} from "./domain/signal-plan.js";
import { withinDetail } from "./domain/fleet-detail.js";
import * as T from "three";
import { sunUniforms, sunlightGLSL } from "./sunlight.js";
import { atmosphereGLSL } from "./look.js";
import { daylight } from "./lighting.js";
import { alsoHidden } from "./presentation/behind-houses.js";
import { clipSurvey, surveyBounds } from "./survey-view.js";
import { unpackSphere } from "./presentation/tile-vertex.js";

export function signalGeometry({ vertices, index, sphere }) {
  const geo = new T.BufferGeometry(),
    buf = new T.InterleavedBuffer(vertices, signalStride);
  if (sphere) geo.boundingSphere = unpackSphere(sphere);
  geo.setIndex(new T.BufferAttribute(index, 1));
  for (const [name, n, i] of [
    ["position", 3, 0],
    ["normal", 3, 3],
    ["fixture", 4, 6],
  ])
    geo.setAttribute(name, new T.InterleavedBufferAttribute(buf, n, i));
  return geo;
}

export function signals(scene) {
  const junctionTime = { value: 0 };
  const material = new T.ShaderMaterial({
    uniforms: { daylight, junctionTime, ...sunUniforms },
    side: T.DoubleSide,
    vertexShader: `
  attribute vec4 fixture;
  varying vec4 lamp;
  varying vec3 vNormal,world;
  void main(){
    lamp=fixture;world=position;vNormal=normal;
    gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
    // Nobody sees a lens from behind. It is flat, so all its corners agree.
    float k=floor(fixture.x+.5);
    bool lens=${[part.red, part.amber, part.green, part.wait, part.walk, part.tramStop, part.tramReady, part.tramGo].map((k) => `k==${k}.`).join("||")};
    if(lens&&dot(normal,cameraPosition-position)<=0.)gl_Position=vec4(2.,2.,2.,1.);
  }`,
    fragmentShader: `
  uniform bool daylight;
  uniform float junctionTime;
  varying vec4 lamp;
  varying vec3 vNormal,world;
  ${sunlightGLSL}
  ${atmosphereGLSL}
  float link(vec2 p,vec2 a,vec2 b){
    vec2 d=b-a;
    return length(p-a-d*clamp(dot(p-a,d)/dot(d,d),0.,1.));
  }
  float person(vec2 p,float walk){
    float torso=link(p,vec2(0.,.32),vec2(.01,-.13))-.132;
    float head=length(p-vec2(.0,.56))-.148;
    float arms=link(vec2(abs(p.x),p.y),vec2(.09,.28),vec2(.215+.13*walk,-.07+.06*walk))-.063;
    float legs=link(vec2(abs(p.x),p.y),vec2(.056,-.12),vec2(.091+.27*walk,-.65))-.081;
    return min(min(torso,head),min(arms,legs));
  }
  void main(){
    vec3 n=normalize(vNormal),eye=cameraPosition-world;
    float k=floor(lamp.x+.5),d=length(eye);
    bool hood=k>=${part.hood}.;
    if(hood)k-=${part.hood}.;
    float shade=daylight?exposureAt(world,n,1.):0.;
    float light=daylight?.59+.54*max(0.,dot(n,sunVector))*shade+.11*n.y:.24+.13*n.y;
    vec3 c=k==${part.metal}.?vec3(.49,.53,.55):k==${part.trim}.?vec3(.87,.86,.81):k==${part.button}.?vec3(.91,.594,.056):vec3(.093,.116,.135);
    if(hood)c=vec3(.093,.116,.135);
    c*=light;
    if(k==${part.metal}.)c+=.21*shade*pow(max(0.,dot(normalize(eye),reflect(-sunVector,n))),26.);
    bool tram=k==${part.tramStop}.||k==${part.tramReady}.||k==${part.tramGo}.;
    bool pedestrian=k==${part.wait}.||k==${part.walk}.;
    bool motor=k==${part.red}.||k==${part.amber}.||k==${part.green}.;
    if(motor||tram||pedestrian){
      const float period=float(${cycle.period});
      bool side=lamp.y<0.;
      float t=mod(junctionTime-abs(lamp.y)-(side?float(${cycle.sideStart}):0.),period);
      float stop=side?float(${cycle.sideGreen}):float(${cycle.mainGreen});
      bool red=t>=stop+float(${cycle.amber});
      bool amber=(t>=stop&&!red)||t>period-float(${cycle.ready});
      bool go=t>=stop+float(${cycle.pedestrianDelay})&&t<period-float(${cycle.pedestrianClearance});
      bool on=k==${part.red}.||k==${part.tramStop}.?red:k==${part.amber}.||k==${part.tramReady}.?amber:pedestrian?(k==${part.walk}.?go:!go):t<stop;
      vec3 tint=tram?vec3(1.,.959,.86):k==${part.red}.||k==${part.wait}.?vec3(1.,.061,.014):k==${part.amber}.?vec3(1.,.588,.013):vec3(.025,.96,.548);
      if(hood){
        // The burning lens colours the inside of its own visor.
        if(on&&!gl_FrontFacing)c+=tint*(daylight?.20:.55)*exp(-1.35*(lamp.z+1.175));
      }else{
      vec2 p=lamp.zw/1.06;
      float near=1.-smoothstep(15.,52.,d);
      float icon=1.;
      if(pedestrian)icon=1.-smoothstep(-.063,.063,person(p,k==${part.walk}.?1.:0.));
      if(k==${part.tramReady}.)icon=1.-smoothstep(.059,.16,abs(p.y));
      if(k==${part.tramGo}.)icon=1.-smoothstep(.059,.16,abs(p.x));
      if(k==${part.tramStop}.){
        vec2 q=p*sign(p.y);
        icon=1.-smoothstep(.07,.17,abs(length(q-vec2(0.,.306))-.297)+step(.105,q.x)*step(.32,q.y));
      }
      float grille=.89+.11*cos(54.*p.x)*cos(54.*p.y)*near;
      // Domed glass: a hot centre when lit, a sky glint when not.
      float bowl=dot(p,p);
      c=vec3(.028,.034,.038)+.075*tint*(1.-.6*bowl);
      vec2 g=p-vec2(-.30,.46);
      c+=(daylight?vec3(.34,.40,.46):vec3(.05,.06,.08))*exp(-9.*dot(g,g))*near;
      if(on)c+=tint*mix(1.,icon,near)*grille*(1.22-.42*bowl)*(daylight?1.62:2.7);
      }
    }
    #ifdef SNOW
    c=snowCap(c,eye);
    #endif
    gl_FragColor=vec4(airlight(eye,c),1.);
  }`,
  });

  // Animated lights must stay outside the cached terrain pass. Their
  // lifetime still belongs to the exact tile generation that published them.
  const batches = new Map();
  function register(entry, packet) {
    const batch = batches.get(entry);
    batch?.prepared?.geometry.dispose();
    if (packet) {
      batches.set(entry, { packet });
      return;
    }
    const mesh = batch?.mesh;
    batches.delete(entry);
    if (mesh) {
      try {
        scene.remove(mesh);
        alsoHidden.delete(mesh);
      } finally {
        mesh.geometry.dispose();
      }
    }
  }
  function build(packet) {
    const mesh = new T.Mesh(signalGeometry(packet), material);
    // One mast after the other, so the pieces of the list are junctions.
    clipSurvey(mesh, surveyBounds(packet.vertices, signalStride, packet.index), undefined, true);
    return mesh;
  }
  function ensure(batch) {
    if (!batch.mesh) {
      const mesh = batch.prepared ?? build(batch.packet);
      batch.prepared = undefined;
      alsoHidden.add(mesh);
      mesh.layers.enable(1);
      skipInMirrors(mesh);
      mesh.visible = false;
      batch.mesh = mesh;
      scene.add(mesh);
    }
    return batch.mesh;
  }
  function update(x, z, distance, clock) {
    junctionTime.value = signalTick(clock);
    for (const batch of batches.values()) {
      const active = batch.mesh?.visible;
      const visible =
        withinDetail(distance, 495, active, 50) &&
        withinDetail(
          distanceToSites(batch.packet.bounds, x, z),
          350,
          active,
          55,
        );
      if (visible) ensure(batch).visible = true;
      else if (batch.mesh) batch.mesh.visible = false;
    }
  }
  // At most one nearby tile in an idle turn. Keep it off scene until
  // a warm request or a visible draw. Retire it with its tile generation.
  function prepare(x, z, send) {
    for (const batch of batches.values()) {
      if (!batch.mesh && !batch.prepared && distanceToSites(batch.packet.bounds, x, z) < 350) {
        batch.prepared = build(batch.packet);
        send?.(batch.prepared);
        return;
      }
    }
  }
  function warm(x, z, prime) {
    for (const batch of batches.values()) {
      if (batch.mesh || distanceToSites(batch.packet.bounds, x, z) > 700)
        continue;
      prime(ensure(batch));
    }
  }
  return { register, update, prepare, warm };
}

function distanceToSites({ minX, minZ, maxX, maxZ }, x, z) {
  return Math.hypot(
    Math.max(minX - x, 0, x - maxX),
    Math.max(minZ - z, 0, z - maxZ),
  );
}
