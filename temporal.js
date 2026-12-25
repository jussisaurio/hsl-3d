import * as T from "three";
import { daylight, sky, skyEpoch } from "./lighting.js";
import { airUniforms, lampAir, finishGLSL, shaftUniforms } from "./finish.js";
import { sceneryVersion } from "./aerial-cache.js";
import { calm, ownMotion, coverage } from "./lit-shader.js";
import { waveTime } from "./sky-uniforms.js";
import { coachTrail, trailGLSL } from "./presentation/coach-trail.js";
import { forgetGround, groundStirs, keepGround, renewPart } from "./presentation/kept-view.js";
import { linkPasses } from "./presentation/program-ready.js";

// The city in the resolution of the screen. Each drawing has fewer pixels
// than the screen and is shifted by a part of a pixel. `collect` adds its
// samples to an image in the size of the screen, which follows the camera.
//
// That image holds only what stands still. Whatever moves by itself has an
// alpha of zero in the drawing, is not shifted and never enters the image:
// `present` lays it over. So nothing behind a tram can leave a ghost, and
// the street it uncovers has kept its detail.
const vertexShader = `
varying vec2 st;
void main(){st=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}`;

// The part of the picture whose scenery was drawn just now.
const newIn = `uniform vec4 part;
bool newIn(vec2 uv,vec2 slack){return all(greaterThanEqual(uv,part.xy-slack))&&all(lessThan(uv,part.zw+slack));}`;
// The drawing with its local contrast and contact shade, the range of these
// colours around each pixel, and the nearest depth there beside its own, so
// that an edge can move with the thing in front. Haze and sunbeams are laid
// on here, where colour and depth belong to the same sample.
const survey = `
precision highp float;
precision highp sampler2D;
uniform sampler2D frame,depths,glow,past;
uniform vec2 linearize,size,shift;
uniform bool still,valid;
uniform vec2 rayScale;
uniform vec3 rayOrigin;
${finishGLSL}
${newIn}
layout(location=0) out vec4 low;
layout(location=1) out vec4 high;
layout(location=2) out vec4 lit;
layout(location=3) out vec4 reach;
uniform sampler2D wide;
void main(){
  ivec2 at=ivec2(gl_FragCoord.xy),last=ivec2(size)-1;
  vec4 c=texelFetch(frame,at,0),lo=c,hi=c,sum=c;
  float here=texelFetch(depths,at,0).r,near=here;
  // A kept view is not collected again. Only what moves needs its colours.
  bool fresh=newIn(gl_FragCoord.xy/size,2./size);
  if(!still||fresh)for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
    if(x==0&&y==0)continue;
    ivec2 p=clamp(at+ivec2(x,y),ivec2(0),last);
    vec4 d=texelFetch(frame,p,0);
    lo=min(lo,d);hi=max(hi,d);sum+=d*.5;
    if(x==0||y==0)near=min(near,texelFetch(depths,p,0).r);
  }
  vec2 uv=gl_FragCoord.xy/size,far=1./max(linearize.x*(2.*vec2(near,here)-1.)+linearize.y,vec2(1e-5));
  vec4 around=nearby(glow,uv,1./size);
  float away=far.y*length(rayOrigin+vec3(rayScale*(uv*2.-1.),0.));
  vec3 haze=airAt(uv,away)+sunTint*farGlow(wide,uv,away).a;
#define LAID(c) lifted(shade(c,around),haze)
  lit=vec4(LAID(c.rgb),c.a);
  // Light lifts a colour as a whole, so the ends may close in on it.
  low=vec4(min(LAID(lo.rgb),lit.rgb),lo.a);
  high=vec4(max(LAID(hi.rgb),lit.rgb),.5);
  // Contact shade is gathered in another direction each time. The average has
  // to hold all of them, so the range spans what it may come to, with none of
  // it and with nearly twice as much. Else a wall would follow every drawing.
  vec4 bare=vec4(around.rgb,0.),deep=vec4(around.rgb,min(.8,around.a*1.8+.04));
#define SHADED(c,near) lifted(shade(c,near),haze)
  if(still&&fresh){
    low.rgb=min(low.rgb,SHADED(lo.rgb,deep));
    high.rgb=max(high.rgb,SHADED(hi.rgb,bare));
  }
  if(still&&fresh&&valid&&lo.a>.99){
    // How much brighter this place is than what was collected, in shares of
    // what its own colours make likely.
    const vec3 grey=vec3(.3,.59,.11);
    vec2 mid=(vec2(at)+.5-shift)/size,d=.6/size,e=vec2(d.x,-d.y);
    vec3 was=texture(past,mid+d).rgb+texture(past,mid-d).rgb+texture(past,mid+e).rgb+texture(past,mid-e).rgb;
    float old=.25*dot(was,grey),least=dot(SHADED(sum.rgb*.2,deep),grey),most=dot(SHADED(sum.rgb*.2,bare),grey);
    float change=(max(0.,least-old)-max(0.,old-most))/(.006+.12*dot(high.rgb-low.rgb,grey));
    high.a=.5+.125*clamp(change,-4.,4.);
  }
  reach=vec4(log2(far),0.,1.);
}`;

// Colours at any point between the pixels of an image: five bilinear reads
// for a Catmull-Rom filter.
const curve = (name, type, read) => `
${type} ${name}(vec2 uv,vec2 size){
  vec2 p=uv*size-.5,f=fract(p),a=floor(p)+.5;
  vec2 l=-.5*f*(1.-f)*(1.-f),r=-.5*f*f*(1.-f),mid=1.-l-r;
  vec2 m=(a+(f*f*(3.-2.*f)-l)/mid)/size;
  ${type} c=${read}(m)*mid.x*mid.y;
  c+=${read}(vec2((a.x-1.)/size.x,m.y))*l.x*mid.y;
  c+=${read}(vec2((a.x+2.)/size.x,m.y))*r.x*mid.y;
  c+=${read}(vec2(m.x,(a.y-1.)/size.y))*l.y*mid.x;
  c+=${read}(vec2(m.x,(a.y+2.)/size.y))*r.y*mid.x;
  return c/(1.-(l.x+r.x)*(l.y+r.y));
}`;
// The drawing fills the lower left part of a target that keeps its size.
const between = `
uniform sampler2D lit;
uniform vec2 size,sourceScale,shift;
vec4 drawn(vec2 uv){return texture2D(lit,clamp(uv,.5/size,1.-.5/size)*sourceScale);}
${curve("between", "vec4", "drawn")}`;
// Two bits of alpha hold how much a place has collected: nothing, little,
// some, or as much as the view allows, which is \`ripe\`.
const collect = `
varying vec2 st;
uniform sampler2D low,high,past;
uniform highp sampler2D reach;
uniform highp mat4 toPast;
uniform highp vec2 rayScale;
uniform highp vec3 rayOrigin;
uniform vec2 shown;
uniform bool still,valid,complete;
${newIn}
uniform float doubt,ripe,turn,tight;
uniform highp sampler2D depths;
uniform vec2 linearize;
${trailGLSL}
${between}
vec4 earlier(vec2 uv){return textureLod(past,uv,0.);}
${curve("filtered", "vec4", "earlier")}
vec4 memory(vec2 q){return clamp(filtered(q,shown),0.,1.);}
float stir(vec2 uv){return texture2D(high,clamp(uv,.5/size,1.-.5/size)*sourceScale).a-.5;}
// Where a place at this depth was on the screen before.
highp vec2 origin(highp float z){
  highp vec4 old=toPast*vec4((rayOrigin+vec3(rayScale*(st*2.-1.),0.))*z,1.);
  return old.w>0.?old.xy/old.w*.5+.5:vec2(-1.);
}
bool inside(vec2 q){return all(lessThan(abs(q-.5),vec2(.5)));}
void main(){
  bool fresh=newIn(st,vec2(0.));
  if(still&&!fresh){gl_FragColor=texelFetch(past,ivec2(gl_FragCoord.xy),0);return;}
  vec2 p=st*size+shift;
  ivec2 at=clamp(ivec2(p),ivec2(0),ivec2(size)-1);
  vec4 now=texelFetch(lit,at,0);
  // Even a touch of something moving would leave a trail here.
  float own=smoothstep(.01,.1,1.-now.a);
  vec4 before=vec4(0.);
  float sure=1.;
  if(valid){
    if(still)before=texelFetch(past,ivec2(gl_FragCoord.xy),0);
    else{
      vec2 z=exp2(texelFetch(reach,at,0).rg);
      vec2 q=origin(z.x);
      if(inside(q))before=memory(q);
      if(z.y>z.x*1.05){
        // Beside a wire or a corner this may belong to what is in front or
        // behind, which pass each other. Take more of what looks like now.
        vec2 behind=origin(z.y),apart=(behind-q)*shown;
        if(dot(apart,apart)>.09){
          vec3 seen=between(st+shift/size,size).rgb;
          vec4 other=inside(behind)?memory(behind):vec4(0.);
          vec3 a=before.rgb-seen,b=other.rgb-seen;
          float mine=dot(a,a)+1e-4,its=dot(b,b)+1e-4;
          before=other.a<.1?before:before.a<.1?other:mix(before,other,mine/(mine+its));
          sure=.35;
        }
      }
    }
  }
  // What passes in front of a complete image leaves it as it was. Until then
  // the place may be older than the light around it. The thin rim of a parked
  // car's shadow would show that, so it goes on being collected.
  if(still&&complete&&own>.5&&before.a>.1){gl_FragColor=before;return;}
  float level=before.a*3.;
  float age=doubt*sure*(level<1.?level:level<2.?2.*level-1.:mix(3.,ripe,level-2.));
  if(trailing){
    highp float far=1./max(linearize.x*(2.*texelFetch(depths,at,0).r-1.)+linearize.y,1e-5);
    vec2 seen=(vec2(at)+.5)/size;
    age=min(age,notOlder((toWorld*vec4((rayOrigin+vec3(rayScale*(seen*2.-1.),0.))*far,1.)).xyz));
  }
  // A sample counts for as much as it is close to this pixel.
  vec2 off=(vec2(at)+.5-p)*shown/size;
  float weight=max(.02,exp(-tight*dot(off,off)));
  vec3 c=now.rgb;
  if(!fresh)weight*=.02;
  vec4 least=texelFetch(low,at,0);
  if(age<3.){
    // Too few samples to stand alone would show the grid of the drawing.
    float young=1.-smoothstep(1.5,3.,age);
    weight=max(weight,.35*young);
    if(least.a>.99)c=mix(c,between(st+shift/size,size).rgb,young);
  }
  vec4 most=texelFetch(high,at,0);
  vec3 a=least.rgb,b=most.rgb;
  if(!still){
    // A range that jumps from sample to sample would bead a moving edge.
    vec2 q=clamp(p/size,.5/size,1.-.5/size)*sourceScale;
    a=texture2D(low,q).rgb;b=texture2D(high,q).rgb;
  }
  vec3 slack=(b-a)*(still?.5:.12)+.004;
  vec3 kept=clamp(before.rgb,a-slack,b+slack);
  vec3 lost=abs(kept-before.rgb);
  age*=1.-smoothstep(.01,.2,max(lost.r,max(lost.g,lost.b)));
  if(still){
    // The shadow of a passing car stays within the colours of rough asphalt.
    // It gives itself away by changing a whole neighbourhood the same way,
    // while the shift of the drawing makes some places brighter, some darker.
    vec2 mid=p/size,d=1.5/size,e=vec2(d.x,-d.y);
    float change=stir(mid+d)+stir(mid-d)+stir(mid+e)+stir(mid-e);
    if(own==0.)age*=1.-.9*smoothstep(.8,1.8,abs(change)*2.);
  }
  if(still)weight*=1.-own;else age*=1.-own;
  // Something moving may stand where nothing was collected: no weight at all.
  c=age+weight>0.?mix(kept,c,weight/(age+weight)):now.rgb;
  age+=weight;
  level=age<1.?max(age,.7):age<3.?.5*age+.5:2.+min(1.,(age-3.)*.5);
  if(own>.5)level=0.;
  // Spread what the few bits cannot hold.
  float noise=fract(52.9829189*fract(dot(gl_FragCoord.xy+turn*5.588238,vec2(.06711056,.00583715))));
  gl_FragColor=vec4(c+(noise-.5)/1023.,floor(level+noise)/3.);
}`;
const present = `
varying vec2 st;
uniform sampler2D past,glow,wide;
uniform highp sampler2D depths;
uniform vec2 linearize,rayScale;
uniform vec3 rayOrigin;
uniform bool still;
${between}
${finishGLSL}
vec3 kept(ivec2 p){return texelFetch(past,clamp(p,ivec2(0),textureSize(past,0)-1),0).rgb;}
void main(){
  ivec2 at=ivec2(gl_FragCoord.xy);
  vec4 here=texelFetch(past,at,0);
  vec3 c=here.rgb;
  vec3 n=kept(at+ivec2(0,1)),s=kept(at-ivec2(0,1)),e=kept(at+ivec2(1,0)),w=kept(at-ivec2(1,0));
  // Undo what the width of the drawing's own pixels took from edges.
  vec3 lo=min(c,min(min(n,s),min(e,w))),hi=max(c,max(max(n,s),max(e,w)));
  vec3 slack=(hi-lo)*.1;
  c=clamp(c+(still?.7:.5)*here.a*(c-.25*(n+s+e+w)),lo-slack,hi+slack);
  float own=1.-drawn(st).a;
  if(own>.008){
    // Moving things were not shifted, what shows through them was.
    // The drawing holds the finished mix of the two, however thin it is.
    float solid=smoothstep(.008,.05,own);
    vec3 now=between(st+shift/size*(1.-solid),size).rgb;
    if(own<.16){
      // Lamp light on the road is thin and smooth. One drawing alone would
      // show the glitter of the asphalt in it, so take only the difference it
      // makes, evened out, and leave the grain to the collected image.
      vec4 more=vec4(0.);
      for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
        vec2 q=st+vec2(x,y)*2.5/size;
        vec4 d=drawn(q+shift/size);
        more+=step(.84,d.a)*vec4(d.rgb-texture2D(past,q).rgb,1.);
      }
      now=mix(here.rgb+more.rgb/max(more.a,1.),now,max(smoothstep(.08,.16,own),step(more.a,.5)));
    }
    c=mix(c,now,solid);
  }
  float away=1.;
  if(airSpan.w>0.){
    highp float d=texelFetch(depths,clamp(ivec2(st*size+shift),ivec2(0),ivec2(size)-1),0).r;
    away=length(rayOrigin+vec3(rayScale*(st*2.-1.),0.))/max(linearize.x*(2.*d-1.)+linearize.y,1e-5);
  }
  gl_FragColor=vec4(grade(c,texture2D(glow,st+shift/size),vec4(texture2D(wide,st).rgb,0.),lampsInAir(st,away)),1.);
}`;

// Halton points of base two and three, evenly spread however many are used.
function radical(i, base) {
  let f = 1, r = 0;
  for (; i > 0; i = Math.floor(i / base)) r += (f /= base) * (i % base);
  return r;
}

// What moves by itself leaves no alpha, see lit-shader.js. Where alpha means
// coverage, blending has to do it. Leaves and grass use alpha for coverage too,
// but stand still: they fill it up.
const known = new WeakSet();
const forget = ({ target }) => {
  target.removeEventListener("dispose", forget);
  coverage.delete(target);
  known.delete(target);
};
export function markMoving(on, materials = coverage) {
  for (const material of materials) {
    if (!known.has(material)) {
      known.add(material);
      material.addEventListener("dispose", forget);
    }
    const moves = !!material.defines?.MOVES;
    // What is see-through and stands still blends as it always does.
    if (!moves && material.transparent) continue;
    if (on) {
      const { blending, blendSrc, blendDst, blendSrcAlpha, blendDstAlpha } = material;
      material.userData.blend = { blending, blendSrc, blendDst, blendSrcAlpha, blendDstAlpha };
      if (blending === T.AdditiveBlending || blending === T.NormalBlending) {
        material.blendSrc = material.transparent ? T.SrcAlphaFactor : T.OneFactor;
        material.blendDst = !material.transparent ? T.ZeroFactor
          : blending === T.AdditiveBlending ? T.OneFactor : T.OneMinusSrcAlphaFactor;
        material.blending = T.CustomBlending;
      }
      material.blendSrcAlpha = moves ? T.ZeroFactor : T.OneFactor;
      material.blendDstAlpha = !moves ? T.OneFactor : material.transparent ? T.OneMinusSrcAlphaFactor : T.ZeroFactor;
    } else if (material.userData.blend) Object.assign(material, material.userData.blend);
  }
}

// Another way of blending is another pipeline for the driver.
export function drawMarked(material, draw) {
  if (!coverage.has(material)) return;
  markMoving(true, [material]);
  try { draw(); } finally { markMoving(false, [material]); }
}

export function temporalCity() {
  const triangle = new T.BufferGeometry();
  triangle.setAttribute("position", new T.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
  const camera = new T.Camera();
  // Ten bits for each colour, for half the memory of floating point numbers.
  const page = () => new T.WebGLRenderTarget(1, 1, {
    depthBuffer: false, type: "UNSIGNED_INT_2_10_10_10_REV", internalFormat: "RGB10_A2",
  });
  let images = [page(), page()];
  const around = new T.WebGLRenderTarget(1, 1, {
    count: 4, depthBuffer: false, minFilter: T.NearestFilter, magFilter: T.NearestFilter,
  });
  const [low, high, lit, reach] = around.textures;
  for (const image of [lit, low, high]) image.minFilter = image.magFilter = T.LinearFilter;
  reach.type = T.HalfFloatType;
  reach.format = T.RGFormat;
  const previous = new T.Matrix4(), current = new T.Matrix4();
  const projection = new T.Matrix4(), inverse = new T.Matrix4();
  const lastEye = new T.Vector3(), lastRotation = new T.Quaternion();
  let filled = false, canvas, day, lastSky, scenery, gathered = 0, index = 0, wind = 0, stamp = -Infinity, repeats = 0, lastWidth, keeping = false;
  const trail = coachTrail();
  const u = {
    ...trail.uniforms,
    dayShare: sky.dayMix,
    ...shaftUniforms,
    ...airUniforms,
    ...lampAir,
    ...Object.fromEntries(["frame", "depths", "glow", "wide", "past"].map((name) => [name, { value: null }])),
    ...Object.fromEntries(Object.entries({ low, high, lit, reach }).map(([name, value]) => [name, { value }])),
    linearize: { value: new T.Vector2() },
    size: { value: new T.Vector2() },
    shown: { value: new T.Vector2() },
    shift: { value: new T.Vector2() },
    sourceScale: { value: new T.Vector2(1, 1) },
    rayScale: { value: new T.Vector2() },
    rayOrigin: { value: new T.Vector3() },
    toPast: { value: new T.Matrix4() },
    still: { value: false },
    valid: { value: false },
    complete: { value: false },
    part: { value: new T.Vector4(0, 0, 1, 1) },
    doubt: { value: 1 },
    ripe: { value: 1 },
    tight: { value: 2 },
    turn: { value: 0 },
  };
  function pass(fragmentShader, options) {
    const mesh = new T.Mesh(triangle, new T.ShaderMaterial({
      uniforms: u, vertexShader, fragmentShader, depthTest: false, depthWrite: false, ...options,
    }));
    mesh.frustumCulled = false;
    return mesh;
  }
  const surveyed = pass(survey, {
    glslVersion: T.GLSL3, vertexShader: "void main(){gl_Position=vec4(position.xy,0.,1.);}",
  });
  const collected = pass(collect), presented = pass(present);
  function reset() {
    filled = false;
  }
  // `idle` is the time when still scenery may come from its cache.
  function render(pipeline, renderer, scene, view, { width, height, idle = 0, maxAge = 490, held = 0, pan = 0 }) {
    const now = performance.now();
    if (canvas !== renderer.domElement) {
      canvas = renderer.domElement;
      canvas.addEventListener("webglcontextrestored", reset);
      reset();
    }
    const W = canvas.width, H = canvas.height;
    if (images[0].width !== W || images[0].height !== H) {
      for (const image of images) image.setSize(W, H);
      reset();
    }
    current.multiplyMatrices(view.projectionMatrix, view.matrixWorldInverse);
    if (lastEye.distanceToSquared(view.position) > 2500 ||
        Math.abs(lastRotation.dot(view.quaternion)) < 0.985) reset();
    const still = filled && previous.equals(current);
    // A sweep over the city reuses its scenery for two more drawings, and a
    // parked view for half a second, which makes all the pixels of the first
    // affordable. Motion hides what fewer pixels miss. From high up there is
    // the least time left for the finer image.
    const scale = pan || idle ? 1 : held < 6 ? 0.75 : view.position.y >= 500 ? 0.71 : 1;
    const detail = held < 6 ? 1.5 : 1;
    const w = Math.max(1, Math.round(width * scale)), h = Math.max(1, Math.round(height * scale));
    // A view at rest is the plain average of its last drawings. New scenery
    // or light starts it again.
    const same = day === daylight.value && lastSky === skyEpoch() && scenery === sceneryVersion();
    if (!still || !same) gathered = 0;
    // The wind in the trees dies down with the view and goes on from there.
    calm.value.x += Math.max(0, waveTime.value - wind) * Math.min(1, gathered / 20);
    wind = waveTime.value;
    // The cache pays once the image is complete, and holds no moving shadow.
    if (idle && !pan && (!still || gathered <= 40)) idle = 0;
    if (!idle) forgetGround();
    // While a tram passes, its shadow needs a part of the scenery each time.
    let part = idle && !pan ? groundStirs(view, now) : null;
    if (part && (part[2] - part[0]) * (part[3] - part[1]) > 0.4) idle = 0;
    // Scenery from a cache brings nothing new until it is drawn again, which
    // a new shift demands. Let it rest only when the image is complete.
    const age = now - stamp;
    const repeated = w === lastWidth && (still ? idle && keeping && age < maxAge : pan && repeats < 2 && age < 37);
    // The cache follows this alone. An older picture in it may have the same
    // shift, and a shadow that is gone.
    keeping = !!idle;
    if (!repeated || !still) part = null;
    if (!repeated || part) {
      keepGround();
      trail.step(view);
    }
    render.kept = !!(still && repeated && !part);
    if (repeated) repeats++;
    else {
      repeats = 0;
      index++;
      stamp = now;
      const phases = 32;
      u.shift.value.set(radical(index % phases + 1, 2) - 0.5, radical(index % phases + 1, 3) - 0.5);
    }
    u.part.value.fromArray(part ?? (repeated ? [2, 2, 2, 2] : [0, 0, 1, 1]));
    lastWidth = w;
    const { x, y } = u.shift.value;
    u.toPast.value.copy(previous).multiply(view.matrixWorld);
    u.still.value = still;
    u.tight.value = still ? 2 : 0.7;
    u.valid.value = filled;
    if (still && same && !repeated) gathered++;
    u.doubt.value = same ? 1 : 0.2;
    u.ripe.value = Math.min(64, 5 + gathered);
    u.complete.value = gathered > 40;
    u.turn.value = index % 64;
    u.size.value.set(w, h);
    u.shown.value.set(W, H);
    projection.copy(view.projectionMatrix);
    inverse.copy(view.projectionMatrixInverse);
    const m = inverse.elements;
    u.rayScale.value.set(m[0], m[5]);
    u.rayOrigin.value.set(m[12], m[13], m[14]);
    u.linearize.value.set(m[11], m[15]);
    // Nothing counts as collected until this frame is complete.
    filled = false;
    try {
      const clip = view.projectionMatrix.elements;
      clip[8] -= 2 * x / w;
      clip[9] -= 2 * y / h;
      view.projectionMatrixInverse.copy(view.projectionMatrix).invert();
      ownMotion.value.set(2 * x / w, 2 * y / h, 0);
      calm.value.y = index % 64 + 1;
      markMoving(true);
      let inputs;
      renderer.drawnShare = w / W;
      try {
        inputs = pipeline(renderer, scene, view, pan || idle, true, w, h, { width, height, turn: index % 32, detail, part, renew: renewPart }, pan ? 37 : idle ? repeated ? Infinity : 0 : undefined, !!pan);
      } finally {
        markMoving(false);
        ownMotion.value.set(0, 0, 1);
        calm.value.y = 0;
        view.projectionMatrix.copy(projection);
        view.projectionMatrixInverse.copy(inverse);
      }
      for (const name of ["frame", "depths", "glow", "wide"]) u[name].value = inputs[name].value;
      // What moves is drawn anew over a cached view, so this pass always runs.
      around.setSize(width, height);
      around.viewport.set(0, 0, w, h);
      u.sourceScale.value.set(w / width, h / height);
      u.past.value = images[0].texture;
      renderer.setRenderTarget(around);
      renderer.render(surveyed, camera);
      if (!still || !repeated || part) {
        const [from, to] = images;
        u.past.value = from.texture;
        renderer.setRenderTarget(to);
        renderer.render(collected, camera);
        images = [to, from];
      }
      u.past.value = images[0].texture;
      renderer.setRenderTarget(null);
      renderer.render(presented, camera);
      filled = true;
    } finally {
      renderer.setRenderTarget(null);
    }
    lastEye.copy(view.position);
    lastRotation.copy(view.quaternion);
    previous.copy(current);
    day = daylight.value;
    lastSky = skyEpoch();
    scenery = sceneryVersion();
  }
  render.reset = reset;
  render.prepare = (renderer) => Promise.all([
    linkPasses(renderer, [surveyed], camera, around),
    linkPasses(renderer, [collected], camera, images[0]),
    linkPasses(renderer, [presented], camera, null),
  ]).then(() => render);
  return render;
}
