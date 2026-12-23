import { snowGLSL } from "./snow.js";
import { assetFetch as fetch } from "./asset-url.js";
import { roofStructure } from "./kaivokatu.js";
import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { daylight } from "./lighting.js";
import { atmosphereGLSL } from "./look.js";
import { sunUniforms, sunlightGLSL, invalidateSun } from "./sunlight.js";

function box(kind, w, bottom, top, d) {
  const g = new T.BoxGeometry(w, top - bottom, d).translate(
    0,
    (top + bottom) / 2,
    0,
  );
  g.setAttribute(
    "part",
    new T.Uint8BufferAttribute(
      new Uint8Array(g.attributes.position.count).fill(kind),
      1,
    ),
  );
  return g;
}
// The flashing overlaps the receiving roof plane. Keep chimney caps level,
// with a deeper skirt to accommodate the steepest accepted roof pitch.
const shapes = [
  mergeGeometries([
    box(0, 1.42, -0.07, 0.06, 0.92),
    box(1, 1.32, 0.06, 0.21, 0.82),
  ]),
  mergeGeometries([
    box(0, 2.1, -0.08, 0.14, 1.28),
    box(2, 1.96, 0.14, 1.02, 1.16),
    box(3, 2, 1.02, 1.09, 1.19),
  ]),
  mergeGeometries([
    box(4, 0.64, -0.42, 0.84, 0.56),
    box(5, 0.78, 0.84, 0.94, 0.72),
  ]),
];
const roofShader = {
  uniforms: { daylight, ...sunUniforms },
  vertexShader: `
   flat varying vec3 pigment;
   attribute float part;
   flat varying float kind;
   varying vec3 p;
   varying vec2 st;
   void main(){
    #ifdef USE_INSTANCING_COLOR
    pigment=instanceColor;
    #else
    pigment=vec3(.225,.247,.251);
    #endif
    kind=part; st=uv;
    vec4 world=modelMatrix*instanceMatrix*vec4(position,1.);
    vec3 anchor=(modelMatrix*instanceMatrix[3]).xyz;
    // Sink below the receiving plane as hardware becomes subpixel.
    world.y-=1.65*smoothstep(430.,750.,length(cameraPosition-anchor));
    p=world.xyz;
    gl_Position=projectionMatrix*viewMatrix*world;
   }`,
  fragmentShader: `
   uniform bool daylight;
   flat varying vec3 pigment;
   flat varying float kind;
   varying vec3 p;
   varying vec2 st;
   ${atmosphereGLSL}
   ${snowGLSL}
   ${sunlightGLSL}
   float line(float d,float w){
    float aa=max(.0001,fwidth(d));
    return (1.-smoothstep(w-.5*aa,w+.5*aa,abs(d)))*(1.-smoothstep(.05,.2,aa));
   }
   void main(){
    vec3 N=normalize(cross(dFdx(p),dFdy(p)));
    vec3 eye=cameraPosition-p;
    float sun=max(0.,dot(N,sunVector))*exposureAt(p,N,1.);
    vec3 base=pigment;
    float spec=0.;
    vec2 uv=st-.5;
    if(kind==1. && N.y>.8){
      float frame=max(max(abs(uv.x),abs(uv.y))>.432?1.:0.,line(uv.x,.023));
      float fresnel=pow(1.-clamp(dot(N,normalize(eye)),0.,1.),4.);
      base=mix(vec3(.188,.283,.354)+vec3(.33,.352,.368)*fresnel,vec3(.484,.49,.48),frame);
      spec=(1.-frame)*.48;
    }else if(kind==2.){
      float louver=.5+.5*cos(st.y*56.55);
      base=vec3(.582,.585,.569);
      if(max(abs(uv.x),abs(uv.y))<.39)base*=.63+.22*louver*(1.-smoothstep(.03,.13,fwidth(st.y)));
    }else if(kind==3.){
      base=vec3(.651,.659,.653);
      if(N.y>.7){
        vec2 q=vec2((abs(uv.x)-.24)*1.68,uv.y);
        float r=length(q);
        float fan=1.-smoothstep(.328,.368,r);
        float grille=cos(76.*r)*(1.-smoothstep(.021,.11,fwidth(r)));
        base=mix(base,vec3(.215,.23,.241)+.09*grille,fan);
      }
    }else if(kind==4.){
      base=mix(vec3(.34,.315,.29),vec3(.565,.497,.428),.5+.45*sin(dot(floor(p.xz),vec2(.52,.38))));
      base*=.62+.38*st.y;
    }else if(kind==5. && N.y>.7){
      base=max(abs(uv.x),abs(uv.y))<.29?vec3(.078,.08,.08):vec3(.40,.389,.362);
    }
    vec3 c=base*(daylight?vec3(.63,.704,.783)+sun*vec3(.52,.44,.37):vec3(.36,.43,.57));
    if(daylight)c+=spec*sun*pow(max(0.,dot(N,normalize(normalize(eye)+sunVector))),28.);
    #ifdef SNOW
    c=snowOn(c,N,daylight?sun:0.,p.xz);
    #endif
    gl_FragColor=vec4(airlight(eye,c),1.);
   }`,
};
// Only the landmark supplies instanceColor. Three caches the active
// instancing layout per material, so keep both variants hot across passes.
const material = new T.ShaderMaterial(roofShader);
const copper = new T.ShaderMaterial(roofShader);

export function kaivokatu() {
  return roofStructure(copper);
}
function batch(records, kind) {
  const mesh = new T.InstancedMesh(shapes[kind], material, records.length);
  const matrix = new T.Matrix4();
  for (let i = 0; i < records.length; i++) {
    const [x, y, z, angle, sx, sz, , scale] = records[i];
    const c = Math.cos(angle) * scale,
      s = Math.sin(angle) * scale;
    const ux = kind === 2 ? 0 : sx * c + sz * s;
    const uz = kind === 2 ? 0 : sz * c - sx * s;
    matrix.set(c, 0, -s, x, ux, scale, uz, y, s, 0, c, z, 0, 0, 0, 1);
    mesh.setMatrixAt(i, matrix);
  }
  mesh.layers.enable(1);
  mesh.computeBoundingSphere();
  const { center, radius } = mesh.boundingSphere;
  const lod = new T.LOD();
  lod.position.copy(center);
  mesh.position.copy(center).multiplyScalar(-1);
  lod.addLevel(mesh, 0);
  lod.addLevel(new T.Group(), radius + 780, 0.03);
  return lod;
}

export async function mountRoofs(entry) {
  if (!/^(?:932[5-8]-474[0-4]|9329-474[45])$/.test(entry.key) || entry.fittings) return;
  const controller = new AbortController();
  const state = (entry.fittings = { controller, groups: [] });
  try {
    const response = await fetch("/roofs/" + entry.key + ".json", {
      signal: controller.signal,
    });
    if (!response.ok) throw Error(response.status);
    const records = await response.json();
    if (controller.signal.aborted) return;
    for (let kind = 0; kind < shapes.length; kind++) {
      const selected = records.filter(
        ([x, , z, , , , type]) =>
          type === kind &&
          !(entry.copper && x > 175 && x < 180 && z > 457 && z < 463),
      );
      if (!selected.length) continue;
      const lod = batch(selected, kind);
      entry.group.add(lod);
      state.groups.push(lod);
    }
    invalidateSun();
  } catch (err) {
    if (!controller.signal.aborted)
      console.warn("Roof details unavailable", err);
  }
}
export function disposeRoofs(entry) {
  const state = entry.fittings;
  if (!state) return;
  state.controller.abort();
  for (const lod of state.groups) {
    lod.removeFromParent();
    lod.children[0].dispose();
  }
  entry.fittings = null;
  invalidateSun();
}
