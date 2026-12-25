import * as T from "three";
import { smoothTouch } from "./device.js";
import { sky } from "./lighting.js";
import { roadUniforms } from "./road-light.js";
import { lampHeads, lampUniforms } from "./street-irradiance.js";
import { seenUniforms } from "./wet-street.js";
import { linkPasses } from "./presentation/program-ready.js";

// What the wet ground mirrors. After a drawing in rain, a small copy of the
// picture keeps its light and distance. Then every piece of level ground sends
// its mirrored ray through that copy. The ground of the next drawing looks the
// result up at the place where it lay itself, see wet-street.js, so the image
// neither swims nor needs to know which pixel holds asphalt.
//
// Light is squared here: the picture holds display values, and a lamp is far
// more than twice as bright as the wall it lights.
const cells = 96, cell = 4;
// The street lamp next to each cell of the lamp field. The field itself only
// knows an average of several, and a mirror shows every lamp where it hangs.
export function nearestLamps(data, left, top, points, count) {
  data.fill(0);
  const reach = 24, best = new Float32Array(cells * cells).fill(reach * reach);
  for (let i = 0; i < count * 3; i += 3) {
    const u = points[i] - left, v = points[i + 2] - top;
    if (!(u > -reach && v > -reach && u < cells * cell + reach && v < cells * cell + reach)) continue;
    const from = (at) => Math.max(0, Math.floor((at - reach) / cell)), to = (at) => Math.min(cells - 1, Math.floor((at + reach) / cell));
    for (let b = from(v); b <= to(v); b++)
      for (let a = from(u); a <= to(u); a++) {
        const d = (u - (a + 0.5) * cell) ** 2 + (v - (b + 0.5) * cell) ** 2, k = b * cells + a;
        if (d < best[k]) { best[k] = d; data.set([u, points[i + 1], v, 1], 4 * k); }
      }
  }
  return data;
}
const vertexShader = `
varying vec2 st;
void main(){st=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}`;
const copy = `
varying vec2 st;
uniform sampler2D frame;
uniform highp sampler2D depths;
uniform vec2 sourceScale,depthScale,size;
uniform float lamps;
void main(){
 vec2 uv=st*sourceScale;
 vec3 c=textureLod(frame,uv,0.).rgb;
 float d=texelFetch(depths,ivec2(uv*vec2(textureSize(depths,0))),0).r;
 float away=d>=1.?6e4:min(5e4,1./(depthScale.x*(d*2.-1.)+depthScale.y));
 // Lit glass and lenses end at white in the picture, but not in the street.
 // Far off, where the street itself shines white, that would feed on itself.
 float peak=max(c.r,max(c.g,c.b));
 gl_FragColor=vec4(c*c*(1.+lamps*6.*smoothstep(.86,1.,peak)*(1.-smoothstep(20.,80.,away))),away);
}`;
const steps = 16;
const trace = `
varying vec2 st;
uniform highp sampler2D scene,depths;
uniform highp sampler2D lampHead;
uniform mat4 lens;
uniform mat3 toWorld;
uniform vec3 up,eyeAt,rayOrigin,skyLow,skyHigh;
uniform vec2 rayScale,depthScale,sourceScale,size,lampCorner;
uniform float lamps;
vec3 placeOf(ivec2 p){
 vec2 grid=vec2(textureSize(depths,0)),uv=(vec2(p)+.5)/grid/sourceScale;
 float d=texelFetch(depths,p,0).r;
 return (rayOrigin+vec3(rayScale*(uv*2.-1.),0.))/(depthScale.x*(d*2.-1.)+depthScale.y);
}
vec3 leaning(vec3 a,vec3 b){return dot(a,a)<dot(b,b)?a:-b;}
// Rays that leave sideways go on along the edge of the picture.
vec2 within(vec2 uv){return clamp(uv,.5/size,1.-.5/size);}
float awayAt(vec2 uv){return texelFetch(scene,ivec2(within(uv)*size),0).a;}
// The street lamp that the ray passes. This also finds those that hang outside
// the picture, and every one keeps its place when the camera moves.
vec3 lampAlong(vec3 p,vec3 ray){
 if(lamps<=0.||ray.y<.02)return vec3(0.);
 vec3 lamp;float rise=8.;
 for(int i=0;i<2;i++){
  vec2 q=p.xz+ray.xz/ray.y*rise-lampCorner;
  if(min(q.x,q.y)<0.||max(q.x,q.y)>=384.)return vec3(0.);
  vec4 head=texelFetch(lampHead,ivec2(q/4.),0);
  if(head.a<.5)return vec3(0.);
  lamp=head.xyz+vec3(lampCorner.x,0.,lampCorner.y);
  rise=max(2.,lamp.y-p.y);
 }
 vec3 to=lamp-p;
 float far=length(to);
 vec3 miss=to-ray*dot(to,ray);
 vec4 at=lens*vec4((lamp-eyeAt)*toWorld,1.);
 if(at.w>0.){
  vec2 uv=at.xy/at.w*.5+.5;
  if(all(lessThan(abs(uv-.5),vec2(.5)))&&awayAt(uv)<at.w-2.)return vec3(0.);
 }
 float wide=max(.3,.0022*(far+length(p-eyeAt)));
 return lamps*vec3(1.,.60,.27)*9.*(.3*.3)/(wide*wide)*exp(-dot(miss,miss)/(wide*wide))*(1.-smoothstep(90.,150.,far));
}
void main(){
 gl_FragColor=vec4(0.);
 ivec2 here=ivec2(st*sourceScale*vec2(textureSize(depths,0)));
 vec3 p=placeOf(here);
 float away=-p.z;
 if(away>700.)return;
 const ivec2 X=ivec2(1,0),Y=ivec2(0,1);
 vec3 n=cross(leaning(placeOf(here+X)-p,placeOf(here-X)-p),leaning(placeOf(here+Y)-p,placeOf(here-Y)-p));
 if(dot(n,up)<.93*length(n))return;
 vec3 ray=reflect(normalize(p),up);
 float reach=400.;
 if(p.z+ray.z*reach>-.3)reach=max(.1,.98*(-.3-p.z)/ray.z);
 vec4 a=lens*vec4(p,1.),b=lens*vec4(p+ray*reach,1.);
 vec2 from=a.xy/a.w*.5+.5,path=b.xy/b.w*.5+.5-from;
 float k=1./a.w,turn=1./b.w-k,end=1.;
 if(path.y>0.)end=min(end,(1.-from.y)/path.y);
 float climb=dot(ray,up);
 float before=0.,found=-1.,at=0.;
 bool clear=true;
 for(int i=1;i<=${steps};i++){
  float f=float(i)/${steps}.;
  at=end*.999*f*mix(f,1.,.35);
  float mine=1./(k+turn*at),there=awayAt(from+path*at);
  if(mine>there){
   if(clear){
    // The ray went through something on this step. Close in on the place.
    float lo=before,hi=at;
    for(int j=0;j<5;j++){
     float mid=.5*(lo+hi);
     if(1./(k+turn*mid)>awayAt(from+path*mid))hi=mid;else lo=mid;
    }
    float gap=1./(k+turn*hi)-awayAt(from+path*hi);
    // The street further up a hill is no mirror image, and would feed itself.
    float run=(1./(k+turn*hi)-away)/max(.001,-ray.z);
    if(gap<.5+.03*away+.02/(k+turn*hi)&&climb*run>.12+.008*away){found=hi;break;}
   }
   clear=false;
  }else clear=true;
  before=at;
 }
 vec3 light;
 float reached;
 if(found>=0.){
  light=textureLod(scene,within(from+path*found),.5).rgb;
  reached=length(path*found);
 }else{
  vec2 uv=within(from+path*end*.999);
  float there=awayAt(uv);
  vec3 air=mix(skyLow,skyHigh,smoothstep(0.,.75,climb));
  reached=length(path*end);
  light=air;
  if(there<5e4){
   // A house front that the picture cuts off goes on above it, as high as
   // most of this city.
   float t=ray.z<-.001?(there+p.z)/-ray.z:400.;
   float wall=(1.-smoothstep(17.,27.,climb*t))*(1.-smoothstep(150.,400.,t));
   vec3 front=.4*textureLod(scene,uv,5.).rgb+.6*textureLod(scene,uv-vec2(0.,.05),6.).rgb;
   light=mix(air,front,wall);
  }
 }
 light+=lampAlong(eyeAt+toWorld*p,toWorld*ray);
 // Alpha says how far off the mirrored thing is, for the blur.
 float share=.25+.75*min(1.,2.*reached);
 gl_FragColor=vec4(min(light,vec3(12.))*share,share);
}`;

const small = () => new T.WebGLRenderTarget(4, 4, {
  type: T.HalfFloatType, depthBuffer: false, generateMipmaps: true,
  minFilter: T.LinearMipmapLinearFilter, magFilter: T.LinearFilter,
});
export const mirrorWidth = 1080;

export async function wetMirror(renderer) {
  const scene = small(), image = small(), camera = new T.Camera();
  image.texture.anisotropy = 8;
  const triangle = new T.BufferGeometry();
  triangle.setAttribute("position", new T.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
  const heads = new T.DataTexture(new Float32Array(cells * cells * 4), cells, cells, T.RGBAFormat, T.FloatType);
  let solved = -1;
  function hang() {
    const { version } = lampUniforms.lampField.value, { x, y } = lampUniforms.lampCorner.value;
    if (solved === version || !lampHeads.points) return;
    solved = version;
    nearestLamps(heads.image.data, x, y, lampHeads.points, lampHeads.count);
    heads.needsUpdate = true;
  }
  const u = {
    frame: { value: null }, depths: { value: null }, scene: { value: scene.texture },
    sourceScale: { value: new T.Vector2() }, size: { value: new T.Vector2() },
    rayScale: { value: new T.Vector2() }, rayOrigin: { value: new T.Vector3() }, depthScale: { value: new T.Vector2() },
    lens: { value: new T.Matrix4() }, toWorld: { value: new T.Matrix3() },
    up: { value: new T.Vector3() }, eyeAt: { value: new T.Vector3() },
    skyLow: { value: new T.Vector3() }, skyHigh: { value: new T.Vector3() },
    lamps: sky.lampMix, lampCorner: lampUniforms.lampCorner, lampHead: { value: heads },
  };
  const pass = (fragmentShader) => {
    const mesh = new T.Mesh(triangle, new T.ShaderMaterial({ vertexShader, fragmentShader, uniforms: u, depthTest: false, depthWrite: false }));
    mesh.frustumCulled = false;
    return mesh;
  };
  const keep = pass(copy), follow = pass(trace);
  await linkPasses(renderer, [keep, follow], camera, scene);
  const night = [0.024, 0.022, 0.028], day = sky.dayMix;
  let stamp = 0, rested = false;
  function draw(gl, view, source, w, h) {
    if (!(roadUniforms.roadFilm.value > 0) || !source.depthTexture) return;
    // The ground finds its place in an older image just as well, so every
    // second drawing goes without a new one.
    if (rested = !rested && performance.now() - stamp < 40) return;
    const share = Math.min(smoothTouch ? 0.5 : 0.75, mirrorWidth / w), width = Math.ceil(w * share), height = Math.ceil(h * share);
    scene.setSize(width, height);
    image.setSize(width, height);
    if (sky.lampMix.value > 0) hang();
    u.frame.value = source.texture;
    u.depths.value = source.depthTexture;
    u.sourceScale.value.set(w / source.width, h / source.height);
    u.size.value.set(width, height);
    const m = view.projectionMatrixInverse.elements;
    u.rayScale.value.set(m[0], m[5]);
    u.rayOrigin.value.set(m[12], m[13], m[14]);
    u.depthScale.value.set(m[11], m[15]);
    u.lens.value.copy(view.projectionMatrix);
    u.toWorld.value.setFromMatrix4(view.matrixWorld);
    u.eyeAt.value.setFromMatrixPosition(view.matrixWorld);
    const e = view.matrixWorldInverse.elements;
    u.up.value.set(e[4], e[5], e[6]);
    const away = sky.skyAway.value, high = sky.skyZenith.value, mix = day.value;
    const light = (out, c, k) => out.set(...[0, 1, 2].map((i) => night[i] + ((c[i] * k) ** 2 - night[i]) * mix));
    light(u.skyLow.value, away, 1);
    light(u.skyHigh.value, [0, 1, 2].map((i) => 0.5 * (away[i] + high[i])), 1);
    const bound = gl.getRenderTarget();
    gl.setRenderTarget(scene);
    gl.render(keep, camera);
    gl.setRenderTarget(image);
    gl.render(follow, camera);
    gl.setRenderTarget(bound);
    roadUniforms.wetImage.value = image.texture;
    seenUniforms.seenImage.value = scene.texture;
    roadUniforms.wetClip.value.multiplyMatrices(view.projectionMatrix, view.matrixWorldInverse);
    roadUniforms.wetShow.value = 1;
    stamp = performance.now();
  }
  // A picture from before a pause shows another street.
  draw.expire = (now) => { if (now - stamp > 400) roadUniforms.wetShow.value = 0; };
  // Free the images. The next rain allocates them again.
  draw.dispose = () => {
    roadUniforms.wetShow.value = 0;
    roadUniforms.wetImage.value = null;
    scene.dispose();
    image.dispose();
  };
  return draw;
}
