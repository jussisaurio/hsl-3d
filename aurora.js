import * as T from "three";
import { sky } from "./lighting.js";
import { skyUniforms, waveTime } from "./sky-uniforms.js";

// Northern lights for the simulated clear winter night. Three folded
// curtains hang in the northern sky, so only the pixels they cover cost
// anything. The scene uses x east, z south.
const columns = 120, curtains = 3;

const vertexShader = `
uniform float waveTime;
varying vec3 at;
varying vec3 ray;
void main(){
 // Bearing from north. The folds bunch up but never double back, which
 // would add the light of both layers along a hard edge.
 float s=position.x,k=position.z,t=waveTime*.035+k*2.7;
 float bearing=s*(1.35-.16*k)+.070*sin(s*6.+t)+.020*sin(s*17.-t*1.9)+.34*k-.30;
 float base=.07+.09*k+.09*cos(s*1.7+k)+.035*sin(s*6.-t*.8)+.012*sin(s*19.+t*2.1);
 float reach=.50-.05*k+.10*sin(s*4.+t*.6);
 ray=normalize(vec3(sin(bearing),base+reach*position.y,-cos(bearing)));
 at=position;
 gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*ray*100.,1.);
 gl_Position.z=gl_Position.w*.9999995;
}`;
const fragmentShader = `
uniform float waveTime,strength;
varying vec3 at;
varying vec3 ray;
float hash(float n){return fract(sin(n*91.17)*43758.5453);}
float ripple(float x){float i=floor(x),f=x-i;return mix(hash(i),hash(i+1.),f*f*(3.-2.*f));}
void main(){
 float x=at.x+at.z*3.7,y=at.y,t=waveTime;
 // Soft vertical rays inside broad bands that wake and fade. Each ray
 // reaches its own height.
 float fine=ripple(x*110.+t*.22),wide=ripple(x*31.-t*.10);
 float rays=.16+.34*wide+.50*fine*wide;
 float bands=smoothstep(.12,.80,ripple(x*2.6+t*.030+3.));
 float foot=smoothstep(0.,.07+.05*wide,y);
 float tall=.16+.30*wide+.12*fine;
 float fall=.72*exp(-y/(.45*tall))+.58*exp(-y/(1.35*tall))*foot;
 fall*=foot*(1.-smoothstep(.55,1.,y));
 float ends=1.-smoothstep(.55,1.,abs(at.x));
 vec3 color=mix(vec3(.10,.86,.46),vec3(.20,.62,.55),smoothstep(.10,.34,y));
 color=mix(color,vec3(.56,.30,.86),smoothstep(.22,.62,y));
 float clear=smoothstep(.02,.14,ray.y);
 float dim=1.-.27*at.z;
 gl_FragColor=vec4(color*rays*bands*fall*ends*clear*dim*strength,0.);
}`;

export function aurora(scene) {
  const position = [], index = [];
  for (let k = 0; k < curtains; k++)
    for (let i = 0; i <= columns; i++) {
      const s = (2 * i) / columns - 1, n = position.length / 3;
      position.push(s, 0, k, s, 1, k);
      if (i < columns) index.push(n, n + 1, n + 2, n + 2, n + 1, n + 3);
    }
  const geometry = new T.BufferGeometry();
  geometry.setAttribute("position", new T.Float32BufferAttribute(position, 3));
  geometry.setIndex(index);
  const strength = { value: 0 };
  const mesh = new T.Mesh(geometry, new T.ShaderMaterial({
    uniforms: { waveTime, strength }, vertexShader, fragmentShader,
    transparent: true, depthWrite: false, side: T.DoubleSide, forceSinglePass: true,
    // Adds light and leaves alpha alone, so the harbour's mirror image
    // keeps its own sky behind the reflected glow.
    blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneFactor,
    blendSrcAlpha: T.ZeroFactor, blendDstAlpha: T.OneFactor,
  }));
  mesh.name = "Aurora";
  // The sky comes before everything else that blends. Wires, lamp halos and
  // glass write no depth, so a later cloud would paint over them.
  mesh.renderOrder = -12;
  mesh.frustumCulled = false;
  // The reflection camera draws layer 1.
  mesh.layers.enable(1);
  scene.add(mesh);
  // The photographed dome always holds some cloud. A plain blue texel in its
  // place gives the sky, the stars and the sea the same clear night.
  const clear = new T.DataTexture(new Uint8Array([40, 90, 230, 255]), 1, 1);
  clear.needsUpdate = true;
  const { cloudDome } = skyUniforms;
  let photo;
  return (value) => {
    strength.value = value;
    mesh.visible = value > 0.01;
    // By day the photograph has a share in the picture.
    const night = sky.skyParams.value[0] === 0;
    if (night && cloudDome.value !== clear) { photo = cloudDome.value; cloudDome.value = clear; }
    else if (!night && cloudDome.value === clear) cloudDome.value = photo;
  };
}
