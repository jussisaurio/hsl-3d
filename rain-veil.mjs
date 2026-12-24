import * as T from "three";
import { sky } from "./lighting.js";
import { seenUniforms } from "./wet-street.js";

// The rain beyond the drops that can be told apart: grey sheets that drift
// and sway, on one cylinder around the eye. Whatever stands nearer hides it.
const radius = 48, below = 26, above = 64;
const vertexShader = `
uniform vec2 wind;
varying vec3 at;
varying vec4 place;
void main(){
 vec3 p=vec3(position.x*${radius}.,mix(-${below}.,${above}.,position.y),position.z*${radius}.);
 at=vec3(uv.x,p.y,position.y);
 gl_Position=place=projectionMatrix*vec4(mat3(viewMatrix)*p,1.);
 // Along the wind the sheets hang straight, across it they lean.
 at.z=dot(vec2(-position.z,position.x),wind)/8.;
}`;
const fragmentShader = `
uniform sampler2D noiseMap,seenImage;
uniform float seconds,power,seenReady;
uniform vec3 shade;
varying vec3 at;
varying vec4 place;
float sheet(float turns,float metres,float speed,float off){
 // Whole turns of the texture around the horizon leave no seam.
 vec2 p=vec2(at.x*turns+floor(turns*.5)*off,(at.y+speed*seconds)/metres);
 p.x+=(at.y*at.z)*turns/${(2 * Math.PI * radius).toFixed(2)};
 return texture2D(noiseMap,p).r;
}
void main(){
 float rise=(at.y+${below}.)/${below + above}.;
 float fine=smoothstep(.60,1.,sheet(13.,330.,8.2,.31));
 float finer=smoothstep(.55,1.,sheet(23.,200.,7.1,.17));
 // Gusts carry more of it here, less there.
 float gust=clamp((textureLod(noiseMap,vec2(at.x+.0011*seconds,at.y/900.+.006*seconds),3.).r-.5)*7.+.5,0.,1.);
 float drift=.4+1.1*gust*gust;
 float a=(.050+.42*fine+.30*finer)*drift*smoothstep(0.,.22,rise)*(1.-smoothstep(.6,1.,rise));
 vec3 light=shade;
 // Every drop shows the street behind it, upside down and small.
 if(seenReady>0.)light=mix(light,sqrt(textureLod(seenImage,place.xy/place.w*.5+.5,5.).rgb)*1.25+.03,.72);
 gl_FragColor=vec4(light,a*power);
}`;

export function rainVeil(noise) {
  const sides = 40, position = [], uv = [], index = [];
  for (let i = 0; i <= sides; i++) {
    const a = (i / sides) * 2 * Math.PI;
    for (const y of [0, 1]) { position.push(Math.cos(a), y, Math.sin(a)); uv.push(i / sides, y); }
    if (i < sides) index.push(2 * i, 2 * i + 1, 2 * i + 2, 2 * i + 2, 2 * i + 1, 2 * i + 3);
  }
  const geometry = new T.BufferGeometry();
  geometry.setAttribute("position", new T.Float32BufferAttribute(position, 3));
  geometry.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  geometry.setIndex(index);
  const uniforms = {
    noiseMap: { value: noise }, ...seenUniforms, seconds: { value: 0 }, power: { value: 0 },
    wind: { value: new T.Vector2() }, shade: { value: new T.Vector3() },
  };
  const material = new T.ShaderMaterial({
    uniforms, vertexShader, fragmentShader, transparent: true, depthWrite: false, side: T.DoubleSide, forceSinglePass: true,
  });
  const mesh = new T.Mesh(geometry, material);
  mesh.name = "Rain veil";
  mesh.frustumCulled = false;
  mesh.renderOrder = 898;
  return {
    mesh,
    update(now, amount, wind, shade, altitude) {
      const power = Math.min(1, amount * 1.3) * Math.max(0, Math.min(1, (150 - altitude) / 60));
      mesh.visible = power > 0.01;
      uniforms.seconds.value = (now * 0.001) % 6000;
      uniforms.power.value = power * (0.55 - 0.13 * sky.dayMix.value);
      uniforms.wind.value.copy(wind);
      uniforms.shade.value.copy(shade).multiplyScalar(0.95 - 0.7 * sky.lampMix.value);
    },
    dispose() { geometry.dispose(); material.dispose(); },
  };
}
