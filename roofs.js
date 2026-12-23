import * as T from "three";
import { snowGLSL } from "./snow.js";
import { roofStructure } from "./kaivokatu.js";
import { daylight } from "./lighting.js";
import { atmosphereGLSL } from "./look.js";
import { kitRanges, parts, rungReach } from "./roof-kinds.js";
import { sunUniforms, sunlightGLSL, invalidateSun } from "./sunlight.js";

// Every piece of rooftop equipment is this open box, standing on its
// anchor. Its kind chooses what is drawn on the faces.
const box = new T.BoxGeometry().translate(0, 0.5, 0);
box.setIndex([...box.index.array].filter((_, i) => i < 18 || i > 23));
const is = (kind) => `abs(kind-${parts[kind]}.)<.5`;
const shader = {
  uniforms: { daylight, ...sunUniforms },
  vertexShader: `
   attribute vec4 paint;
   flat varying vec4 look;
   flat varying vec3 size,face,foot;
   varying vec3 p,q;
   void main(){
    look=paint;face=normal;q=position;
    mat3 m=mat3(instanceMatrix);
    size=vec3(length(m[0]),length(m[1]),length(m[2]));
    foot=(modelMatrix*instanceMatrix[3]).xyz;
    vec3 at=position;
    // Dormer roofs meet in a ridge.
    if(abs(paint.a-${parts.gable}.)<.5&&at.y>.5)at.x=0.;
    #ifndef FIXED
    // Fold away once the piece is thinner than a pixel.
    float longest=max(size.x,max(size.y,size.z)),middle=size.x+size.y+size.z-longest-min(size.x,min(size.y,size.z));
    float reach=abs(paint.a-${parts.rungs}.)<.5?${rungReach}.:500.*sqrt(middle*min(longest,6.*middle));
    at*=1.-smoothstep(.86*reach,reach,length(cameraPosition-foot));
    #endif
    p=foot+mat3(modelMatrix)*(m*at);
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
   }`,
  fragmentShader: `
   uniform bool daylight;
   flat varying vec4 look;
   flat varying vec3 size,face,foot;
   varying vec3 p,q;
   ${atmosphereGLSL}
   ${snowGLSL}
   ${sunlightGLSL}
   float hashed(vec2 v){return fract(sin(dot(floor(v*7.),vec2(12.9898,78.233)))*43758.5453);}
   // Lines of a given half width, faded out below a pixel.
   float line(float d,float w){
    float aa=max(.0001,fwidth(d));
    return (1.-smoothstep(w-.5*aa,w+.5*aa,abs(d)))*(1.-smoothstep(2.*w,8.*w,aa));
   }
   float comb(float x,float period,float w){return line((fract(x/period)-.5)*period,w);}
   vec3 mirror(vec3 N,vec3 view){
    vec3 ray=reflect(-view,N);
    vec3 sky=mix(horizonColor(ray),daylight?vec3(.36,.53,.75)*skyLight:vec3(.05,.075,.14),clamp(ray.y,0.,1.));
    if(daylight)sky+=vec3(1.,.86,.62)*sunLight*pow(max(0.,dot(ray,sunVector)),220.)*2.;
    return sky;
   }
   void main(){
    float kind=look.a;
    vec3 N=normalize(cross(dFdx(p),dFdy(p)));
    vec3 eye=cameraPosition-p,view=normalize(eye);
    float facing=max(0.,dot(N,sunVector)),sun=facing>0.?facing*exposureAt(p,N,1.):0.;
    bool top=face.y>.5;
    vec2 uv=top?q.xz*size.xz:vec2(abs(face.x)>.5?q.z*size.z:q.x*size.x,q.y*size.y);
    vec2 rim=.5*(top?size.xz:vec2(abs(face.x)>.5?size.z:size.x,size.y))-abs(top?uv:uv-vec2(0.,.5*size.y));
    float border=min(rim.x,rim.y),glow=0.,glass=0.,seed=hashed(foot.xz);
    vec3 base=look.rgb;
    if(${is("brick")}){
      vec2 b=vec2(uv.x/.27,uv.y/.085);b.x+=.5*mod(floor(b.y),2.);
      if(!top&&base.r>base.b*1.8)base=mix(base*(.86+.28*hashed(floor(b)/7.+seed)),vec3(.60,.55,.49),.7*max(comb(uv.y,.085,.006),line((fract(b.x)-.5)*.27-.13,.006)));
      base*=1.-.45*smoothstep(size.y-.5,size.y,p.y-foot.y);
    }else if(${is("glass")}){
      glass=top?1.-smoothstep(.045,.06,border):0.;
      glass=top?1.-glass:0.;
      base=mix(base,vec3(.30,.31,.32),.6);
      glow=glass*step(.62,seed);
    }else if(${is("plant")}){
      if(top){
        float pitch=max(1.15,size.z*.8),n=max(1.,floor(size.x/pitch));
        vec2 f=vec2((fract(q.x*n+.5*mod(n,2.))-.5)*size.x/n,uv.y);
        float r=length(f),wide=min(.44*size.z,.42*size.x/n);
        float fan=1.-smoothstep(wide-.02,wide+.02,r);
        base=mix(base,vec3(.13,.14,.15)+.16*max(comb(r,.075,.008),line(f.x,.02)),fan);
        base=mix(base,vec3(.42),line(r-wide,.03));
      }else{
        float grille=step(.12,border)*step(.06,abs(fract(uv.x/1.2)-.5)*1.2-.02);
        base*=1.-grille*(.42+.30*(comb(uv.y,.095,.022)-.4));
      }
    }else if(${is("dormer")}){
      if(face.z>.5){
        vec2 w=vec2(uv.x,uv.y-size.y*.55),h=vec2(.43,size.y*.31),e=h-abs(w);
        float inside=smoothstep(-.005,.005,min(e.x,e.y));
        float bars=max(1.-smoothstep(.05,.06,min(e.x,e.y)),max(line(w.x,.022),line(w.y-h.y*.3,.018)));
        base=mix(base,vec3(.90,.89,.85),max(inside*bars,step(-.07,min(e.x,e.y))*(1.-inside)));
        glass=inside*(1.-bars);
        glow=glass*step(.55,seed);
      }else base*=1.-.3*comb(uv.x,.55,.012);
    }else if(${is("gable")}){
      if(face.z>.5)base=mix(base,vec3(.85,.83,.77),.75);
      else base*=1.-.35*comb(q.z*size.z,.55,.012);
    }else if(${is("rungs")}){
      float along=q.z*size.z,gap=size.x>.6?.12:.31;
      float bar=(abs(fract(along/gap)-.5)*gap);
      if(abs(q.x)*size.x<.5*size.x-.045&&bar>.016&&abs(fract(along/1.6)-.5)*1.6>.025)discard;
    }else if(${is("solar")}){
      if(top){
        float frame=max(1.-smoothstep(.02,.03,rim.y),comb(uv.x+.5,1.,.018));
        base=mix(base*(1.+.8*comb(uv.x,.167,.004)+.8*comb(uv.y,.175,.004)),vec3(.55,.57,.59),frame);
        glass=.55*(1.-frame);
      }else base=vec3(.45,.47,.49);
    }else if(${is("shrub")})base*=.65+.7*hashed(p.xz*1.7+p.y*2.3);
    float occlusion=(${is("gable")}?1.:mix(.66,1.,smoothstep(0.,.55,p.y-foot.y)))*(.86+.14*N.y);
    vec3 c=base*(daylight?vec3(.60,.685,.81)*occlusion+sun*vec3(.70,.585,.42):vec3(.235,.315,.50)*occlusion);
    if(glass>0.){
      float fresnel=.06+.94*pow(1.-clamp(dot(view,N),0.,1.),5.);
      vec3 room=daylight?vec3(.055,.065,.075)*skyLight:vec3(.02,.026,.04);
      if(!daylight&&glow>0.)room=vec3(1.05,.70,.35)*(.75+.4*fract(seed*91.));
      c=mix(c,mix(room,mirror(N,view),daylight?.30+.7*fresnel:fresnel),glass);
    }
    #ifdef SNOW
    if(glow<=0.)c=snowOn(c,N,daylight?sun:0.,p.xz);
    #endif
    gl_FragColor=vec4(airlight(eye,c),1.);
   }`,
};
const material = new T.ShaderMaterial(shader);
// The lattice over Kaivokatu has its own range.
const fixed = new T.ShaderMaterial({ ...shader, defines: { FIXED: 1 } });
export const kaivokatu = () => roofStructure(fixed);

// The worker sorts the pieces of every sheet by reach. Join the sheets
// class by class, so the draw can stop at the smallest one still visible.
export function mountRoofs(entry) {
  if (!entry.kits || entry.fittings) return;
  const kits = entry.kits, total = kits.reduce((sum, kit) => sum + kit.paint.length / 4, 0);
  entry.kits = null;
  if (!total) return;
  const matrix = new Float32Array(total * 16), paint = new Float32Array(total * 4), counts = [];
  let at = 0;
  for (let k = 0; k < kitRanges.length; k++) {
    for (const kit of kits) {
      const from = k ? kit.counts[k - 1] : 0, to = kit.counts[k];
      matrix.set(kit.matrix.subarray(from * 16, to * 16), at * 16);
      paint.set(kit.paint.subarray(from * 4, to * 4), at * 4);
      at += to - from;
    }
    counts.push(at);
  }
  const geometry = new T.BufferGeometry().copy(box);
  geometry.setAttribute("paint", new T.InstancedBufferAttribute(paint, 4));
  const mesh = new T.InstancedMesh(geometry, material, 0);
  mesh.instanceMatrix = new T.InstancedBufferAttribute(matrix, 16);
  mesh.count = total;
  const bounds = entry.city.reduce((all, { geometry: g }) => all.union(g.boundingBox), new T.Box3());
  mesh.boundingSphere = bounds.getBoundingSphere(new T.Sphere());
  mesh.layers.enable(1);
  mesh.name = "roofs";
  entry.fittings = { mesh, bounds, counts, drawn: total };
  entry.group.add(mesh);
  invalidateSun();
}

export function trimRoofs(entry, camera) {
  const kit = entry.fittings;
  if (!kit || !camera) return;
  const range = kit.bounds.distanceToPoint(camera.position);
  let count = 0;
  for (let k = 0; k < kitRanges.length; k++) if (k === 0 || range < kitRanges[k - 1]) count = kit.counts[k];
  if (range > 1700) count = 0;
  if (count === kit.drawn) return;
  kit.drawn = kit.mesh.count = count;
  kit.mesh.visible = count > 0;
}

export function disposeRoofs(entry) {
  const kit = entry.fittings;
  if (!kit) return;
  kit.mesh.removeFromParent();
  kit.mesh.geometry.dispose();
  kit.mesh.dispose();
  entry.fittings = null;
  invalidateSun();
}
