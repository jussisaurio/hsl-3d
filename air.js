import { Matrix3, Vector3, Vector4 } from "three";
import { sky } from "./lighting.js";
import { fieldSize, lightField } from "./light-field.js";
import { lampUniforms } from "./street-irradiance.js";
import { airUniforms, lampAir } from "./finish.js";
import { snowCover } from "./snow.js";

// Light in the air itself. March from the eye to the scene and add what the
// haze scatters towards it: sunlight where the roofs let it through, and the
// lamps of the street. A quarter of the resolution in each direction is enough,
// since the composite picks samples of its own depth.
const own = {
  towardSun: sky.sunRay,
  ...lightField,
  ...lampUniforms,
  toWorld: { value: new Matrix3() },
  eyeAt: { value: new Vector3() },
  // Scattering for each metre: sun, lamps. Then how far lamps are followed.
  thick: { value: new Vector4() },
};
const steps = 7;
// The march takes four phases in a 2x2 pattern. This tent gives each of them
// exactly a quarter, and leaves out what ended at another distance.
export const settleGLSL = `
varying vec2 st;
uniform sampler2D air;
void main(){
 ivec2 at=ivec2(gl_FragCoord.xy),most=textureSize(air,0)-1;
 float here=texelFetch(air,min(at,most),0).a;
 vec3 sum=vec3(0.);
 for(int i=0;i<9;i++){
  ivec2 o=ivec2(i%3,i/3)-1;
  vec4 s=texelFetch(air,clamp(at+o,ivec2(0),most),0);
  sum+=vec3(s.rg,1.)*float((2-abs(o.x))*(2-abs(o.y)))/(.01+abs(s.a-here));
 }
 gl_FragColor=vec4(sum.rg/sum.b,0.,here);
}`;
export const airPass = { uniforms: own, glsl: `
uniform sampler2D cityShade,lampField;
uniform vec4 cityFrame,thick;
uniform vec3 towardSun,eyeAt;
uniform vec2 lampCorner;
uniform mat3 toWorld;
void main(){
 vec2 uv=(floor(st/pixel)+.5)*pixel;
 float d=depthAt(uv);
 vec3 p=positionAt(min(d,.99999994),rayOrigin+vec3(rayScale*(uv*2.-1.),0.));
 float away=length(p);
 vec3 ray=toWorld*(p/away);
 vec2 tile=mod(floor(gl_FragCoord.xy),2.);
 float jitter=(tile.x+2.*abs(tile.x-tile.y)+.5)*.25;
 float sun=0.,lamp=0.;
 if(thick.x>0.&&cityFrame.w>0.){
  float reach=min(away,1300.),before=0.;
  for(int i=0;i<${steps};i++){
   float t=(float(i)+jitter)/${steps}.;
   t*=t;
   vec3 q=eyeAt+ray*reach*t;
   vec2 at=(q.xz-cityFrame.xy)/${fieldSize}.,edge=abs(at-.5);
   float open=max(edge.x,edge.y)<.495?smoothstep(-1.5,1.5,q.y-textureLod(cityShade,at,0.).r):.6;
   float next=(float(i)+1.)/${steps}.;
   next*=next;
   sun+=open*exp(-max(0.,q.y-12.)*.012)*(next-before);
   before=next;
  }
  float forward=max(0.,dot(ray,towardSun));
  sun=1.-exp(-sun*reach*thick.x*(.16+.4*forward*forward+2.*pow(forward,16.)));
 }
 if(thick.y>0.){
  float reach=min(away,thick.z);
  for(int i=0;i<${steps};i++){
   float t=(float(i)+jitter)/${steps}.;
   vec3 q=eyeAt+ray*reach*t;
   vec4 field=textureLod(lampField,(q.xz-lampCorner)/384.,0.);
   if(field.a<.02)continue;
   vec3 to=vec3((field.x/field.a-.5)*36.,field.z/field.a*128.-10.-q.y,(field.y/field.a-.5)*36.);
   // Shades throw the light down.
   float below=smoothstep(-1.2,.6,to.y);
   lamp+=min(1.,4.*field.a)*mix(.12,1.,below)/(.7+.30*dot(to,to));
  }
  lamp=1.-exp(-lamp*reach/${steps}.*thick.y);
 }
 gl_FragColor=vec4(sqrt(sun),sqrt(lamp),0.,log2(max(1.,away))/16.);
}` };

export function aimAir(view) {
  const [, veil] = sky.skyParams.value, [gloom, fog] = sky.weatherAir.value, day = sky.dayMix.value, lamps = sky.lampMix.value;
  const { y } = view.position, sunny = day * (1 - gloom) * Math.min(1, Math.max(0, sky.sunRay.value[1] / 0.02));
  const low = Math.max(0, 1 - y / 260);
  own.thick.value.set(
    sunny * (0.0008 + 0.0014 * veil + 1.2 * fog) * (0.35 + 0.65 * Math.max(0, 1 - y / 900)),
    // While something falls, lamp-air.js knows each lamp.
    lamps * low * (1 - lampAir.airSpan.value.z) * (0.018 + 12 * fog + 0.008 * snowCover.value), 150, 0);
  own.toWorld.value.setFromMatrix4(view.matrixWorld);
  own.eyeAt.value.setFromMatrixPosition(view.matrixWorld);
  const [r, g, b] = sky.sunLight.value;
  airUniforms.airSun.value.set(0.62 * r, 0.56 * g, 0.47 * b);
  airUniforms.airLamp.value.set(1, 0.68, 0.36);
  return own.thick.value.x > 0 || own.thick.value.y > 0;
}
