import { Vector4 } from "three";
import { bore } from "./domain/metro.js";
import { leafFinish, leafShader } from "./domain/metro-leaves.js";
import { bodyLift } from "./domain/vehicle-datum.js";
import { daylight, sky } from "./lighting.js";
import { litCompile } from "./lit-shader.js";

// A train goes into the rock by day while the streets behind it stay light. So
// the inside of the metro has a day of its own, which ends at the mouth.
const own = {
  daylight: { value: false },
  dayMix: { value: 0 },
  lampMix: { value: 1 },
  skyLight: { value: new Float32Array(3) },
  sunLight: { value: new Float32Array(3) },
  skyPower: { value: new Float32Array(3) },
  sunPower: { value: new Float32Array(3) },
};
// Share of the light that still comes in from outside, for eyes that adapt.
const outside = { value: 1 };
// The place of the middle of the train, the share of the tunnel lamps, and
// the metres it moves while a shutter is open.
const tunnelRun = { value: new Vector4() };

// `open` is 1 under the sky and 0 in the rock.
export function lightCabin(open, s, smear) {
  outside.value = open;
  own.daylight.value = daylight.value && open > 0;
  own.dayMix.value = open > 0 ? sky.dayMix.value : 0;
  own.lampMix.value = open > 0 ? sky.lampMix.value : 1;
  for (let i = 0; i < 3; i++) {
    own.skyLight.value[i] = sky.skyLight.value[i] * open;
    own.sunLight.value[i] = sky.sunLight.value[i] * open * open;
    own.skyPower.value[i] = sky.skyPower.value[i] * open ** 2;
    own.sunPower.value[i] = sky.sunPower.value[i] * open ** 4;
  }
  // The place needs no more than its rest within a few lamps.
  tunnelRun.value.set(s % (100 * bore.lamp.every), 1 - open, smear, 0);
}

const { every, side, height } = bore.lamp;
// The lamps of the tunnel in the frame of the cars, where the track runs
// against z. They shine in through the panes and sweep over seats and floor.
const sweep = `
uniform vec4 tunnelRun;
uniform float outside;
vec3 tunnelSweep(vec3 p,vec3 n){
 if(tunnelRun.y<=0.)return vec3(0.);
 float s=tunnelRun.x-p.z;
 vec3 sum=vec3(0.);
 for(int side=0;side<2;side++){
  float shift=side==0?.25:.75,cell=floor(s/${every.toFixed(1)}-shift+.5);
  vec3 l=vec3((side==0?${side.toFixed(2)}:-${side.toFixed(2)})-p.x,${(height - bodyLift).toFixed(3)}-p.y,s-(cell+shift)*${every.toFixed(1)});
  float d2=dot(l,l);
  vec3 d=l*inversesqrt(d2);
  sum+=vec3(1.,.87,.68)*opening(p,d,.05+.05*tunnelRun.z)*(.2+max(0.,dot(n,d)))/(1.+.35*d2);
 }
 return sum*tunnelRun.y;
}
`;
// The build takes the spaces out of shaders, and a part can stand in one for
// every kind of vehicle.
export function swap(text, from, to) {
  const words = from.split(/\s+/).map((word) => word.split(/(\W)/).filter(Boolean).map((part) => part.replace(/[^\w]/g, "\\$&")).join("\\s*"));
  const found = new RegExp(words.join("\\s*"), "g");
  if (text.search(found) < 0) throw Error("A shader of the metro has changed: " + from);
  return text.replace(found, () => to);
}
// Made for mirror images in the sea, this would cut off all that lies below it.
const cut = "if(cameraPosition.y<0. && V.y>cameraPosition.y)discard;";
export const underSea = (fragmentShader) => swap(fragmentShader, cut, "");
// The doors slide in the vertex shader, inside and outside alike.
export const slidingDoors = (vertexShader) => swap(swap(vertexShader, "vec3 p=position,nn=normal;", "vec3 p=position,nn=normal;" + leafShader), "gl_Position=projectionMatrix*seen;", leafFinish + "gl_Position=projectionMatrix*seen;");
function compile(shader) {
  litCompile.call(this, shader);
  Object.assign(shader.uniforms, own);
}
export function tunnelCabin(body, glass) {
  for (const material of [body, glass]) {
    material.fragmentShader = underSea(material.fragmentShader);
    material.vertexShader = slidingDoors(material.vertexShader);
    material.uniforms = { ...material.uniforms, outside, tunnelRun };
    material.onBeforeCompile = compile;
  }
  let text = body.fragmentShader;
  text = swap(text, "vec3 lampSweep(", sweep + " vec3 lampSweep(");
  // Where the day ends, the lamps have reached the strength of the night. How
  // strong they are by day is up to whoever lights the cabins.
  const byDay = /lit\s*=\s*daylight\s*\?[^:;]*?\(\s*(\d*\.\d+)\s*\+\s*2\.4\s*\*\s*seen\s*\)\s*\*\s*lamp/.exec(text)?.[1];
  if (!byDay) throw Error("A shader of the metro has changed: the lamps by day");
  text = swap(text, `(${byDay}+2.4*seen)*lamp`, `(mix(1.55,${byDay},outside)+2.4*seen)*lamp`);
  text = swap(text, "lit+=2.1*lampSweep(cameraPosition-V,p,cn);", "lit+=2.1*(tunnelRun.y>0.?tunnelSweep(p,cn):lampSweep(cameraPosition-V,p,cn));");
  body.fragmentShader = text;
}
