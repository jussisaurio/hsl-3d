import { ShaderMaterial, Vector2, Vector3, CustomBlending, NormalBlending, OneFactor, ZeroFactor } from "three";
import { daylight, inTwilight, sky, celestial, sunGLSL } from "./lighting.js";
import { curve } from "./domain/daylight.js";
import { snowCover, snowing, snowKit } from "./snow.js";
import { lightField, lightFieldGLSL } from "./light-field.js";
import { cloudGround, cloudSunGLSL } from "./cloud-sky.js";

// Every city material branches on `daylight`. A settled day or night keeps
// that branch on a plain uniform. In twilight a second program runs the
// original entry point once per lighting rig and combines the results, so
// a hundred branches need not learn about dusk.

// ?no-ao and the like leave out single parts of the light, to time them.
export const cut = (part) => globalThis.location?.search.includes("no-" + part);
// Moving views may draw fewer pixels than they show. Scale every footprint
// by that share, so filters and level of detail follow the shown pixel and
// a facade does not change when the view settles.
export const detailScale = { value: 1 };
// The same as a bias for mipmaps. Moving things are not collected over many
// drawings, so they keep a scale of their own.
const detailBias = { value: 0 }, ownScale = { value: 1 }, ownBias = { value: 0 };
export function setDetail(scale, own = scale) {
  detailScale.value = scale;
  detailBias.value = Math.log2(scale);
  ownScale.value = own;
  ownBias.value = Math.log2(own);
}

// The city is drawn with a small shift that changes every time, and collected
// over many drawings. A material with `defines: { MOVES: 1 }` belongs to
// something that moves by itself: it takes the shift back (x and y, in clip
// space) and leaves no alpha (z is 0) to say so. See temporal.js.
export const ownMotion = { value: new Vector3(0, 0, 1) };
// Trees stand still while their image is collected, or the average would smear
// their twigs. x counts the seconds they stood, y the drawings and is zero when
// nothing is collected.
export const calm = { value: new Vector2() };
// The card spreads coverage in a pattern that stays with the pixels, and so would
// stay in the average. Round to its four samples with a noise that changes.
export const coveredGLSL = `
uniform vec2 calm;
float covered(float a){
 if(calm.y<.5)return a;
 return floor(clamp(a,0.,1.)*4.+fract(52.9829189*fract(dot(gl_FragCoord.xy+calm.y*5.588238,vec2(.06711056,.00583715)))))*.25;
}
`;
// Leaves add their share to the alpha of the samples that they cover, instead of
// leaving only that there. Over the empty ground of the kept picture a covered
// sample is full then, and the average of the four tells what the sky may fill.
// See aerial-cache.js. From the first drawing on, so no pipeline is built twice.
function fillAlpha(shader, material) {
  if (!material || material.transparent || shader.defines?.MOVES) return;
  // The card rounds up, the faintest leaf covers one sample whole. Say so.
  if (material.alphaToCoverage)
    shader.fragmentShader = shader.fragmentShader.replace(entry, "void leafMain()") + "\nvoid main(){leafMain();gl_FragColor.a=gl_FragColor.a>.002?max(gl_FragColor.a,.25):0.;}";
  if (material.alphaToCoverage && material.blending === NormalBlending)
    Object.assign(material, { blending: CustomBlending, blendSrc: OneFactor, blendDst: ZeroFactor, blendSrcAlpha: OneFactor, blendDstAlpha: OneFactor }).userData.fills = true;
  else if (!material.alphaToCoverage && material.userData.fills) {
    // A device without samples cuts the leaves out.
    material.blending = NormalBlending;
    material.userData.fills = false;
  }
}
// A shader cannot do that where alpha means coverage. temporal.js blends these.
export const coverage = new Set();
export function moving(shader, material) {
  const covers = material?.transparent || material?.alphaToCoverage;
  if (covers) coverage.add(material);
  fillAlpha(shader, material);
  if (!shader.defines?.MOVES) return;
  const wrap = (source, line) =>
    "uniform vec3 ownMotion;\n" + source.replace(entry, "void ownMain()") + `\nvoid main(){ownMain();${line}}`;
  shader.vertexShader = wrap(shader.vertexShader, "gl_Position.xy-=ownMotion.xy*gl_Position.w;");
  if (!covers) shader.fragmentShader = wrap(shader.fragmentShader, "gl_FragColor.a*=ownMotion.z;");
  // Light that is only added covers nothing. A trace of cover makes it known.
  else if (material.blending === CustomBlending && material.blendSrc === OneFactor)
    shader.fragmentShader = wrap(shader.fragmentShader,
      "gl_FragColor.a=max(gl_FragColor.a,(1.-ownMotion.z)*.07*smoothstep(.002,.02,max(gl_FragColor.r,max(gl_FragColor.g,gl_FragColor.b))));");
  shader.uniforms.ownMotion = ownMotion;
  shader.uniforms.detailScale = ownScale;
  shader.uniforms.detailBias = ownBias;
}

const shared = { daylight, ...sky, ...celestial, ...lightField, ...cloudGround, snowCover, detailScale, detailBias };
const declarations = `
uniform float dayMix,lampMix;
uniform vec3 sunRay,sunLight,skyLight,sunPower,skyPower,skyAway,skyGlow,skyZenith,moonRay;
uniform vec4 skyParams;
uniform vec2 sunSide,weatherAir;
uniform mat3 starFrame;
// Direct light that reached the surface, and the amount its material added.
float sunHit=.3,sunUsed=.3;
// Shade and sun as every material paints them by day. streetLight() takes them out
// again and puts in the light of the hour, so no material may have its own.
#define skyTone vec3(.62,.70,.82)
#define sunTone vec3(.68,.57,.41)
// The ground is painted as in full sun, which makes the sum of both 1.
#define groundUsed .56
#define groundShade vec3(.62,.69,.78)
// Share of the colour that is already reflected or emitted light.
float selfLit=0.;
// Share that is a lit window or lantern at night. At dusk these come on first.
float lampLit=0.;
#define sunVector (daylight?sunRay:${sunGLSL})
// The one tone for everything outdoors, from streets to vehicles. By day the
// brightest channel carries the others with it. Each by itself, every sunlit
// plaster would turn to the same cream.
vec3 shown(vec3 c){
 ${cut("tone") ? "return c;" : ""}
 if(daylight){
  // onScreen() of domain/daylight.js, one factor for all channels.
  float peak=max(c.r,max(c.g,c.b)),steep=${curve.map((v) => v.toFixed(1)).join("+peak*(")}));
  return c*(steep/(1.+peak*steep));
 }
 c=max(vec3(.008),c*vec3(1.065,1.072,1.14)-vec3(.013,.011,.008));
 // Amber lamps over blue skylight sum to magenta in display colour.
 // Real eyes and film both read that mixture as neutral stone.
 c.g+=.62*min(max(0.,.5*(c.r+c.b)-c.g),.096*(c.r+c.g+c.b));
 vec3 over=max(c-.78,0.);
 return c-over+over/(1.+over*4.4);
}
// Ground offset of a shadow for each metre of height. Cards are sized from
// it, so it stops at a sun 14 degrees high. sunThrown() then fades what falls
// short of its true length. Without a sun there is nothing to leave room for.
const float longThrow=4.;
vec2 sunThrow(){
 if(dayMix<=0.)return vec2(1e-4,0.);
 vec2 d=-sunRay.xz/max(.04,sunRay.y);
 return d*min(1.,longThrow/length(d));
}
float sunThrown(){return min(1.,longThrow*max(.04,sunRay.y)/length(sunRay.xz));}
`;
// Share of the sky a surface faces, from its true geometric normal. A vertex
// has no neighbours to measure, so it counts as a wall.
const facing = {
  vertex: `uniform vec4 cityFrame;
vec3 facingOf(vec3 eye){return vec3(0.);}
float treeSun=1.,skyward=0.;
float citySun(vec3 p,vec3 n,float outside){return outside;}
vec4 cityLight(vec3 p,vec3 n){return vec4(0.,0.,0.,1.);}
vec4 bounced(vec3 p,vec3 n){return vec4(0.);}
`,
  fragment: `vec3 facingOf(vec3 eye){
 vec3 n=cross(dFdx(eye),dFdy(eye));
 return n*(dot(n,eye)<0.?-1.:1.)/max(1e-9,length(n));
}
${lightFieldGLSL}
uniform float detailScale,detailBias;
#undef texture2D
#define texture2D(image,at) texture(image,at,detailBias)
#define dFdx(x) (detailScale*dFdx(x))
#define dFdy(x) (detailScale*dFdy(x))
#define fwidth(x) (detailScale*fwidth(x))
`,
};
const reset = "sunHit=sunUsed=.3;selfLit=lampLit=0.;";
const entry = /\bvoid\s+main\s*\(\s*(?:void)?\s*\)/g;
const lit = /\b(?:daylight|sunVector|dayMix|lampMix|sunRay|skyLight|sunLight|skyParams|sunSide|starFrame|moonRay|sunThrow|sunThrown)\b/;

// Fragment colours dissolve directly. Vertex programs dissolve their
// interpolated outputs; positions do not depend on the lighting rig.
// One declared inside #ifdef keeps that condition wherever it is summed.
function outputs(source) {
  const result = [], within = [];
  const plain = source.replace(/\/\/[^\n]*/g, "");
  for (const [, directive, condition, type, names] of
    plain.matchAll(/(?<=^|\n)[ \t]*#(if\w*|else|endif)\b([^\n]*)|(?<=^|[;}\n])\s*varying\s+(float|vec[234])\s+([^;]+);/g)) {
    if (directive === "endif") within.pop();
    else if (directive === "else") {
      const last = within.pop();
      within.push(last.startsWith("#ifdef") ? last.replace("#ifdef", "#ifndef") : last.replace("#ifndef", "#ifdef"));
    } else if (directive) within.push(`#${directive}${condition}`.trim());
    else for (const name of names.split(",")) result.push({ type, name: name.trim(), within: [...within] });
  }
  return result;
}
const guarded = (fields, line) => fields.map((field, i) => {
  const { within = [] } = field;
  return within.length ? `\n${within.join("\n")}\n${line(field, i)}${"\n#endif".repeat(within.length)}\n` : line(field, i);
}).join("");

export function litSource(source, stage, dusk = false, extra = "") {
  if (!lit.test(source)) return source;
  // What the library declares must not stand in the program a second time.
  const twice = [...extra.matchAll(/^uniform \w+ \w+;$/gm)].map(([line]) => line);
  const body = twice.reduce((text, line) => text.replaceAll(line, ""), source)
    .replace(/uniform\s+bool\s+daylight\s*;|const\s+bool\s+daylight\s*=\s*true\s*;/g, "")
    .replace(/uniform\s+bool\s+daylight\s*,/g, "uniform bool ");
  const rig = declarations + cloudSunGLSL(stage) + facing[stage] + extra;
  // A vertex program that never asks which rig is on has nothing to dissolve.
  if (!dusk || (stage === "vertex" && !/\b(?:daylight|sunVector)\b/.test(source)))
    return "uniform bool daylight;" + rig + body;
  const mains = source.match(entry);
  if (mains?.length !== 1) throw Error("Expected one shader entry point");
  const fields = stage === "fragment"
    ? [{ type: "vec4", name: "gl_FragColor" }] : outputs(source);
  const sums = guarded(fields, ({ type }, i) => `${type} sum${i}=${type}(0.);`);
  // Lanterns and lit windows show against the dusk before the light they throw does.
  const day = stage === "fragment" ? "sum0=gl_FragColor;" : guarded(fields, ({ name }, i) => `sum${i}=dayMix*${name};`);
  const lamps = stage === "fragment"
    ? `{
   vec4 lamps=gl_FragColor;
   // Keep the lamp's own hue once it is brighter than the blue dusk.
   float power=max(mix(lampMix,sqrt(lampMix),smoothstep(.45,.85,max(lamps.r,lamps.g))),lampLit*min(1.,5.*lampMix));
   float gain=dot(power*lamps.rgb-sum0.rgb,vec3(.3,.6,.1));
   vec3 dusk=mix(max(sum0.rgb,power*lamps.rgb),lamps.rgb,power*smoothstep(-.06,.24,gain));
   // Where amber light meets the blue of the sky the sum is magenta, which
   // the night corrects in shown(). A pink sky has no lamp in it.
   float amber=max(0.,lamps.r-lamps.b);
   dusk.g+=.62*min(1.,5.*power*amber)*min(max(0.,.5*(dusk.r+dusk.b)-dusk.g),.096*(dusk.r+dusk.g+dusk.b));
   // On asphalt both are weak, and what was left of the sum was a wine red
   // street. The eye sees little colour in the dim: grey things stay grey, with
   // a touch of violet from the sky.
   float grey=1.-smoothstep(.3,.5,1.-min(dusk.g,dusk.b)/max(.02,dusk.r));
   float dim=grey*min(1.,3.*power*amber/max(.02,lamps.r))*(1.-smoothstep(.22,.42,dusk.r));
   dusk=mix(dusk,dot(dusk,vec3(.3,.6,.1))*vec3(1.,.98,1.12),.8*dim*(1.-lampLit));
   sum0=mix(lamps,vec4(dusk,sum0.a),dayMix);
  }`
    : guarded(fields, ({ name }, i) => `sum${i}+=(1.-dayMix)*${name};`);
  const store = guarded(fields, ({ name }, i) => `${name}=sum${i};`);
  return `bool daylight;${rig}${body.replace(entry, "void litMain()")}
void main(){
 ${sums}
 // Straight on, without a loop or a way round either half: what both rigs work
 // out alike (patterns, textures, normals) gpu/dusk-once.js then writes only once.
 daylight=true;
 ${reset}
 litMain();
 ${day}
 daylight=false;
 ${reset}
 litMain();
 ${lamps}
 ${store}
}`;
}

const cache = new Map();
function translate(source, stage, dusk, extra) {
  const key = stage + dusk + !!extra + source;
  let result = cache.get(key);
  if (result === undefined) cache.set(key, (result = litSource(source, stage, dusk, extra)));
  return result;
}

let dusk = false, snow = false;
// Materials that keep their last variant until the present one is built.
const behind = new Map(), ready = new Map();
let exact = false;
const variantOf = (material) => (!exact && behind.get(material)) || { dusk, snow };
// Materials opt in to snow by name in their own source.
const snowy = (material) =>
  /\bSNOW\b/.test(material.fragmentShader) || /\bSNOW\b/.test(material.vertexShader);
const winter = "#define SNOW\nuniform float snowCover;\n";
// Three calls this once for each material and program variant. Its source
// text is part of the program key, so all users must share this function.
export function litCompile(shader) {
  const { dusk, snow } = variantOf(this);
  const white = snow && snowy(shader);
  const vertex = translate(shader.vertexShader, "vertex", dusk);
  const fragment = translate(shader.fragmentShader, "fragment", dusk,
    white && snowKit && /\bsnow[A-Z]/.test(shader.fragmentShader) ? snowKit.snowLibrary : "");
  if (vertex === shader.vertexShader && fragment === shader.fragmentShader) return moving(shader, this);
  const prefix = white ? winter : "";
  shader.vertexShader = prefix + vertex;
  shader.fragmentShader = prefix + fragment;
  Object.assign(shader.uniforms, shared, white && snowKit?.snowUniforms);
  moving(shader, this);
}

// For an image that keeps day and night apart also at dusk. `day` says which
// of the two this material draws now.
export function litAlone(material, day) {
  material.onBeforeCompile = (shader) => {
    shader.vertexShader = litSource(shader.vertexShader, "vertex");
    shader.fragmentShader = litSource(shader.fragmentShader, "fragment");
    Object.assign(shader.uniforms, shared, { daylight: day });
  };
  material.customProgramCacheKey = () => "alone";
}

// Materials with a program and whether they carry snow, so a change of light can reach the ones that
// are detached or swapped between frames as well.
const known = new Map();
const forget = ({ target }) => {
  target.removeEventListener("dispose", forget);
  known.delete(target);
  behind.delete(target);
};
const plain = new WeakSet();
export function litKey() {
  let affected = known.has(this);
  if (!affected && !plain.has(this)) {
    affected = lit.test(this.fragmentShader) || lit.test(this.vertexShader);
    if (!affected) plain.add(this);
  }
  if (affected && !known.has(this)) {
    known.set(this, snowy(this));
    this.addEventListener("dispose", forget);
  }
  const { dusk, snow } = variantOf(this);
  return this.onBeforeCompile.toString() + (affected && dusk ? "dusk" : "") +
    (snow && known.get(this) ? "snow" : "");
}
// A set of programs the city has never used would stop the map for seconds.
// Until `ask` has had it built, the present one stays: the settled programs
// show the light that dominates, those for twilight show any.
const built = new Set();
let ask;
export const holdVariants = (callback) => { ask = callback; built.clear(); ready.clear(); behind.clear(); };
export const markBuilt = (value) => { built.add(value); };
export const isBuilt = (value) => built.has(value);
// Call before drawing. Three finds earlier variants without relinking.
export function followVariants() {
  let nextDusk = inTwilight();
  const nextSnow = snowing();
  if (ask && built.size && !built.has(nextDusk)) {
    ask(nextDusk);
    nextDusk = dusk;
  } else built.add(nextDusk);
  catchUp();
  if (dusk === nextDusk && snow === nextSnow) return;
  const now = { dusk, snow }, there = ready.get(JSON.stringify({ dusk: nextDusk, snow: nextSnow }));
  for (const [material, carries] of known) {
    if (!behind.has(material)) markReady(now, material);
    if (dusk === nextDusk && !carries) continue;
    // What came after the others were built would stop the map now.
    if (ask && there && !there.has(material)) {
      if (!behind.has(material)) behind.set(material, now);
      continue;
    }
    behind.delete(material);
    material.needsUpdate = true;
  }
  dusk = nextDusk;
  snow = nextSnow;
}
let asked = -Infinity;
function catchUp() {
  if (!behind.size) return;
  const there = ready.get(JSON.stringify({ dusk, snow })), now = performance.now();
  for (const [material, old] of behind) {
    if (!there?.has(material) && (old.dusk !== dusk || old.snow !== snow)) continue;
    behind.delete(material);
    material.needsUpdate = true;
  }
  if (!behind.size || now - asked < 1000) return;
  asked = now;
  ask(dusk);
}
// variant-warmup.js tells which materials it has built for a variant.
export function markReady(variant, material) {
  const name = JSON.stringify(variant);
  if (!ready.has(name)) ready.set(name, new WeakSet());
  ready.get(name).add(material);
}
// Submit the programs of another variant for `draw` without showing them.
export const variantNow = () => ({ dusk, snow });
export function asVariant(next, draw) {
  const previous = { dusk, snow };
  ({ dusk, snow } = next);
  exact = true;
  try { return draw(); } finally { ({ dusk, snow } = previous); exact = false; }
}
export const litMaterials = known;

// The sky around a low sun shines in the sun's own colour, and what hides the sun hides
// it too. By Perez 1990 that is a fifth of a clear sky, half as much again as the sun gives
// level ground at 6 degrees. Drifts turn their sides to it, so snow has more, by eye.
export const sunGlow = "(1.+.009/max(.0064,sunRay.y*sunRay.y))";

// Any module with lit shaders installs the hook, including in test pages
// that bring their own renderer.
ShaderMaterial.prototype.onBeforeCompile = litCompile;
ShaderMaterial.prototype.customProgramCacheKey = litKey;
