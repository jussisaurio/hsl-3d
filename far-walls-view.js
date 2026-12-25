import * as T from "three";
import { highest, surfaces } from "./far-walls.js";
import { tileSize } from "./domain/grid.js";
import { atmosphereGLSL } from "./look.js";
import { warmup } from "./presentation/warmup-state.js";
import { clothGLSL } from "./roof-engine.js";
import { sunlightGLSL, sunUniforms } from "./sunlight.js";
import { clipSurvey } from "./survey-view.js";

// The houses of a sheet once a pixel covers more than this many metres of the
// nearest one: storeys are then about three pixels high. See far-walls.js.
export const coarse = 1.1;
// So that a camera that stands still at the border does not go to and fro.
const back = .93;

const vertexShader = `
attribute vec2 rise;
attribute vec4 paint,plane;
flat varying vec4 wallPaint,wallPlane;
varying vec4 place;
void main(){
 vec4 at=modelMatrix*vec4(position,1.);
 place=vec4(at.xyz,rise.y*${highest}.);wallPaint=paint;wallPlane=plane;
 gl_Position=projectionMatrix*viewMatrix*at;
}`;
const is = (name) => `abs(kind-${surfaces[name]}.)<.5`;
const fragmentShader = `
uniform sampler2D horizon,grain;
uniform vec2 origin;
uniform bool daylight;
uniform vec4 rooms;
flat varying vec4 wallPaint,wallPlane;
varying vec4 place;
${atmosphereGLSL}
${sunlightGLSL}
${clothGLSL}
float lightHash(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
void main(){
 vec3 world=place.xyz,eye=cameraPosition-world,view=normalize(eye);
 vec3 n=normalize(wallPlane.xyz)*(gl_FrontFacing?1.:-1.),albedo=wallPaint.rgb,c;
 float kind=floor(wallPlane.w*127.+.5),up=place.w;
 vec2 field=textureLod(horizon,(world.xz-origin+1.6*n.xz)/${tileSize}.,0.).rg;
 float blocker=field.r*255.,facing=max(dot(n,sunVector),0.);
 sunCoarse=true;
 float exposure=(.04+.96*exposureAt(world,n,smoothstep(-1.5,2.,world.y+2.-blocker)))*step(1e-6,facing);
 float ambient=1.-.19*smoothstep(0.,18.,blocker-world.y);
 vec3 ray=reflect(-view,n);
 if(kind<2.5){
   // Walls. The colour holds paint and frames, the fourth number the glass.
   float shade=mix(.80,1.,smoothstep(0.,1.1,up))*mix(.74,1.,smoothstep(0.,4.5,up));
   float fresnel=.045+.955*pow(1.-clamp(dot(view,n),0.,1.),5.);
   bool polished=${is("polished")};
   vec3 heaven=mix(horizonColor(ray)*(daylight?.92:.75),daylight?vec3(.33,.50,.74)*skyLight:vec3(.05,.075,.14),smoothstep(.05,.75,ray.y));
   if(daylight){
     vec3 light=vec3(.57,.644,.754)*ambient*shade+vec3(.150,.122,.085)*exp(-up*.11)+vec3(.68,.57,.41)*facing*exposure;
     vec3 room=polished?vec3(.145,.150,.146):vec3(.19,.19,.18);
     vec3 mirror=mix(vec3(.38,.365,.335)*skyLight,heaven,smoothstep(-2.5,3.5,up+26.*ray.y-13.));
     c=albedo*light+wallPaint.a*mix(room*.92,mirror,min(1.,(polished?.28:.14)+.75*fresnel));
   }else{
     float high=max(0.,up-4.);
     vec3 spill=vec3(1.12,.64,.29)*field.g/(1.+.022*high*high)+vec3(.125,.088,.058);
     c=(albedo+.03)*vec3(.205,.198,.232)*ambient+albedo*spill;
     // One light stands for a group of rooms at least a pixel wide, as in farFacade.
     vec2 p=vec2(dot(world.xz,normalize(vec2(-n.z,n.x)+1e-5)),up),px=max(fwidth(p),vec2(.05)),cell=vec2(3.,3.3);
     cell*=exp2(max(vec2(0.),ceil(log2(1.4*px/cell))));
     vec3 id=vec3(floor(p/cell),floor(dot(world.xz,n.xz)*.1));
     float bright=lightHash(id);
     c+=wallPaint.a*mix(vec3(1.,.60,.27),vec3(1.,.83,.60),lightHash(id+17.))*(.06+3.*pow(bright,7.)*(.4+(kind>.5?rooms.z:rooms.y)));
   }
 }else if(${is("plain")}){
   c=albedo*(daylight?vec3(.62,.70,.82)*ambient+vec3(.68,.57,.41)*facing*exposure:vec3(.42,.56,.94));
 }else{
   vec2 at=world.xz/9.;
   albedo*=1.+.15*cloth(at,dFdx(at),dFdy(at));
   float slant=1.-clamp(dot(view,n),0.,1.);
   if(${is("glass")}){
     float fresnel=.10+.9*pow(slant,4.);
     vec3 room=daylight?vec3(.10,.135,.15)*skyLight:vec3(.86,.56,.27)*.54*step(.1,albedo.b);
     vec3 sky=mix(horizonColor(ray),daylight?vec3(.36,.53,.75)*skyLight:vec3(.05,.075,.14),clamp(ray.y,0.,1.));
     c=mix(mix(room,sky,daylight?.35+.65*fresnel:fresnel*.7),vec3(.62,.64,.65)*(daylight?vec3(.62,.70,.82)*ambient+vec3(.68,.57,.41)*facing*exposure:vec3(.17,.23,.37)),.12);
   }else if(daylight){
     float gloss=${is("steel")}?.26:.06;
     c=albedo*(vec3(.60,.685,.81)*(.90+.14*n.y)*ambient+vec3(.70,.585,.42)*facing*exposure);
     c+=gloss*vec3(1.,.88,.68)*.8*exposure*pow(max(0.,dot(n,normalize(sunVector+view))),${is("steel")}?40.:14.);
     c+=gloss*.42*pow(slant,4.)*horizonColor(ray);
   }else c=(albedo+.04)*vec3(.255,.245,.290)*(.80+.24*n.y)*ambient;
 }
 #ifdef SNOW
 c=snowOn(c,n,eye);
 #endif
 gl_FragColor=vec4(airlight(eye,c),1.);
}`;

// near: the mesh of the full form, whose clusters and place this one shares.
export function farMesh(near, { indices, place, colour, facing, size }, boxes, material) {
  const geometry = new T.BufferGeometry(), places = new T.InterleavedBuffer(place, 4);
  geometry.setIndex(new T.BufferAttribute(indices, 1));
  geometry.setDrawRange(0, indices.length);
  geometry.setAttribute("position", new T.InterleavedBufferAttribute(places, 3, 0, true));
  geometry.setAttribute("rise", new T.InterleavedBufferAttribute(places, 2, 2, true));
  geometry.setAttribute("paint", new T.BufferAttribute(colour, 4, true));
  geometry.setAttribute("plane", new T.BufferAttribute(facing, 4, true));
  geometry.boundingBox = new T.Box3(new T.Vector3(), new T.Vector3(1, 1, 1));
  geometry.boundingSphere = geometry.boundingBox.getBoundingSphere(new T.Sphere());
  const mesh = new T.Mesh(geometry, material), { min } = near.geometry.boundingBox;
  // Corners are steps of a box. Whatever draws them, the shadow of the sun as well, needs only the matrix.
  mesh.position.copy(min);
  mesh.scale.set(...size);
  mesh.layers.mask = near.layers.mask;
  mesh.visible = false;
  mesh.raycast = () => {};
  const low = min.toArray();
  clipSurvey(mesh, Float32Array.from(boxes, (at, i) => (at - low[i % 3]) / size[i % 3]), undefined, true);
  // A landmark that takes over folds triangles of the full form together, see landmarks.js.
  const fold = near.geometry.userData.folded = (all) => {
    for (let i = 0; i < all.length; i += 3) if (all[i] === all[i + 1] && all[i] === all[i + 2]) indices[i + 1] = indices[i + 2] = indices[i];
    geometry.index.needsUpdate = true;
  };
  // Some may stand already.
  fold(near.geometry.index.array);
  return mesh;
}
export const farMaterial = ({ daylight, rooms, grain, horizon, origin }) =>
  new T.ShaderMaterial({ vertexShader, fragmentShader, side: T.DoubleSide, uniforms: { daylight, rooms, grain, horizon, origin, ...sunUniforms } });

// Shows each sheet in one of its forms. pixel: metres that a pixel covers one
// metre away. A form the card cannot draw yet stays away, and the other stands.
const ready = new WeakSet(), asked = new WeakSet(), eye = new T.Vector3();
function drawable(mesh, renderer) {
  if (!warmup.complete || ready.has(mesh) || renderer.knows?.(mesh)) return true;
  if (!asked.has(mesh)) {
    asked.add(mesh);
    warmup.rehearsed([mesh], () => ready.add(mesh));
  }
  return ready.has(mesh);
}
export function chooseForms(entry, camera, pixel, renderer) {
  if (!entry.far) return;
  eye.setFromMatrixPosition(camera.matrixWorld);
  for (const [i, far] of entry.far.entries()) {
    const near = entry.city[i], reach = near.geometry.boundingBox.distanceToPoint(eye) * pixel;
    const wanted = reach > (far.visible ? back * coarse : coarse);
    if (wanted === far.visible || !drawable(wanted ? far : near, renderer)) continue;
    far.visible = wanted;
    near.visible = !wanted;
  }
}
