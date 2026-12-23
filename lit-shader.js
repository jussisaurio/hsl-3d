import { sky, celestial, sunGLSL } from "./lighting.js";

// Every city material branches on `daylight`. Rather than teach a hundred
// branches about dusk, run the original entry point once per lighting rig.
// Lamps outshine the fading sky before night takes over. The weights are
// uniforms, so a settled day or night takes exactly one pass.
const shared = { ...sky, ...celestial };
const declarations = `
uniform float dayMix,lampMix;
uniform vec3 sunRay,sunLight,skyLight,skyAway,skyGlow,skyZenith,moonRay;
uniform vec4 skyParams;
uniform mat3 starFrame;
bool daylight;
// Direct light that reached the surface, and the amount its material added.
float sunHit,sunUsed;
// Share of the colour that is already reflected or emitted light.
float selfLit;
#define sunVector (daylight?sunRay:${sunGLSL})
// Ground offset of a shadow for each metre of height. Contact shadow cards
// leave room for this much; the depth map carries longer ones.
vec2 sunThrow(){
 vec2 d=-sunRay.xz/max(.04,sunRay.y);
 return d*min(1.,1.3/length(d));
}
`;
const reset = "sunHit=sunUsed=.3;selfLit=0.;";
const entry = /\bvoid\s+main\s*\(\s*(?:void)?\s*\)/g;
const lit = /\b(?:daylight|sunVector|dayMix|lampMix|sunRay|skyLight|sunLight|skyParams|starFrame|moonRay|sunThrow)\b/;

// Fragment colours dissolve directly. Vertex programs dissolve their
// interpolated outputs; positions do not depend on the lighting rig.
function outputs(source) {
  const result = [];
  const plain = source.replace(/\/\/[^\n]*/g, "");
  for (const [, type, names] of
    plain.matchAll(/(?<=^|[;}\n])\s*varying\s+(float|vec[234])\s+([^;]+);/g))
    for (const name of names.split(",")) result.push({ type, name: name.trim() });
  return result;
}

export function litSource(source, stage) {
  if (!lit.test(source)) return source;
  const mains = source.match(entry);
  if (mains?.length !== 1) throw Error("Expected one shader entry point");
  const fields = stage === "fragment"
    ? [{ type: "vec4", name: "gl_FragColor" }] : outputs(source);
  const sums = fields.map(({ type }, i) => `${type} sum${i}=${type}(0.);`).join("");
  const add = stage === "fragment"
    ? `if(daylight)sum0=gl_FragColor;else{
   vec4 lamps=gl_FragColor;
   // Keep the lamp's own hue once it is brighter than the blue dusk.
   float gain=dot(lampMix*lamps.rgb-sum0.rgb,vec3(.3,.6,.1));
   vec3 dusk=mix(max(sum0.rgb,lampMix*lamps.rgb),lamps.rgb,lampMix*smoothstep(-.04,.10,gain));
   sum0=mix(lamps,vec4(dusk,sum0.a),dayMix);
  }`
    : fields.map(({ name }, i) => `sum${i}+=share*${name};`).join("");
  const store = fields.map(({ name }, i) => `${name}=sum${i};`).join("");
  const body = source
    .replace(/uniform\s+bool\s+daylight\s*;|const\s+bool\s+daylight\s*=\s*true\s*;/g, "")
    .replace(/uniform\s+bool\s+daylight\s*,/g, "uniform bool ")
    .replace(entry, "void litMain()");
  return `${declarations}${body}
void main(){
 // Outside twilight the rig is a plain uniform. Skip the loop, which
 // would otherwise hide that from the driver's branch optimizer.
 if(dayMix<=0.||lampMix<=0.){
  daylight=dayMix>0.;
  ${reset}
  litMain();
  return;
 }
 ${sums}
 for(int rig=0;rig<2;rig++){
  float share=rig==0?dayMix:${stage === "fragment" ? "lampMix" : "1.-dayMix"};
  if(share<=0.)continue;
  daylight=rig==0;
  ${reset}
  litMain();
  ${add}
 }
 ${store}
}`;
}

const cache = new Map();
function translate(source, stage) {
  const key = stage + source;
  let result = cache.get(key);
  if (result === undefined) cache.set(key, (result = litSource(source, stage)));
  return result;
}

// Three calls this once for each material and program variant. Its source
// text is part of the program key, so all users must share this function.
export function litCompile(shader) {
  const vertex = translate(shader.vertexShader, "vertex");
  const fragment = translate(shader.fragmentShader, "fragment");
  if (vertex === shader.vertexShader && fragment === shader.fragmentShader) return;
  shader.vertexShader = vertex;
  shader.fragmentShader = fragment;
  Object.assign(shader.uniforms, shared);
}
