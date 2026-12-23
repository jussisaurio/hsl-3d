import * as T from "three";
import { waveTime } from "./sky-uniforms.js";

// Northern lights for the simulated winter. One folded curtain low in the
// northern sky, so only the pixels it covers cost anything. The scene uses
// x east, z south.
const columns = 96;

// About three simulated nights in ten, the same for everyone who opens the
// link. The evening and the small hours after it belong to one night.
export function auroraNight(ms) {
  const night = Math.floor((ms - 10 * 3600e3) / 86400e3);
  const s = Math.sin(night * 12.9898) * 43758.5453;
  return s - Math.floor(s) < 0.3;
}

const vertexShader = `
uniform float waveTime;
varying vec2 at;
void main(){
 // Bearing from north. The folds bunch up but never double back, which
 // would add the light of both layers along a hard edge.
 float s=position.x,t=waveTime*.05;
 float bearing=s*1.25+.07*sin(s*7.+t)+.02*sin(s*17.-t*1.7)-.15;
 float base=.10+.06*cos(s*2.1)+.022*sin(s*9.+t*1.3);
 float reach=.36+.09*sin(s*5.-t*.8);
 vec3 ray=normalize(vec3(sin(bearing),base+reach*position.y,-cos(bearing)));
 at=vec2(s,position.y);
 gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*ray*100.,1.);
 gl_Position.z=gl_Position.w*.9999995;
}`;
const fragmentShader = `
uniform float waveTime,strength;
varying vec2 at;
float hash(float n){return fract(sin(n*91.17)*43758.5453);}
float ripple(float x){float i=floor(x),f=x-i;return mix(hash(i),hash(i+1.),f*f*(3.-2.*f));}
void main(){
 float x=at.x,y=at.y,t=waveTime;
 // Fine vertical rays inside broad patches that wake and fade.
 float rays=.45+.55*ripple(x*46.+t*.35)*(.6+.8*ripple(x*131.-t*.6));
 float patches=smoothstep(.05,.9,ripple(x*3.4+t*.045+3.));
 float foot=smoothstep(0.,.16+.10*ripple(x*13.),y);
 float fall=exp(-y*(2.3+2.4*ripple(x*31.+t*.2)))*(1.-smoothstep(.6,1.,y));
 float ends=1.-smoothstep(.62,1.,abs(x));
 vec3 color=mix(vec3(.16,.72,.42),vec3(.36,.24,.60),smoothstep(.12,.72,y));
 color+=vec3(.30,.06,.18)*exp(-pow((y-.04)*22.,2.))*patches;
 gl_FragColor=vec4(color*rays*patches*foot*fall*ends*strength*2.4,1.);
}`;

export function aurora(scene) {
  const position = [], index = [];
  for (let i = 0; i <= columns; i++) {
    const s = (2 * i) / columns - 1;
    position.push(s, 0, 0, s, 1, 0);
    if (i < columns) index.push(2 * i, 2 * i + 1, 2 * i + 2, 2 * i + 2, 2 * i + 1, 2 * i + 3);
  }
  const geometry = new T.BufferGeometry();
  geometry.setAttribute("position", new T.Float32BufferAttribute(position, 3));
  geometry.setIndex(index);
  const strength = { value: 0 };
  const mesh = new T.Mesh(geometry, new T.ShaderMaterial({
    uniforms: { waveTime, strength }, vertexShader, fragmentShader,
    transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide,
    forceSinglePass: true,
  }));
  mesh.name = "Aurora";
  // Over the sky, under the weather clouds.
  mesh.renderOrder = 100.2;
  mesh.frustumCulled = false;
  scene.add(mesh);
  return (value) => {
    strength.value = value;
    mesh.visible = value > 0.01;
  };
}
