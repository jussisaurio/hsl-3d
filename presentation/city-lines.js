import * as T from "three";
import { sky } from "../lighting.js";
import { snowCover } from "../snow.js";
import { touchScreen } from "../device.js";
import { strip, tracks, typeUnit, metresToMm } from "../domain/street-strips.js";

// Tracks and lane marks beyond the end of the street strips. They are drawn as
// a factor on the ground below them, dst*(1+src), so shade, haze and dusk come
// from there and nothing is lit twice. Each line is the share of the pixel that
// it covers, at any height.
const material = new T.ShaderMaterial({
  // Own names: with those of the city's light the shader would be compiled
  // again for dusk.
  uniforms: { byDay: sky.dayMix, whitened: snowCover },
  blending: T.CustomBlending,
  blendSrc: T.DstColorFactor,
  blendDst: T.OneFactor,
  blendSrcAlpha: T.ZeroFactor,
  blendDstAlpha: T.OneFactor,
  depthWrite: false,
  polygonOffset: true,
  polygonOffsetFactor: -1,
  polygonOffsetUnits: -4,
  side: T.DoubleSide,
  vertexShader: `
 attribute vec3 lane;
 flat varying float kind;
 varying vec2 st;
 varying vec3 eye;
 void main(){
  kind=floor(lane.z/${typeUnit}.);
  st=lane.xy;
  vec4 world=modelMatrix*vec4(position,1.);
  eye=cameraPosition-world.xyz;
  gl_Position=projectionMatrix*viewMatrix*world;
 }`,
  fragmentShader: `
 uniform float byDay,whitened;
 flat varying float kind;
 varying vec2 st;
 varying vec3 eye;
 float band(float offset,float radius,float pixel){
  return clamp((radius+.5*pixel-abs(offset))/pixel,0.,min(1.,2.*radius/pixel));
 }
 void main(){
  float range=length(eye),gain;
  vec2 pixel=max(fwidth(st),vec2(.01));
  if(kind==${strip.road}.){
   // Dashes of three metres every seven and a half, then their mean. The
   // strips keep theirs to the end, and the night map has painted its own.
   float dash=band((fract(st.y/7.5)-.5)*7.5,1.55,pixel.y);
   dash=mix(dash,.413,smoothstep(2.5,4.5,pixel.y));
   gain=1.95*dash*band(st.x,.063,pixel.x)*byDay*step(470.,range);
  }else{
   // A rail is as wide as its foot. Sleepers are paler than their ballast.
   // They come in as the ones of the strip settle to plain ballast.
   gain=.7*band(abs(st.x)-${tracks.railway.gauge / 2},.075,pixel.x)+.15*band(st.x,1.25,pixel.x);
   gain*=mix(.55,1.,byDay)*max(smoothstep(.12,.5,max(pixel.x,pixel.y)),smoothstep(300.,460.,range));
  }
  // Haze hides the lines and brightens what they are multiplied with.
  gain*=(1.-.85*whitened)*exp2(-.00022*length(eye.xz));
  gl_FragColor=vec4(gain*vec3(.97,1.,1.04),1.);
 }`,
});

export function mountCityLines(entry, street, index) {
  if (!index?.length) return;
  const geometry = new T.BufferGeometry();
  for (const name of ["position", "lane"]) geometry.setAttribute(name, street.attributes[name]);
  geometry.setIndex(new T.BufferAttribute(index, 1));
  geometry.boundingSphere = street.boundingSphere;
  const mesh = new T.Mesh(geometry, material);
  mesh.name = "City lines";
  // After the strips, which would cover the lines where both show.
  mesh.renderOrder = 1.5;
  mesh.visible = false;
  mesh.position.copy(entry.ground.position);
  entry.group.add(mesh);
  // Tracks come first, see air-lines.js.
  const { lane } = street.attributes;
  let tracksEnd = 0;
  for (let above = index.length / 3; tracksEnd < above;) {
    const middle = (tracksEnd + above) >> 1;
    if (Math.floor(lane.getZ(index[3 * middle]) / typeUnit) === strip.road) above = middle;
    else tracksEnd = middle + 1;
  }
  mesh.userData.tracks = 3 * tracksEnd;
  entry.lines = mesh;
}
// The marks of roads are 13 cm wide. The dark hides them, and they are a fifth of a
// pixel at best on a phone, so both draw the tracks alone.
export function showCityLines(mesh, height, touch = touchScreen) {
  const marks = !touch && sky.dayMix.value > 0, { tracks } = mesh.userData;
  mesh.visible = height > 90 && (marks || tracks > 0);
  mesh.geometry.setDrawRange(0, marks ? Infinity : tracks);
}
