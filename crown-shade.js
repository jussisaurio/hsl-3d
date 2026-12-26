import * as T from "three";
import { drawOrder } from "./domain/draw-order.js";
import { season } from "./lighting.js";
import { shrub } from "./domain/foliage-atlas.js";

// What a tree takes from the sun, drawn from above into the shadow map of the
// city (city-light.js). Each tree covers the strip its shadow falls on. Above
// every spot of it the sun crosses the crown between two heights, so a wall
// is shaded where the shadow meets it and lit below. The colours add up:
// nothing, optical depth, and that depth times the middle and half height.
export const crownLayer = 3;
export const crownRay = { value: [0, 1, 0] };
const card = new T.PlaneGeometry(1, 1);
card.deleteAttribute("uv");
card.deleteAttribute("normal");
const material = new T.ShaderMaterial({
  uniforms: { season, crownRay },
  depthTest: false, depthWrite: false, transparent: true, side: T.DoubleSide, forceSinglePass: true,
  blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneFactor,
  blendSrcAlpha: T.OneFactor, blendDstAlpha: T.OneFactor,
  vertexShader: `
uniform vec2 season;uniform vec3 crownRay;
varying vec2 at;
flat varying vec4 crown;
flat varying vec3 sun;
flat varying float depth;
void main(){
 vec3 center=(modelMatrix*instanceMatrix)[3].xyz;
 float r=length(instanceMatrix[0].xyz),h=instanceMatrix[1].y,genus=floor(instanceColor.z);
 float level=max(.001,length(crownRay.xz)),slope=max(.06,crownRay.y)/level;
 vec2 away=-crownRay.xz/level;
 // Seen from the sun the crown is this high, measured along a wall.
 float tall=sqrt(r*r*slope*slope+h*h);
 bool needles=genus==4.||genus==12.||genus==15.||genus==17.||genus==18.;
 depth=needles?2.4:mix(.45,2.2,season.x);
 crown=vec4(center.y,r,tall,slope);
 // As far as the ground, with some room for a street that falls away.
 float reach=min(140.,(h*1.143+tall+3.)/slope);
 at=vec2(mix(-r,reach,position.x+.5),position.y*2.*r);
 vec2 p=center.xz+away*at.x+vec2(-away.y,away.x)*at.y;
 sun=vec3(p,0.);
 gl_Position=center.y<-50.||genus==${shrub}.?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(p.x,0.,p.y,1.);
}`,
  fragmentShader: `
varying vec2 at;
flat varying vec4 crown;
flat varying vec3 sun;
flat varying float depth;
void main(){
 float s=at.y/crown.y,core=sqrt(max(0.,1.-s*s));
 // Leaves let light through in patches. The same patches lie along the ray.
 float patches=.72+.5*sin(at.y*3.1+crown.x*7.)*sin(at.x*1.3+crown.y*9.)+.28*sin(at.x*2.7+at.y*1.9);
 float tau=depth*core*patches*smoothstep(-crown.y,.3*crown.y,at.x);
 gl_FragColor=vec4(0.,1.,crown.x-at.x*crown.w,crown.z*core)*vec4(0.,vec3(max(0.,tau)));
}`,
});
// One tree like all others, to have the program built before a tile needs it.
export function crownSample() {
  const mesh = new T.InstancedMesh(card, material, 1);
  mesh.renderOrder = drawOrder.crownShade;
  mesh.setColorAt(0, new T.Color());
  mesh.frustumCulled = false;
  return mesh;
}
export function crownShade(far) {
  const mesh = new T.InstancedMesh(card, material, 0);
  mesh.renderOrder = drawOrder.crownShade;
  mesh.count = far.count;
  mesh.instanceMatrix = far.instanceMatrix;
  mesh.instanceColor = far.instanceColor;
  mesh.layers.set(crownLayer);
  // A long shadow reaches the map from a tree that stands outside of it.
  mesh.boundingSphere = far.boundingSphere.clone();
  mesh.boundingSphere.radius += 110;
  return mesh;
}
